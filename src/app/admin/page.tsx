import { Suspense } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Text,
} from "@/components/ui";
import { requireAdminSession } from "@/lib/supabase/admin";

async function AdminDashboardContent() {
  const { supabase } = await requireAdminSession();

  const [
    { count: totalUsers },
    { count: pendingMessages },
    { data: recentUsers },
    { data: recentEvents },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase
      .from("contact_submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("profiles")
      .select("id, full_name, username, role, suspended, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("security_events")
      .select("id, event_type, summary, created_at")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  return (
    <AdminShell title="Dashboard">
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <p className="font-mono text-xs uppercase text-foreground-subtle">
                Total Users
              </p>
              <CardTitle className="text-3xl">{totalUsers ?? 0}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <p className="font-mono text-xs uppercase text-foreground-subtle">
                Pending Contact Submissions
              </p>
              <CardTitle className="text-3xl">{pendingMessages ?? 0}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Registrations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {!recentUsers || recentUsers.length === 0 ? (
              <Text variant="muted" size="sm">
                No users registered yet.
              </Text>
            ) : (
              recentUsers.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between border-b border-border pb-2.5 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {u.full_name || u.username || "Unnamed user"}
                    </p>
                    <p className="font-mono text-xs text-foreground-subtle">
                      {new Date(u.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={u.role === "admin" ? "accent" : "default"}>
                      {u.role}
                    </Badge>
                    {u.suspended && <Badge variant="outline">Suspended</Badge>}
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Security Events</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {!recentEvents || recentEvents.length === 0 ? (
              <Text variant="muted" size="sm">
                No security events recorded yet.
              </Text>
            ) : (
              recentEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-start justify-between gap-4 border-b border-border pb-2.5 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {ev.summary}
                    </p>
                    <p className="font-mono text-xs text-foreground-subtle">
                      {ev.event_type}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-foreground-subtle">
                    {new Date(ev.created_at).toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
