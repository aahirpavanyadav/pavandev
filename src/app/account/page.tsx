import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AccountManager } from "@/components/account/account-manager";
import { AccountShell } from "@/components/account/account-shell";
import { getAuthSession } from "@/lib/supabase/server";

async function AccountOverviewContent() {
  const { user, profile } = await getAuthSession();

  if (!user) {
    redirect("/login?next=/account");
  }

  const fullName =
    profile?.full_name ||
    (typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : typeof user.user_metadata?.name === "string"
        ? user.user_metadata.name
        : "") ||
    "Member";

  const avatarUrl =
    profile?.avatar_url ||
    (typeof user.user_metadata?.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : null);

  const providers = (user.identities ?? []).map((id) => id.provider);
  const createdDate = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <AccountShell
      title="My Account"
      isAdmin={profile?.role === "admin" && !profile?.suspended}
    >
      <AccountManager
        userId={user.id}
        email={user.email ?? ""}
        emailVerified={Boolean(user.email_confirmed_at)}
        createdAt={createdDate}
        initialFullName={fullName}
        initialAvatarUrl={avatarUrl}
        providers={providers}
      />
    </AccountShell>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AccountOverviewContent />
    </Suspense>
  );
}
