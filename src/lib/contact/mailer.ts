import nodemailer from "nodemailer";
import type { MailConfig } from "./config";
import type { ContactSubmission } from "./validate";

export function composeSubject(s: ContactSubmission): string {
  const company = s.company.length > 80 ? s.company.slice(0, 79) + "…" : s.company;
  return `New UNOview enquiry from ${company}`;
}

export function composeBody(s: ContactSubmission, reference: string, sentAt: Date): string {
  const lines = [
    "New enquiry from the UNOview website",
    "",
    `Name:       ${s.name}`,
    `Company:    ${s.company}`,
    `Email:      ${s.email}`,
    `Phone:      ${s.phone || "not given"}`,
    `Locations:  ${s.locations ?? "not given"}`,
    `Cameras:    ${s.cameras ?? "not given"}`,
    "",
    "What would you like to improve?",
    s.message || "(left blank)",
    "",
    "--",
    `Reference ${reference}, submitted ${sentAt.toISOString()}.`,
    "Reply to this email to answer the visitor directly.",
  ];
  return lines.join("\n");
}

export type SendOutcome = { accepted: true } | { accepted: false; reason: string };

/**
 * Sends one message. The only success condition is that the SMTP server
 * accepted every recipient. That is acceptance by the server, not delivery to an inbox.
 */
export async function sendEnquiry(
  config: MailConfig,
  s: ContactSubmission,
  reference: string,
): Promise<SendOutcome> {
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.plain && !config.secure,
    ignoreTLS: config.plain,
    auth: config.user && config.pass ? { user: config.user, pass: config.pass } : undefined,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    dnsTimeout: 5000,
    tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const safeName = s.name.replace(/[<>"\\]/g, "").trim();
  try {
    const info = await transport.sendMail({
      from: config.fromName ? { name: config.fromName, address: config.fromAddress } : config.fromAddress,
      to: config.to,
      replyTo: safeName ? { name: safeName, address: s.email } : s.email,
      subject: composeSubject(s),
      text: composeBody(s, reference, new Date()),
      headers: { "X-UNOview-Reference": reference, "Auto-Submitted": "auto-generated" },
    });
    const acceptedAll =
      info.rejected.length === 0 && config.to.every((t) => info.accepted.map(String).includes(t));
    return acceptedAll ? { accepted: true } : { accepted: false, reason: "recipient_rejected" };
  } catch (err) {
    const code = err && typeof err === "object" && "code" in err ? String((err as { code: unknown }).code) : "error";
    return { accepted: false, reason: code.slice(0, 40) };
  } finally {
    transport.close();
  }
}
