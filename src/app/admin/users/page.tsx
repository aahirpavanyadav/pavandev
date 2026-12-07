import { Suspense } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminUsersClient } from "@/components/admin/admin-users-client";
import { requireAdminSession } from "@/lib/supabase/admin";
import type { UserProfileRecord } from "@/lib/supabase/server";

async function AdminUsersContent() {
  const { supabase, user } = await requireAdminSession();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <AdminShell title="Users">
      <AdminUsersClient
        initialUsers={(data as UserProfileRecord[] | null) ?? []}
        actorId={user.id}
      />
    </AdminShell>
  );
}

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AdminUsersContent />
    </Suspense>
  );
}
