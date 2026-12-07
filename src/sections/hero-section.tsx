import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { safeExternalUrl } from "@/lib/url";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import type { ProfileData } from "@/types/portfolio";

export interface HeroSectionProps {
  profile: ProfileData;
}

/**
 * Editorial hero section displaying profile identity, status, bio, and primary links.
 */
export function HeroSection({ profile }: HeroSectionProps) {
  const isAvailable =
    profile.availabilityStatus === "active" ||
    profile.availabilityStatus === "open";
  const githubUrl = safeExternalUrl(profile.githubUrl);
  const linkedinUrl = safeExternalUrl(profile.linkedinUrl);
  const resumeUrl = safeExternalUrl(profile.resumeUrl);

  return (
    <Section spacing="lg">
      <Container className="space-y-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {profile.availabilityStatus &&
            profile.availabilityStatus !== "unavailable" && (
              <span className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground-muted">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isAvailable ? "bg-success" : "bg-foreground-subtle"
                  }`}
                  aria-hidden="true"
                />
                <span>{profile.availabilityLabel || "Active"}</span>
              </span>
            )}
          {profile.location && (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground-subtle">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          )}
        </div>

        <div className="space-y-4">
          <Eyebrow>{profile.headline}</Eyebrow>
          <Heading as="h1" size="display" className="max-w-3xl">
            {profile.fullName}
          </Heading>
          {profile.shortBio && (
            <Text variant="muted" size="lg" className="max-w-2xl">
              {profile.shortBio}
            </Text>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/projects" variant="primary">
            View Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact Me
          </ButtonLink>
          {githubUrl && (
            <ButtonLink href={githubUrl} variant="outline" external>
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}
          {linkedinUrl && (
            <ButtonLink href={linkedinUrl} variant="outline" external>
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}
          {resumeUrl && (
            <ButtonLink href={resumeUrl} variant="ghost" external>
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}
        </div>
      </Container>
    </Section>
  );
}
