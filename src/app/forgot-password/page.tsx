"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button, Heading, Input, Label, Text } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

const forgotSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ForgotValues) {
    if (isSubmitting) return;

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`;
      await supabase.auth.resetPasswordForEmail(values.email, { redirectTo });
    } finally {
      // Never reveal whether an email address is registered
      setSubmitted(true);
    }
  }

  return (
    <AuthLayout
      brandHeadline="Reset your password securely."
      brandDescription="Enter your email address and we will send password reset instructions if an account matches."
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Heading as="h2" size="h1">
            Forgot password
          </Heading>
          <Text variant="muted" size="sm">
            We&apos;ll send a reset link if an account exists for that email.
          </Text>
        </div>

        {submitted ? (
          <div
            role="status"
            className="space-y-4 rounded-md border border-border bg-surface p-5"
          >
            <Text size="sm">
              If an account is associated with that email address, a password
              reset link has been sent. Please check your inbox.
            </Text>
            <Link
              href="/login"
              className="inline-block text-sm font-medium text-accent hover:underline"
            >
              Back to login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="forgot-email" required>
                Email
              </Label>
              <Input
                id="forgot-email"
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

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Sending..." : "Send reset link"}
            </Button>

            <div className="text-center">
              <Link
                href="/login"
                className="text-sm font-medium text-foreground-muted hover:text-foreground"
              >
                Back to login
              </Link>
            </div>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
