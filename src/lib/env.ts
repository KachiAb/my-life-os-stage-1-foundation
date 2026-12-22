/**
 * Single place where Supabase environment variables are read and validated.
 *
 * Both values are public by design: they ship in the browser bundle, and row
 * level security is what protects the data. Secret keys must never be given a
 * NEXT_PUBLIC_ name, so this module detects that mistake and next.config.ts
 * refuses to start the app when it happens.
 */

export type SupabaseConfig = { url: string; publishableKey: string };

export type SupabaseEnv =
  | { status: "ready"; config: SupabaseConfig }
  | { status: "missing"; missing: string[] }
  | { status: "invalid"; reason: string };

export class SupabaseConfigError extends Error {
  override name = "SupabaseConfigError";
}

const URL_VAR = "NEXT_PUBLIC_SUPABASE_URL";
const KEY_VAR = "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

/** True for `sb_secret_…` keys and legacy JWT keys with the service_role role. */
export function isSecretSupabaseKey(key: string): boolean {
  if (key.startsWith("sb_secret_")) return true;

  const payload = key.split(".")[1];
  if (!payload) return false;
  try {
    const json: unknown = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    );
    return (
      typeof json === "object" &&
      json !== null &&
      "role" in json &&
      json.role === "service_role"
    );
  } catch {
    return false; // Not a JWT, so not a legacy key.
  }
}

function describeUrlProblem(value: string): string | null {
  if (!URL.canParse(value)) return `${URL_VAR} is not a valid URL.`;
  const { protocol, hostname } = new URL(value);
  const isLocalHttp = protocol === "http:" && LOCAL_HOSTS.has(hostname);
  return protocol === "https:" || isLocalHttp
    ? null
    : `${URL_VAR} must use https (http is only allowed for localhost).`;
}

export function parseSupabaseEnv(
  rawUrl: string | undefined,
  rawKey: string | undefined,
): SupabaseEnv {
  const url = rawUrl?.trim() ?? "";
  const publishableKey = rawKey?.trim() ?? "";

  // Checked first: a leaked secret matters even if the rest is incomplete.
  if (isSecretSupabaseKey(publishableKey)) {
    return {
      status: "invalid",
      reason: `${KEY_VAR} contains a secret key, which would be exposed to every visitor. Use the publishable key instead, and rotate the secret key if it was ever deployed.`,
    };
  }

  const missing = [!url && URL_VAR, !publishableKey && KEY_VAR].filter(
    (name): name is string => typeof name === "string",
  );
  if (missing.length > 0) return { status: "missing", missing };

  const urlProblem = describeUrlProblem(url);
  if (urlProblem) return { status: "invalid", reason: urlProblem };

  return {
    status: "ready",
    config: { url: url.replace(/\/+$/, ""), publishableKey },
  };
}

export function getSupabaseEnv(): SupabaseEnv {
  // Written out in full because Next.js inlines these literals at build time.
  return parseSupabaseEnv(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

/** For code that cannot work without Supabase. Throws a readable error. */
export function requireSupabaseConfig(): SupabaseConfig {
  const env = getSupabaseEnv();
  switch (env.status) {
    case "ready":
      return env.config;
    case "missing":
      throw new SupabaseConfigError(
        `Supabase is not configured. Set ${env.missing.join(" and ")} in .env.local.`,
      );
    case "invalid":
      throw new SupabaseConfigError(env.reason);
  }
}
