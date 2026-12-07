export const COMPLIANCE_CONFIG = {
  siteName: "pavandev.in",
  siteUrl: "https://www.pavandev.in",
  operatorName: "Aahir Pavan Yadav",
  contactEmail: "aahirpavanyadav@gmail.com",
  location: "Hyderabad, Telangana, India",
  policyVersion: "2026-12-07",
  effectiveDate: "December 7, 2026",
} as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Notice", href: "/cookies" },
  { label: "Data Deletion", href: "/data-deletion" },
  { label: "Grievance Redressal", href: "/grievance" },
] as const;

export type ConsentPurpose =
  | "account_essential"
  | "contact_inquiry"
  | "privacy_policy_ack";

export const CONSENT_PURPOSE_LABELS: Record<
  ConsentPurpose,
  { title: string; description: string; withdrawable: boolean }
> = {
  account_essential: {
    title: "Account & Authentication",
    description:
      "Necessary to create and secure your account, verify your email, and manage your profile.",
    withdrawable: false,
  },
  contact_inquiry: {
    title: "Contact & Project Inquiries",
    description:
      "Allows processing your name, email, subject, and message to respond to your inquiry.",
    withdrawable: true,
  },
  privacy_policy_ack: {
    title: "Privacy Notice Acknowledgement",
    description:
      "Records your acknowledgement of the Privacy Policy and Terms of Use.",
    withdrawable: false,
  },
};

export interface ProcessorInfo {
  name: string;
  purpose: string;
  region: string;
  dataShared: string;
}

export const THIRD_PARTY_PROCESSORS: ProcessorInfo[] = [
  {
    name: "Supabase",
    purpose: "Authentication, PostgreSQL database, and avatar storage",
    region: "Mumbai, India (ap-south-1)",
    dataShared:
      "Account email, encrypted password hash or OAuth identity, profile details, avatar image, contact messages, consent logs",
  },
  {
    name: "Vercel",
    purpose: "Application hosting, edge routing, and serverless execution",
    region: "Global Edge / Serverless",
    dataShared: "HTTP request metadata, IP address in transient server logs",
  },
  {
    name: "Cloudflare Turnstile",
    purpose: "Bot and spam prevention on the contact form",
    region: "Global Edge",
    dataShared: "Verification challenge telemetry and client IP during form check",
  },
  {
    name: "Resend",
    purpose: "Transactional contact notification email delivery",
    region: "Asia Pacific / Global",
    dataShared: "Sender name, email address, subject, and contact message",
  },
  {
    name: "Google OAuth",
    purpose: "Optional single sign-on authentication",
    region: "Global",
    dataShared: "Email address, display name, and profile avatar URL (if chosen)",
  },
  {
    name: "Sanity CMS",
    purpose: "Public portfolio project and profile content delivery",
    region: "Global CDN",
    dataShared: "No visitor personal data collected by Sanity on public pages",
  },
];
