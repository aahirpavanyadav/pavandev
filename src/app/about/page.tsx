import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/navbar";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { buildNavItems } from "@/lib/navigation";
import { safeExternalUrl } from "@/lib/url";
import { getPortfolioData } from "@/sanity/lib/queries";
import {
  AchievementsSection,
  EducationSection,
  ExperienceSection,
  FooterSection,
  SkillsSection,
} from "@/sections";

export const metadata: Metadata = {
  title: "About — Aahir Pavan Yadav | pavandev.in",
  description:
    "Background, education, technical skills, and leadership highlights of Aahir Pavan Yadav.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — Aahir Pavan Yadav | pavandev.in",
    description:
      "Background, education, technical skills, and leadership highlights of Aahir Pavan Yadav.",
    url: "https://www.pavandev.in/about",
    siteName: "pavandev.in",
    type: "profile",
  },
};

async function AboutContent() {
  const data = await getPortfolioData();
  const navItems = buildNavItems(data.siteSettings?.sections);
  const { profile } = data;
  const githubUrl = safeExternalUrl(profile?.githubUrl);
  const linkedinUrl = safeExternalUrl(profile?.linkedinUrl);

  return (
    <>
      <Navbar items={navItems} />
      <main className="flex-1">
        <Section spacing="md">
          <Container className="space-y-6">
            <Eyebrow>About</Eyebrow>
            <Heading as="h1" size="display" className="max-w-3xl">
              {profile?.fullName || "Aahir Pavan Yadav"}
            </Heading>
            {profile?.headline && (
              <Text size="lg" className="font-medium text-foreground">
                {profile.headline}
              </Text>
            )}
            {profile?.shortBio && (
              <Text variant="muted" size="lg" className="max-w-2xl">
                {profile.shortBio}
              </Text>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-foreground-muted">
              {profile?.location && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground-subtle">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink href="/contact" variant="primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              {githubUrl && (
                <ButtonLink href={githubUrl} variant="ghost" external>
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              )}
              {linkedinUrl && (
                <ButtonLink href={linkedinUrl} variant="ghost" external>
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              )}
            </div>
          </Container>
        </Section>

        <EducationSection items={data.education} />
        <ExperienceSection items={data.experience} />
        <SkillsSection skills={data.skills} />
        <AchievementsSection achievements={data.achievements} />
      </main>
      <FooterSection profile={profile} />
    </>
  );
}

export default function AboutPage() {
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
        <AboutContent />
      </Suspense>
    </div>
  );
}
