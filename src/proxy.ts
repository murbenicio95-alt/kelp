import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/supabase/env";

const LOGGED_OUT_ONLY = ["/login", "/signup"];

/** Refreshes the session cookie and sends people to the right page. */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  let isLoggedIn = false;

  const env = getSupabaseEnv();
  if (env) {
    const supabase = createServerClient(env.url, env.key, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
          // Keeps CDNs from caching one user's session for another.
          for (const [name, value] of Object.entries(headers)) {
            response.headers.set(name, value);
          }
        },
      },
    });
    const { data } = await supabase.auth.getClaims();
    isLoggedIn = Boolean(data?.claims);
  }

  const isLoggedOutPage = LOGGED_OUT_ONLY.includes(request.nextUrl.pathname);
  if (isLoggedIn !== isLoggedOutPage) return response;

  const target = isLoggedIn ? "/today" : "/login";
  const redirect = NextResponse.redirect(new URL(target, request.url));
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  redirect.headers.set("Cache-Control", "private, no-store");
  return redirect;
}

// List every page that needs a session here. The landing page stays out, so it
// remains static and never calls Supabase.
export const config = {
  matcher: ["/login", "/signup", "/today/:path*", "/survey/:path*"],
};
