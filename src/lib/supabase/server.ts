import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export interface UserProfileRecord {
  id: string;
  full_name: string | null;
  username: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: "user" | "admin";
  suspended: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Creates a Supabase server client wired to Next.js cookies.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // Called from a Server Component where setting cookies is a no-op
          }
        },
      },
    },
  );
}

/**
 * Returns the authenticated Supabase user and profile, or null if unauthenticated.
 */
export async function getAuthSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle<UserProfileRecord>();

  return { supabase, user, profile: profile ?? null };
}
