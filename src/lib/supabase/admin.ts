import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/supabase/server";

/**
 * Verifies the current user is an active administrator on the server.
 */
export async function requireAdminSession() {
  const { supabase, user, profile } = await getAuthSession();

  if (!user) {
    redirect("/login?next=/admin");
  }

  if (!profile || profile.role !== "admin" || profile.suspended) {
    redirect("/");
  }

  return { supabase, user, profile };
}
