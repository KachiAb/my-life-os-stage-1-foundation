import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { getSupabaseEnv } from "@/lib/env";

/**
 * Refreshes an expiring Supabase session and passes the new cookies to both
 * the server render and the browser. This is not an authorization check: pages
 * and actions must verify the user themselves.
 */
export async function refreshSession(
  request: NextRequest,
): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  const env = getSupabaseEnv();
  if (env.status !== "ready") return response;

  const supabase = createServerClient(
    env.config.url,
    env.config.publishableKey,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet, headers) => {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
          // Stops CDNs from caching a response that carries session cookies.
          for (const [key, value] of Object.entries(headers)) {
            response.headers.set(key, value);
          }
        },
      },
    },
  );

  try {
    await supabase.auth.getClaims();
  } catch (error) {
    // An auth outage should not take down pages that do not need a session.
    console.error("Supabase session refresh failed", error);
  }

  return response;
}
