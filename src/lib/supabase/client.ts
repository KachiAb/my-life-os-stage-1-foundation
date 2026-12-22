import { createBrowserClient } from "@supabase/ssr";

import { requireSupabaseConfig } from "@/lib/env";

/** Supabase client for Client Components. */
export function createClient() {
  const { url, publishableKey } = requireSupabaseConfig();
  return createBrowserClient(url, publishableKey);
}
