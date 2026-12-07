"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Text } from "@/components/ui";
import { useTheme } from "@/components/theme-provider";

/**
 * Interactive Cookie & Local Storage transparency panel.
 * Reflects only real storage keys and cookies actually used on pavandev.in.
 */
export function CookiePreferences() {
  const { theme, setTheme } = useTheme();
  const [clearedMessage, setClearedMessage] = useState<string | null>(null);

  function handleResetPreferences() {
    try {
      window.localStorage.removeItem("pavandev-theme");
      window.sessionStorage.removeItem("pavandev-contact-draft");
      setTheme("system");
      setClearedMessage(
        "Optional theme preference and any unsent contact draft have been cleared from your browser.",
      );
    } catch {
      setClearedMessage("Unable to access browser storage in this context.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Strictly Necessary</CardTitle>
              <Badge variant="accent">Always Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-foreground-muted">
            <p>
              Required for secure authentication sessions (Supabase{" "}
              <code className="font-mono text-foreground">sb-*-auth-token</code>
              ), bot protection (Cloudflare Turnstile), and temporary form
              draft recovery (<code className="font-mono text-foreground">pavandev-contact-draft</code>).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Functional Preference</CardTitle>
              <Badge variant="outline">Active: {theme}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-foreground-muted">
            <p>
              Stores your chosen Light/Dark/System theme locally under{" "}
              <code className="font-mono text-foreground">pavandev-theme</code>{" "}
              in <code className="font-mono text-foreground">localStorage</code>
              . Never sent to third-party advertisers.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Analytics &amp; Ads</CardTitle>
              <Badge variant="outline">None Used</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-foreground-muted">
            <p>
              pavandev.in does <strong>not</strong> load Google Analytics,
              advertising pixels, session replay, or cross-site tracking cookies.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface-subtle px-4 py-3">
        <Text size="sm" variant="muted">
          You can reset locally stored theme and contact draft preferences at any time.
        </Text>
        <Button variant="outline" size="sm" onClick={handleResetPreferences}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Local Preferences
        </Button>
      </div>

      {clearedMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-md border border-success/30 bg-surface-subtle px-3.5 py-2.5 text-xs text-foreground"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
          <span>{clearedMessage}</span>
        </div>
      )}
    </div>
  );
}
