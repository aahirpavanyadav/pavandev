import Link from "next/link";
import { Mail } from "lucide-react";
import { Container, Text } from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { LEGAL_LINKS } from "@/lib/compliance";
import { safeExternalUrl } from "@/lib/url";
import type { ProfileData } from "@/types/portfolio";

export interface FooterSectionProps {
  profile: ProfileData | null;
}

/**
 * Theme-aware portfolio footer with navigation links, social links, and copyright.
 */
export function FooterSection({ profile }: FooterSectionProps) {
  const year = new Date().getFullYear();
  const githubUrl = safeExternalUrl(profile?.githubUrl);
  const linkedinUrl = safeExternalUrl(profile?.linkedinUrl);

  return (
    <footer className="border-t border-border bg-surface py-8">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          >
            pavandev.in
          </Link>
          <Text size="sm" variant="subtle">
            &copy; {year} {profile?.fullName || "Aahir Pavan Yadav"}.
          </Text>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-sm text-foreground-muted"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link
            href="/projects"
            className="transition-colors hover:text-foreground"
          >
            Work
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </Container>
      <Container className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-foreground-subtle">
        <nav
          aria-label="Legal navigation"
          className="flex flex-wrap items-center gap-4"
        >
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <span>Hyderabad, India</span>
      </Container>
    </footer>
  );
}
