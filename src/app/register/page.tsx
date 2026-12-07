"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/auth-layout";
import {
  getPasswordStrength,
  PasswordInput,
} from "@/components/auth/password-input";
import { SocialLoginButtons } from "@/components/auth/social-login-buttons";
import { ConsentCheckbox } from "@/components/compliance/consent-checkbox";
import { FormPrivacyDisclosure } from "@/components/compliance/form-privacy-disclosure";
import { Button, Divider, Heading, Input, Label, Text } from "@/components/ui";
import { sanitizeNextPath } from "@/lib/auth-redirect";
import { createClient } from "@/lib/supabase/client";

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name must be at least 2 characters."),
    email: z.string().trim().email("Please enter a valid email address."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Za-z]/, "Password must include at least one letter.")
      .regex(/\d/, "Password must include at least one number."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "You must accept the Terms and Privacy notice.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeNextPath(searchParams.get("next"));
  const [authError, setAuthError] = useState<string | null>(null);
  const [passwordValue, setPasswordValue] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const strength = getPasswordStrength(passwordValue);

  async function onSubmit(values: RegisterFormValues) {
    if (isSubmitting) return;
    setAuthError(null);

    try {
      const supabase = createClient();
      const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;

      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          emailRedirectTo,
          data: {
            full_name: values.fullName,
          },
        },
      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      if (data.session && data.user?.email_confirmed_at) {
        await fetch("/api/privacy/consent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            purpose: "account_essential",
            granted: true,
            source: "register",
          }),
        }).catch(() => {});
        router.push(nextPath);
        router.refresh();
        return;
      }

      router.push(
        `/verify-email?email=${encodeURIComponent(values.email)}&next=${encodeURIComponent(nextPath)}`,
      );
    } catch {
      setAuthError("Unable to create your account right now. Please try again.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Heading as="h2" size="h1">
          Create your account
        </Heading>
        <Text variant="muted" size="sm">
          Register to send verified inquiries and manage your PavanDev profile.
        </Text>
      </div>

      <SocialLoginButtons
        nextPath={nextPath}
        mode="register"
        onError={setAuthError}
      />

      <div className="relative flex items-center gap-3">
        <Divider />
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-foreground-subtle">
          Or register with email
        </span>
        <Divider />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="register-name" required>
            Full name
          </Label>
          <Input
            id="register-name"
            autoComplete="name"
            placeholder="Your full name"
            error={Boolean(errors.fullName)}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p role="alert" className="text-xs text-destructive">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="register-email" required>
            Email
          </Label>
          <Input
            id="register-email"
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
          <Label htmlFor="register-password" required>
            Password
          </Label>
          <PasswordInput
            id="register-password"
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
          <Label htmlFor="register-confirm" required>
            Confirm password
          </Label>
          <PasswordInput
            id="register-confirm"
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

        <FormPrivacyDisclosure
          purpose="Your name and email are processed to create and verify your PavanDev account."
          dataCollected="Full name, email address, and encrypted credentials."
          retention="Retained while your account is active or until you request deletion."
          compact
        />

        <ConsentCheckbox
          id="register-accept-terms"
          error={errors.acceptTerms?.message}
          label={
            <>
              I agree to the{" "}
              <Link href="/terms" className="font-medium text-accent hover:underline">
                Terms of Use
              </Link>{" "}
              and consent to data processing under the{" "}
              <Link href="/privacy" className="font-medium text-accent hover:underline">
                Privacy Policy
              </Link>
              .
            </>
          }
          {...register("acceptTerms")}
        />

        {authError && (
          <div
            role="alert"
            className="rounded-md border border-destructive/40 bg-surface-subtle px-3 py-2.5 text-sm text-destructive"
          >
            {authError}
          </div>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <Text variant="muted" size="sm" className="text-center">
        Already have an account?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(nextPath)}`}
          className="font-medium text-accent hover:underline"
        >
          Sign in
        </Link>
      </Text>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <AuthLayout
      brandHeadline="Build your presence with one account."
      brandDescription="Create a verified account to submit contact inquiries, track your messages, and manage your security preferences."
    >
      <Suspense fallback={<div className="h-96" />}>
        <RegisterFormContent />
      </Suspense>
    </AuthLayout>
  );
}
