const { transaction } = require("../server/db");
const { normalizeLeadInput, createReference } = require("../server/validation");
const { parseBody, sendJson, errorCode } = require("../server/http");
const { runSheetSync, runEmailSend } = require("../server/integrations");
const { waitUntil } = require("@vercel/functions");

const MAX_BODY_BYTES = 12_000;

module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return sendJson(response, 405, { ok: false, error: "method_not_allowed" });
  }

  const contentLength = Number(request.headers["content-length"] || 0);
  if (contentLength > MAX_BODY_BYTES) return sendJson(response, 413, { ok: false, error: "payload_too_large" });
  if (!String(request.headers["content-type"] || "").toLowerCase().includes("application/json")) {
    return sendJson(response, 415, { ok: false, error: "unsupported_media_type" });
  }

  try {
    const input = normalizeLeadInput(parseBody(request));
    const result = await transaction(async (db) => {
      await db.query("SELECT pg_advisory_xact_lock(hashtext($1))", [input.phone_normalized]);
      const { rows: [duplicate] } = await db.query(
        `SELECT reference FROM sna.leads
          WHERE phone_normalized = $1 AND student_name = $2 AND activities @> $3::text[]
            AND created_at >= now() - interval '10 minutes' AND deleted_at IS NULL
          ORDER BY created_at DESC LIMIT 1`,
        [input.phone_normalized, input.student_name, input.activities]
      );
      if (duplicate) return { duplicate };
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const { rows: [lead] } = await db.query(
          `INSERT INTO sna.leads
             (reference, parent_name, phone_raw, phone_normalized, student_name, grade, activities, time_slots, locale, consent_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,now())
           ON CONFLICT (reference) DO NOTHING RETURNING *`,
          [createReference(), input.parent_name, input.phone_raw, input.phone_normalized,
            input.student_name, input.grade, input.activities, input.time_slots, input.locale]
        );
        if (lead) {
          await db.query("INSERT INTO sna.lead_events (lead_id,event_type,changes) VALUES ($1,'created',$2)", [lead.id, { source: "SNA" }]);
          return { lead };
        }
      }
      throw new Error("reference_generation_failed");
    });
    if (result.duplicate) return sendJson(response, 200, { ok: true, duplicate: true, reference: result.duplicate.reference });
    const { lead } = result;
    const integrations = runSheetSync(lead, "create")
      .then(async (sheetResult) => {
        if (!sheetResult.ok) {
          console.error(`[lead:${lead.reference}] google_sheet_integration_failed`, sheetResult.error || "sheet_sync_failed");
          return { sheet: sheetResult, email: { ok: false, skipped: true, reason: "sheet_sync_required" } };
        }
        const emailResult = await runEmailSend(lead, "create");
        if (!emailResult.ok) {
          console.error(`[lead:${lead.reference}] email_integration_failed`, emailResult.error || "email_send_failed");
        }
        return { sheet: sheetResult, email: emailResult };
      })
      .catch((error) => {
        console.error(`[lead:${lead.reference}] integration_pipeline_failed`, error);
      });

    // Persisting the lead is the only work that blocks the parent's response.
    // Vercel keeps the function alive so Sheet/email integrations can finish safely.
    waitUntil(integrations);

    return sendJson(response, 201, { ok: true, reference: lead.reference });
  } catch (error) {
    const code = errorCode(error);
    const status = error.statusCode || (code === "validation_failed" ? 400 : 500);
    return sendJson(response, status, { ok: false, error: status === 500 ? "internal_error" : code });
  }
};
