"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { GitHubIcon } from "@/components/ui/icons";
import { createClient } from "@/lib/supabase/client";

export interface SocialLoginButtonsProps {
  nextPath: string;
  mode?: "login" | "register";
  onError?: (message: string) => void;
}

/**
 * OAuth sign-in / sign-up buttons for Google and GitHub via Supabase PKCE flow.
 */
export function SocialLoginButtons({
  nextPath,
  mode = "login",
  onError,
}: SocialLoginButtonsProps) {
  const [loadingProvider, setLoadingProvider] = useState<
    "google" | "github" | null
  >(null);

  async function handleOAuth(provider: "google" | "github") {
    if (loadingProvider) return;
    setLoadingProvider(provider);

    try {
      const supabase = createClient();
      const origin = window.location.origin;
      const redirectTo = `${origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo },
      });

      if (error) {
        onError?.(error.message);
        setLoadingProvider(null);
      }
    } catch {
      onError?.("Unable to start OAuth sign-in. Please try again.");
      setLoadingProvider(null);
    }
  }

  const labelPrefix = mode === "register" ? "Sign up with" : "Continue with";

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Button
        type="button"
        variant="outline"
        disabled={Boolean(loadingProvider)}
        onClick={() => handleOAuth("google")}
        className="w-full"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
          />
        </svg>
        {loadingProvider === "google" ? "Redirecting..." : `${labelPrefix} Google`}
      </Button>

      <Button
        type="button"
        variant="outline"
        disabled={Boolean(loadingProvider)}
        onClick={() => handleOAuth("github")}
        className="w-full"
      >
        <GitHubIcon className="h-4 w-4" />
        {loadingProvider === "github" ? "Redirecting..." : `${labelPrefix} GitHub`}
      </Button>
    </div>
  );
}
