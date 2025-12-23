// CLI-only config for better-auth schema generation
// This file is only used by `npx @better-auth/cli generate`

import { DatabaseSync } from "node:sqlite";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { organization } from "better-auth/plugins";
import { drizzle } from "drizzle-orm/better-sqlite3";

// Create a minimal in-memory database for CLI schema generation
const sqlite = new DatabaseSync(":memory:");
const db = drizzle({ client: sqlite as any });

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),
  plugins: [organization()],
});
