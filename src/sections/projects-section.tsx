import { ArrowRight } from "lucide-react";
import {
  SlideReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import type { ProjectItem } from "@/types/portfolio";

export interface ProjectsSectionProps {
  projects: ProjectItem[];
}

/**
 * Displays portfolio projects sourced from Sanity CMS with a link to /projects.
 */
export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="projects" spacing="md" bordered>
      <Container className="space-y-8">
        <SlideReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <Eyebrow>Selected Work</Eyebrow>
              <Heading as="h2">Projects</Heading>
            </div>
            <ButtonLink href="/projects" variant="outline" size="sm">
              View All Projects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </SlideReveal>

        {projects.length === 0 ? (
          <Text variant="muted">No projects published yet.</Text>
        ) : (
          <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <StaggerItem key={project._id}>
                <ProjectCard project={project} showThumbnail={false} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </Container>
    </Section>
  );
}
