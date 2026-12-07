import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AccountShell } from "@/components/account/account-shell";
import { PrivacyRightsPanel } from "@/components/compliance/privacy-rights-panel";
import { getAuthSession } from "@/lib/supabase/server";

async function AccountPrivacyContent() {
  const { user, profile } = await getAuthSession();

  if (!user) {
    redirect("/login?next=/account/privacy");
  }

  return (
    <AccountShell
      title="Privacy & Data"
      eyebrow="DPDP Rights"
      isAdmin={profile?.role === "admin" && !profile?.suspended}
    >
      <PrivacyRightsPanel />
    </AccountShell>
  );
}

export default function AccountPrivacyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AccountPrivacyContent />
    </Suspense>
  );
}
