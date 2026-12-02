import { defineConfig } from "drizzle-kit";
import { config } from "./apps/api/src/config.js";

export default defineConfig({
  dialect: "mysql",
  schema: "./apps/api/src/database/schema.js",
  out: "./apps/api/drizzle",
  dbCredentials: {
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.name,
  },
  verbose: true,
});
