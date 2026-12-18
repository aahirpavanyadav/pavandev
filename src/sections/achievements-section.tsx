import { Award } from "lucide-react";
import {
  AnimatedCard,
  SlideReveal,
  StaggerContainer,
  StaggerItem,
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
import type { AchievementItem } from "@/types/portfolio";

export interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

/**
 * Displays leadership and achievement highlights from Sanity CMS.
 */
export function AchievementsSection({
  achievements,
}: AchievementsSectionProps) {
  return (
    <Section id="achievements" spacing="md" bordered>
      <Container className="space-y-8">
        <SlideReveal>
          <div className="space-y-1.5">
            <Eyebrow>Leadership &amp; Recognition</Eyebrow>
            <Heading as="h2">Achievements</Heading>
          </div>
        </SlideReveal>

        {achievements.length === 0 ? (
          <Text variant="muted">No achievements added yet.</Text>
        ) : (
          <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {achievements.map((item) => (
              <StaggerItem key={item._id}>
                <AnimatedCard tilt={false}>
                  <Card className="group h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Award
                            className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:scale-110"
                            aria-hidden="true"
                          />
                          <CardTitle>{item.title}</CardTitle>
                        </div>
                        {item.date && (
                          <span className="font-mono text-xs text-foreground-subtle">
                            {item.date}
                          </span>
                        )}
                      </div>
                      {item.issuer && (
                        <p className="text-sm font-medium text-foreground-muted">
                          {item.issuer}
                        </p>
                      )}
                      {item.description && (
                        <CardDescription className="pt-1">
                          {item.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                  </Card>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </Container>
    </Section>
  );
}
