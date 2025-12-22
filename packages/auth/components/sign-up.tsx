"use client";

import { Button } from "@repo/design-system/components/ui/button";
import { Input } from "@repo/design-system/components/ui/input";
import { useState } from "react";
import { signUp } from "../client";

export const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        await signUp.email({ email, password, name });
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
      <Button type="submit">Sign up</Button>
    </form>
  );
};
