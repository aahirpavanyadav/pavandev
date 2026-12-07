import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { Container, Eyebrow, Heading, Section, Text } from "@/components/ui";
import { buildNavItems } from "@/lib/navigation";
import { getPortfolioData } from "@/sanity/lib/queries";
import { ContactSection, FooterSection } from "@/sections";

export const metadata: Metadata = {
  title: "Contact — Aahir Pavan Yadav | pavandev.in",
  description:
    "Get in touch with Aahir Pavan Yadav for project inquiries, collaborations, or software development opportunities.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — Aahir Pavan Yadav | pavandev.in",
    description:
      "Get in touch with Aahir Pavan Yadav for project inquiries, collaborations, or software development opportunities.",
    url: "https://www.pavandev.in/contact",
    siteName: "pavandev.in",
    type: "website",
  },
};

async function ContactPageContent() {
  const data = await getPortfolioData();
  const navItems = buildNavItems(data.siteSettings?.sections);

  return (
    <>
      <Navbar items={navItems} />
      <main className="flex-1">
        <Section spacing="sm">
          <Container className="space-y-3">
            <Eyebrow>Get in Touch</Eyebrow>
            <Heading as="h1" size="display">
              Let&apos;s Connect
            </Heading>
            <Text variant="muted" size="lg" className="max-w-2xl">
              Reach out for project collaborations, freelance inquiries, or
              technical discussions.
            </Text>
          </Container>
        </Section>

        {data.profile && <ContactSection profile={data.profile} />}
      </main>
      <FooterSection profile={data.profile} />
    </>
  );
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Suspense
        fallback={
          <>
            <header className="h-16 border-b border-border bg-surface" />
            <main className="flex-1" />
          </>
        }
      >
        <ContactPageContent />
      </Suspense>
    </div>
  );
}
