"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/auth-layout";
import { PasswordInput } from "@/components/auth/password-input";
import { SocialLoginButtons } from "@/components/auth/social-login-buttons";
import { FormPrivacyDisclosure } from "@/components/compliance/form-privacy-disclosure";
import { Button, Divider, Heading, Input, Label, Text } from "@/components/ui";
import { sanitizeNextPath } from "@/lib/auth-redirect";
import { createClient } from "@/lib/supabase/client";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeNextPath(searchParams.get("next"));
  const urlError = searchParams.get("error");
  const [authError, setAuthError] = useState<string | null>(urlError);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  async function onSubmit(values: LoginFormValues) {
    if (isSubmitting) return;
    setAuthError(null);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        setAuthError("Invalid email or password.");
        return;
      }

      if (data.user && !data.user.email_confirmed_at) {
        router.push(
          `/verify-email?email=${encodeURIComponent(values.email)}&next=${encodeURIComponent(nextPath)}`,
        );
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      setAuthError("Unable to sign in right now. Please try again.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Heading as="h2" size="h1">
          Welcome back
        </Heading>
        <Text variant="muted" size="sm">
          Sign in to your PavanDev account to continue.
        </Text>
      </div>

      <SocialLoginButtons nextPath={nextPath} mode="login" onError={setAuthError} />

      <div className="relative flex items-center gap-3">
        <Divider />
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
          Or continue with email
        </span>
        <Divider />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-email" required>
            Email
          </Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password" required>
              Password
            </Label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-accent hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder="Enter your password"
            error={Boolean(errors.password)}
            {...register("password")}
          />
          {errors.password && (
            <p role="alert" className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm text-foreground-muted">
          <input
            type="checkbox"
            className="h-4 w-4 rounded-sm border border-border accent-accent"
            {...register("rememberMe")}
          />
          <span>Remember me</span>
        </label>

        {authError && (
          <div
            role="alert"
            className="rounded-md border border-destructive/40 bg-surface-subtle px-3 py-2.5 text-sm text-destructive"
          >
            {authError}
          </div>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <FormPrivacyDisclosure
        purpose="Signing in creates a strictly necessary session cookie to authenticate your account."
        dataCollected="Email/OAuth identity and session token."
        retention="Session lasts until sign-out or expiry."
        compact
      />

      <Text variant="muted" size="sm" className="text-center">
        Don&apos;t have an account?{" "}
        <Link
          href={`/register?next=${encodeURIComponent(nextPath)}`}
          className="font-medium text-accent hover:underline"
        >
          Create account
        </Link>
      </Text>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthLayout
      brandHeadline="One account. Your PavanDev workspace."
      brandDescription="Sign in to send verified project inquiries, manage your profile, and keep track of your connected accounts."
    >
      <Suspense fallback={<div className="h-96" />}>
        <LoginFormContent />
      </Suspense>
    </AuthLayout>
  );
}
