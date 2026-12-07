"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, LayoutDashboard, Mail, Users } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Container, Eyebrow, Heading, Section } from "@/components/ui";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Messages", href: "/admin/messages", icon: Mail },
] as const;

export interface AdminShellProps {
  title: string;
  children: ReactNode;
}

/**
 * Operational layout shell for /admin/* routes.
 */
export function AdminShell({ title, children }: AdminShellProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Section spacing="md">
          <Container className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <Eyebrow>Admin Operations</Eyebrow>
                <Heading as="h1" size="h1">
                  {title}
                </Heading>
              </div>
              <Link
                href="/account"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground-muted hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Account
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
              <aside className="space-y-1">
                {ADMIN_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "border border-border bg-surface text-foreground"
                          : "text-foreground-muted hover:bg-surface-subtle hover:text-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {item.label}
                    </Link>
                  );
                })}
              </aside>

              <div className="md:col-span-3">{children}</div>
            </div>
          </Container>
        </Section>
      </main>
    </div>
  );
}
