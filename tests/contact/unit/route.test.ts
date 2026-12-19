import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
vi.mock("@/lib/contact/mailer", () => ({ sendEnquiry: (...a: unknown[]) => send(...a) }));

const ENV = {
  CONTACT_TO: "team@example.com",
  CONTACT_FROM: "enquiries@example.net",
  SMTP_HOST: "127.0.0.1",
  SMTP_PORT: "1125",
  TRUST_PROXY: "1",
};

let n = 0;
function body(extra: Record<string, unknown> = {}) {
  return {
    name: "Asha Rao",
    company: "Example Motors",
    email: "asha@example.com",
    message: "Unit " + ++n,
    submissionId: "id-" + String(n).padStart(16, "0"),
    elapsedMs: 5000,
    trap: "",
    ...extra,
  };
}
function req(data: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost:4320/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:4320",
      host: "localhost:4320",
      "x-forwarded-for": "10.0." + Math.floor(n / 200) + "." + (n % 200),
      ...headers,
    },
    body: typeof data === "string" ? data : JSON.stringify(data),
  });
}

async function load() {
  vi.resetModules();
  return (await import("@/app/api/contact/route")).POST;
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    send.mockReset();
    send.mockResolvedValue({ accepted: true });
    for (const k of Object.keys(ENV)) vi.stubEnv(k, ENV[k as keyof typeof ENV]);
    vi.stubEnv("NODE_ENV", "test");
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("sends once and returns a reference", async () => {
    const POST = await load();
    const res = await POST(req(body()));
    expect(res.status).toBe(200);
    const j = await res.json();
    expect(j.ok).toBe(true);
    expect(j.reference).toMatch(/^UV-[0-9A-F]{10}$/);
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("never sends on honeypot, fast fill, bad origin, bad type, unknown key", async () => {
    const POST = await load();
    expect((await POST(req(body({ trap: "x" })))).status).toBe(422);
    expect((await POST(req(body({ elapsedMs: 200 })))).status).toBe(422);
    expect((await POST(req(body(), { origin: "https://evil.example" }))).status).toBe(403);
    expect((await POST(req(body(), { "content-type": "text/plain" }))).status).toBe(415);
    expect((await POST(req(body({ to: "x@example.com" })))).status).toBe(400);
    expect((await POST(req("{not json"))).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });
  it("returns field errors", async () => {
    const POST = await load();
    const res = await POST(req(body({ email: "bad" })));
    expect(res.status).toBe(422);
    expect((await res.json()).errors.email).toBeTruthy();
  });
  it("rejects oversized bodies", async () => {
    const POST = await load();
    const res = await POST(req(body({ message: "x".repeat(40000) })));
    expect(res.status).toBe(413);
  });
  it("503 with names only when unconfigured", async () => {
    vi.stubEnv("CONTACT_TO", "");
    const POST = await load();
    const res = await POST(req(body()));
    expect(res.status).toBe(503);
    expect(send).not.toHaveBeenCalled();
    const logged = JSON.stringify((console.error as unknown as { mock: { calls: unknown[] } }).mock.calls);
    expect(logged).toContain("CONTACT_TO");
    expect(logged).not.toContain("asha@example.com");
  });
  it("allows a retry after failure, and dedupes after success", async () => {
    const POST = await load();
    const b = body();
    send.mockResolvedValueOnce({ accepted: false, reason: "ECONNREFUSED" });
    const failed = await POST(req(b));
    expect(failed.status).toBe(502);
    const retry = await POST(req(b));
    expect(retry.status).toBe(200);
    const again = await POST(req(b));
    expect((await again.json()).duplicate).toBe(true);
    expect(send).toHaveBeenCalledTimes(2);
  });
  it("blocks a concurrent duplicate while in flight", async () => {
    const POST = await load();
    let release: (v: unknown) => void = () => {};
    send.mockReturnValueOnce(new Promise((r) => (release = r)));
    const b = body();
    const first = POST(req(b));
    await new Promise((r) => setTimeout(r, 10));
    const second = await POST(req(b));
    expect(second.status).toBe(409);
    release({ accepted: true });
    expect((await first).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("rate limits one client but not another", async () => {
    const POST = await load();
    const hdr = { "x-forwarded-for": "203.0.113.5" };
    let last = 0;
    for (let i = 0; i < 11; i++) last = (await POST(req(body({ email: "bad" }), hdr))).status;
    expect(last).toBe(429);
    expect((await POST(req(body(), { "x-forwarded-for": "203.0.113.6" }))).status).toBe(200);
  });
  it("without TRUST_PROXY skips per-client limits, keeps global ones, warns once", async () => {
    vi.stubEnv("TRUST_PROXY", "");
    const POST = await load();
    const statuses: number[] = [];
    for (let i = 0; i < 8; i++) statuses.push((await POST(req(body()))).status);
    expect(statuses.every((s) => s === 200)).toBe(true); // more than 5 sends/hour, still allowed
    const warns = (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls.filter((c) =>
      String(c[0]).includes("per-client rate limit inactive"),
    );
    expect(warns).toHaveLength(1);
  });
  it("logs carry no personal data", async () => {
    const POST = await load();
    await POST(req(body({ name: "Zed Uniquename" })));
    const all = JSON.stringify([
      ...(console.info as unknown as { mock: { calls: unknown[] } }).mock.calls,
      ...(console.error as unknown as { mock: { calls: unknown[] } }).mock.calls,
    ]);
    expect(all).not.toContain("Uniquename");
    expect(all).not.toContain("asha@example.com");
  });
});
