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
import type { EducationItem } from "@/types/portfolio";

export interface EducationSectionProps {
  items: EducationItem[];
}

/**
 * Displays education entries sourced from Sanity CMS.
 */
export function EducationSection({ items }: EducationSectionProps) {
  return (
    <Section id="education" spacing="md" bordered>
      <Container className="space-y-8">
        <SlideReveal>
          <div className="space-y-1.5">
            <Eyebrow>Academics</Eyebrow>
            <Heading as="h2">Education</Heading>
          </div>
        </SlideReveal>

        {items.length === 0 ? (
          <Text variant="muted">No education entries added yet.</Text>
        ) : (
          <ScrollTimeline>
            {items.map((item, idx) => (
              <ScrollTimelineItem key={item._id}>
                <ScrollReveal delay={idx * 0.05}>
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <CardTitle>{item.institution}</CardTitle>
                        {item.period && (
                          <span className="font-mono text-xs text-foreground-subtle">
                            {item.period}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-foreground-muted">
                        {item.degree}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                      {item.details && (
                        <CardDescription className="pt-1">
                          {item.details}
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
