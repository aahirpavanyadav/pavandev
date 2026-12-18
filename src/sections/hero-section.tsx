import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";
import {
  FadeIn,
  MagneticButton,
  SpotlightEffect,
  TextReveal,
} from "@/components/motion";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { safeExternalUrl } from "@/lib/url";
import type { ProfileData } from "@/types/portfolio";

export interface HeroSectionProps {
  profile: ProfileData;
}

/**
 * Editorial hero section with Apple/Linear-inspired staggered typography,
 * word-by-word name reveal, pulsating availability status, and cursor spotlight.
 */
export function HeroSection({ profile }: HeroSectionProps) {
  const isAvailable =
    profile.availabilityStatus === "active" ||
    profile.availabilityStatus === "open";
  const githubUrl = safeExternalUrl(profile.githubUrl);
  const linkedinUrl = safeExternalUrl(profile.linkedinUrl);
  const resumeUrl = safeExternalUrl(profile.resumeUrl);

  return (
    <SpotlightEffect className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-72 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_75%)]"
      />

      <Section spacing="lg" className="relative">
        <Container className="space-y-8">
          <FadeIn delay={0.02} yOffset={8}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {profile.availabilityStatus &&
                profile.availabilityStatus !== "unavailable" && (
                  <span className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface/90 px-2.5 py-1 font-mono text-xs text-foreground-muted backdrop-blur-xs">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      {isAvailable && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70 motion-reduce:animate-none" />
                      )}
                      <span
                        className={`relative inline-flex h-2 w-2 rounded-full ${
                          isAvailable ? "bg-success" : "bg-foreground-subtle"
                        }`}
                      />
                    </span>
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
          </FadeIn>

          <div className="space-y-4">
            <FadeIn delay={0.08} yOffset={8}>
              <Eyebrow>{profile.headline}</Eyebrow>
            </FadeIn>
            <Heading as="h1" size="display" className="max-w-3xl">
              <TextReveal text={profile.fullName} delay={0.1} stagger={0.055} />
            </Heading>
            {profile.shortBio && (
              <FadeIn delay={0.22} yOffset={10}>
                <Text variant="muted" size="lg" className="max-w-2xl">
                  {profile.shortBio}
                </Text>
              </FadeIn>
            )}
          </div>

          <FadeIn delay={0.3} yOffset={10}>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton>
                <ButtonLink href="/projects" variant="primary">
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </MagneticButton>
              <MagneticButton>
                <ButtonLink href="/contact" variant="secondary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact Me
                </ButtonLink>
              </MagneticButton>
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
          </FadeIn>

          <FadeIn delay={0.42} yOffset={6}>
            <div className="pt-2">
              <a
                href="#projects"
                aria-label="Scroll to selected projects"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground-subtle transition-colors hover:text-foreground"
              >
                <ArrowDown
                  className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none"
                  aria-hidden="true"
                />
                <span>Scroll to explore</span>
              </a>
            </div>
          </FadeIn>
        </Container>
      </Section>
    </SpotlightEffect>
  );
}
