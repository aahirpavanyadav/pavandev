import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/supabase/server";
import { privacyRequestSchema } from "@/validations/privacy";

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
    .from("privacy_requests")
    .select("id, request_type, status, details, admin_notes, created_at, updated_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    if (error.code === "42P01") {
      return NextResponse.json({ ok: true, requests: [], pendingMigration: true });
    }
    return NextResponse.json(
      { ok: false, message: "Unable to load privacy requests." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, requests: data ?? [] });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const { supabase, user } = await getAuthSession();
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

  const parsed = privacyRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message:
          parsed.error.issues[0]?.message ?? "Invalid privacy request payload.",
      },
      { status: 400 },
    );
  }

  const { error } = await supabase.from("privacy_requests").insert({
    user_id: user.id,
    request_type: parsed.data.requestType,
    details: parsed.data.details,
    status: "open",
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        message:
          error.code === "42P01"
            ? "Privacy request storage is pending database migration."
            : "Unable to record your privacy request right now.",
      },
      { status: error.code === "42P01" ? 503 : 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
