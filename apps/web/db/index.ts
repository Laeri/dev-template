import "server-only"

import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import { env } from "@/lib/env"

import * as schema from "./schema"

// Reuse the connection across hot reloads in development.
declare global {
  var dbClient: ReturnType<typeof postgres> | undefined
}
const client = globalThis.dbClient ?? postgres(env.DATABASE_URL)
if (env.NODE_ENV !== "production") globalThis.dbClient = client

export const db = drizzle(client, { schema, casing: "snake_case" })
export type Database = typeof db

export { schema }
