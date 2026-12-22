// @vitest-environment node

import { describe, expect, it, vi } from "vitest";

import {
  isSecretSupabaseKey,
  parseSupabaseEnv,
  requireSupabaseConfig,
  SupabaseConfigError,
} from "./env";

const URL_OK = "https://example.supabase.co";
const KEY_OK = "sb_publishable_test";
const jwt = (role: string) => `header.${btoa(JSON.stringify({ role }))}.sig`;

describe("isSecretSupabaseKey", () => {
  it.each(["sb_secret_test", jwt("service_role")])("flags %s", (key) => {
    expect(isSecretSupabaseKey(key)).toBe(true);
  });

  it.each(["", KEY_OK, jwt("anon"), "a.not-json.c"])("allows %j", (key) => {
    expect(isSecretSupabaseKey(key)).toBe(false);
  });
});

describe("parseSupabaseEnv", () => {
  it("lists every missing variable, treating blanks as missing", () => {
    expect(parseSupabaseEnv(undefined, "  ")).toEqual({
      status: "missing",
      missing: [
        "NEXT_PUBLIC_SUPABASE_URL",
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      ],
    });
  });

  it("trims values and trailing slashes", () => {
    expect(parseSupabaseEnv(` ${URL_OK}/ `, KEY_OK)).toEqual({
      status: "ready",
      config: { url: URL_OK, publishableKey: KEY_OK },
    });
  });

  it("allows http only for localhost", () => {
    expect(parseSupabaseEnv("http://localhost:54321", KEY_OK).status).toBe(
      "ready",
    );
    expect(parseSupabaseEnv("http://example.com", KEY_OK).status).toBe(
      "invalid",
    );
    expect(parseSupabaseEnv("nonsense", KEY_OK).status).toBe("invalid");
  });

  it("rejects a secret key without repeating it", () => {
    const result = parseSupabaseEnv(undefined, "sb_secret_abc123");
    expect(result.status).toBe("invalid");
    expect(JSON.stringify(result)).not.toContain("abc123");
  });
});

describe("requireSupabaseConfig", () => {
  it("throws a readable error when unconfigured", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    expect(() => requireSupabaseConfig()).toThrow(SupabaseConfigError);
  });
});
