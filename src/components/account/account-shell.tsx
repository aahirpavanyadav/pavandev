"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FileLock2, Link2, LogOut, Shield, ShieldCheck, User, UserCog } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const ACCOUNT_LINKS = [
  { label: "Overview", href: "/account", icon: User },
  { label: "Profile", href: "/account/profile", icon: UserCog },
  { label: "Security", href: "/account/security", icon: Shield },
  { label: "Connected Accounts", href: "/account/connections", icon: Link2 },
  { label: "Privacy & Data", href: "/account/privacy", icon: FileLock2 },
] as const;

export interface AccountShellProps {
  title: string;
  eyebrow?: string;
  isAdmin?: boolean;
  children: ReactNode;
}

/**
 * Shared layout shell for /account/* pages.
 */
export function AccountShell({
  title,
  eyebrow = "Account",
  isAdmin = false,
  children,
}: AccountShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Section spacing="md">
          <Container className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <Eyebrow>{eyebrow}</Eyebrow>
                <Heading as="h1" size="h1">
                  {title}
                </Heading>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Log out
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
              <aside className="space-y-1">
                {ACCOUNT_LINKS.map((item) => {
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
                          ? "bg-surface text-foreground border border-border"
                          : "text-foreground-muted hover:bg-surface-subtle hover:text-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {item.label}
                    </Link>
                  );
                })}
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="mt-2 flex items-center gap-2.5 rounded-md border border-accent/30 bg-accent-subtle px-3 py-2 text-sm font-medium text-accent transition-colors"
                  >
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Admin Workspace
                  </Link>
                )}
              </aside>

              <div className="md:col-span-3">{children}</div>
            </div>
          </Container>
        </Section>
      </main>
    </div>
  );
}
