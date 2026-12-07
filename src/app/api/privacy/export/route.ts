import { NextResponse } from "next/server";
import { COMPLIANCE_CONFIG } from "@/lib/compliance";
import { getAuthSession } from "@/lib/supabase/server";

export async function GET() {
  const { supabase, user, profile } = await getAuthSession();
  if (!user) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 },
    );
  }

  const [submissionsRes, consentsRes, requestsRes] = await Promise.all([
    supabase
      .from("contact_submissions")
      .select("id, name, email, subject, message, status, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("consent_records")
      .select("id, purpose, granted, policy_version, source, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("privacy_requests")
      .select("id, request_type, status, details, created_at, updated_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const exportPayload = {
    exportedAt: new Date().toISOString(),
    dataFiduciary: {
      name: COMPLIANCE_CONFIG.operatorName,
      website: COMPLIANCE_CONFIG.siteUrl,
      contactEmail: COMPLIANCE_CONFIG.contactEmail,
    },
    account: {
      id: user.id,
      email: user.email,
      emailConfirmedAt: user.email_confirmed_at ?? null,
      createdAt: user.created_at,
      providers: (user.identities ?? []).map((item) => item.provider),
    },
    profile: profile
      ? {
          fullName: profile.full_name,
          username: profile.username,
          bio: profile.bio,
          avatarUrl: profile.avatar_url,
          updatedAt: profile.updated_at,
        }
      : null,
    contactSubmissions: submissionsRes.error ? [] : (submissionsRes.data ?? []),
    consentRecords: consentsRes.error ? [] : (consentsRes.data ?? []),
    privacyRequests: requestsRes.error ? [] : (requestsRes.data ?? []),
  };

  return new NextResponse(JSON.stringify(exportPayload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pavandev-data-export.json"',
      "Cache-Control": "no-store",
    },
  });
}
