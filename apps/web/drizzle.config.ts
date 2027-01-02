import { loadEnvConfig } from "@next/env"
import { defineConfig } from "drizzle-kit"

// Load .env the same way Next.js does.
loadEnvConfig(process.cwd())

export default defineConfig({
  schema: "./db/schema/index.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  casing: "snake_case",
  dbCredentials: {
    // Unset is fine for `db:generate`, which does not connect.
    url: process.env.DATABASE_URL ?? "",
  },
})
