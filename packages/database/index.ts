import "server-only";

import type { D1Database } from "@cloudflare/workers-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { type DrizzleD1Database, drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

// Cache the Drizzle client instance
let drizzleClient: DrizzleD1Database<typeof schema> | null = null;

/**
 * Get the database client.
 * Uses Cloudflare D1 via Drizzle ORM.
 */
export const getDatabase = () => {
  if (drizzleClient) {
    return drizzleClient;
  }

  const { env } = getCloudflareContext();
  const db = (env as { DB?: D1Database }).DB;

  if (!db) {
    throw new Error("Missing Cloudflare D1 binding: DB");
  }

  drizzleClient = drizzle(db, { schema });

  return drizzleClient;
};

/**
 * Database client instance.
 * Uses a Proxy for backward compatibility with existing code that imports `database`.
 */
export const database = new Proxy({} as DrizzleD1Database<typeof schema>, {
  get(_, prop) {
    return getDatabase()[prop as keyof DrizzleD1Database<typeof schema>];
  },
});

export * from "./schema";
