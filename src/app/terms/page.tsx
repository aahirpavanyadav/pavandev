import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LegalPageLayout } from "@/components/compliance/legal-page-layout";
import { COMPLIANCE_CONFIG } from "@/lib/compliance";

export const metadata: Metadata = {
  title: "Terms of Use — pavandev.in",
  description:
    "Terms of Use governing access to pavandev.in, user accounts, portfolio content, and contact submissions.",
  alternates: { canonical: "/terms" },
};

async function TermsContent() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Terms"
      title="Terms of Use"
      summary="Rules and conditions governing your access to pavandev.in, user accounts, and contact submissions."
      currentPath="/terms"
    >
      <section className="space-y-3">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing{" "}
          <strong className="text-foreground">
            {COMPLIANCE_CONFIG.siteUrl}
          </strong>{" "}
          or creating an account, you agree to these Terms of Use and our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Acceptable Use &amp; Account Security</h2>
        <ul>
          <li>
            You must provide accurate information when registering or submitting
            contact inquiries.
          </li>
          <li>
            You are responsible for safeguarding your account credentials and
            not sharing access with unauthorized parties.
          </li>
          <li>
            Automated scraping, spam, rate-limit circumvention, CAPTCHA bypass
            attempts, or unauthorized probing of APIs and admin routes are
            strictly prohibited.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>3. Intellectual Property</h2>
        <p>
          Unless explicitly stated otherwise (such as open-source repositories
          linked on GitHub), all original text, design, code, and project
          presentations on pavandev.in belong to{" "}
          {COMPLIANCE_CONFIG.operatorName}.
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Disclaimer &amp; Availability</h2>
        <p>
          This portfolio website is provided on an &ldquo;as is&rdquo; basis for
          informational and professional communication purposes. While
          reasonable security and uptime measures are maintained, uninterrupted
          availability is not guaranteed.
        </p>
      </section>

      <section className="space-y-3">
        <h2>5. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India, including the
          Information Technology Act, 2000 and the Digital Personal Data
          Protection Act, 2023. Subject to applicable law, disputes shall be
          subject to the jurisdiction of competent courts in Hyderabad,
          Telangana, India.
        </p>
      </section>
    </LegalPageLayout>
  );
}

export default function TermsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <TermsContent />
    </Suspense>
  );
}
