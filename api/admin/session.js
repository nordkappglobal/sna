const { sendJson } = require("../../server/http");
const { neonRequest, sameOrigin } = require("../../server/auth");

const routes = new Map([
  ["get-session", "GET"],
  ["sign-in/email", "POST"],
  ["sign-out", "POST"],
  ["email-otp/reset-password", "POST"]
]);

module.exports = async function handler(request, response) {
  const path = new URL(request.url, "http://local").searchParams.get("action");
  if (routes.get(path) !== request.method) {
    return sendJson(response, 405, { error: "method_not_allowed" });
  }
  if (request.method === "POST" && !sameOrigin(request)) {
    return sendJson(response, 403, { error: "forbidden" });
  }
  try {
    const upstream = await neonRequest(request, path, request.method);
    const { parseSetCookies, serializeSetCookie } = await import("@neon/auth/server");
    const cookies = upstream.headers.getSetCookie().flatMap(parseSetCookies)
      .filter(cookie => cookie.name.startsWith("__Secure-neon-auth."))
      .map(cookie => serializeSetCookie({ ...cookie, domain: undefined, partitioned: false,
        path: "/", secure: true, httpOnly: true, sameSite: "lax" }));
    if (cookies.length) response.setHeader("Set-Cookie", cookies);
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    if (!upstream.ok) return sendJson(response, upstream.status, { error: "auth_request_failed" });
    if (path === "get-session") {
      const session = await upstream.json();
      return sendJson(response, 200, { user: session?.user ? { email: session.user.email } : null });
    }
    return sendJson(response, 200, { ok: true });
  } catch (error) {
    console.warn("admin_auth_upstream_failed", error.code || error.name);
    return sendJson(response, 503, { error: "login_unavailable" });
  }
};
