"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MailCheck } from "lucide-react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button, ButtonLink, Heading, Text } from "@/components/ui";
import { sanitizeNextPath } from "@/lib/auth-redirect";
import { createClient } from "@/lib/supabase/client";

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  const visible = local.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(2, local.length - 2))}@${domain}`;
}

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const nextPath = sanitizeNextPath(searchParams.get("next"));
  const [cooldown, setCooldown] = useState(0);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function handleResend() {
    if (!email || cooldown > 0) return;
    setMessage(null);

    const supabase = createClient();
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      setMessage("Unable to resend verification email right now.");
      return;
    }

    setMessage("Verification email resent. Please check your inbox.");
    setCooldown(60);
  }

  return (
    <div className="space-y-6">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-border bg-surface">
        <MailCheck className="h-5 w-5 text-accent" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <Heading as="h2" size="h1">
          Verify your email
        </Heading>
        <Text variant="muted" size="sm">
          {email
            ? `We sent a verification link to ${maskEmail(email)}. Open the link to activate your account.`
            : "Check your inbox and open the verification link to activate your account."}
        </Text>
      </div>

      {message && (
        <div
          role="status"
          className="rounded-md border border-border bg-surface-subtle px-3 py-2.5 text-sm text-foreground"
        >
          {message}
        </div>
      )}

      <div className="space-y-3">
        {email && (
          <Button
            type="button"
            variant="outline"
            disabled={cooldown > 0}
            onClick={handleResend}
            className="w-full"
          >
            {cooldown > 0
              ? `Resend available in ${cooldown}s`
              : "Resend verification email"}
          </Button>
        )}

        <ButtonLink href="/login" variant="primary" className="w-full">
          Return to Sign in
        </ButtonLink>

        <div className="text-center">
          <Link
            href="/register"
            className="text-xs font-medium text-foreground-muted hover:text-foreground"
          >
            Use a different email address
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthLayout
      brandHeadline="One step left to verify."
      brandDescription="Email verification protects your account and ensures verified contact submissions."
    >
      <Suspense fallback={<div className="h-64" />}>
        <VerifyEmailContent />
      </Suspense>
    </AuthLayout>
  );
}
