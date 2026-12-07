"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2, Upload, X } from "lucide-react";
import { Button, Input, Label, Text } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export interface NavbarUserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
}

export interface ProfileModalProps {
  open: boolean;
  initialFocus?: "name" | "avatar";
  profile: NavbarUserProfile;
  onClose: () => void;
  onProfileUpdated: (updated: NavbarUserProfile) => void;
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
 * Accessible modal for updating display name and uploading/removing profile picture.
 */
export function ProfileModal({
  open,
  initialFocus = "name",
  profile,
  onClose,
  onProfileUpdated,
}: ProfileModalProps) {
  const [displayName, setDisplayName] = useState(profile.fullName);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    profile.avatarUrl,
  );
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      if (initialFocus === "avatar") {
        fileInputRef.current?.focus();
      } else {
        nameInputRef.current?.focus();
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [open, initialFocus]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (!open) return null;

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setError("Please choose a JPEG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setError("Profile picture must be 2 MB or smaller.");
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
    setError(null);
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

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setError(null);

    const trimmedName = displayName.trim();
    if (trimmedName.length < 2) {
      setError("Display name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      let nextAvatarUrl = profile.avatarUrl;

      if (removeAvatar) {
        const { data: existingFiles } = await supabase.storage
          .from("avatars")
          .list(profile.id);
        if (existingFiles && existingFiles.length > 0) {
          await supabase.storage
            .from("avatars")
            .remove(existingFiles.map((f) => `${profile.id}/${f.name}`));
        }
        nextAvatarUrl = null;
      } else if (selectedFile) {
        const ext =
          selectedFile.type === "image/png"
            ? "png"
            : selectedFile.type === "image/webp"
              ? "webp"
              : "jpg";
        const filePath = `${profile.id}/avatar.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(filePath, selectedFile, {
            upsert: true,
            contentType: selectedFile.type,
            cacheControl: "3600",
          });

        if (uploadError) {
          setError(
            "Unable to upload profile picture. Ensure storage is configured.",
          );
          setSaving(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from("avatars")
          .getPublicUrl(filePath);

        nextAvatarUrl = `${publicUrlData.publicUrl}?t=${Date.now()}`;
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          full_name: trimmedName,
          avatar_url: nextAvatarUrl,
        })
        .eq("id", profile.id);

      if (profileError) {
        setError("Unable to save profile changes.");
        setSaving(false);
        return;
      }

      await supabase.auth.updateUser({
        data: {
          full_name: trimmedName,
          avatar_url: nextAvatarUrl,
        },
      });

      onProfileUpdated({
        ...profile,
        fullName: trimmedName,
        avatarUrl: nextAvatarUrl,
      });
      onClose();
    } catch {
      setError("Something went wrong while saving your profile.");
    } finally {
      setSaving(false);
    }
  }

  const initials = getInitials(displayName, profile.email);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="manage-profile-title"
        className="w-full max-w-md rounded-md border border-border bg-surface p-6 shadow-lg"
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2
            id="manage-profile-title"
            className="text-lg font-semibold text-foreground"
          >
            Manage Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-subtle font-mono text-base font-semibold text-foreground">
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt={displayName || "Profile preview"}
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
                id="avatar-file-input"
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
            Supported formats: JPEG, PNG, WebP (max 2 MB).
          </Text>

          <div className="space-y-1.5">
            <Label htmlFor="modal-display-name" required>
              Display name
            </Label>
            <Input
              ref={nameInputRef}
              id="modal-display-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your display name"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="modal-email">Email</Label>
            <Input id="modal-email" value={profile.email} disabled />
          </div>

          {error && (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
