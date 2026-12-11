const { Pool } = require("pg");

let pool;
function database() {
  if (!process.env.DATABASE_URL) {
    throw Object.assign(new Error("database_not_configured"), { statusCode: 503 });
  }
  if (!pool) {
    const url = new URL(process.env.DATABASE_URL);
    url.searchParams.set("sslmode", "verify-full");
    pool = new Pool({ connectionString: url.href, max: 3, connectionTimeoutMillis: 10000, statement_timeout: 15000 });
  }
  return pool;
}

async function transaction(work) {
  const client = await database().connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

function authBaseUrl() {
  const url = process.env.NEON_AUTH_BASE_URL;
  if (!url) throw Object.assign(new Error("auth_not_configured"), { statusCode: 503 });
  return url.replace(/\/$/, "");
}

module.exports = { database, transaction, authBaseUrl };
