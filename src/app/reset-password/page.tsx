"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/auth-layout";
import {
  getPasswordStrength,
  PasswordInput,
} from "@/components/auth/password-input";
import { Button, Heading, Label, Text } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

const resetSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Za-z]/, "Password must include at least one letter.")
      .regex(/\d/, "Password must include at least one number."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type ResetValues = z.infer<typeof resetSchema>;

export default function ResetPasswordPage() {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [passwordValue, setPasswordValue] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const strength = getPasswordStrength(passwordValue);

  async function onSubmit(values: ResetValues) {
    if (isSubmitting) return;
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: values.password,
      });

      if (error) {
        setErrorMsg(
          "Unable to reset password. Your reset link may have expired.",
        );
        return;
      }

      setSuccess(true);
    } catch {
      setErrorMsg("Unable to update password right now. Please try again.");
    }
  }

  return (
    <AuthLayout
      brandHeadline="Choose a new password."
      brandDescription="Set a strong password for your PavanDev account."
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Heading as="h2" size="h1">
            Reset password
          </Heading>
          <Text variant="muted" size="sm">
            Enter and confirm your new password below.
          </Text>
        </div>

        {success ? (
          <div
            role="status"
            className="space-y-4 rounded-md border border-border bg-surface p-5"
          >
            <Text size="sm">Your password has been updated successfully.</Text>
            <Link
              href="/login"
              className="inline-block text-sm font-medium text-accent hover:underline"
            >
              Return to login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="reset-password" required>
                New password
              </Label>
              <PasswordInput
                id="reset-password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                error={Boolean(errors.password)}
                {...register("password", {
                  onChange: (e) => setPasswordValue(e.target.value),
                })}
              />
              {passwordValue && (
                <div className="flex items-center justify-between text-xs text-foreground-subtle">
                  <span>Password strength</span>
                  <span className="font-mono">{strength.label}</span>
                </div>
              )}
              {errors.password && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reset-confirm" required>
                Confirm password
              </Label>
              <PasswordInput
                id="reset-confirm"
                autoComplete="new-password"
                placeholder="Re-enter password"
                error={Boolean(errors.confirmPassword)}
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-md border border-destructive/40 bg-surface-subtle px-3 py-2.5 text-sm text-destructive"
              >
                {errorMsg}
              </div>
            )}

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Saving..." : "Save password"}
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
