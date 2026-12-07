"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Text,
} from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

export interface ContactSubmissionRecord {
  id: string;
  user_id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "pending" | "read" | "archived";
  created_at: string;
}

export interface AdminMessagesClientProps {
  initialMessages: ContactSubmissionRecord[];
  actorId: string;
}

export function AdminMessagesClient({
  initialMessages,
  actorId,
}: AdminMessagesClientProps) {
  const [messages, setMessages] =
    useState<ContactSubmissionRecord[]>(initialMessages);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "read" | "archived"
  >("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages.filter((m) => {
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      if (!q) return true;
      return `${m.name} ${m.email} ${m.subject} ${m.message}`
        .toLowerCase()
        .includes(q);
    });
  }, [messages, query, statusFilter]);

  async function updateStatus(
    item: ContactSubmissionRecord,
    status: "pending" | "read" | "archived",
  ) {
    setBusyId(item.id);
    const supabase = createClient();
    const { error } = await supabase
      .from("contact_submissions")
      .update({ status })
      .eq("id", item.id);

    if (!error) {
      await supabase.from("security_events").insert({
        actor_id: actorId,
        event_type: "admin.message_updated",
        summary: `Marked submission "${item.subject}" as ${status}`,
        metadata: { submissionId: item.id, status },
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, status } : m)),
      );
    }
    setBusyId(null);
  }

  async function deleteSubmission(item: ContactSubmissionRecord) {
    setBusyId(item.id);
    const supabase = createClient();
    const { error } = await supabase
      .from("contact_submissions")
      .delete()
      .eq("id", item.id);

    if (!error) {
      await supabase.from("security_events").insert({
        actor_id: actorId,
        event_type: "admin.message_deleted",
        summary: `Deleted submission "${item.subject}"`,
        metadata: { submissionId: item.id },
      });
      setMessages((prev) => prev.filter((m) => m.id !== item.id));
    }
    setBusyId(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search messages..."
          className="sm:max-w-xs"
        />
        <select
          aria-label="Filter messages by status"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value as "all" | "pending" | "read" | "archived",
            )
          }
          className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="read">Read</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <Text variant="muted" size="sm">
          No messages found.
        </Text>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle>{item.subject}</CardTitle>
                    <CardDescription>
                      {item.name} ({item.email}) ·{" "}
                      {new Date(item.created_at).toLocaleString()}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={item.status === "pending" ? "accent" : "outline"}
                  >
                    {item.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Text variant="muted" size="sm" className="whitespace-pre-line">
                  {item.message}
                </Text>
              </CardContent>
              <CardFooter>
                {item.status !== "read" && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busyId === item.id}
                    onClick={() => updateStatus(item, "read")}
                  >
                    Mark as read
                  </Button>
                )}
                {item.status !== "archived" && (
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={busyId === item.id}
                    onClick={() => updateStatus(item, "archived")}
                  >
                    Archive
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={busyId === item.id}
                  onClick={() => deleteSubmission(item)}
                  className="text-destructive"
                >
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
