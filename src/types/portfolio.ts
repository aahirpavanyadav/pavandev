export type SectionKey =
  | "projects"
  | "experience"
  | "education"
  | "skills"
  | "achievements"
  | "blog"
  | "contact";

export interface ProfileData {
  _id: string;
  fullName: string;
  headline: string;
  shortBio?: string | null;
  location?: string | null;
  availabilityStatus?: "active" | "open" | "unavailable" | null;
  availabilityLabel?: string | null;
  email?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  resumeUrl?: string | null;
}

export interface SanityImageAsset {
  url?: string | null;
  alt?: string | null;
  caption?: string | null;
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug?: string | null;
  summary: string;
  category?: string | null;
  status?: string | null;
  thumbnail?: SanityImageAsset | null;
  techStack?: string[] | null;
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured?: boolean | null;
  order?: number | null;
  overview?: string | null;
  problem?: string | null;
  solution?: string | null;
  features?: string[] | null;
  architecture?: string | null;
  screenshots?: SanityImageAsset[] | null;
}

export interface SkillItem {
  _id: string;
  name: string;
  category?: string | null;
  order?: number | null;
}

export interface ExperienceItem {
  _id: string;
  role: string;
  organization: string;
  period: string;
  description?: string | null;
  order?: number | null;
}

export interface EducationItem {
  _id: string;
  institution: string;
  degree: string;
  period?: string | null;
  location?: string | null;
  details?: string | null;
  order?: number | null;
}

export interface AchievementItem {
  _id: string;
  title: string;
  issuer?: string | null;
  date?: string | null;
  description?: string | null;
  order?: number | null;
}

export interface PostItem {
  _id: string;
  title: string;
  slug?: string | null;
  publishedAt?: string | null;
  excerpt?: string | null;
}

export interface SectionConfig {
  key: SectionKey;
  label: string;
  visible?: boolean | null;
}

export interface SiteSettingsData {
  _id: string;
  siteTitle?: string | null;
  siteDescription?: string | null;
  sections?: SectionConfig[] | null;
}

export interface PortfolioData {
  profile: ProfileData | null;
  siteSettings: SiteSettingsData | null;
  projects: ProjectItem[];
  skills: SkillItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  posts: PostItem[];
}
