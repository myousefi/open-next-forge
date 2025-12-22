import "server-only";
import { auth } from "@repo/auth/server";
import { Svix } from "svix";
import { keys } from "../keys";

const svixToken = keys().SVIX_TOKEN;

const getSession = async (requestHeaders?: Headers) => {
  if (!requestHeaders) {
    return null;
  }

  return auth.api.getSession({
    headers: requestHeaders,
  });
};

export const send = async (
  eventType: string,
  payload: object,
  requestHeaders?: Headers,
) => {
  if (!svixToken) {
    throw new Error("SVIX_TOKEN is not set");
  }

  const svix = new Svix(svixToken);
  const session = await getSession(requestHeaders);
  const orgId = session?.session?.activeOrganizationId;

  if (!orgId) {
    return;
  }

  return svix.message.create(orgId, {
    eventType,
    payload: {
      eventType,
      ...payload,
    },
    application: {
      name: orgId,
      uid: orgId,
    },
  });
};

export const getAppPortal = async (requestHeaders?: Headers) => {
  if (!svixToken) {
    throw new Error("SVIX_TOKEN is not set");
  }

  const svix = new Svix(svixToken);
  const session = await getSession(requestHeaders);
  const orgId = session?.session?.activeOrganizationId;

  if (!orgId) {
    return;
  }

  return svix.authentication.appPortalAccess(orgId, {
    application: {
      name: orgId,
      uid: orgId,
    },
  });
};
