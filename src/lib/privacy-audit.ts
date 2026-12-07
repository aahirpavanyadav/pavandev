import { createHash } from "node:crypto";
import { COMPLIANCE_CONFIG, type ConsentPurpose } from "@/lib/compliance";
import { createAdminClient } from "@/lib/supabase/admin-client";

/**
 * Produces a one-way SHA-256 hash of a client IP address for audit minimization.
 */
export function hashClientIp(ip: string | null | undefined): string | null {
  if (!ip || ip === "unknown") return null;
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

/**
 * Extracts a normalized client IP from request headers.
 */
export function extractClientIp(request: Request): string {
  const raw =
    request.headers.get("x-vercel-forwarded-for") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for") ??
    "";
  const first = raw.split(",")[0]?.trim();
  if (!first) return "unknown";
  return first.replace(/^::ffff:/i, "").slice(0, 64);
}

/**
 * Records a consent event best-effort using the server-side admin client.
 * Never throws so primary user flows are not blocked if consent table is pending migration.
 */
export async function recordConsentAudit({
  userId,
  email,
  purpose,
  granted,
  source,
  request,
}: {
  userId: string;
  email?: string | null;
  purpose: ConsentPurpose;
  granted: boolean;
  source: "register" | "contact" | "account_privacy" | "oauth";
  request?: Request;
}): Promise<{ recorded: boolean; error?: string }> {
  const adminClient = createAdminClient();
  if (!adminClient) {
    return { recorded: false, error: "admin_client_unavailable" };
  }

  const ip = request ? extractClientIp(request) : null;
  const userAgent = request?.headers.get("user-agent")?.slice(0, 256) ?? null;

  try {
    const { error } = await adminClient.from("consent_records").insert({
      user_id: userId,
      subject_email: email ?? null,
      purpose,
      granted,
      policy_version: COMPLIANCE_CONFIG.policyVersion,
      source,
      ip_hash: hashClientIp(ip),
      user_agent: userAgent,
    });

    if (error) {
      return { recorded: false, error: error.message };
    }
    return { recorded: true };
  } catch {
    return { recorded: false, error: "unexpected_error" };
  }
}
