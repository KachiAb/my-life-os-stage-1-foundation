import "server-only";

import { getSupabaseEnv } from "@/lib/env";

export type SupabaseHealth = {
  state: "connected" | "not-configured" | "misconfigured" | "unreachable";
  detail: string;
};

const TIMEOUT_MS = 5_000;

/** Makes a real request to the project's auth service and reports the result. */
export async function checkSupabase(): Promise<SupabaseHealth> {
  const env = getSupabaseEnv();
  if (env.status === "missing") {
    return {
      state: "not-configured",
      detail: `Set ${env.missing.join(" and ")} in .env.local, then restart the app (rebuild it in production).`,
    };
  }
  if (env.status === "invalid") {
    return { state: "misconfigured", detail: env.reason };
  }

  const { url, publishableKey } = env.config;
  try {
    const response = await fetch(`${url}/auth/v1/health`, {
      headers: { apikey: publishableKey },
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) {
      return { state: "connected", detail: "The project is responding." };
    }
    if (response.status === 401 || response.status === 403) {
      return {
        state: "misconfigured",
        detail:
          "Supabase rejected the publishable key. Check that it belongs to this project.",
      };
    }
    return {
      state: "unreachable",
      detail: `Supabase answered with HTTP ${response.status}.`,
    };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.error("Supabase health check failed", error);
    return {
      state: "unreachable",
      detail: timedOut
        ? `No answer within ${TIMEOUT_MS / 1000} seconds. The project may be paused.`
        : "Could not reach the project. Check the URL and your network.",
    };
  }
}
