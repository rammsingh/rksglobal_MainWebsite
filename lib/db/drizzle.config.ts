import { defineConfig } from "drizzle-kit";
import path from "path";

const host = process.env.MYSQL_HOST;
const user = process.env.MYSQL_USER;
const password = process.env.MYSQL_PASSWORD;
const database = process.env.MYSQL_DATABASE;
const url = process.env.MYSQL_URL;

const dbCredentials =
  host && user && password && database
    ? {
        host,
        port: Number(process.env.MYSQL_PORT ?? "3306"),
        user,
        password,
        database,
      }
    : url
      ? { url }
      : undefined;

if (!dbCredentials) {
  throw new Error(
    "Set MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE before applying the database schema",
  );
}

export default defineConfig({
  schema: path.join(__dirname, "./src/schema/index.ts"),
  dialect: "mysql",
  dbCredentials,
});
