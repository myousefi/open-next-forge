import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "./generated/client";

// Cache the Prisma client instance
let prismaClient: PrismaClient | null = null;

/**
 * Get the database client.
 * Uses Cloudflare D1 via the PrismaD1 adapter.
 */
export const getDatabase = () => {
  if (prismaClient) {
    return prismaClient;
  }

  const { env } = getCloudflareContext();
  const adapter = new PrismaD1(env.DB);
  prismaClient = new PrismaClient({ adapter });

  return prismaClient;
};

/**
 * Database client instance.
 * Uses a Proxy for backward compatibility with existing code that imports `database`.
 */
export const database = new Proxy({} as PrismaClient, {
  get(_, prop) {
    return getDatabase()[prop as keyof PrismaClient];
  },
});

// biome-ignore lint/performance/noBarrelFile: re-exporting
export * from "./generated/client";
