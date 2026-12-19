import { describe, expect, it } from "vitest";
import { cleanLine, cleanText, isValidEmail, normalisePhone, validateFields } from "@/lib/contact/validate";

const good = { name: "Asha Rao", company: "Example Motors", email: "Asha.Rao@Gmail.com" };

describe("validateFields", () => {
  it("accepts the minimum and personal addresses, lowercasing the domain only", () => {
    const r = validateFields(good);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.email).toBe("Asha.Rao@gmail.com");
      expect(r.value.locations).toBeNull();
      expect(r.value.phone).toBe("");
    }
  });
  it("requires name, company and email", () => {
    const r = validateFields({});
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["company", "email", "name"]);
  });
  it("removes CR/LF and controls from header-bound fields", () => {
    const r = validateFields({ ...good, name: "Eve\r\nBcc: x@example.com\u0000", company: "A\u202Eb" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.name).toBe("Eve Bcc: x@example.com");
      expect(r.value.name).not.toMatch(/[\r\n\u0000]/);
      expect(r.value.company).toBe("Ab");
    }
  });
  it("rejects header injection in email", () => {
    for (const e of ["a@example.com\nBcc: b@example.com", "a@example.com, b@example.com", "a b@example.com", "<a@example.com>", "a@@example.com", "a@example"]) {
      const r = validateFields({ ...good, email: e });
      expect(r.ok, e).toBe(false);
    }
  });
  it("phone needs a country code", () => {
    expect(normalisePhone("+91 98765-43210")).toBe("+919876543210");
    expect(normalisePhone("+44 (0) 20 7946 0958")).toBe("+4402079460958");
    expect(normalisePhone("09876543210")).toBeNull();
    expect(normalisePhone("+12")).toBeNull();
    expect(validateFields({ ...good, phone: "98765" }).ok).toBe(false);
  });
  it("bounds counts", () => {
    expect(validateFields({ ...good, locations: "12", cameras: "1,200" })).toMatchObject({ ok: true, value: { locations: 12, cameras: 1200 } });
    for (const v of ["0", "-1", "1.5", "abc", "100001", "1e3"]) {
      expect(validateFields({ ...good, cameras: v }).ok, v).toBe(false);
    }
    expect(validateFields({ ...good, locations: "10001" }).ok).toBe(false);
  });
  it("limits message length after normalisation", () => {
    expect(validateFields({ ...good, message: "x".repeat(2000) }).ok).toBe(true);
    expect(validateFields({ ...good, message: "x".repeat(2001) }).ok).toBe(false);
    const r = validateFields({ ...good, message: "a\r\nb\u0000c" });
    expect(r.ok && r.value.message).toBe("a\nbc");
  });
  it("normalises unicode to NFC", () => {
    expect(cleanLine("Cafe\u0301")).toBe("Caf\u00e9");
    expect(cleanText("e\u0301")).toBe("\u00e9");
  });
  it("email checker basics", () => {
    expect(isValidEmail("a.b+tag@sub.example.co.in")).toBe(true);
    expect(isValidEmail("a..b@example.com")).toBe(false);
    expect(isValidEmail(".a@example.com")).toBe(false);
    expect(isValidEmail("a@-example.com")).toBe(false);
  });
});
