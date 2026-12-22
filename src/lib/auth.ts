import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { createClient } from "./supabase/server";

/**
 * Call this in every page and action that needs a logged-in user. It asks
 * Supabase to confirm the session. The redirects in src/proxy.ts are only a
 * convenience and must not be the only check.
 */
export async function requireUser() {
  // Checking a session compares it with the current time, so never prerender.
  await connection();
  const supabase = await createClient();
  const { data, error } = supabase
    ? await supabase.auth.getUser()
    : { data: { user: null }, error: null };

  // Supabase could not be reached. That does not mean the person is logged out.
  if (isAuthRetryableFetchError(error)) throw error;

  if (!data.user) redirect("/login");
  return { id: data.user.id, email: data.user.email ?? "" };
}
