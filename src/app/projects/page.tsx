import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { ProjectsDirectory } from "@/components/projects-directory";
import {
  Badge,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { buildNavItems } from "@/lib/navigation";
import { getPortfolioData } from "@/sanity/lib/queries";
import { FooterSection } from "@/sections";

export const metadata: Metadata = {
  title: "Projects — Aahir Pavan Yadav | pavandev.in",
  description:
    "Explore web applications, experiments, and software projects built by Aahir Pavan Yadav.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects — Aahir Pavan Yadav | pavandev.in",
    description:
      "Explore web applications, experiments, and software projects built by Aahir Pavan Yadav.",
    url: "https://www.pavandev.in/projects",
    siteName: "pavandev.in",
    type: "website",
  },
};

async function ProjectsContent() {
  const data = await getPortfolioData();
  const navItems = buildNavItems(data.siteSettings?.sections);
  const projectCount = data.projects.length;

  return (
    <>
      <Navbar items={navItems} />
      <main className="flex-1">
        <Section spacing="md">
          <Container className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>Portfolio Archive</Eyebrow>
              <Badge variant="accent">
                {projectCount} {projectCount === 1 ? "project" : "projects"}
              </Badge>
            </div>
            <Heading as="h1" size="display" className="max-w-2xl">
              Selected Work
            </Heading>
            <Text variant="muted" size="lg" className="max-w-2xl">
              Web applications and software projects managed through Sanity CMS.
            </Text>
          </Container>
        </Section>

        <Section spacing="md" bordered>
          <Container>
            <ProjectsDirectory projects={data.projects} />
          </Container>
        </Section>
      </main>
      <FooterSection profile={data.profile} />
    </>
  );
}

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Suspense
        fallback={
          <>
            <header className="h-16 border-b border-border bg-surface" />
            <main className="flex-1">
              <Section spacing="md">
                <Container className="space-y-4">
                  <Eyebrow>Portfolio Archive</Eyebrow>
                  <Heading as="h1" size="display">
                    Selected Work
                  </Heading>
                </Container>
              </Section>
            </main>
          </>
        }
      >
        <ProjectsContent />
      </Suspense>
    </div>
  );
}
