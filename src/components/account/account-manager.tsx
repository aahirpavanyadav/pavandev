"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Trash2, Upload } from "lucide-react";
import { PasswordInput } from "@/components/auth/password-input";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Text,
} from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export interface AccountManagerProps {
  userId: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  initialFullName: string;
  initialAvatarUrl: string | null;
  providers: string[];
}

function getInitials(name: string, email: string): string {
  const source = name.trim() || email;
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

/**
 * Unified responsive My Account management view (Profile, Security, Details).
 */
export function AccountManager({
  userId,
  email,
  emailVerified,
  createdAt,
  initialFullName,
  initialAvatarUrl,
  providers,
}: AccountManagerProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [displayName, setDisplayName] = useState(initialFullName);
  const [savedAvatarUrl, setSavedAvatarUrl] = useState<string | null>(
    initialAvatarUrl,
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialAvatarUrl);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [securityMessage, setSecurityMessage] = useState<string | null>(null);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const hasEmailProvider =
    providers.length === 0 || providers.includes("email");

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    setProfileError(null);
    setProfileMessage(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setProfileError("Please select a JPEG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setProfileError("Profile picture must be 2 MB or smaller.");
      event.target.value = "";
      return;
    }

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setRemoveAvatar(false);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleRemovePicture() {
    setProfileError(null);
    setProfileMessage(null);
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setRemoveAvatar(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSaveProfile(event: React.FormEvent) {
    event.preventDefault();
    if (savingProfile) return;
    setProfileError(null);
    setProfileMessage(null);

    const trimmedName = displayName.trim();
    if (trimmedName.length < 2) {
      setProfileError("Display name must be at least 2 characters.");
      return;
    }

    setSavingProfile(true);
    try {
      const supabase = createClient();
      let nextAvatarUrl = savedAvatarUrl;

      if (removeAvatar) {
        const { data: existingFiles } = await supabase.storage
          .from("avatars")
          .list(userId);
        if (existingFiles && existingFiles.length > 0) {
          await supabase.storage
            .from("avatars")
            .remove(existingFiles.map((f) => `${userId}/${f.name}`));
        }
        nextAvatarUrl = null;
      } else if (selectedFile) {
        const ext =
          selectedFile.type === "image/png"
            ? "png"
            : selectedFile.type === "image/webp"
              ? "webp"
              : "jpg";
        const filePath = `${userId}/avatar.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(filePath, selectedFile, {
            upsert: true,
            contentType: selectedFile.type,
            cacheControl: "3600",
          });

        if (uploadError) {
          setProfileError("Unable to upload profile picture.");
          setSavingProfile(false);
          return;
        }

        const { data: pub } = supabase.storage
          .from("avatars")
          .getPublicUrl(filePath);

        nextAvatarUrl = `${pub.publicUrl}?t=${Date.now()}`;
      }

      const { error: updateErr } = await supabase
        .from("profiles")
        .update({
          full_name: trimmedName,
          avatar_url: nextAvatarUrl,
        })
        .eq("id", userId);

      if (updateErr) {
        setProfileError("Unable to save profile changes.");
        setSavingProfile(false);
        return;
      }

      await supabase.auth.updateUser({
        data: { full_name: trimmedName, avatar_url: nextAvatarUrl },
      });

      setSavedAvatarUrl(nextAvatarUrl);
      setPreviewUrl(nextAvatarUrl);
      setSelectedFile(null);
      setRemoveAvatar(false);
      setProfileMessage("Profile updated successfully.");
      router.refresh();
    } catch {
      setProfileError("Something went wrong while saving your profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordChange(event: React.FormEvent) {
    event.preventDefault();
    if (savingPassword) return;
    setSecurityError(null);
    setSecurityMessage(null);

    if (newPassword.length < 8) {
      setSecurityError("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityError("Passwords do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setSecurityError(error.message);
        return;
      }

      setNewPassword("");
      setConfirmPassword("");
      setSecurityMessage("Password updated successfully.");
    } catch {
      setSecurityError("Unable to update password right now.");
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleSendPasswordReset() {
    setSecurityError(null);
    setSecurityMessage(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      if (error) {
        setSecurityError("Unable to send password reset email right now.");
        return;
      }
      setSecurityMessage("Password reset link sent to your email address.");
    } catch {
      setSecurityError("Unable to send password reset email right now.");
    }
  }

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    setSecurityError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) {
        setSecurityError("Unable to sign out right now. Please try again.");
        setSigningOut(false);
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setSecurityError("Unable to sign out right now. Please try again.");
      setSigningOut(false);
    }
  }

  const initials = getInitials(displayName, email);

  return (
    <div className="space-y-6">
      {/* A. Profile Information */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>
            Update your display name and profile picture.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-subtle font-mono text-base font-semibold text-foreground">
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt={displayName || "Profile picture"}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>{initials}</span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                  id="account-avatar-upload"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  {previewUrl ? "Change picture" : "Upload picture"}
                </Button>
                {previewUrl && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleRemovePicture}
                    className="text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                  </Button>
                )}
              </div>
            </div>

            <Text size="sm" variant="subtle">
              JPEG, PNG, or WebP up to 2 MB.
            </Text>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="account-display-name" required>
                  Display name
                </Label>
                <Input
                  id="account-display-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your display name"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="account-email">Email address</Label>
                <Input id="account-email" value={email} disabled />
              </div>
            </div>

            {profileError && (
              <p role="alert" className="text-sm text-destructive">
                {profileError}
              </p>
            )}
            {profileMessage && (
              <p role="status" className="text-sm text-success">
                {profileMessage}
              </p>
            )}

            <Button type="submit" disabled={savingProfile}>
              {savingProfile ? "Saving..." : "Save profile changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* B. Account Security */}
      <Card>
        <CardHeader>
          <CardTitle>Account Security</CardTitle>
          <CardDescription>
            Manage your authentication method and session security.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface-subtle px-4 py-3">
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-foreground">
                Authentication Provider
              </p>
              <p className="text-xs text-foreground-muted">
                Signed in via{" "}
                {providers.length > 0 ? providers.join(", ") : "email"}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(providers.length > 0 ? providers : ["email"]).map((p) => (
                <Badge key={p} variant="accent" className="capitalize">
                  {p}
                </Badge>
              ))}
            </div>
          </div>

          {hasEmailProvider && (
            <form
              onSubmit={handlePasswordChange}
              className="space-y-4 border-t border-border pt-5"
            >
              <p className="text-sm font-medium text-foreground">
                Change Password
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="acct-new-password" required>
                    New password
                  </Label>
                  <PasswordInput
                    id="acct-new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 8 characters"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="acct-confirm-password" required>
                    Confirm password
                  </Label>
                  <PasswordInput
                    id="acct-confirm-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  variant="outline"
                  disabled={savingPassword}
                >
                  {savingPassword ? "Updating..." : "Update password"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSendPasswordReset}
                >
                  Send password reset email
                </Button>
              </div>
            </form>
          )}

          {securityError && (
            <p role="alert" className="text-sm text-destructive">
              {securityError}
            </p>
          )}
          {securityMessage && (
            <p role="status" className="text-sm text-success">
              {securityMessage}
            </p>
          )}

          <div className="border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={signingOut}
              onClick={handleSignOut}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              {signingOut ? "Signing out..." : "Sign out"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* C. Account Details */}
      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase text-foreground-subtle">
              Account Created
            </p>
            <p className="text-sm font-medium text-foreground">{createdAt}</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase text-foreground-subtle">
              Email Verification
            </p>
            <Badge variant={emailVerified ? "accent" : "outline"}>
              {emailVerified ? "Verified" : "Unverified"}
            </Badge>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase text-foreground-subtle">
              Account Name
            </p>
            <p className="text-sm font-medium text-foreground">
              {displayName || "Member"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
