const { database, authBaseUrl } = require("./db");

function requestOrigin(request) {
  const host = request.headers.host;
  const protocol = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? "http" : "https";
  return new URL(protocol + "://" + host).origin;
}

function sameOrigin(request) {
  return request.headers.origin === requestOrigin(request);
}

async function neonRequest(request, path, method = "GET") {
  const { extractNeonAuthCookies } = await import("@neon/auth/server");
  const headers = new Headers({
    Origin: requestOrigin(request),
    "Content-Type": "application/json",
    "x-neon-auth-middleware": "true"
  });
  const cookies = extractNeonAuthCookies(new Headers({ cookie: request.headers.cookie || "" }));
  if (cookies) headers.set("Cookie", cookies);
  return fetch(authBaseUrl() + "/" + path, {
    method, headers, redirect: "error", signal: AbortSignal.timeout(12000),
    body: method === "POST" ? JSON.stringify(request.body || {}) : undefined
  });
}

async function requireAdmin(request) {
  if (!request.headers.cookie) throw Object.assign(new Error("unauthorized"), { statusCode: 401 });
  if (request.method !== "GET" && !sameOrigin(request)) {
    throw Object.assign(new Error("forbidden"), { statusCode: 403 });
  }
  const upstream = await neonRequest(request, "get-session");
  if (upstream.status >= 500) throw Object.assign(new Error("login_unavailable"), { statusCode: 503 });
  const session = upstream.ok ? await upstream.json() : null;
  if (!session?.user?.id) throw Object.assign(new Error("unauthorized"), { statusCode: 401 });
  const { rows } = await database().query(
    `SELECT a.user_id,a.email FROM neon_auth."user" AS u
     JOIN sna.admin_users AS a ON lower(a.email) = lower(u.email)
     WHERE u.id::text = $1 AND u."emailVerified" AND a.active LIMIT 2`,
    [session.user.id]
  );
  if (rows.length !== 1) throw Object.assign(new Error("forbidden"), { statusCode: 403 });
  return { user: { id: rows[0].user_id, email: rows[0].email } };
}

module.exports = { requireAdmin, neonRequest, sameOrigin };
