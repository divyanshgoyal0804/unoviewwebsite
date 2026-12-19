import { describe, expect, it } from "vitest";
import { composeBody, composeSubject } from "@/lib/contact/mailer";

const s = { name: "A", company: "Co", email: "a@example.com", phone: "", locations: 3, cameras: null, message: "Hello <b>x</b>" };

describe("message", () => {
  it("is plain text, readable, with the submitted content verbatim", () => {
    const body = composeBody(s, "UV-TEST", new Date(0));
    expect(body).toContain("Locations:  3");
    expect(body).toContain("Cameras:    not given");
    expect(body).toContain("Hello <b>x</b>");
    expect(body).toContain("UV-TEST");
    expect(composeSubject(s)).toBe("New UNOview enquiry from Co");
  });
});
