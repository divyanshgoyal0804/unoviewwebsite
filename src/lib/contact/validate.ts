/**
 * Contact form validation and normalisation.
 * Pure TypeScript, no Node or browser APIs, so the same code runs in the
 * browser (field feedback) and in the route handler (the authority).
 */

export const LIMITS = {
  name: 100,
  company: 120,
  email: 254,
  phone: 24,
  message: 2000,
  locationsMax: 10000,
  camerasMax: 100000,
  submissionId: { min: 16, max: 64 },
} as const;

/** Minimum time between the form appearing and a send, in milliseconds. */
export const MIN_FILL_MS = 1500;

export const FIELD_KEYS = [
  "name",
  "company",
  "email",
  "phone",
  "locations",
  "cameras",
  "message",
] as const;
export type FieldKey = (typeof FIELD_KEYS)[number];

/** Every key the endpoint accepts. Anything else is rejected. */
export const ALLOWED_KEYS: readonly string[] = [
  ...FIELD_KEYS,
  "submissionId",
  "elapsedMs",
  "trap",
];

export interface ContactFields {
  name: string;
  company: string;
  email: string;
  phone: string;
  locations: string;
  cameras: string;
  message: string;
}

export interface ContactSubmission {
  name: string;
  company: string;
  email: string;
  /** Normalised to +<digits>, or empty */
  phone: string;
  locations: number | null;
  cameras: number | null;
  message: string;
}

export type FieldErrors = Partial<Record<FieldKey, string>>;

export type ValidationResult =
  | { ok: true; value: ContactSubmission }
  | { ok: false; errors: FieldErrors };

// C0 and C1 controls, DEL, line/paragraph separators, zero-width and bidi
// formatting characters, BOM, and the Unicode "tag" block.
const UNWANTED =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u00AD\u061C\u180E\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF\uFFF9-\uFFFB]|\uDB40[\uDC00-\uDC7F]/g;

/** Single-line text: NFC, no control characters, no line breaks, collapsed spaces. */
export function cleanLine(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .normalize("NFC")
    .replace(/[\r\n\t\u000B\u000C\u0085\u2028\u2029]+/g, " ")
    .replace(UNWANTED, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Multi-line text: NFC, LF line endings, no control characters except newline. */
export function cleanText(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/\t/g, " ")
    .replace(UNWANTED, "")
    .replace(/[ ]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const EMAIL_LOCAL = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const EMAIL_LABEL = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;

/** Practical address check: ASCII, one @, dotted domain. Personal providers are fine. */
export function isValidEmail(value: string): boolean {
  if (value.length < 6 || value.length > LIMITS.email) return false;
  const at = value.lastIndexOf("@");
  if (at < 1 || value.indexOf("@") !== at) return false;
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (local.length > 64 || !EMAIL_LOCAL.test(local)) return false;
  const labels = domain.split(".");
  if (labels.length < 2) return false;
  if (!labels.every((l) => EMAIL_LABEL.test(l))) return false;
  return /^[A-Za-z]{2,}$/.test(labels[labels.length - 1]) || /^xn--[A-Za-z0-9-]+$/.test(labels[labels.length - 1]);
}

export function normaliseEmail(value: string): string {
  const at = value.lastIndexOf("@");
  if (at < 0) return value;
  return value.slice(0, at) + "@" + value.slice(at + 1).toLowerCase();
}

/** Accepts "+91 98765 43210", "+44 (0) 20 7946 0958" style input. Returns +digits or null. */
export function normalisePhone(value: string): string | null {
  const stripped = value.replace(/[\s().-]/g, "");
  if (!/^\+[1-9]\d{6,14}$/.test(stripped)) return null;
  return stripped;
}

function parseCount(value: string, max: number): number | null | "invalid" {
  if (value === "") return null;
  const digits = value.replace(/[,\s]/g, "");
  if (!/^\d{1,7}$/.test(digits)) return "invalid";
  const n = Number(digits);
  if (n < 1 || n > max) return "invalid";
  return n;
}

export const MESSAGES = {
  nameRequired: "Enter your name.",
  nameLong: `Use ${LIMITS.name} characters or fewer.`,
  companyRequired: "Enter your company name.",
  companyLong: `Use ${LIMITS.company} characters or fewer.`,
  emailRequired: "Enter your email address.",
  emailInvalid: "Enter an email address like name@example.com.",
  phoneInvalid: "Include the country code, for example +91 98765 43210.",
  locationsInvalid: `Enter a whole number from 1 to ${LIMITS.locationsMax}.`,
  camerasInvalid: `Enter a whole number from 1 to ${LIMITS.camerasMax}.`,
  messageLong: `Use ${LIMITS.message} characters or fewer.`,
} as const;

/** Validate raw field strings. The result is normalised and safe to put in headers. */
export function validateFields(raw: Partial<Record<FieldKey, unknown>>): ValidationResult {
  const errors: FieldErrors = {};

  const name = cleanLine(raw.name);
  if (!name) errors.name = MESSAGES.nameRequired;
  else if (name.length > LIMITS.name) errors.name = MESSAGES.nameLong;

  const company = cleanLine(raw.company);
  if (!company) errors.company = MESSAGES.companyRequired;
  else if (company.length > LIMITS.company) errors.company = MESSAGES.companyLong;

  const emailRaw = cleanLine(raw.email);
  let email = "";
  if (!emailRaw) errors.email = MESSAGES.emailRequired;
  else if (/\s/.test(emailRaw) || !isValidEmail(emailRaw)) errors.email = MESSAGES.emailInvalid;
  else email = normaliseEmail(emailRaw);

  const phoneRaw = cleanLine(raw.phone);
  let phone = "";
  if (phoneRaw) {
    const p = phoneRaw.length <= LIMITS.phone ? normalisePhone(phoneRaw) : null;
    if (p) phone = p;
    else errors.phone = MESSAGES.phoneInvalid;
  }

  const locations = parseCount(cleanLine(raw.locations), LIMITS.locationsMax);
  if (locations === "invalid") errors.locations = MESSAGES.locationsInvalid;
  const cameras = parseCount(cleanLine(raw.cameras), LIMITS.camerasMax);
  if (cameras === "invalid") errors.cameras = MESSAGES.camerasInvalid;

  const message = cleanText(raw.message);
  if (message.length > LIMITS.message) errors.message = MESSAGES.messageLong;

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      name,
      company,
      email,
      phone,
      locations: locations as number | null,
      cameras: cameras as number | null,
      message,
    },
  };
}

export const SUBMISSION_ID = /^[A-Za-z0-9-]{16,64}$/;
