import type { MetadataRoute } from "next";
import { hasProjectDetails } from "@/components/project-card";
import { getProjects } from "@/sanity/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();

  const detailEntries: MetadataRoute.Sitemap = projects
    .filter((project) => hasProjectDetails(project) && project.slug)
    .map((project) => ({
      url: `https://www.pavandev.in/projects/${project.slug}`,
      lastModified: new Date("2026-12-06"),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [
    {
      url: "https://www.pavandev.in",
      lastModified: new Date("2026-12-06"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.pavandev.in/projects",
      lastModified: new Date("2026-12-06"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.pavandev.in/about",
      lastModified: new Date("2026-12-06"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.pavandev.in/contact",
      lastModified: new Date("2026-12-06"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.pavandev.in/privacy",
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "https://www.pavandev.in/terms",
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "https://www.pavandev.in/cookies",
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://www.pavandev.in/data-deletion",
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "https://www.pavandev.in/grievance",
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...detailEntries,
  ];
}
