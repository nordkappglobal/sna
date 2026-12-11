const { sendJson } = require("../../server/http");
const { authBaseUrl } = require("../../server/db");

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { ok: false, error: "method_not_allowed" });
  }
  if (!process.env.NEON_AUTH_BASE_URL) {
    return sendJson(response, 503, { ok: false, error: "auth_not_configured" });
  }
  return sendJson(response, 200, { ok: true, url: authBaseUrl() });
};
