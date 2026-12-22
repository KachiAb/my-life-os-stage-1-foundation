import type { NextRequest } from "next/server";

import { refreshSession } from "@/lib/supabase/session";

export function proxy(request: NextRequest) {
  return refreshSession(request);
}

export const config = {
  // Everything except static assets, which never need a session.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
