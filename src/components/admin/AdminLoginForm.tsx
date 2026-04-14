"use client";

import type { FormEvent } from "react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from "@/lib/constants/app";
import { loginAdmin } from "@/lib/actions/admin.actions";

export function AdminLoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_ADMIN_EMAIL);
  const [password, setPassword] = useState(DEMO_ADMIN_PASSWORD);
  const [pending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    startTransition(async () => {
      const result = await loginAdmin({ email, password });

      if (!result.ok) {
        toast.error(result.error ?? "Login failed.");
        return;
      }

      toast.success("Welcome back.");
      router.push(redirectTo);
      router.refresh();
    });
  };

  return (
    <Card className="w-full max-w-xl rounded-[40px] p-8 sm:p-10">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Admin Portal</p>
      <h1 className="display-title mt-4 text-5xl text-[var(--color-text)]">Sign in to VenueOS</h1>
      <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">
        Use Supabase admin credentials when environment keys are configured. In local demo mode, the form is
        prefilled with the sample admin account.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Input label="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    </Card>
  );
}
