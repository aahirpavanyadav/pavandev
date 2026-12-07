import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LegalPageLayout } from "@/components/compliance/legal-page-layout";
import {
  COMPLIANCE_CONFIG,
  THIRD_PARTY_PROCESSORS,
} from "@/lib/compliance";

export const metadata: Metadata = {
  title: "Privacy Policy — pavandev.in",
  description:
    "DPDP Act, 2023 & Indian IT Rules privacy notice for pavandev.in detailing data collection, consent, third-party processors, retention, and Data Principal rights.",
  alternates: { canonical: "/privacy" },
};

async function PrivacyContent() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      summary="How Aahir Pavan Yadav (pavandev.in) collects, uses, secures, retains, and deletes personal data in alignment with India's Digital Personal Data Protection Act, 2023 (DPDP Act) and Information Technology Rules."
      currentPath="/privacy"
    >
      <section className="space-y-3">
        <h2>1. Data Fiduciary Identity &amp; Contact</h2>
        <p>
          <strong>pavandev.in</strong> is a personal software developer
          portfolio operated by{" "}
          <strong className="text-foreground">
            {COMPLIANCE_CONFIG.operatorName}
          </strong>{" "}
          from {COMPLIANCE_CONFIG.location}. For privacy inquiries, consent
          withdrawal, or Data Principal rights requests, contact{" "}
          <a href={`mailto:${COMPLIANCE_CONFIG.contactEmail}`}>
            {COMPLIANCE_CONFIG.contactEmail}
          </a>
          .
        </p>
        <p>
          <em>Note:</em> As an individual portfolio website, {COMPLIANCE_CONFIG.siteName} is not a Significant Data Fiduciary and has not appointed a statutory Data Protection Officer unless notified under applicable Indian law.
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Personal Data Collected &amp; Purpose</h2>
        <ul>
          <li>
            <strong>Public Browsing:</strong> No personal account data,
            advertising identifiers, or behavioral tracking cookies are collected
            when browsing portfolio pages.
          </li>
          <li>
            <strong>Account Registration &amp; Authentication:</strong> Email
            address, full name, password hash (managed by Supabase Auth), or
            optional Google OAuth profile metadata (email, name, avatar URL) to
            create and secure your account.
          </li>
          <li>
            <strong>Profile &amp; Avatar Uploads:</strong> Optional username,
            bio, and profile image (JPEG/PNG/WebP up to 2 MB) stored in your
            user-scoped Supabase Storage folder.
          </li>
          <li>
            <strong>Contact Form Inquiries:</strong> Name, email address,
            subject, and message submitted by verified signed-in users,
            processed solely to respond to your inquiry and prevent spam.
          </li>
          <li>
            <strong>Security &amp; Consent Audit Logs:</strong> Rate-limit
            counters, Cloudflare Turnstile verification telemetry, and consent
            audit records (with one-way SHA-256 hashed IP addresses) to protect
            against abuse and evidence compliance.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>3. Legal Basis &amp; Consent</h2>
        <p>
          Under the DPDP Act, 2023, personal data is processed based on your{" "}
          <strong>free, specific, informed, unconditional, and unambiguous consent</strong>{" "}
          (for account creation and contact inquiries) or{" "}
          <strong>legitimate security/legal obligations</strong> (such as rate
          limiting, bot mitigation, and preventing unauthorized access). You may
          withdraw optional consent at any time via{" "}
          <Link href="/account/privacy">Account Privacy &amp; Data</Link>.
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Third-Party Processors &amp; Cross-Border Transfers</h2>
        <p>
          We rely on the following infrastructure processors. Primary user
          database and authentication records are hosted in{" "}
          <strong>Mumbai, India (ap-south-1)</strong>; edge routing and email
          delivery may involve cross-border processing subject to contractual
          safeguards:
        </p>
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-surface text-foreground">
              <tr>
                <th className="px-3 py-2.5 font-medium">Processor</th>
                <th className="px-3 py-2.5 font-medium">Purpose</th>
                <th className="px-3 py-2.5 font-medium">Region</th>
                <th className="px-3 py-2.5 font-medium">Data Shared</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {THIRD_PARTY_PROCESSORS.map((proc) => (
                <tr key={proc.name}>
                  <td className="px-3 py-2.5 font-medium text-foreground">
                    {proc.name}
                  </td>
                  <td className="px-3 py-2.5">{proc.purpose}</td>
                  <td className="px-3 py-2.5">{proc.region}</td>
                  <td className="px-3 py-2.5">{proc.dataShared}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2>5. Data Retention &amp; Deletion</h2>
        <ul>
          <li>
            <strong>Account &amp; Profile Data:</strong> Retained while your
            account remains active and deleted upon verified erasure request.
          </li>
          <li>
            <strong>Contact Inquiries:</strong> Retained only as long as needed
            to respond to and resolve your inquiry, or until you request
            erasure.
          </li>
          <li>
            <strong>Security &amp; Consent Logs:</strong> Minimal security
            records and consent audit logs may be retained only as required to
            demonstrate legal compliance or prevent abuse.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>6. Your Rights Under the DPDP Act, 2023</h2>
        <ul>
          <li>
            <strong>Right to Access:</strong> Export your personal data in JSON
            format from{" "}
            <Link href="/account/privacy">Account Privacy &amp; Data</Link>.
          </li>
          <li>
            <strong>Right to Correction &amp; Erasure:</strong> Update your
            profile directly or submit a correction/deletion request (see{" "}
            <Link href="/data-deletion">Data Deletion Instructions</Link>).
          </li>
          <li>
            <strong>Right to Withdraw Consent:</strong> Withdraw optional
            processing consent without affecting prior lawful processing.
          </li>
          <li>
            <strong>Right to Grievance Redressal:</strong> Contact our{" "}
            <Link href="/grievance">Grievance Redressal</Link> channel.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>7. Children&apos;s Privacy</h2>
        <p>
          pavandev.in is not directed at children under 18 years of age. We do
          not knowingly process personal data of minors without verifiable
          parental or lawful guardian consent.
        </p>
      </section>
    </LegalPageLayout>
  );
}

export default function PrivacyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <PrivacyContent />
    </Suspense>
  );
}
