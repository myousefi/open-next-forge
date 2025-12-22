import { log } from "@repo/observability/log";
import { NextResponse } from "next/server";

export const POST = async () => {
  log.warn("Auth webhook endpoint is deprecated after Better Auth migration.");

  return NextResponse.json(
    {
      message:
        "Clerk auth webhooks are no longer supported. Use Better Auth hooks instead.",
      ok: false,
    },
    { status: 410 }
  );
};
