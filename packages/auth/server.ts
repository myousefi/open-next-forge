import "server-only";

import * as schema from "@repo/database";
import { database } from "@repo/database";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { organization } from "better-auth/plugins";

export const auth = betterAuth({
  database: drizzleAdapter(database, {
    provider: "sqlite",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies(), organization()],
  // Enable logging for debugging
  logger: {
    disabled: false,
    level: "debug",
  },
  onAPIError: {
    onError: (error) => {
      console.error("[BetterAuth Error]", error);
    },
  },
});
