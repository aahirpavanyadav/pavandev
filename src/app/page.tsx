import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { buildNavItems, DEFAULT_SECTIONS } from "@/lib/navigation";
import {
  AchievementsSection,
  BlogSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  FooterSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from "@/sections";
import { getPortfolioData } from "@/sanity/lib/queries";
import type { PortfolioData, SectionKey } from "@/types/portfolio";

function renderPortfolioSection(key: SectionKey, data: PortfolioData) {
  switch (key) {
    case "projects":
      return <ProjectsSection key={key} projects={data.projects} />;
    case "experience":
      return <ExperienceSection key={key} items={data.experience} />;
    case "education":
      return <EducationSection key={key} items={data.education} />;
    case "skills":
      return <SkillsSection key={key} skills={data.skills} />;
    case "achievements":
      return <AchievementsSection key={key} achievements={data.achievements} />;
    case "blog":
      return <BlogSection key={key} posts={data.posts} />;
    case "contact":
      return data.profile ? (
        <ContactSection key={key} profile={data.profile} />
      ) : null;
  }
}

async function PortfolioContent() {
  const data = await getPortfolioData();

  const configuredSections =
    data.siteSettings?.sections && data.siteSettings.sections.length > 0
      ? data.siteSettings.sections
      : DEFAULT_SECTIONS;

  const visibleSections = configuredSections.filter(
    (section) => section.visible !== false,
  );

  const navItems = buildNavItems(data.siteSettings?.sections);

  const structuredData = data.profile
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": "https://www.pavandev.in/#website",
            url: "https://www.pavandev.in",
            name: "pavandev.in",
            description:
              data.siteSettings?.siteDescription ||
              data.profile.shortBio ||
              data.profile.headline,
          },
          {
            "@type": "ProfilePage",
            "@id": "https://www.pavandev.in/#profilepage",
            url: "https://www.pavandev.in",
            name: `${data.profile.fullName} — pavandev.in`,
            isPartOf: { "@id": "https://www.pavandev.in/#website" },
            mainEntity: { "@id": "https://www.pavandev.in/#person" },
          },
          {
            "@type": "Person",
            "@id": "https://www.pavandev.in/#person",
            name: data.profile.fullName,
            jobTitle: data.profile.headline,
            description: data.profile.shortBio || undefined,
            url: "https://www.pavandev.in",
            sameAs: [data.profile.githubUrl, data.profile.linkedinUrl].filter(
              (url): url is string => Boolean(url),
            ),
            knowsAbout: data.skills.map((skill) => skill.name),
            ...(data.profile.location
              ? {
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Hyderabad",
                    addressCountry: "IN",
                  },
                }
              : {}),
          },
        ],
      }
    : null;

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c"),
          }}
        />
      )}
      <Navbar items={navItems} />
      <main className="flex-1">
        {data.profile && <HeroSection profile={data.profile} />}
        {visibleSections.map((section) =>
          renderPortfolioSection(section.key, data),
        )}
      </main>
      <FooterSection profile={data.profile} />
    </>
  );
}

export default function Home() {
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
        <PortfolioContent />
      </Suspense>
    </div>
  );
}
