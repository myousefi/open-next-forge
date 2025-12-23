"use client";

import { Button } from "@repo/design-system/components/ui/button";
import { Input } from "@repo/design-system/components/ui/input";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient, signUp } from "../client";

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const router = useRouter();

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError(null);

        try {
          const result = await signUp.email({ email, password, name });
          const errorMessage = (result as any)?.error?.message;
          if (errorMessage) {
            setError(errorMessage);
            return;
          }

          const seed = slugify(name || email.split("@")[0] || "user") || "user";
          const suffix = Date.now().toString(36).slice(-4);
          const slug = `${seed}-${suffix}`;
          const orgName = name ? `${name}'s workspace` : "Personal workspace";

          const orgResult = await authClient.$fetch("/organization/create", {
            method: "POST",
            body: { name: orgName, slug },
          });
          const orgErrorMessage = (orgResult as any)?.error?.message;
          if (orgErrorMessage) {
            setError(orgErrorMessage);
            return;
          }

          router.replace("/");
        } finally {
          setPending(false);
        }
      }}
    >
      <Input
        autoComplete="name"
        onChange={(event) => setName(event.target.value)}
        placeholder="Name"
        type="text"
        value={name}
      />
      <Input
        autoComplete="email"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        type="email"
        value={email}
      />
      <Input
        autoComplete="new-password"
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
        type="password"
        value={password}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button disabled={pending} type="submit">
        {pending ? "Signing up..." : "Sign up"}
      </Button>
    </form>
  );
};
