import { randomBytes } from "node:crypto";
import { readConfig } from "@/lib/contact/config";
import {
  attemptsGlobal,
  attemptsPerIp,
  clientKey,
  dedupe,
  hashKey,
  sendsGlobal,
  sendsPerIp,
} from "@/lib/contact/guards";
import { logEvent, logProblem } from "@/lib/contact/log";
import { sendEnquiry } from "@/lib/contact/mailer";
import { BodyTooLarge, checkOrigin, readBodyCapped } from "@/lib/contact/request";
import { ALLOWED_KEYS, FIELD_KEYS, MIN_FILL_MS, SUBMISSION_ID, validateFields } from "@/lib/contact/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HEADERS = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

function reply(status: number, body: Record<string, unknown>, extra: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { ...HEADERS, ...extra } });
}

const GENERIC_REJECT = "We could not send this enquiry. Please check your details and try again.";

function reference(): string {
  return "UV-" + randomBytes(5).toString("hex").toUpperCase();
}

function envOrigin(): string | null {
  try {
    return process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : null;
  } catch {
    return null;
  }
}

let warnedNoClientKey = false;

export async function POST(request: Request): Promise<Response> {
  const hopsEnv = Number(process.env.TRUST_PROXY ?? "0");
  const hops = Number.isInteger(hopsEnv) && hopsEnv > 0 && hopsEnv <= 5 ? hopsEnv : 0;

  if (!checkOrigin(request.headers, request.url, envOrigin(), hops > 0)) {
    logEvent("rejected_origin");
    return reply(403, { ok: false, code: "forbidden", message: "This request was not accepted." });
  }

  const type = (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (type !== "application/json") {
    return reply(415, { ok: false, code: "unsupported", message: "This request was not accepted." });
  }

  const ip = clientKey(request.headers, hops);
  // No trustworthy client key: skip per-client limits (one shared bucket would cap the whole site).
  const perClient = ip !== "direct";
  if (!perClient && !warnedNoClientKey) {
    warnedNoClientKey = true;
    logProblem("rate_limit_degraded", undefined, "per-client rate limit inactive: set TRUST_PROXY (only global limits apply). See docs/contact-setup.md");
  }
  const wait = (perClient ? attemptsPerIp.hit(ip) : 0) || attemptsGlobal.hit("all");
  if (wait) {
    logEvent("rate_limited");
    return reply(
      429,
      { ok: false, code: "rate_limited", message: "Too many attempts. Please wait a few minutes and try again.", retryAfter: wait },
      { "Retry-After": String(wait) },
    );
  }

  const cfg = readConfig();
  if (!cfg.ok) {
    logProblem(
      "not_configured",
      undefined,
      `Missing: ${cfg.missing.join(", ") || "none"}. Invalid: ${cfg.invalid.join("; ") || "none"}. See docs/contact-setup.md`,
    );
    return reply(503, {
      ok: false,
      code: "unavailable",
      message: "The enquiry form is not available right now. Please try again later.",
    });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(await readBodyCapped(request));
  } catch (err) {
    if (err instanceof BodyTooLarge) {
      return reply(413, { ok: false, code: "too_large", message: "That enquiry is too large to send." });
    }
    return reply(400, { ok: false, code: "bad_request", message: "This request was not accepted." });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return reply(400, { ok: false, code: "bad_request", message: "This request was not accepted." });
  }
  const body = payload as Record<string, unknown>;
  const keys = Object.keys(body);
  if (keys.some((k) => !ALLOWED_KEYS.includes(k))) {
    return reply(400, { ok: false, code: "bad_request", message: "This request was not accepted." });
  }

  // Spam controls. A visitor who trips these sees an error, never a false success,
  // and nothing is sent.
  if (typeof body.trap !== "string" || body.trap !== "") {
    logEvent("rejected_trap");
    return reply(422, { ok: false, code: "rejected", message: GENERIC_REJECT });
  }
  if (typeof body.elapsedMs !== "number" || !Number.isFinite(body.elapsedMs) || body.elapsedMs < MIN_FILL_MS) {
    logEvent("rejected_fast");
    return reply(422, { ok: false, code: "too_fast", message: "Please wait a moment and send again." });
  }
  const id = body.submissionId;
  if (typeof id !== "string" || !SUBMISSION_ID.test(id)) {
    return reply(400, { ok: false, code: "bad_request", message: "This request was not accepted." });
  }

  const raw: Record<string, unknown> = {};
  for (const k of FIELD_KEYS) {
    const v = body[k];
    if (v === undefined || v === null) raw[k] = "";
    else if (typeof v === "string") raw[k] = v;
    else if (typeof v === "number" && (k === "locations" || k === "cameras")) raw[k] = String(v);
    else return reply(400, { ok: false, code: "bad_request", message: "This request was not accepted." });
  }
  const checked = validateFields(raw);
  if (!checked.ok) {
    return reply(422, { ok: false, code: "invalid", message: "Please check the highlighted fields.", errors: checked.errors });
  }
  const s = checked.value;

  const keysForDedupe = [
    "id:" + id,
    "c:" + hashKey([s.email, s.company, s.message, s.phone, s.locations, s.cameras].join("\u0001")),
  ];
  const state = dedupe.begin(keysForDedupe);
  if (state.state === "inflight") {
    return reply(409, { ok: false, code: "in_progress", message: "Your enquiry is already being sent." });
  }
  if (state.state === "accepted") {
    logEvent("duplicate_accepted", state.ref);
    return reply(200, { ok: true, reference: state.ref, duplicate: true });
  }

  const sendWait = (perClient ? sendsPerIp.hit(ip) : 0) || sendsGlobal.hit("all");
  if (sendWait) {
    dedupe.fail(keysForDedupe);
    logEvent("send_limited");
    return reply(
      429,
      { ok: false, code: "rate_limited", message: "Too many enquiries just now. Please try again later.", retryAfter: sendWait },
      { "Retry-After": String(sendWait) },
    );
  }

  const ref = reference();
  const outcome = await sendEnquiry(cfg.config, s, ref);
  if (!outcome.accepted) {
    dedupe.fail(keysForDedupe);
    if (perClient) sendsPerIp.refund(ip);
    sendsGlobal.refund("all");
    logProblem("smtp_not_accepted", ref, outcome.reason);
    return reply(502, {
      ok: false,
      code: "send_failed",
      message: "We could not send your enquiry just now. Your details are still in the form. Please try again.",
    });
  }
  dedupe.succeed(keysForDedupe, ref);
  logEvent("smtp_accepted", ref);
  return reply(200, { ok: true, reference: ref });
}
