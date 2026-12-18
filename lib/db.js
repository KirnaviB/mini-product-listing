import { Pool } from "pg";

// Reuse a single connection pool across Next.js hot reloads in development
// so we do not exhaust PostgreSQL connection limits.
const globalForPg = globalThis;

function getPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local (see .env.example)."
    );
  }

  if (!globalForPg.__pgPool) {
    globalForPg.__pgPool = new Pool({
      connectionString,
      // Enable SSL in hosted environments when PGSSL=true is configured.
      ssl:
        process.env.PGSSL === "true" ? { rejectUnauthorized: false } : false,
    });
  }

  return globalForPg.__pgPool;
}

/**
 * Run a parameterized SQL query against PostgreSQL.
 * Always pass user values via `params` ($1, $2, ...) to prevent SQL injection.
 */
export async function query(text, params = []) {
  const pool = getPool();
  return pool.query(text, params);
}
