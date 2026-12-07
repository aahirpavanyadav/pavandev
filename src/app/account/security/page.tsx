"use client";

import { useState } from "react";
import { AccountShell } from "@/components/account/account-shell";
import { PasswordInput } from "@/components/auth/password-input";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Label,
  Text,
} from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

export default function AccountSecurityPage() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    const { error: updateErr } = await supabase.auth.updateUser({
      password: newPassword,
    });
    setSaving(false);

    if (updateErr) {
      setError(updateErr.message);
      return;
    }

    setNewPassword("");
    setConfirmPassword("");
    setMessage("Password updated successfully.");
  }

  async function handleSignOutOthers() {
    setMessage(null);
    setError(null);
    const supabase = createClient();
    const { error: signOutErr } = await supabase.auth.signOut({
      scope: "others",
    });

    if (signOutErr) {
      setError("Unable to sign out other sessions.");
      return;
    }
    setMessage("Signed out of all other active sessions.");
  }

  return (
    <AccountShell title="Security">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>
              Update the password associated with your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="sec-new-password" required>
                  New password
                </Label>
                <PasswordInput
                  id="sec-new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 8 characters"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sec-confirm-password" required>
                  Confirm password
                </Label>
                <PasswordInput
                  id="sec-confirm-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              {message && (
                <p role="status" className="text-sm text-success">
                  {message}
                </p>
              )}

              <Button type="submit" disabled={saving}>
                {saving ? "Updating..." : "Update password"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Sessions</CardTitle>
            <CardDescription>
              Revoke access on all devices except this browser.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={handleSignOutOthers}>
              Log out other sessions
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Deletion</CardTitle>
            <CardDescription>
              To permanently delete your account and associated submissions,
              contact{" "}
              <a
                href="mailto:aahirpavanyadav@gmail.com"
                className="text-accent hover:underline"
              >
                aahirpavanyadav@gmail.com
              </a>
              .
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Text size="sm" variant="subtle">
              Self-service deletion requires a dedicated server-side admin
              service role workflow.
            </Text>
          </CardContent>
        </Card>
      </div>
    </AccountShell>
  );
}
