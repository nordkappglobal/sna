const { requireAdmin } = require("../../server/auth");
const { adminPatchSchema, normalizePhone, sanitizeSearch, STATUSES, ACTIVITIES } = require("../../server/validation");
const { parseBody, sendJson, errorCode } = require("../../server/http");
const { database, transaction } = require("../../server/db");
const PAGE_SIZE = 25;

// Integration SDKs (notably googleapis) are intentionally loaded only for
// mutations. Keeping them out of the GET path reduces admin cold-start time.
function integrations() {
  return require("../../server/integrations");
}

async function getLeads(request, response) {
  const params = new URL(request.url, "http://local").searchParams;
  const db = database();
  if (params.get("view") === "events" && params.get("id")) {
    const { rows } = await db.query(
      "SELECT * FROM sna.lead_events WHERE lead_id=$1 ORDER BY created_at DESC", [params.get("id")]
    );
    return sendJson(response, 200, { ok: true, events: rows });
  }
  const requestedPage = Number(params.get("page"));
  const page = Number.isSafeInteger(requestedPage) ? Math.max(1, Math.min(1000000, requestedPage)) : 1;
  const filters = [params.get("deleted") === "true" ? "deleted_at IS NOT NULL" : "deleted_at IS NULL"];
  const values = [];
  function parameter(value) {
    values.push(value);
    return "$" + values.length;
  }
  const status = params.get("status");
  const activity = params.get("activity");
  const assigned = sanitizeSearch(params.get("assigned"));
  const search = sanitizeSearch(params.get("q"));
  const from = params.get("from");
  const to = params.get("to");
  if (STATUSES.includes(status)) filters.push("status = " + parameter(status));
  if (ACTIVITIES.includes(activity)) filters.push("activities @> " + parameter([activity]) + "::text[]");
  if (assigned) filters.push("assigned_to = " + parameter(assigned));
  if (/^\d{4}-\d{2}-\d{2}$/.test(from)) filters.push("created_at >= " + parameter(from + "T00:00:00Z"));
  if (/^\d{4}-\d{2}-\d{2}$/.test(to)) filters.push("created_at < " + parameter(to + "T00:00:00Z") + "::timestamptz + interval '1 day'");
  if (search) {
    const term = parameter("%" + search + "%");
    filters.push("(" + ["reference", "parent_name", "phone_normalized", "student_name"].map(column => column + " ILIKE " + term).join(" OR ") + ")");
  }
  const where = filters.join(" AND ");
  const [list, count, admins, dashboard] = await Promise.all([
    db.query("SELECT * FROM sna.leads WHERE " + where + " ORDER BY created_at DESC,id DESC LIMIT 25 OFFSET $" + (values.length + 1), [...values, (page - 1) * PAGE_SIZE]),
    db.query("SELECT count(*)::int AS count FROM sna.leads WHERE " + where, values),
    db.query("SELECT email,display_name FROM sna.admin_users WHERE active ORDER BY display_name"),
    db.query(`SELECT
      count(*) FILTER (WHERE created_at >= date_trunc('day', now(), 'Asia/Ho_Chi_Minh'))::int AS today,
      count(*) FILTER (WHERE status='consulting')::int AS consulting,
      count(*) FILTER (WHERE next_follow_up_at <= now())::int AS "followUp",
      count(*) FILTER (WHERE status IN ('enrolled','paid'))::int AS enrolled,
      count(*) FILTER (WHERE sheet_sync_status='failed' OR email_status='failed')::int AS "syncErrors"
      FROM sna.leads WHERE deleted_at IS NULL`)
  ]);
  return sendJson(response, 200, { ok: true, leads: list.rows, count: count.rows[0].count, page,
    pageSize: PAGE_SIZE, summary: dashboard.rows[0], admins: admins.rows });
}

