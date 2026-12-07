import { NextResponse } from "next/server";
import { Resend } from "resend";
import { recordConsentAudit } from "@/lib/privacy-audit";
import { createAdminClient } from "@/lib/supabase/admin-client";
import { createClient } from "@/lib/supabase/server";
import { contactSchema } from "@/validations/contact";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_SECONDS = 600;
const RATE_LIMIT_MAX_REQUESTS = 5;
const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const EXPECTED_HOSTNAMES = new Set(["pavandev.in", "www.pavandev.in"]);
const EXPECTED_ACTION = "contact";

interface TurnstileVerifyResponse {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
}

function normalizeIp(raw: string | null): string | null {
  if (!raw) return null;
  const first = raw.split(",")[0]?.trim();
  if (!first) return null;
  const withoutMappedPrefix = first.replace(/^::ffff:/i, "");
  return withoutMappedPrefix.slice(0, 64);
}

function getClientIp(request: Request): string {
  return (
    normalizeIp(request.headers.get("x-vercel-forwarded-for")) ??
    normalizeIp(request.headers.get("x-real-ip")) ??
    normalizeIp(request.headers.get("x-forwarded-for")) ??
    "unknown"
  );
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripHeaderNewlines(value: string): string {
  return value.replaceAll(/[\r\n]+/g, " ").trim();
}

function isAllowedTurnstileHostname(hostname: string | undefined): boolean {
  if (!hostname) return false;
  if (process.env.VERCEL_ENV === "production") {
    return EXPECTED_HOSTNAMES.has(hostname);
  }
  return (
    EXPECTED_HOSTNAMES.has(hostname) ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  );
}

async function verifyTurnstileToken({
  token,
  secretKey,
  remoteIp,
}: {
  token: string;
  secretKey: string;
  remoteIp: string;
}): Promise<{ valid: boolean; reason?: string }> {
  const formData = new URLSearchParams();
  formData.append("secret", secretKey);
  formData.append("response", token);
  if (remoteIp !== "unknown") {
    formData.append("remoteip", remoteIp);
  }

  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData.toString(),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    return { valid: false, reason: "verification_unavailable" };
  }

  const result = (await response.json()) as TurnstileVerifyResponse;
  if (result.success !== true) {
    return { valid: false, reason: "invalid_or_expired_token" };
  }

  if (!isAllowedTurnstileHostname(result.hostname)) {
    return { valid: false, reason: "hostname_mismatch" };
  }

  if (result.action && result.action !== EXPECTED_ACTION) {
    return { valid: false, reason: "action_mismatch" };
  }

  return { valid: true };
}

async function getAuthenticatedUser() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) {
    return { configured: false as const, user: null };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    return { configured: true as const, user: null };
  }
  return { configured: true as const, user: data.user };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload is too large." },
      { status: 413 },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to read request body." },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload is too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  // Silently accept honeypot-triggered submissions without processing
  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website.length > 0
  ) {
    return NextResponse.json({
      ok: true,
      message: "Your message has been sent successfully.",
    });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const adminClient = createAdminClient();
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();

  if (
    !adminClient ||
    !turnstileSecret ||
    !apiKey ||
    !contactEmail ||
    !fromEmail
  ) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Contact service is not configured yet. Please reach out directly via email.",
      },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);

  // Persistent atomic rate limiting in Supabase Postgres
  try {
    const { data: allowed, error: rateError } = await adminClient.rpc(
      "check_rate_limit",
      {
        p_key: `contact:${ip}`,
        p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
        p_max_requests: RATE_LIMIT_MAX_REQUESTS,
      },
    );

    if (rateError) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to verify request rate limit. Please try again.",
        },
        { status: 503 },
      );
    }

    if (allowed === false) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many requests. Please try again in a few minutes.",
        },
        { status: 429 },
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to verify request rate limit. Please try again.",
      },
      { status: 503 },
    );
  }

  let authResult: Awaited<ReturnType<typeof getAuthenticatedUser>>;
  try {
    authResult = await getAuthenticatedUser();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Authentication service is temporarily unavailable.",
      },
      { status: 503 },
    );
  }

  if (!authResult.configured) {
    return NextResponse.json(
      {
        ok: false,
        message: "Authentication service is not configured yet.",
      },
      { status: 503 },
    );
  }

  if (!authResult.user) {
    return NextResponse.json(
      {
        ok: false,
        code: "UNAUTHENTICATED",
        message: "Please sign in to send a message.",
      },
      { status: 401 },
    );
  }

  if (!authResult.user.email_confirmed_at) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_UNVERIFIED",
        message: "Please verify your email address before sending a message.",
      },
      { status: 403 },
    );
  }

  const { name, email, subject, message, turnstileToken } = parsed.data;

  // Mandatory Cloudflare Turnstile Siteverify before DB insert or Resend
  try {
    const verification = await verifyTurnstileToken({
      token: turnstileToken,
      secretKey: turnstileSecret,
      remoteIp: ip,
    });

    if (!verification.valid) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "CAPTCHA verification failed or expired. Please complete the check and try again.",
        },
        { status: 400 },
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to verify CAPTCHA right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }

  const cleanSubject = stripHeaderNewlines(subject);

  const { error: dbError } = await adminClient
    .from("contact_submissions")
    .insert({
      user_id: authResult.user.id,
      name,
      email,
      subject: cleanSubject,
      message,
      status: "pending",
    });

  if (dbError) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to save your message right now. Please try again later.",
      },
      { status: 500 },
    );
  }

  await recordConsentAudit({
    userId: authResult.user.id,
    email,
    purpose: "contact_inquiry",
    granted: parsed.data.consentAccepted,
    source: "contact",
    request,
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [contactEmail],
      replyTo: email,
      subject: `[Portfolio Contact] ${cleanSubject}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111214;">
          <h2 style="margin: 0 0 16px;">New Portfolio Contact Message</h2>
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: 0; border-top: 1px solid #e2e4e9; margin: 16px 0;" />
          <p style="margin: 0; white-space: pre-wrap;">${safeMessage}</p>
        </div>
      `,
      text: [
        "New Portfolio Contact Message",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${cleanSubject}`,
        "",
        message,
      ].join("\n"),
    });

    if (error || !data?.id) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to send your message right now. Please try again later.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to send your message right now. Please try again later.",
      },
      { status: 502 },
    );
  }
}
