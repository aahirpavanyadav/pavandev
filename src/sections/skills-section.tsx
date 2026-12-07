import {
  Badge,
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
        <div className="space-y-1.5">
          <Eyebrow>Capabilities</Eyebrow>
          <Heading as="h2">Skills</Heading>
        </div>

        {categories.length === 0 ? (
          <Text variant="muted">No skills added yet.</Text>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {categories.map(([category, items]) => (
              <div
                key={category}
                className="space-y-3 rounded-md border border-border bg-surface p-5"
              >
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-foreground-subtle">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <Badge key={skill._id} variant="accent">
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
