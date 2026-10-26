const crypto = require("node:crypto");
const { createServerClient } = require("../server/supabase");
const { sendJson } = require("../server/http");

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left || ""));
  const rightBuffer = Buffer.from(String(right || ""));
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

module.exports = async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store, max-age=0");

  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { ok: false, error: "method_not_allowed" });
  }

  const cronSecret = process.env.CRON_SECRET;
  const authorization = String(request.headers.authorization || "");
  if (!cronSecret) return sendJson(response, 503, { ok: false, error: "healthcheck_not_configured" });
  if (!safeEqual(authorization, `Bearer ${cronSecret}`)) {
    return sendJson(response, 401, { ok: false, error: "unauthorized" });
  }

  try {
    const supabase = createServerClient();
    const { error } = await supabase.from("leads").select("id").limit(1);
    if (error) throw error;

    return sendJson(response, 200, {
      ok: true,
      service: "supabase",
      checkedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error("supabase_healthcheck_failed", error);
    return sendJson(response, 503, { ok: false, error: "supabase_unavailable" });
  }
};

