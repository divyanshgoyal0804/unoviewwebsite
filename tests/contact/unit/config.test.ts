import { describe, expect, it } from "vitest";
import { readConfig } from "@/lib/contact/config";

const base = {
  CONTACT_TO: "team@example.com",
  CONTACT_FROM: "UNOview <enquiries@example.net>",
  SMTP_HOST: "smtp.provider.net",
  SMTP_PORT: "587",
  SMTP_USER: "u",
  SMTP_PASS: "p",
  SITE_URL: "https://www.example.net",
};

describe("readConfig", () => {
  it("accepts a complete production configuration", () => {
    const r = readConfig({ ...base, NODE_ENV: "production" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.config.fromName).toBe("UNOview");
      expect(r.config.secure).toBe(false);
      expect(r.config.plain).toBe(false);
    }
  });
  it("names only the missing variables", () => {
    const r = readConfig({ NODE_ENV: "production" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.missing).toEqual(["CONTACT_TO", "CONTACT_FROM", "SMTP_HOST", "SMTP_PORT", "SITE_URL"]);
  });
  it("refuses loopback and capture hosts in production unless explicitly allowed", () => {
    for (const host of ["127.0.0.1", "localhost", "mailpit", "sandbox.smtp.mailtrap.io", "smtp.ethereal.email"]) {
      const r = readConfig({ ...base, SMTP_HOST: host, NODE_ENV: "production" });
      expect(r.ok, host).toBe(false);
    }
    const ok = readConfig({ ...base, SMTP_HOST: "127.0.0.1", SMTP_USER: "", SMTP_PASS: "", NODE_ENV: "production", CONTACT_ALLOW_TEST_SMTP: "true" });
    expect(ok.ok).toBe(true);
  });
  it("allows loopback without credentials in development, but not remote hosts", () => {
    expect(readConfig({ ...base, SMTP_HOST: "127.0.0.1", SMTP_USER: "", SMTP_PASS: "", NODE_ENV: "development" }).ok).toBe(true);
    expect(readConfig({ ...base, SMTP_USER: "", SMTP_PASS: "", NODE_ENV: "development" }).ok).toBe(false);
  });
  it("rejects bad recipient, sender, port and half credentials", () => {
    expect(readConfig({ ...base, CONTACT_TO: "nope" }).ok).toBe(false);
    expect(readConfig({ ...base, CONTACT_TO: "a@example.com\nBcc: b@example.com" }).ok).toBe(false);
    expect(readConfig({ ...base, CONTACT_FROM: "nope" }).ok).toBe(false);
    expect(readConfig({ ...base, SMTP_PORT: "99999" }).ok).toBe(false);
    expect(readConfig({ ...base, SMTP_PASS: "" }).ok).toBe(false);
  });
});
