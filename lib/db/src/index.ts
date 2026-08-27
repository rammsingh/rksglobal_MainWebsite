import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

let pool: mysql.Pool | undefined;
let database: MySql2Database<typeof schema> | undefined;

function getPoolOptions(): mysql.PoolOptions {
  const host = process.env.MYSQL_HOST;
  const user = process.env.MYSQL_USER;
  const password = process.env.MYSQL_PASSWORD;
  const databaseName = process.env.MYSQL_DATABASE;

  if (host && user && password && databaseName) {
    const port = Number(process.env.MYSQL_PORT ?? "3306");
    if (!Number.isInteger(port) || port <= 0) {
      throw new Error("MYSQL_PORT must be a valid positive integer.");
    }

    return {
      host,
      port,
      user,
      password,
      database: databaseName,
      connectionLimit: 10,
      waitForConnections: true,
      queueLimit: 0,
    };
  }

  const connectionString = process.env.MYSQL_URL;
  if (connectionString) {
    return {
      uri: connectionString,
      connectionLimit: 10,
      waitForConnections: true,
      queueLimit: 0,
    };
  }

  throw new Error(
    "Set MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE before inquiry submissions can be stored.",
  );
}

export function getDb(): MySql2Database<typeof schema> {
  if (database) return database;

  pool = mysql.createPool(getPoolOptions());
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
