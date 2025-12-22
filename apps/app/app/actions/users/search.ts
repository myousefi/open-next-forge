"use server";

import { auth } from "@repo/auth/server";
import { headers } from "next/headers";
import Fuse from "fuse.js";

type OrganizationMember = {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
};

type FullOrganization = {
  members?: OrganizationMember[];
};

const getName = (member: OrganizationMember): string | undefined =>
  member.user.name ?? member.user.email ?? undefined;

export const searchUsers = async (
  query: string
): Promise<
  | {
      data: string[];
    }
  | {
      error: unknown;
    }
> => {
  try {
    const requestHeaders = await headers();
    const session = await auth.api.getSession({
      headers: requestHeaders,
    });
    const orgId = session?.session?.activeOrganizationId;

    if (!orgId) {
      throw new Error("Not logged in");
    }

    const organization = (await auth.api.getFullOrganization({
      headers: requestHeaders,
      query: { organizationId: orgId },
    })) as FullOrganization | null;
    const members = organization?.members ?? [];

    const users = members.map((member) => ({
      id: member.user.id,
      name: getName(member) ?? member.user.email,
      imageUrl: member.user.image ?? undefined,
    }));

    const fuse = new Fuse(users, {
      keys: ["name"],
      minMatchCharLength: 1,
      threshold: 0.3,
    });

    const results = fuse.search(query);
    const data = results.map((result) => result.item.id);

    return { data };
  } catch (error) {
    return { error };
  }
};
