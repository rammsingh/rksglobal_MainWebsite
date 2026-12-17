import { sql } from "drizzle-orm";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool, type PoolConfig } from "pg";
import * as schema from "./schema";

let pool: Pool | undefined;
let database: NodePgDatabase<typeof schema> | undefined;

function getSslConfig(): PoolConfig["ssl"] {
  const sslMode = (process.env.PGSSLMODE ?? "").toLowerCase();
  const databaseSsl = (process.env.DATABASE_SSL ?? "").toLowerCase();

  if (sslMode === "disable" || databaseSsl === "false") {
    return false;
  }
  if (sslMode === "verify-full" || sslMode === "verify-ca") {
    return { rejectUnauthorized: true };
  }
  if (sslMode === "require" || databaseSsl === "true") {
    return { rejectUnauthorized: false };
  }
  return undefined;
}

function getPoolConfig(): PoolConfig {
  const ssl = getSslConfig();
  const baseConfig: PoolConfig = {
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ...(ssl !== undefined ? { ssl } : {}),
  };

  const connectionString =
    process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (connectionString) {
    return {
      ...baseConfig,
      connectionString,
    };
  }

  const host = process.env.PGHOST;
  const user = process.env.PGUSER;
  const password = process.env.PGPASSWORD;
  const databaseName = process.env.PGDATABASE;

  if (host && user && password !== undefined && databaseName) {
    const port = Number(process.env.PGPORT ?? "5432");
    if (!Number.isInteger(port) || port <= 0) {
      throw new Error("PGPORT must be a valid positive integer.");
    }

    return {
      ...baseConfig,
      host,
      port,
      user,
      password,
      database: databaseName,
    };
  }

  throw new Error(
    "Set DATABASE_URL (or PGHOST, PGUSER, PGPASSWORD, and PGDATABASE) before inquiry submissions can be stored.",
  );
}

export function getDb(): NodePgDatabase<typeof schema> {
  if (database) return database;

  pool = new Pool(getPoolConfig());
  pool.on("error", (err) => {
    console.error("[db] Idle PostgreSQL client error:", err.message);
  });
  database = drizzle(pool, { schema });
  return database;
}

export async function checkDbConnection(): Promise<void> {
  const db = getDb();
  await db.execute(sql`SELECT 1`);
}

export async function closeDb(): Promise<void> {
  if (!pool) return;
  await pool.end();
  pool = undefined;
  database = undefined;
}

export * from "./schema";
