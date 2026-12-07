import type { ReactNode } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Badge, Container, Eyebrow, Heading, Section, Text } from "@/components/ui";
import { COMPLIANCE_CONFIG, LEGAL_LINKS } from "@/lib/compliance";
import { buildNavItems } from "@/lib/navigation";
import { getPortfolioData } from "@/sanity/lib/queries";
import { FooterSection } from "@/sections";

export interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  summary: string;
  currentPath: string;
  children: ReactNode;
}

/**
 * Shared accessible layout for legal, privacy, cookie, data-deletion, and grievance pages.
 */
export async function LegalPageLayout({
  eyebrow,
  title,
  summary,
  currentPath,
  children,
}: LegalPageLayoutProps) {
  const data = await getPortfolioData();
  const navItems = buildNavItems(data.siteSettings?.sections);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar items={navItems} />
      <main className="flex-1">
        <Section spacing="md">
          <Container className="max-w-4xl space-y-8">
            <header className="space-y-4 border-b border-border pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Eyebrow>{eyebrow}</Eyebrow>
                <Badge variant="outline">
                  Effective {COMPLIANCE_CONFIG.effectiveDate} · v
                  {COMPLIANCE_CONFIG.policyVersion}
                </Badge>
              </div>
              <Heading as="h1" size="display">
                {title}
              </Heading>
              <Text variant="muted" size="lg" className="max-w-3xl">
                {summary}
              </Text>
              <nav
                aria-label="Legal documents navigation"
                className="flex flex-wrap gap-2 pt-2"
              >
                {LEGAL_LINKS.map((item) => {
                  const active = item.href === currentPath;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-accent bg-accent-subtle text-accent"
                          : "border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </header>

            <article className="space-y-8 text-sm leading-relaxed text-foreground-muted [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-medium [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline">
              {children}
            </article>
          </Container>
        </Section>
      </main>
      <FooterSection profile={data.profile} />
    </div>
  );
}
