import { SlideReveal } from "@/components/motion";
import { SkillsInteractiveGrid } from "@/components/skills-interactive-grid";
import {
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import type { SkillItem } from "@/types/portfolio";

export interface SkillsSectionProps {
  skills: SkillItem[];
}

/**
 * Displays technical skills grouped by category from Sanity CMS.
 */
export function SkillsSection({ skills }: SkillsSectionProps) {
  const grouped = skills.reduce<Record<string, SkillItem[]>>((acc, skill) => {
    const category = skill.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  const categories = Object.entries(grouped);

  return (
    <Section id="skills" spacing="md" bordered>
      <Container className="space-y-8">
        <SlideReveal>
          <div className="space-y-1.5">
            <Eyebrow>Capabilities</Eyebrow>
            <Heading as="h2">Skills</Heading>
          </div>
        </SlideReveal>

        {categories.length === 0 ? (
          <Text variant="muted">No skills added yet.</Text>
        ) : (
          <SkillsInteractiveGrid categories={categories} />
        )}
      </Container>
    </Section>
  );
}
