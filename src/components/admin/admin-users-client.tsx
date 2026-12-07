"use client";

import { useMemo, useState } from "react";
import { Badge, Button, Card, CardContent, Input, Text } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import type { UserProfileRecord } from "@/lib/supabase/server";

export interface AdminUsersClientProps {
  initialUsers: UserProfileRecord[];
  actorId: string;
}

export function AdminUsersClient({
  initialUsers,
  actorId,
}: AdminUsersClientProps) {
  const [users, setUsers] = useState<UserProfileRecord[]>(initialUsers);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "user" | "admin">("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (!q) return true;
      return `${u.full_name ?? ""} ${u.username ?? ""} ${u.id}`
        .toLowerCase()
        .includes(q);
    });
  }, [users, query, roleFilter]);

  async function updateUser(
    target: UserProfileRecord,
    patch: Partial<Pick<UserProfileRecord, "role" | "suspended">>,
    summary: string,
  ) {
    setBusyId(target.id);
    const supabase = createClient();
    const { error } = await supabase
      .from("profiles")
      .update(patch)
      .eq("id", target.id);

    if (!error) {
      await supabase.from("security_events").insert({
        actor_id: actorId,
        event_type: "admin.user_updated",
        summary,
        metadata: { targetUserId: target.id, patch },
      });

      setUsers((prev) =>
        prev.map((u) => (u.id === target.id ? { ...u, ...patch } : u)),
      );
    }
    setBusyId(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users by name or username..."
          className="sm:max-w-xs"
        />
        <select
          aria-label="Filter users by role"
          value={roleFilter}
          onChange={(e) =>
            setRoleFilter(e.target.value as "all" | "user" | "admin")
          }
          className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground"
        >
          <option value="all">All roles</option>
          <option value="user">Users</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <Text variant="muted" size="sm">
          No matching users found.
        </Text>
      ) : (
        <div className="space-y-3">
          {filtered.map((user) => (
            <Card key={user.id}>
              <CardContent className="mt-0 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-foreground">
                      {user.full_name || user.username || "Unnamed user"}
                    </p>
                    <Badge
                      variant={user.role === "admin" ? "accent" : "default"}
                    >
                      {user.role}
                    </Badge>
                    {user.suspended && (
                      <Badge variant="outline">Suspended</Badge>
                    )}
                  </div>
                  <p className="font-mono text-xs text-foreground-subtle">
                    {user.id}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busyId === user.id || user.id === actorId}
                    onClick={() =>
                      updateUser(
                        user,
                        { role: user.role === "admin" ? "user" : "admin" },
                        `Changed role for ${user.id} to ${user.role === "admin" ? "user" : "admin"}`,
                      )
                    }
                  >
                    {user.role === "admin" ? "Make User" : "Make Admin"}
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={busyId === user.id || user.id === actorId}
                    onClick={() =>
                      updateUser(
                        user,
                        { suspended: !user.suspended },
                        `${user.suspended ? "Reactivated" : "Suspended"} user ${user.id}`,
                      )
                    }
                  >
                    {user.suspended ? "Reactivate" : "Suspend"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
