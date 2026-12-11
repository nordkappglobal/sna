const { database } = require("./db");
const { isGoogleConfigured, syncLeadToSheet } = require("./google-sheet");
const { isEmailConfigured, configuredRecipients, sendLeadEmail } = require("./email");

async function createJob(leadId, channel, action) {
  const { rows: [job] } = await database().query(
    "INSERT INTO sna.integration_jobs (lead_id,channel,action) VALUES ($1,$2,$3) RETURNING id",
    [leadId, channel, action]
  );
  return job.id;
}

async function finishJob(jobId, status, error = null) {
  await database().query(
    "UPDATE sna.integration_jobs SET status=$2, attempts=1, last_error=$3 WHERE id=$1",
    [jobId, status, error ? String(error).slice(0, 1000) : null]
  );
}

async function updateLeadSync(leadId, fields) {
  const entries = Object.entries(fields);
  await database().query(
    "UPDATE sna.leads SET " + entries.map(([key], index) => key + "=$" + (index + 2)).join(", ") + " WHERE id=$1",
    [leadId, ...entries.map(([, value]) => value)]
  );
}

async function runSheetSync(lead, action = "update") {
  const jobId = await createJob(lead.id, "google_sheet", action);
  if (!isGoogleConfigured()) {
    await finishJob(jobId, "failed", "google_sheet_not_configured");
    await updateLeadSync(lead.id, { sheet_sync_status: "skipped", sheet_sync_error: "google_sheet_not_configured" });
    return { ok: false, skipped: true };
  }
  try {
    const result = await syncLeadToSheet(lead);
    await finishJob(jobId, "success");
    await updateLeadSync(lead.id, { sheet_sync_status: "success", sheet_synced_at: new Date().toISOString(), sheet_sync_error: null });
    return { ok: true, result };
  } catch (error) {
    await finishJob(jobId, "failed", error.message);
    await updateLeadSync(lead.id, { sheet_sync_status: "failed", sheet_sync_error: String(error.message).slice(0, 1000) });
    return { ok: false, error: error.message };
  }
}

async function runEmailSend(lead, action = "create") {
  const jobId = await createJob(lead.id, "email", action);
  if (!isEmailConfigured()) {
    await finishJob(jobId, "failed", "email_not_configured");
    await updateLeadSync(lead.id, { email_status: "failed", email_error: "email_not_configured" });
    return { ok: false, skipped: true };
  }
  try {
    let recipients = configuredRecipients();
    if (!recipients.length) {
      const { rows: admins } = await database().query("SELECT email FROM sna.admin_users WHERE active");
      recipients = (admins || []).map((admin) => admin.email).filter(Boolean);
    }
    const result = await sendLeadEmail(lead, recipients);
    await finishJob(jobId, "success");
    await updateLeadSync(lead.id, { email_status: "success", email_sent_at: new Date().toISOString(), email_error: null });
    return { ok: true, result };
  } catch (error) {
    await finishJob(jobId, "failed", error.message);
    await updateLeadSync(lead.id, { email_status: "failed", email_error: String(error.message).slice(0, 1000) });
    return { ok: false, error: error.message };
  }
}

module.exports = { createJob, finishJob, runSheetSync, runEmailSend };
