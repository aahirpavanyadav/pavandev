import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ButtonLink, Container, Heading, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "404 — Page Not Found | pavandev.in",
  description: "The requested page does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Suspense
        fallback={
          <header className="h-16 border-b border-border bg-surface" />
        }
      >
        <Navbar />
      </Suspense>

      <main className="relative flex flex-1 flex-col justify-between overflow-hidden py-10 sm:py-14">
        <Container className="flex flex-1 flex-col justify-between gap-10">
          <div className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-foreground-subtle">
            <span
              className="h-2 w-2 rounded-full bg-accent animate-pulse"
              aria-hidden="true"
            />
            <span>System Error / 404</span>
          </div>

          <div className="relative flex flex-col items-center justify-center py-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <span
                className="absolute left-0 top-[18%] h-0.5 w-24 rounded-full bg-border-strong"
                style={{ animation: "speed-line 2.4s linear infinite" }}
              />
              <span
                className="absolute right-0 top-[38%] h-0.5 w-36 rounded-full bg-accent/40"
                style={{
                  animation: "speed-line 2.4s linear infinite",
                  animationDelay: "0.4s",
                }}
              />
              <span
                className="absolute bottom-[24%] left-[10%] h-0.5 w-20 rounded-full bg-border-strong"
                style={{
                  animation: "speed-line 2.4s linear infinite",
                  animationDelay: "0.8s",
                }}
              />
              <span
                className="absolute bottom-[14%] right-[10%] h-0.5 w-28 rounded-full bg-accent/30"
                style={{
                  animation: "speed-line 2.4s linear infinite",
                  animationDelay: "1.2s",
                }}
              />
            </div>

            <div
              className="select-none font-mono text-[clamp(6.5rem,22vw,13rem)] font-bold leading-none tracking-[-0.06em] text-foreground"
              style={{ animation: "float-404 3.2s ease-in-out infinite" }}
            >
              4<span className="text-accent">0</span>4
            </div>

            <div className="relative z-10 mt-6 max-w-lg space-y-4">
              <span className="inline-block rounded-sm border border-border bg-surface px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-foreground-muted">
                Route Not Found
              </span>

              <Heading as="h1" size="display">
                Lost in the void?
              </Heading>

              <Text variant="muted" size="lg" className="mx-auto max-w-md">
                Looks like this page doesn&apos;t exist or has been moved.
              </Text>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <ButtonLink href="/" variant="primary" size="lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Homepage
                </ButtonLink>
                <ButtonLink href="/projects" variant="outline" size="lg">
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  Explore Projects
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-subtle sm:flex-row sm:items-center">
            <span>404 — Page Not Found</span>
            <span>pavandev.in</span>
          </div>
        </Container>
      </main>
    </div>
  );
}
