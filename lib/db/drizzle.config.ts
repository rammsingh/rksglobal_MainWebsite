import { defineConfig } from "drizzle-kit";

const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
const host = process.env.PGHOST;
const user = process.env.PGUSER;
const password = process.env.PGPASSWORD;
const database = process.env.PGDATABASE;

const dbCredentials = url
  ? { url }
  : host && user && password !== undefined && database
    ? {
        host,
        port: Number(process.env.PGPORT ?? "5432"),
        user,
        password,
        database,
      }
    : undefined;

if (!dbCredentials) {
  throw new Error(
    "Set DATABASE_URL (or PGHOST, PGUSER, PGPASSWORD, and PGDATABASE) before applying the database schema",
  );
}

export default defineConfig({
  schema: "./src/schema/index.ts",
  dialect: "postgresql",
  dbCredentials,
});
