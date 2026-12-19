import { isValidEmail, cleanLine } from "./validate";

export interface MailConfig {
  to: string[];
  fromAddress: string;
  fromName: string | null;
  host: string;
  port: number;
  /** true = implicit TLS (usually port 465); false = STARTTLS (587) */
  secure: boolean;
  /** local capture only: no TLS at all */
  plain: boolean;
  user: string | null;
  pass: string | null;
  siteOrigin: string | null;
  trustProxyHops: number;
}

export type ConfigResult =
  | { ok: true; config: MailConfig }
  | { ok: false; missing: string[]; invalid: string[] };

type Env = Record<string, string | undefined>;

const LOOPBACK = /^(localhost|localhost\.localdomain|ip6-localhost|\[?::1\]?|127(?:\.\d{1,3}){3}|0\.0\.0\.0)$/i;

/** Hosts that capture mail instead of delivering it. */
const TEST_CAPTURE = [
  /(^|\.)mailpit(\.|$)/i,
  /(^|\.)mailhog(\.|$)/i,
  /(^|\.)maildev(\.|$)/i,
  /(^|\.)smtp4dev(\.|$)/i,
  /(^|\.)mailcatcher(\.|$)/i,
  /(^|\.)ethereal\.email$/i,
  /(^|\.)mailtrap\.io$/i,
  /(^|\.)example\.(com|org|net)$/i,
  /\.(test|invalid|localhost|local|internal)$/i,
];

export function isLoopbackHost(host: string): boolean {
  return LOOPBACK.test(host.trim());
}

export function isTestCaptureHost(host: string): boolean {
  return isLoopbackHost(host) || TEST_CAPTURE.some((re) => re.test(host.trim()));
}

function parseMailbox(value: string): { address: string; name: string | null } | null {
  const v = cleanLine(value);
  const m = /^(?:"?([^"<>]*?)"?\s*)?<([^<>\s]+)>$/.exec(v);
  const address = m ? m[2] : v;
  if (!isValidEmail(address)) return null;
  const name = m && m[1] ? m[1].trim() : "";
  return { address, name: name || null };
}

/** Read and validate configuration at request time. Reports names only, never values. */
export function readConfig(env: Env = process.env): ConfigResult {
  const missing: string[] = [];
  const invalid: string[] = [];
  const get = (k: string) => (env[k] ?? "").trim();

  for (const k of ["CONTACT_TO", "CONTACT_FROM", "SMTP_HOST", "SMTP_PORT"]) {
    if (!get(k)) missing.push(k);
  }
  const production = env.NODE_ENV === "production";
  if (production && !get("SITE_URL")) missing.push("SITE_URL");

  const user = get("SMTP_USER") || null;
  const pass = get("SMTP_PASS") || null;
  if ((user && !pass) || (!user && pass)) invalid.push("SMTP_USER and SMTP_PASS must be set together");

  let to: string[] = [];
  if (get("CONTACT_TO")) {
    to = get("CONTACT_TO").split(",").map((s) => cleanLine(s)).filter(Boolean);
    if (to.length === 0 || to.length > 5 || !to.every(isValidEmail)) invalid.push("CONTACT_TO");
  }
  const from = get("CONTACT_FROM") ? parseMailbox(get("CONTACT_FROM")) : null;
  if (get("CONTACT_FROM") && !from) invalid.push("CONTACT_FROM");

  const host = get("SMTP_HOST");
  if (host && !/^[A-Za-z0-9.:\-[\]]+$/.test(host)) invalid.push("SMTP_HOST");
  const port = Number(get("SMTP_PORT"));
  if (get("SMTP_PORT") && (!Number.isInteger(port) || port < 1 || port > 65535)) invalid.push("SMTP_PORT");

  const secureRaw = get("SMTP_SECURE").toLowerCase();
  if (secureRaw && !["true", "false"].includes(secureRaw)) invalid.push("SMTP_SECURE");
  const secure = secureRaw === "true";

  let siteOrigin: string | null = null;
  if (get("SITE_URL")) {
    try {
      const u = new URL(get("SITE_URL"));
      if (!/^https?:$/.test(u.protocol)) throw new Error("scheme");
      if (production && u.protocol !== "https:" && !isLoopbackHost(u.hostname)) throw new Error("https");
      siteOrigin = u.origin;
    } catch {
      invalid.push("SITE_URL");
    }
  }

  const hops = get("TRUST_PROXY") ? Number(get("TRUST_PROXY")) : 0;
  if (!Number.isInteger(hops) || hops < 0 || hops > 5) invalid.push("TRUST_PROXY");

  const loopback = host ? isLoopbackHost(host) : false;
  if (host && !loopback) {
    // Credentials and TLS are required for any real host.
    if (!user || !pass) invalid.push("SMTP_USER and SMTP_PASS (required for a remote SMTP host)");
  }
  if (production && host && isTestCaptureHost(host) && get("CONTACT_ALLOW_TEST_SMTP") !== "true") {
    invalid.push("SMTP_HOST (a local or test-capture host is refused in production; see docs/contact-setup.md)");
  }

  if (missing.length || invalid.length || !from) return { ok: false, missing, invalid };
  return {
    ok: true,
    config: {
      to,
      fromAddress: from.address,
      fromName: from.name,
      host,
      port,
      secure,
      plain: loopback,
      user,
      pass,
      siteOrigin,
      trustProxyHops: hops,
    },
  };
}