async function changeLead(id, patch, actorId, eventType) {
  return transaction(async db => {
    const { rows: [before] } = await db.query("SELECT status FROM sna.leads WHERE id=$1 FOR UPDATE", [id]);
    if (!before) throw Object.assign(new Error("lead_not_found"), { statusCode: 404 });
    // Keys come from the strict admin patch schema or from fixed server fields.
    const keys = Object.keys(patch);
    const { rows: [lead] } = await db.query(
      "UPDATE sna.leads SET " + keys.map((key, index) => key + "=$" + (index + 2)).join(", ") + " WHERE id=$1 RETURNING *",
      [id, ...Object.values(patch)]
    );
    const type = eventType || (before.status === lead.status ? "updated" : "status_changed");
    await db.query(
      "INSERT INTO sna.lead_events (lead_id,event_type,actor_id,changes) VALUES ($1,$2,$3,$4)",
      [id, type, actorId, eventType ? {} : patch]
    );
    return lead;
  });
}

async function patchLead(request, response, context) {
  const { runSheetSync } = integrations();
  const body = parseBody(request);
  if (!body.id) return sendJson(response, 400, { ok: false, error: "missing_id" });
  const patch = adminPatchSchema.parse(body.patch || {});
  if (patch.phone_raw) patch.phone_normalized = normalizePhone(patch.phone_raw);
  patch.updated_by = context.user.id;
  const lead = await changeLead(body.id, patch, context.user.id);
  const sync = await runSheetSync(lead, "update");
  return sendJson(response, 200, { ok: true, lead, integration: { sheet: sync } });
}

async function deleteLead(request, response, context) {
  const { runSheetSync } = integrations();
  const body = parseBody(request);
  if (!body.id) return sendJson(response, 400, { ok: false, error: "missing_id" });
  const lead = await changeLead(body.id, { deleted_at: new Date().toISOString(), updated_by: context.user.id }, context.user.id, "deleted");
  const sync = await runSheetSync(lead, "delete");
  return sendJson(response, 200, { ok: true, lead, integration: { sheet: sync } });
}

async function postAction(request, response, context) {
  const { runSheetSync, runEmailSend } = integrations();
  const body = parseBody(request);
  if (body.action === "retry-unsent-emails") {
    const { rows: leads } = await database().query(
      "SELECT * FROM sna.leads WHERE email_status IN ('failed','skipped') AND deleted_at IS NULL ORDER BY created_at LIMIT 100"
    );

    const queue = async () => {
      // Keep concurrency conservative for transactional email provider limits.
      const pending = [...(leads || [])];
      const workers = Array.from({ length: Math.min(2, pending.length) }, async () => {
        while (pending.length) {
          const lead = pending.shift();
          await runEmailSend(lead, "retry");
        }
      });
      await Promise.all(workers);
    };
    require("@vercel/functions").waitUntil(queue());
    return sendJson(response, 202, { ok: true, scheduled: (leads || []).length });
  }
  if (!body.id || !["restore", "retry-sheet", "retry-email"].includes(body.action)) return sendJson(response, 400, { ok: false, error: "invalid_action" });
  if (body.action === "restore") {
    const lead = await changeLead(body.id, { deleted_at: null, updated_by: context.user.id }, context.user.id, "restored");
    const sync = await runSheetSync(lead, "restore");
    return sendJson(response, 200, { ok: true, lead, integration: { sheet: sync } });
  }
  const { rows: [lead] } = await database().query("SELECT * FROM sna.leads WHERE id=$1", [body.id]);
  if (!lead) return sendJson(response, 404, { ok: false, error: "lead_not_found" });
  if (body.action === "retry-sheet") {
    const sync = await runSheetSync(lead, "retry");
    return sendJson(response, 200, { ok: sync.ok, integration: { sheet: sync } });
  }
  const email = await runEmailSend(lead, "retry");
  return sendJson(response, 200, { ok: email.ok, integration: { email } });
}

module.exports = async function handler(request, response) {
  try {
    const context = await requireAdmin(request);
    if (request.method === "GET") return await getLeads(request, response, context);
    if (request.method === "PATCH") return await patchLead(request, response, context);
    if (request.method === "DELETE") return await deleteLead(request, response, context);
    if (request.method === "POST") return await postAction(request, response, context);
    response.setHeader("Allow", "GET, PATCH, DELETE, POST");
    return sendJson(response, 405, { ok: false, error: "method_not_allowed" });
  } catch (error) {
    const code = errorCode(error);
    const status = error.statusCode || (code === "validation_failed" ? 400 : 500);
    return sendJson(response, status, { ok: false, error: status === 500 ? "internal_error" : code });
  }
};
