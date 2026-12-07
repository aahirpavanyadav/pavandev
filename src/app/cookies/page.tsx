import type { Metadata } from "next";
import { Suspense } from "react";
import { CookiePreferences } from "@/components/compliance/cookie-preferences";
import { LegalPageLayout } from "@/components/compliance/legal-page-layout";

export const metadata: Metadata = {
  title: "Cookie & Storage Notice — pavandev.in",
  description:
    "Transparent inventory of cookies, localStorage, and sessionStorage used on pavandev.in.",
  alternates: { canonical: "/cookies" },
};

async function CookiesContent() {
  return (
    <LegalPageLayout
      eyebrow="Transparency"
      title="Cookie &amp; Storage Notice"
      summary="An accurate inventory of cookies and browser storage used on pavandev.in. We do not use advertising trackers or third-party analytics."
      currentPath="/cookies"
    >
      <section className="space-y-4">
        <h2>1. Active Storage &amp; Preferences</h2>
        <CookiePreferences />
      </section>

      <section className="space-y-3">
        <h2>2. Exact Storage Keys Used</h2>
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-surface text-foreground">
              <tr>
                <th className="px-3 py-2.5 font-medium">Key / Cookie</th>
                <th className="px-3 py-2.5 font-medium">Mechanism</th>
                <th className="px-3 py-2.5 font-medium">Category</th>
                <th className="px-3 py-2.5 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-3 py-2.5 font-mono text-foreground">
                  sb-*-auth-token
                </td>
                <td className="px-3 py-2.5">HTTP Cookie</td>
                <td className="px-3 py-2.5">Strictly Necessary</td>
                <td className="px-3 py-2.5">
                  Maintains your authenticated Supabase session
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-mono text-foreground">
                  pavandev-theme
                </td>
                <td className="px-3 py-2.5">localStorage</td>
                <td className="px-3 py-2.5">Functional Preference</td>
                <td className="px-3 py-2.5">
                  Remembers Light, Dark, or System color theme
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-mono text-foreground">
                  pavandev-contact-draft
                </td>
                <td className="px-3 py-2.5">sessionStorage</td>
                <td className="px-3 py-2.5">Strictly Necessary</td>
                <td className="px-3 py-2.5">
                  Preserves unsent contact form text during login redirect
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-mono text-foreground">
                  Cloudflare Turnstile
                </td>
                <td className="px-3 py-2.5">Widget / Edge</td>
                <td className="px-3 py-2.5">Strictly Necessary Security</td>
                <td className="px-3 py-2.5">
                  Prevents automated spam on the contact form
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </LegalPageLayout>
  );
}

export default function CookiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CookiesContent />
    </Suspense>
  );
}
