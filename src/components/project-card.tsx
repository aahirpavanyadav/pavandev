import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import { AnimatedCard } from "@/components/motion";
import {
  Badge,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { GitHubIcon } from "@/components/ui/icons";
import { safeExternalUrl } from "@/lib/url";
import type { ProjectItem } from "@/types/portfolio";

export function hasProjectDetails(project: ProjectItem): boolean {
  return Boolean(
    project.slug &&
      (project.overview ||
        project.problem ||
        project.solution ||
        project.architecture ||
        (project.features && project.features.length > 0) ||
        (project.screenshots && project.screenshots.length > 0)),
  );
}

export interface ProjectCardProps {
  project: ProjectItem;
  showThumbnail?: boolean;
}

/**
 * Reusable project card for homepage and /projects directory.
 */
export function ProjectCard({
  project,
  showThumbnail = true,
}: ProjectCardProps) {
  const detailsAvailable = hasProjectDetails(project);
  const liveUrl = safeExternalUrl(project.liveUrl);
  const githubUrl = safeExternalUrl(project.githubUrl);

  return (
    <AnimatedCard>
      <Card
        interactive
        className="group flex h-full flex-col justify-between overflow-hidden p-0"
      >
      <div>
        {showThumbnail && (
          <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-subtle">
            {project.thumbnail?.url ? (
              <Image
                src={project.thumbnail.url}
                alt={project.thumbnail.alt || `${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                <FolderGit2
                  className="h-7 w-7 text-foreground-subtle"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-foreground-subtle">
                  {project.title}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.featured && <Badge variant="accent">Featured</Badge>}
              {project.status && (
                <Badge variant="outline">{project.status}</Badge>
              )}
            </div>
            {project.category && (
              <span className="font-mono text-xs text-foreground-subtle">
                {project.category}
              </span>
            )}
          </div>

          <CardHeader>
            <CardTitle>
              {detailsAvailable && project.slug ? (
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </CardTitle>
            <CardDescription>{project.summary}</CardDescription>
          </CardHeader>

          {project.techStack && project.techStack.length > 0 && (
            <CardContent className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </CardContent>
          )}
        </div>
      </div>

      {(githubUrl || liveUrl || detailsAvailable) && (
        <CardFooter className="mt-0 border-t border-border px-5 py-4 sm:px-6">
          {liveUrl && (
            <ButtonLink href={liveUrl} variant="primary" size="sm" external>
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}
          {githubUrl && (
            <ButtonLink href={githubUrl} variant="outline" size="sm" external>
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}
          {detailsAvailable && project.slug && (
            <ButtonLink
              href={`/projects/${project.slug}`}
              variant="ghost"
              size="sm"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}
        </CardFooter>
      )}
      </Card>
    </AnimatedCard>
  );
}
