import { createEnv } from "@t3-oss/env-nextjs";

/**
 * Database environment keys.
 *
 * Note: With Cloudflare D1, the database connection is handled via
 * bindings (getCloudflareContext().env.DB), not environment variables.
 * This file is kept for compatibility with the env validation system.
 */
export const keys = () =>
  createEnv({
    server: {},
    runtimeEnv: {},
  });
