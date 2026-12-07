import { NextResponse } from "next/server";
import { recordConsentAudit } from "@/lib/privacy-audit";
import { getAuthSession } from "@/lib/supabase/server";
import { consentRecordSchema } from "@/validations/privacy";

const MAX_BODY_BYTES = 16 * 1024;

export async function GET() {
  const { supabase, user } = await getAuthSession();
  if (!user) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 },
    );
  }

  const { data, error } = await supabase
    .from("consent_records")
    .select("id, purpose, granted, policy_version, source, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    if (error.code === "42P01") {
      return NextResponse.json({ ok: true, records: [], pendingMigration: true });
    }
    return NextResponse.json(
      { ok: false, message: "Unable to load consent records." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, records: data ?? [] });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const { user } = await getAuthSession();
  if (!user) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 },
    );
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload too large." },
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

  const parsed = consentRecordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid consent payload.",
      },
      { status: 400 },
    );
  }

  if (parsed.data.purpose === "account_essential" && !parsed.data.granted) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Essential account processing cannot be withdrawn while the account remains active. Submit an account deletion request instead.",
      },
      { status: 400 },
    );
  }

  const audit = await recordConsentAudit({
    userId: user.id,
    email: user.email,
    purpose: parsed.data.purpose,
    granted: parsed.data.granted,
    source: parsed.data.source,
    request,
  });

  if (!audit.recorded) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Consent audit storage is not yet initialized. Please try again after migration.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
