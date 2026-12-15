import { afterEach, expect, it, vi } from "vitest";
import { verifyTurnstile } from "./turnstile";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("rejects missing or oversized tokens without contacting Cloudflare", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  expect(await verifyTurnstile(null)).toBe(false);
  expect(await verifyTurnstile("x".repeat(2049))).toBe(false);
  expect(fetch).not.toHaveBeenCalled();
});

it("requires a successful Siteverify response for every submission", async () => {
  vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ success: true }))
    .mockResolvedValueOnce(Response.json({ success: false }))
    .mockResolvedValueOnce(Response.json({ success: true }, { status: 503 }))
    .mockRejectedValueOnce(new Error("offline"));
  vi.stubGlobal("fetch", fetch);

  expect(await verifyTurnstile("token")).toBe(true);
  expect(fetch.mock.calls[0][1].body.get("secret")).toBe("test-secret");
  expect(fetch.mock.calls[0][1].body.get("response")).toBe("token");
  expect(await verifyTurnstile("token")).toBe(false);
  expect(await verifyTurnstile("another")).toBe(false);
  expect(await verifyTurnstile("offline")).toBe(false);
});
