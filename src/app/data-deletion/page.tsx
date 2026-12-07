import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LegalPageLayout } from "@/components/compliance/legal-page-layout";
import { COMPLIANCE_CONFIG } from "@/lib/compliance";

export const metadata: Metadata = {
  title: "Data Deletion & Privacy Rights — pavandev.in",
  description:
    "How to export, correct, or permanently delete your account and personal data on pavandev.in.",
  alternates: { canonical: "/data-deletion" },
};

async function DataDeletionContent() {
  return (
    <LegalPageLayout
      eyebrow="Data Principal Rights"
      title="Data Deletion &amp; Privacy Rights"
      summary="Clear instructions to access, export, correct, or permanently erase your personal data from pavandev.in."
      currentPath="/data-deletion"
    >
      <section className="space-y-3">
        <h2>1. Self-Service Deletion &amp; Export (Recommended)</h2>
        <p>
          If you have an active account on pavandev.in, sign in and open{" "}
          <Link href="/account/privacy">Account &rarr; Privacy &amp; Data</Link>
          . From there you can:
        </p>
        <ul>
          <li>Download a complete JSON export of your stored data.</li>
          <li>Withdraw optional consent (such as contact inquiry consent).</li>
          <li>
            Submit an{" "}
            <strong className="text-foreground">
              Account &amp; Data Deletion (Erasure)
            </strong>{" "}
            request directly.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>2. Email Deletion Request</h2>
        <p>
          If you cannot access your account or prefer to request erasure by
          email, write to{" "}
          <a href={`mailto:${COMPLIANCE_CONFIG.contactEmail}`}>
            {COMPLIANCE_CONFIG.contactEmail}
          </a>{" "}
          from your registered email address with the subject{" "}
          <code className="font-mono text-foreground">
            Data Deletion Request — pavandev.in
          </code>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Google OAuth Users</h2>
        <p>
          If you signed in using Google OAuth, deleting your pavandev.in account
          removes your stored profile, avatar, and submissions from our database.
          You can also revoke pavandev.in access at any time in your{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Account Permissions
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. What Is Deleted &amp; Retention Exceptions</h2>
        <ul>
          <li>
            <strong>Deleted:</strong> Your authentication user record, profile,
            uploaded avatar file, and associated contact submissions.
          </li>
          <li>
            <strong>Minimal Compliance Exception:</strong> Non-reconstructive
            security rate-limit counters or compliance audit records may be
            retained briefly only where required by law or to prevent abuse.
          </li>
          <li>
            <strong>Timeline:</strong> Verified erasure requests are processed
            within 7–15 business days (and within statutory Indian timelines).
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}

export default function DataDeletionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <DataDeletionContent />
    </Suspense>
  );
}
