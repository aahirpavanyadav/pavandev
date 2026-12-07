import type { NavItem } from "@/components/navbar";
import type { SectionConfig } from "@/types/portfolio";

export const DEFAULT_SECTIONS: readonly SectionConfig[] = [
  { key: "projects", label: "Projects", visible: true },
  { key: "experience", label: "Experience", visible: true },
  { key: "education", label: "Education", visible: true },
  { key: "skills", label: "Skills", visible: true },
  { key: "achievements", label: "Achievements", visible: true },
  { key: "blog", label: "Blog", visible: true },
  { key: "contact", label: "Contact", visible: true },
];

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Builds consistent main navigation items across all routes.
 */
export function buildNavItems(
  sections?: readonly SectionConfig[] | null,
): NavItem[] {
  if (!sections || sections.length === 0) {
    return [...PRIMARY_NAV_ITEMS];
  }

  const visibleKeys = new Set(
    sections
      .filter((section) => section.visible !== false)
      .map((section) => section.key),
  );

  const items: NavItem[] = [];
  if (visibleKeys.has("projects")) {
    items.push({ label: "Work", href: "/projects" });
  }
  items.push({ label: "About", href: "/about" });
  if (visibleKeys.has("contact")) {
    items.push({ label: "Contact", href: "/contact" });
  }
  return items;
}
