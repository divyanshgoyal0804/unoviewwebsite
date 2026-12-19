"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavGroup } from "./nav";
import styles from "./Header.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function HeaderMenu({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  const closeAll = useCallback(() => {
    setOpenId(null);
    setMobileOpen(false);
  }, []);

  // Desktop dropdowns: outside pointer, Escape, focus leaving
  useEffect(() => {
    if (!openId) return;
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenId(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggers.current[openId]?.focus();
        setOpenId(null);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [openId]);

  // Mobile menu: scroll lock, Escape, focus trap, close when the viewport grows
  useEffect(() => {
    if (!mobileOpen) return;
    const header = rootRef.current?.closest("header") as HTMLElement | null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const first = header?.querySelector<HTMLElement>("#mobile-menu a[href]");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !header) return;
      const items = Array.from(header.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => {
      if (mq.matches) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [mobileOpen]);

  const isActive = (g: NavGroup) => g.items.some((i) => i.path === pathname);

  return (
    <div className={styles.root} ref={rootRef}>
      <nav
        className={styles.nav}
        aria-label="Primary"
        ref={navRef}
        onBlur={(e) => {
          const next = e.relatedTarget as Node | null;
          if (openId && next && !e.currentTarget.contains(next)) setOpenId(null);
        }}
      >
        <ul className={styles.list}>
          {groups.map((g) => {
            const open = openId === g.id;
            return (
              <li key={g.id} className={styles.item}>
                <button
                  type="button"
                  ref={(el) => {
                    triggers.current[g.id] = el;
                  }}
                  className={styles.trigger}
                  data-active={isActive(g) ? "" : undefined}
                  aria-expanded={open}
                  aria-controls={`menu-${g.id}`}
                  onClick={() => setOpenId(open ? null : g.id)}
                >
                  {g.label}
                  <svg className={styles.chev} width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <div id={`menu-${g.id}`} className={styles.panel} hidden={!open}>
                  <ul className={styles.panelList}>
                    {g.items.map((i) => (
                      <li key={i.path}>
                        <Link
                          href={i.path}
                          className={styles.panelLink}
                          aria-current={pathname === i.path ? "page" : undefined}
                          onClick={closeAll}
                        >
                          <span className={styles.panelLabel}>{i.label}</span>
                          <span className={styles.panelSummary}>{i.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link href="/contact" className={styles.cta} onClick={closeAll}>
        Talk to our team
      </Link>

      <button
        type="button"
        ref={toggleRef}
        className={styles.toggle}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
        <span className={styles.bars} aria-hidden="true" data-open={mobileOpen ? "" : undefined}>
          <i />
          <i />
        </span>
      </button>

      {mobileOpen ? (
        <nav id="mobile-menu" className={styles.mobile} aria-label="Menu">
          <div className={styles.mobileInner}>
            <Link href="/contact" className={styles.mobileCta} onClick={closeAll}>
              Talk to our team
            </Link>
            <div className={styles.mobileGroups}>
              {groups.map((g) => (
                <section key={g.id} className={styles.mobileGroup} aria-labelledby={`m-${g.id}`}>
                  <h2 id={`m-${g.id}`} className={styles.mobileHeading}>
                    {g.label}
                  </h2>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i.path}>
                        <Link
                          href={i.path}
                          className={styles.mobileLink}
                          aria-current={pathname === i.path ? "page" : undefined}
                          onClick={closeAll}
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
