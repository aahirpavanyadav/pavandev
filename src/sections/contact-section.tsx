import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { MagneticButton, ScrollReveal, SlideReveal } from "@/components/motion";
import {
  ButtonLink,
  Card,
  CardContent,
  Container,
  Eyebrow,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { safeExternalUrl } from "@/lib/url";
import type { ProfileData } from "@/types/portfolio";

export interface ContactSectionProps {
  profile: ProfileData;
}

/**
 * Contact section combining direct links from Sanity CMS and the validated contact form.
 */
export function ContactSection({ profile }: ContactSectionProps) {
  const githubUrl = safeExternalUrl(profile.githubUrl);
  const linkedinUrl = safeExternalUrl(profile.linkedinUrl);

  return (
    <Section id="contact" spacing="md" bordered>
      <Container className="space-y-8">
        <SlideReveal>
          <div className="space-y-1.5">
            <Eyebrow>Connect</Eyebrow>
            <Heading as="h2">Contact</Heading>
          </div>
        </SlideReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <ScrollReveal className="space-y-6 lg:col-span-2">
            <Text variant="muted">
              Have a project idea, collaboration, or question? Send a message
              using the form or reach out directly.
            </Text>

            <div className="space-y-3 text-sm text-foreground-muted">
              {profile.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-xs text-foreground transition-colors hover:text-accent sm:text-sm"
                  >
                    {profile.email}
                  </a>
                </div>
              )}
              {profile.location && (
                <div className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4 text-foreground-subtle"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {githubUrl && (
                <MagneticButton>
                  <ButtonLink href={githubUrl} variant="outline" size="sm" external>
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                </MagneticButton>
              )}
              {linkedinUrl && (
                <MagneticButton>
                  <ButtonLink
                    href={linkedinUrl}
                    variant="outline"
                    size="sm"
                    external
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                </MagneticButton>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-3">
            <Card>
              <CardContent className="mt-0">
                <ContactForm />
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
