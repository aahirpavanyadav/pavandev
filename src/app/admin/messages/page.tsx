import { Suspense } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  AdminMessagesClient,
  type ContactSubmissionRecord,
} from "@/components/admin/admin-messages-client";
import { requireAdminSession } from "@/lib/supabase/admin";

async function AdminMessagesContent() {
  const { supabase, user } = await requireAdminSession();
  const { data } = await supabase
    .from("contact_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <AdminShell title="Messages">
      <AdminMessagesClient
        initialMessages={(data as ContactSubmissionRecord[] | null) ?? []}
        actorId={user.id}
      />
    </AdminShell>
  );
}

export default function AdminMessagesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AdminMessagesContent />
    </Suspense>
  );
}
