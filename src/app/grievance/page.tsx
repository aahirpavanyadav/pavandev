import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LegalPageLayout } from "@/components/compliance/legal-page-layout";
import { COMPLIANCE_CONFIG } from "@/lib/compliance";

export const metadata: Metadata = {
  title: "Grievance Redressal — pavandev.in",
  description:
    "Grievance redressal mechanism for privacy, data protection, and content concerns on pavandev.in.",
  alternates: { canonical: "/grievance" },
};

async function GrievanceContent() {
  return (
    <LegalPageLayout
      eyebrow="Redressal"
      title="Grievance Redressal"
      summary="How to raise a privacy, data protection, or content grievance regarding pavandev.in."
      currentPath="/grievance"
    >
      <section className="space-y-3">
        <h2>1. Primary Grievance Contact</h2>
        <div className="rounded-md border border-border bg-surface-subtle p-4 text-xs space-y-1.5">
          <p>
            <strong className="text-foreground">Operator / Contact:</strong>{" "}
            {COMPLIANCE_CONFIG.operatorName}
          </p>
          <p>
            <strong className="text-foreground">Email:</strong>{" "}
            <a href={`mailto:${COMPLIANCE_CONFIG.contactEmail}`}>
              {COMPLIANCE_CONFIG.contactEmail}
            </a>
          </p>
          <p>
            <strong className="text-foreground">Location:</strong>{" "}
            {COMPLIANCE_CONFIG.location}
          </p>
          <p>
            <strong className="text-foreground">In-App Portal:</strong>{" "}
            <Link href="/account/privacy">Account &rarr; Privacy &amp; Data</Link>
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2>2. How to Submit a Grievance</h2>
        <ul>
          <li>
            Signed-in users can submit a tracked{" "}
            <strong>Privacy Grievance</strong> directly from{" "}
            <Link href="/account/privacy">Account &rarr; Privacy &amp; Data</Link>
            .
          </li>
          <li>
            You may also email{" "}
            <a href={`mailto:${COMPLIANCE_CONFIG.contactEmail}`}>
              {COMPLIANCE_CONFIG.contactEmail}
            </a>{" "}
            with the subject{" "}
            <code className="font-mono text-foreground">
              Privacy Grievance — pavandev.in
            </code>
            , including your registered email and details of the concern.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>3. Response Timelines &amp; Escalation</h2>
        <p>
          We acknowledge privacy grievances promptly and aim to resolve them
          within 15–30 days in alignment with Indian IT Rules and the DPDP Act,
          2023. If a grievance remains unresolved, Data Principals may escalate
          the matter to the Data Protection Board of India once operational
          under the DPDP Rules, 2025.
        </p>
      </section>
    </LegalPageLayout>
  );
}

export default function GrievancePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <GrievanceContent />
    </Suspense>
  );
}
