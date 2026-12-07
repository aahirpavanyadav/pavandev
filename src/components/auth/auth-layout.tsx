import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ui";

export interface AuthLayoutProps {
  brandHeadline: string;
  brandDescription: string;
  children: ReactNode;
}

/**
 * Split-screen authentication shell: branding panel on desktop, compact header on mobile.
 */
export function AuthLayout({
  brandHeadline,
  brandDescription,
  children,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-background text-foreground lg:grid-cols-2">
      {/* Desktop Left Branding Panel */}
      <aside className="hidden flex-col justify-between border-r border-border bg-surface p-10 xl:p-14 lg:flex">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            pavandev.in
          </Link>
          <ThemeToggle />
        </div>

        <div className="max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs text-foreground-muted">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>Workspace &amp; Auth</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground xl:text-4xl">
            {brandHeadline}
          </h1>

          <p className="text-base leading-relaxed text-foreground-muted">
            {brandDescription}
          </p>

          {/* Subtle technical grid visual */}
          <div
            aria-hidden="true"
            className="rounded-md border border-border bg-background p-4 font-mono text-xs text-foreground-subtle"
          >
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span>auth.session</span>
              <span className="text-accent">PKCE + TLS</span>
            </div>
            <div className="mt-3 space-y-1.5">
              <p>provider: google | github | email</p>
              <p>verification: turnstile + server-session</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-foreground-subtle">
          <span>&copy; 2026 Aahir Pavan Yadav</span>
          <span className="font-mono">pavandev.in</span>
        </div>
      </aside>

      {/* Right Authentication Panel */}
      <div className="flex flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:hidden">
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-tight text-foreground"
          >
            pavandev.in
          </Link>
          <ThemeToggle />
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-12">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
