import { afterEach, describe, expect, it, vi } from "vitest";

import { readConfig } from "./config";
import { readOfferedPlans } from "./plans";

const config = readConfig({
  API_BASE_URL: "http://api.interno:8080",
  APP_BASE_URL: "http://localhost:3000",
  SESSION_SECRET: "x".repeat(40),
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("readOfferedPlans", () => {
  it("reads the public plans without credentials and reuses them for a while", async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(JSON.stringify([{ code: "FREE" }]), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    expect(await readOfferedPlans(config)).toEqual([{ code: "FREE" }]);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(String(url)).toBe("http://api.interno:8080/api/v1/plans");
    expect(init).toMatchObject({ headers: { Accept: "application/json" }, next: { revalidate: 60 } });
  });

  it("gives up without prices when the API fails, answers something else or has none", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    for (const answer of [
      () => Promise.reject(new TypeError("fetch failed")),
      () => Promise.resolve(new Response("{}", { status: 503 })),
      () => Promise.resolve(new Response("<html>", { status: 200 })),
      () => Promise.resolve(new Response("[]", { status: 200 })),
    ]) {
      vi.stubGlobal("fetch", vi.fn(answer));
      expect(await readOfferedPlans(config)).toBeNull();
    }
  });
});
