const { database, authBaseUrl } = require("../../server/db");
const { parseBody, sendJson } = require("../../server/http");

module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return sendJson(response, 405, { ok: false, error: "method_not_allowed" });
  }
  try {
    const { email } = parseBody(request);
    if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return sendJson(response, 400, { ok: false, error: "invalid_email" });
    }
    const { rows: [admin] } = await database().query(
      "SELECT email FROM sna.admin_users WHERE lower(email)=lower($1) AND active", [email]
    );
    if (admin) {
      const baseUrl = authBaseUrl();
      const upstream = await fetch(baseUrl + "/email-otp/request-password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json", Origin: new URL(baseUrl).origin },
        body: JSON.stringify({ email: email.toLowerCase() }),
        signal: AbortSignal.timeout(12000)
      });
      if (!upstream.ok) {
        console.error("admin_otp_delivery_failure", upstream.status);
        return sendJson(response, upstream.status === 429 ? 429 : 503, { ok: false, error: "login_unavailable" });
      }
    }
    return sendJson(response, 200, { ok: true });
  } catch (error) {
    console.error("admin_otp_request_failed", error.code || error.name);
    return sendJson(response, 503, { ok: false, error: "login_unavailable" });
  }
};
