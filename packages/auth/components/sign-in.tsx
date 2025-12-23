"use client";

import { Button } from "@repo/design-system/components/ui/button";
import { Input } from "@repo/design-system/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient, signIn } from "../client";

export const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
          const result = await signIn.email({ email, password });
          const errorMessage = (result as any)?.error?.message;
          if (errorMessage) {
            setError(errorMessage);
            return;
          }

          const listResult = await authClient.$fetch("/organization/list", {
            method: "GET",
          });
          const organizations =
            (listResult as any)?.data ?? (listResult as any)?.organizations ?? listResult;

          if (Array.isArray(organizations) && organizations.length === 0) {
            router.replace("/");
            return;
          }

          router.replace("/");
        } finally {
          setPending(false);
        }
      }}
    >
      <Input
        autoComplete="email"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        type="email"
        value={email}
      />
      <Input
        autoComplete="current-password"
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
        type="password"
        value={password}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button disabled={pending} type="submit">
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
};
