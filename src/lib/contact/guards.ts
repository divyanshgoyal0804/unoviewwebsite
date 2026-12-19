import { createHmac, randomBytes } from "node:crypto";

/**
 * In-memory abuse controls. They protect ONE server process.
 * Multi-instance and serverless deployments each get their own counters,
 * so they need a shared limiter at the edge (see docs/contact-setup.md).
 */

const KEY = randomBytes(32);
export function hashKey(value: string): string {
  return createHmac("sha256", KEY).update(value).digest("base64url").slice(0, 22);
}

interface Rule {
  windowMs: number;
  max: number;
}

export class SlidingWindow {
  private hits = new Map<string, number[]>();
  constructor(
    private rule: Rule,
    private maxKeys = 5000,
  ) {}

  /** Records a hit. Returns 0 if allowed, otherwise seconds until a slot frees. */
  hit(key: string, now = Date.now()): number {
    const cutoff = now - this.rule.windowMs;
    let list = this.hits.get(key);
    if (list) list = list.filter((t) => t > cutoff);
    else list = [];
    if (list.length >= this.rule.max) {
      this.hits.set(key, list);
      return Math.max(1, Math.ceil((list[0] + this.rule.windowMs - now) / 1000));
    }
    list.push(now);
    this.hits.delete(key); // refresh insertion order
    this.hits.set(key, list);
    if (this.hits.size > this.maxKeys) this.sweep(cutoff);
    return 0;
  }

  /** Undo the most recent hit, used when a send failed through no fault of the visitor. */
  refund(key: string): void {
    const list = this.hits.get(key);
    if (list && list.length) list.pop();
  }

  get size(): number {
    return this.hits.size;
  }

  private sweep(cutoff: number): void {
    for (const [k, list] of this.hits) {
      if (!list.length || list[list.length - 1] <= cutoff) this.hits.delete(k);
    }
    // Still too big: drop oldest keys (Map keeps insertion order).
    while (this.hits.size > this.maxKeys) {
      const first = this.hits.keys().next().value;
      if (first === undefined) break;
      this.hits.delete(first);
    }
  }
}

export const LIMITS_RUNTIME = {
  attemptsPerIp: { windowMs: 10 * 60_000, max: 10 },
  sendsPerIp: { windowMs: 60 * 60_000, max: 5 },
  sendsGlobal: { windowMs: 60 * 60_000, max: 60 },
  attemptsGlobal: { windowMs: 10 * 60_000, max: 300 },
};

export const attemptsPerIp = new SlidingWindow(LIMITS_RUNTIME.attemptsPerIp);
export const sendsPerIp = new SlidingWindow(LIMITS_RUNTIME.sendsPerIp);
export const sendsGlobal = new SlidingWindow(LIMITS_RUNTIME.sendsGlobal, 4);
export const attemptsGlobal = new SlidingWindow(LIMITS_RUNTIME.attemptsGlobal, 4);

/** Duplicate protection: in-flight ids and recently accepted ids/contents. */
export class Dedupe {
  private inflight = new Set<string>();
  private accepted = new Map<string, { at: number; ref: string }>();
  constructor(
    private ttlMs = 10 * 60_000,
    private maxEntries = 2000,
  ) {}

  /** "new" = proceed (now marked in flight); "inflight"; or the earlier reference. */
  begin(keys: string[], now = Date.now()): { state: "new" } | { state: "inflight" } | { state: "accepted"; ref: string } {
    this.prune(now);
    for (const k of keys) {
      const hit = this.accepted.get(k);
      if (hit) return { state: "accepted", ref: hit.ref };
    }
    if (keys.some((k) => this.inflight.has(k))) return { state: "inflight" };
    keys.forEach((k) => this.inflight.add(k));
    return { state: "new" };
  }

  /** Release without recording success, so a retry is allowed. */
  fail(keys: string[]): void {
    keys.forEach((k) => this.inflight.delete(k));
  }

  succeed(keys: string[], ref: string, now = Date.now()): void {
    keys.forEach((k) => {
      this.inflight.delete(k);
      this.accepted.set(k, { at: now, ref });
    });
  }

  private prune(now: number): void {
    for (const [k, v] of this.accepted) {
      if (now - v.at > this.ttlMs) this.accepted.delete(k);
      else break;
    }
    while (this.accepted.size > this.maxEntries) {
      const first = this.accepted.keys().next().value;
      if (first === undefined) break;
      this.accepted.delete(first);
    }
  }
}

export const dedupe = new Dedupe();

/**
 * Client address for rate limiting. Next route handlers do not expose the socket
 * address, so without TRUST_PROXY every visitor shares one bucket ("direct").
 * With TRUST_PROXY=N, the address N entries from the right of X-Forwarded-For is used.
 */
export function clientKey(headers: Headers, hops: number): string {
  if (hops <= 0) return "direct";
  const xff = headers.get("x-forwarded-for");
  if (!xff) return "direct";
  const parts = xff.split(",").map((s) => s.trim()).filter(Boolean);
  const pick = parts[parts.length - hops];
  if (!pick || pick.length > 45 || !/^[0-9A-Fa-f:.]+$/.test(pick)) return "direct";
  return hashKey(pick.toLowerCase());
}
