import {
  ScrollReveal,
  ScrollTimeline,
  ScrollTimelineItem,
  SlideReveal,
} from "@/components/motion";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import type { ExperienceItem } from "@/types/portfolio";

export interface ExperienceSectionProps {
  items: ExperienceItem[];
}

/**
 * Displays experience entries sourced from Sanity CMS.
 */
export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <Section id="experience" spacing="md" bordered>
      <Container className="space-y-8">
        <SlideReveal>
          <div className="space-y-1.5">
            <Eyebrow>Background</Eyebrow>
            <Heading as="h2">Experience</Heading>
          </div>
        </SlideReveal>

        {items.length === 0 ? (
          <Text variant="muted">No experience entries added yet.</Text>
        ) : (
          <ScrollTimeline>
            {items.map((item, idx) => (
              <ScrollTimelineItem key={item._id}>
                <ScrollReveal delay={idx * 0.05}>
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <CardTitle>{item.role}</CardTitle>
                        <span className="font-mono text-xs text-foreground-subtle">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-accent">
                        {item.organization}
                      </p>
                      {item.description && (
                        <CardDescription className="pt-1">
                          {item.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                  </Card>
                </ScrollReveal>
              </ScrollTimelineItem>
            ))}
          </ScrollTimeline>
        )}
      </Container>
    </Section>
  );
}
