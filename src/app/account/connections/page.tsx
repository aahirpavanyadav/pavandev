"use client";

import { useEffect, useState } from "react";
import { AccountShell } from "@/components/account/account-shell";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

interface IdentityRecord {
  id: string;
  provider: string;
}

export default function AccountConnectionsPage() {
  const [identities, setIdentities] = useState<IdentityRecord[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUserIdentities().then(({ data }) => {
      if (data?.identities) {
        setIdentities(
          data.identities.map((item) => ({
            id: item.id,
            provider: item.provider,
          })),
        );
      }
    });
  }, []);

  async function handleConnect(provider: "google" | "github") {
    setError(null);
    setMessage(null);
    const supabase = createClient();
    const { error: linkErr } = await supabase.auth.linkIdentity({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/account/connections`,
      },
    });
    if (linkErr) {
      setError(linkErr.message);
    }
  }

  async function handleDisconnect(provider: "google" | "github") {
    setError(null);
    setMessage(null);

    if (identities.length <= 1) {
      setError(
        "Cannot disconnect your only sign-in method. Add another method first.",
      );
      return;
    }

    const supabase = createClient();
    const { data } = await supabase.auth.getUserIdentities();
    const target = data?.identities?.find((i) => i.provider === provider);
    if (!target) return;

    const { error: unlinkErr } = await supabase.auth.unlinkIdentity(target);
    if (unlinkErr) {
      setError(unlinkErr.message);
      return;
    }

    setIdentities((prev) => prev.filter((item) => item.provider !== provider));
    setMessage(`Disconnected ${provider}.`);
  }

  const connectedProviders = new Set(identities.map((i) => i.provider));

  return (
    <AccountShell title="Connected Accounts">
      <div className="space-y-4">
        {error && (
          <div
            role="alert"
            className="rounded-md border border-destructive/40 bg-surface-subtle px-3 py-2.5 text-sm text-destructive"
          >
            {error}
          </div>
        )}
        {message && (
          <div
            role="status"
            className="rounded-md border border-border bg-surface-subtle px-3 py-2.5 text-sm text-foreground"
          >
            {message}
          </div>
        )}

        {(["google", "github"] as const).map((provider) => {
          const connected = connectedProviders.has(provider);
          return (
            <Card key={provider}>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="capitalize">{provider}</CardTitle>
                      <Badge variant={connected ? "accent" : "outline"}>
                        {connected ? "Connected" : "Not connected"}
                      </Badge>
                    </div>
                    <CardDescription>
                      Sign in with your {provider} account.
                    </CardDescription>
                  </div>

                  {connected ? (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={identities.length <= 1}
                      onClick={() => handleDisconnect(provider)}
                    >
                      Disconnect
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleConnect(provider)}
                    >
                      Connect
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="hidden" />
            </Card>
          );
        })}
      </div>
    </AccountShell>
  );
}
