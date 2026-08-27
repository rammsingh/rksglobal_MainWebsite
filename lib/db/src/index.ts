import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

let pool: mysql.Pool | undefined;
let database: MySql2Database<typeof schema> | undefined;

export function getDb(): MySql2Database<typeof schema> {
  if (database) return database;

  const connectionString = process.env.MYSQL_URL;
  if (!connectionString) {
    throw new Error(
      "MYSQL_URL must be set before inquiry submissions can be stored.",
    );
  }

  pool = mysql.createPool({
    uri: connectionString,
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
  });
  database = drizzle(pool, { schema, mode: "default" });
  return database;
}

export async function closeDb(): Promise<void> {
  if (!pool) return;
  await pool.end();
  pool = undefined;
  database = undefined;
}

export * from "./schema";
