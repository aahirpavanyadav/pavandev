import { defineQuery } from "next-sanity";
import { client } from "./client";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

const PROJECT_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  summary,
  category,
  status,
  "thumbnail": thumbnail {
    "url": asset->url,
    alt
  },
  techStack,
  githubUrl,
  liveUrl,
  featured,
  order,
  overview,
  problem,
  solution,
  features,
  architecture,
  "screenshots": screenshots[] {
    "url": asset->url,
    alt,
    caption
  }
`;

export const PORTFOLIO_QUERY = defineQuery(`{
  "profile": *[_type == "profile"] | order(_updatedAt desc)[0] {
    _id,
    fullName,
    headline,
    shortBio,
    location,
    availabilityStatus,
    availabilityLabel,
    email,
    githubUrl,
    linkedinUrl,
    resumeUrl
  },
  "siteSettings": *[_type == "siteSettings"] | order(_updatedAt desc)[0] {
    _id,
    siteTitle,
    siteDescription,
    sections[] {
      key,
      label,
      visible
    }
  },
  "projects": *[_type == "project"] | order(coalesce(order, 0) asc, _createdAt desc) {
    ${PROJECT_FIELDS}
  },
  "skills": *[_type == "skill"] | order(coalesce(order, 0) asc, name asc) {
    _id,
    name,
    category,
    order
  },
  "experience": *[_type == "experience"] | order(coalesce(order, 0) asc, _createdAt desc) {
    _id,
    role,
    organization,
    period,
    description,
    order
  },
  "education": *[_type == "education"] | order(coalesce(order, 0) asc, _createdAt desc) {
    _id,
    institution,
    degree,
    period,
    location,
    details,
    order
  },
  "achievements": *[_type == "achievement"] | order(coalesce(order, 0) asc, _createdAt desc) {
    _id,
    title,
    issuer,
    date,
    description,
    order
  },
  "posts": *[_type == "post"] | order(publishedAt desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt
  }
}`);

export const PROJECTS_QUERY = defineQuery(
  `*[_type == "project"] | order(coalesce(order, 0) asc, _createdAt desc) {
    ${PROJECT_FIELDS}
  }`,
);

export const PROJECT_BY_SLUG_QUERY = defineQuery(
  `*[_type == "project" && slug.current == $slug][0] {
    ${PROJECT_FIELDS}
  }`,
);

const EMPTY_PORTFOLIO: PortfolioData = {
  profile: null,
  siteSettings: null,
  projects: [],
  skills: [],
  experience: [],
  education: [],
  achievements: [],
  posts: [],
};

/**
 * Fetches all portfolio data from Sanity without CDN caching so Studio edits appear promptly.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    const data = await client
      .withConfig({ useCdn: false })
      .fetch<PortfolioData>(PORTFOLIO_QUERY);
    return data ?? EMPTY_PORTFOLIO;
  } catch {
    return EMPTY_PORTFOLIO;
  }
}

/**
 * Fetches all projects ordered for the dedicated /projects page.
 */
export async function getProjects(): Promise<ProjectItem[]> {
  try {
    const projects = await client
      .withConfig({ useCdn: false })
      .fetch<ProjectItem[]>(PROJECTS_QUERY);
    return projects ?? [];
  } catch {
    return [];
  }
}

/**
 * Fetches a single project by its slug for /projects/[slug].
 */
export async function getProjectBySlug(
  slug: string,
): Promise<ProjectItem | null> {
  try {
    const project = await client
      .withConfig({ useCdn: false })
      .fetch<ProjectItem | null>(PROJECT_BY_SLUG_QUERY, { slug });
    return project ?? null;
  } catch {
    return null;
  }
}
