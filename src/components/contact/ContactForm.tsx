"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import {
  LIMITS,
  MIN_FILL_MS,
  validateFields,
  type ContactFields,
  type FieldErrors,
  type FieldKey,
} from "@/lib/contact/validate";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY: ContactFields = { name: "", company: "", email: "", phone: "", locations: "", cameras: "", message: "" };

const LABELS: Record<FieldKey, string> = {
  name: "Name",
  company: "Company",
  email: "Email",
  phone: "Phone with country code",
  locations: "Number of locations",
  cameras: "Approximate number of cameras",
  message: "What would you like to improve?",
};

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
}

export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<ContactFields>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [reference, setReference] = useState("");
  // false during server render and hydration, true once the page is interactive.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const submissionId = useRef(newId());
  const openedAt = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const fid = (k: string) => `${uid}-${k}`;
  const errorKeys = (Object.keys(errors) as FieldKey[]).filter((k) => errors[k]);

  function set(k: FieldKey, v: string) {
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  }

  function showErrors(next: FieldErrors) {
    setErrors(next);
    setStatus("idle");
    setNotice("");
    // Move focus to the summary so the problems are announced and reachable.
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const checked = validateFields(values);
    if (!checked.ok) {
      showErrors(checked.errors);
      return;
    }
    busy.current = true;
    setErrors({});
    setStatus("sending");
    setNotice("Sending your enquiry.");

    // A real person is never rejected for being fast: wait out the minimum instead.
    const waitMs = MIN_FILL_MS + 200 - (Date.now() - openedAt.current);
    if (waitMs > 0) await new Promise((r) => setTimeout(r, waitMs));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          submissionId: submissionId.current,
          elapsedMs: Date.now() - openedAt.current,
          trap: trap.current?.value ?? "",
        }),
        signal: controller.signal,
        cache: "no-store",
      });
      let data: { ok?: boolean; reference?: string; message?: string; errors?: FieldErrors; code?: string } = {};
      try {
        data = await res.json();
      } catch {
        /* non-JSON failure */
      }
      if (res.ok && data.ok) {
        setReference(data.reference ?? "");
        setStatus("success");
        setNotice("");
        return;
      }
      if (res.status === 422 && data.errors) {
        showErrors(data.errors);
        return;
      }
      if (data.code === "in_progress") {
        setStatus("error");
        setNotice("Your enquiry is already being sent. Please wait a moment.");
        return;
      }
      setStatus("error");
      setNotice(data.message || "We could not send your enquiry just now. Your details are still in the form. Please try again.");
    } catch {
      setStatus("error");
      setNotice("We could not reach the server. Your details are still in the form. Check your connection and try again.");
    } finally {
      clearTimeout(timer);
      busy.current = false;
    }
  }

  function again() {
    setValues(EMPTY);
    setErrors({});
    setNotice("");
    setReference("");
    submissionId.current = newId();
    openedAt.current = Date.now();
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className={styles.success} ref={successRef} tabIndex={-1} role="status" data-testid="contact-success">
        <h2 className={styles.successTitle}>Your enquiry was sent to our team</h2>
        <p>
          We will reply to {values.email} using the details you gave. Your reference is{" "}
          <strong>{reference}</strong>, in case you need to mention it.
        </p>
        <button type="button" className={styles.secondary} onClick={again}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (
    k: FieldKey,
    opts: {
      required?: boolean;
      type?: string;
      autoComplete?: string;
      inputMode?: "text" | "email" | "tel" | "numeric";
      maxLength?: number;
      hint?: string;
      textarea?: boolean;
      className?: string;
    },
  ) => {
    const err = errors[k];
    const hintId = opts.hint ? `${fid(k)}-hint` : undefined;
    const errId = err ? `${fid(k)}-error` : undefined;
    const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
    const common = {
      id: fid(k),
      name: k,
      value: values[k],
      onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k, ev.target.value),
      "aria-invalid": err ? true : undefined,
      "aria-describedby": describedBy,
      "aria-required": opts.required ? true : undefined,
      autoComplete: opts.autoComplete ?? "off",
      maxLength: opts.maxLength,
      className: styles.control,
      disabled: status === "sending",
    } as const;
    return (
      <div className={`${styles.field} ${opts.className ?? ""}`}>
        <label htmlFor={fid(k)} className={styles.label}>
          {LABELS[k]} <span className={styles.meta}>{opts.required ? "(required)" : "(optional)"}</span>
        </label>
        {opts.hint && (
          <p id={hintId} className={styles.hint}>
            {opts.hint}
          </p>
        )}
        {opts.textarea ? (
          <textarea {...common} rows={5} />
        ) : (
          <input {...common} type={opts.type ?? "text"} inputMode={opts.inputMode} spellCheck={false} />
        )}
        {err && (
          <p id={errId} className={styles.error}>
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Contact UNOview" data-ready={ready}>
      <noscript>
        <p className={styles.noscript}>
          This form needs JavaScript to send your enquiry, and nothing you type here can be submitted without it.
          Please turn JavaScript on, or try another browser.
        </p>
      </noscript>

      {errorKeys.length > 0 && (
        <div className={styles.summary} ref={summaryRef} tabIndex={-1} role="alert" data-testid="contact-error-summary">
          <h2 className={styles.summaryTitle}>
            {errorKeys.length === 1 ? "There is 1 problem with your enquiry" : `There are ${errorKeys.length} problems with your enquiry`}
          </h2>
          <ul>
            {errorKeys.map((k) => (
              <li key={k}>
                <a
                  href={`#${fid(k)}`}
                  onClick={(ev) => {
                    ev.preventDefault();
                    document.getElementById(fid(k))?.focus();
                  }}
                >
                  {LABELS[k]}: {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.grid}>
        {field("name", { required: true, autoComplete: "name", maxLength: LIMITS.name + 20 })}
        {field("company", { required: true, autoComplete: "organization", maxLength: LIMITS.company + 20 })}
        {field("email", { required: true, type: "email", autoComplete: "email", inputMode: "email", maxLength: LIMITS.email })}
        {field("phone", { autoComplete: "tel", type: "tel", inputMode: "tel", maxLength: LIMITS.phone + 8, hint: "Start with the country code, for example +91." })}
        {field("locations", { inputMode: "numeric", maxLength: 7 })}
        {field("cameras", { inputMode: "numeric", maxLength: 8 })}
        {field("message", { textarea: true, maxLength: LIMITS.message, className: styles.wide, hint: `Up to ${LIMITS.message} characters.` })}
      </div>

      {/* Honeypot: hidden from people and assistive technology, ignored by autofill. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={fid("trap")}>Leave this field empty</label>
        <input id={fid("trap")} name="contact_hp_x7" ref={trap} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <p className={styles.privacy}>
        Please leave out passwords, camera links and sensitive footage. We use your details only to reply to this
        enquiry. Read our <Link href="/privacy">privacy notice</Link>.
      </p>

      <div className={styles.actions}>
        <button type="submit" className={styles.primary} disabled={!ready || status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending" : status === "error" ? "Send enquiry again" : "Send enquiry"}
        </button>
        <p className={`${styles.status} ${status === "error" ? styles.statusError : ""}`} role="status" aria-live="polite" data-testid="contact-status">
          {notice}
        </p>
      </div>
    </form>
  );
}
