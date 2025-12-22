"use server";

import { auth } from "@repo/auth/server";
import { headers } from "next/headers";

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

const colors = [
  "var(--color-red-500)",
  "var(--color-orange-500)",
  "var(--color-amber-500)",
  "var(--color-yellow-500)",
  "var(--color-lime-500)",
  "var(--color-green-500)",
  "var(--color-emerald-500)",
  "var(--color-teal-500)",
  "var(--color-cyan-500)",
  "var(--color-sky-500)",
  "var(--color-blue-500)",
  "var(--color-indigo-500)",
  "var(--color-violet-500)",
  "var(--color-purple-500)",
  "var(--color-fuchsia-500)",
  "var(--color-pink-500)",
  "var(--color-rose-500)",
];

export const getUsers = async (
  userIds: string[]
): Promise<
  | {
      data: Liveblocks["UserMeta"]["info"][];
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

    const data: Liveblocks["UserMeta"]["info"][] = members
      .filter(
        (member) => member.user?.id && userIds.includes(member.user.id)
      )
      .map((member) => ({
        name: getName(member) ?? "Unknown user",
        picture: member.user.image ?? "",
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

    return { data };
  } catch (error) {
    return { error };
  }
};
