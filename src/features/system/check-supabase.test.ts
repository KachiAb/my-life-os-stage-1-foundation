// @vitest-environment node

import { beforeEach, describe, expect, it, vi } from "vitest";

import { checkSupabase } from "./check-supabase";

function configure() {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
}

describe("checkSupabase", () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("makes no request when unconfigured", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    expect((await checkSupabase()).state).toBe("not-configured");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    [200, "connected"],
    [401, "misconfigured"],
    [503, "unreachable"],
  ])("maps HTTP %i to %s", async (status, state) => {
    configure();
    fetchMock.mockResolvedValue(new Response(null, { status }));
    expect((await checkSupabase()).state).toBe(state);
  });

  it("reports network failures instead of throwing", async () => {
    configure();
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));
    expect((await checkSupabase()).state).toBe("unreachable");
  });

  it("explains timeouts", async () => {
    configure();
    fetchMock.mockRejectedValue(new DOMException("late", "TimeoutError"));
    expect((await checkSupabase()).detail).toContain("5 seconds");
  });
});
