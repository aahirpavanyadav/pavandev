import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import {
  Badge,
  ButtonLink,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Container,
  Divider,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { GitHubIcon } from "@/components/ui/icons";
import { buildNavItems } from "@/lib/navigation";
import { safeExternalUrl } from "@/lib/url";
import { getPortfolioData, getProjectBySlug } from "@/sanity/lib/queries";
import { FooterSection } from "@/sections";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — pavandev.in",
    };
  }

  return {
    title: `${project.title} — Projects | pavandev.in`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} — pavandev.in`,
      description: project.summary,
      url: `https://www.pavandev.in/projects/${slug}`,
      type: "article",
    },
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, portfolio] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  const navItems = buildNavItems(portfolio.siteSettings?.sections);
  const liveUrl = safeExternalUrl(project.liveUrl);
  const githubUrl = safeExternalUrl(project.githubUrl);

  return (
    <>
      <Navbar items={navItems} />
      <main className="flex-1">
        <Section spacing="md">
          <Container className="space-y-6">
            <div>
              <ButtonLink href="/projects" variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Projects
              </ButtonLink>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {project.featured && <Badge variant="accent">Featured</Badge>}
                {project.status && (
                  <Badge variant="outline">{project.status}</Badge>
                )}
                {project.category && <Eyebrow>{project.category}</Eyebrow>}
              </div>

              <Heading as="h1" size="display">
                {project.title}
              </Heading>

              <Text variant="muted" size="lg" className="max-w-2xl">
                {project.summary}
              </Text>

              {(liveUrl || githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {liveUrl && (
                    <ButtonLink href={liveUrl} variant="primary" external>
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  )}
                  {githubUrl && (
                    <ButtonLink
                      href={githubUrl}
                      variant="outline"
                      external
                    >
                      <GitHubIcon className="h-4 w-4" />
                      View Source
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  )}
                </div>
              )}
            </div>

            {project.thumbnail?.url && (
              <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border bg-surface-subtle">
                <Image
                  src={project.thumbnail.url}
                  alt={project.thumbnail.alt || `${project.title} preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover"
                />
              </div>
            )}
          </Container>
        </Section>

        <Section spacing="md" bordered>
          <Container className="space-y-8">
            {project.techStack && project.techStack.length > 0 && (
              <div className="space-y-3">
                <Eyebrow>Tech Stack</Eyebrow>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.overview && (
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="muted" className="whitespace-pre-line">
                      {project.overview}
                    </Text>
                  </CardContent>
                </Card>
              )}

              {project.problem && (
                <Card>
                  <CardHeader>
                    <CardTitle>Problem</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="muted" className="whitespace-pre-line">
                      {project.problem}
                    </Text>
                  </CardContent>
                </Card>
              )}

              {project.solution && (
                <Card>
                  <CardHeader>
                    <CardTitle>Solution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="muted" className="whitespace-pre-line">
                      {project.solution}
                    </Text>
                  </CardContent>
                </Card>
              )}

              {project.features && project.features.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-2 pl-5 text-sm text-foreground-muted">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {project.architecture && (
                <Card>
                  <CardHeader>
                    <CardTitle>Architecture</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Text variant="muted" className="whitespace-pre-line">
                      {project.architecture}
                    </Text>
                  </CardContent>
                </Card>
              )}
            </div>

            {project.screenshots && project.screenshots.length > 0 && (
              <>
                <Divider />
                <div className="space-y-4">
                  <Eyebrow>Screenshots</Eyebrow>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {project.screenshots.map(
                      (shot, index) =>
                        shot.url && (
                          <figure
                            key={`${shot.url}-${index}`}
                            className="overflow-hidden rounded-md border border-border bg-surface"
                          >
                            <div className="relative aspect-video w-full bg-surface-subtle">
                              <Image
                                src={shot.url}
                                alt={
                                  shot.alt ||
                                  `${project.title} screenshot ${index + 1}`
                                }
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                              />
                            </div>
                            {shot.caption && (
                              <figcaption className="border-t border-border px-4 py-2.5 text-xs text-foreground-muted">
                                {shot.caption}
                              </figcaption>
                            )}
                          </figure>
                        ),
                    )}
                  </div>
                </div>
              </>
            )}
          </Container>
        </Section>
      </main>
      <FooterSection profile={portfolio.profile} />
    </>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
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
        <ProjectDetailContent params={params} />
      </Suspense>
    </div>
  );
}
