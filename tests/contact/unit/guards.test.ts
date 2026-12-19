import { describe, expect, it } from "vitest";
import { Dedupe, SlidingWindow, clientKey } from "@/lib/contact/guards";
import { BodyTooLarge, checkOrigin, readBodyCapped } from "@/lib/contact/request";

describe("SlidingWindow", () => {
  it("allows up to max, then reports wait, then frees", () => {
    const w = new SlidingWindow({ windowMs: 1000, max: 2 });
    expect(w.hit("a", 0)).toBe(0);
    expect(w.hit("a", 100)).toBe(0);
    expect(w.hit("a", 200)).toBeGreaterThan(0);
    expect(w.hit("b", 200)).toBe(0);
    expect(w.hit("a", 1101)).toBe(0);
  });
  it("keeps memory bounded", () => {
    const w = new SlidingWindow({ windowMs: 60_000, max: 1 }, 50);
    for (let i = 0; i < 500; i++) w.hit("k" + i, i);
    expect(w.size).toBeLessThanOrEqual(50);
  });
  it("refund frees a slot", () => {
    const w = new SlidingWindow({ windowMs: 1000, max: 1 });
    w.hit("a", 0);
    w.refund("a");
    expect(w.hit("a", 1)).toBe(0);
  });
});

describe("Dedupe", () => {
  it("blocks in-flight, allows retry after failure, returns reference after success", () => {
    const d = new Dedupe();
    expect(d.begin(["id:1", "c:x"]).state).toBe("new");
    expect(d.begin(["id:1", "c:x"]).state).toBe("inflight");
    d.fail(["id:1", "c:x"]);
    expect(d.begin(["id:1", "c:x"]).state).toBe("new");
    d.succeed(["id:1", "c:x"], "UV-1");
    expect(d.begin(["id:2", "c:x"])).toEqual({ state: "accepted", ref: "UV-1" });
  });
  it("expires accepted entries", () => {
    const d = new Dedupe(1000);
    d.begin(["a"], 0);
    d.succeed(["a"], "UV-1", 0);
    expect(d.begin(["a"], 2000).state).toBe("new");
  });
});

describe("clientKey", () => {
  it("ignores X-Forwarded-For unless proxies are trusted", () => {
    const h = new Headers({ "x-forwarded-for": "9.9.9.9" });
    expect(clientKey(h, 0)).toBe("direct");
    expect(clientKey(h, 1)).not.toBe("direct");
  });
  it("uses the entry set by the trusted proxy, not the spoofable left side", () => {
    const a = clientKey(new Headers({ "x-forwarded-for": "6.6.6.6, 1.1.1.1" }), 1);
    const b = clientKey(new Headers({ "x-forwarded-for": "7.7.7.7, 1.1.1.1" }), 1);
    expect(a).toBe(b);
  });
});

describe("checkOrigin", () => {
  const url = "https://site.example/api/contact";
  it("accepts same host and rejects others", () => {
    expect(checkOrigin(new Headers({ origin: "https://site.example", host: "site.example" }), url, null, false)).toBe(true);
    expect(checkOrigin(new Headers({ origin: "https://evil.example", host: "site.example" }), url, null, false)).toBe(false);
    expect(checkOrigin(new Headers({ host: "site.example" }), url, null, false)).toBe(false);
    expect(checkOrigin(new Headers({ origin: "https://site.example", "sec-fetch-site": "cross-site" }), url, null, false)).toBe(false);
  });
});

describe("readBodyCapped", () => {
  it("aborts when the stream exceeds the cap even without Content-Length", async () => {
    const stream = new ReadableStream({
      start(c) {
        c.enqueue(new Uint8Array(600));
        c.enqueue(new Uint8Array(600));
        c.close();
      },
    });
    const req = new Request("http://x/", { method: "POST", body: stream, duplex: "half" } as RequestInit);
    await expect(readBodyCapped(req, 1000)).rejects.toBeInstanceOf(BodyTooLarge);
  });
});
