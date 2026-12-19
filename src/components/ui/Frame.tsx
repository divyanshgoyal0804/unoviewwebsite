import type { ReactNode } from "react";
import { CORNER_PATH, BRAND } from "./corners";
import styles from "./Frame.module.css";

interface FrameProps {
  /** Surface the frame sits on. Decides whether the white corners are white or ink. */
  surface: "dark" | "light";
  caption?: ReactNode;
  children: ReactNode;
  /** "lg" for the hero panorama, "md" default, "sm" for small pictures */
  size?: "sm" | "md" | "lg";
  /** Corners close in once on first load (hero only) */
  closeIn?: boolean;
  className?: string;
}

/** TL, TR, BR, BL; fills follow the logo: white, blue, white, blue. */
const CORNERS = [
  { pos: "tl", rot: 0, blue: false },
  { pos: "tr", rot: 90, blue: true },
  { pos: "br", rot: 180, blue: false },
  { pos: "bl", rot: 270, blue: true },
] as const;

export function Frame({ surface, caption, children, size = "md", closeIn = false, className }: FrameProps) {
  const neutral = surface === "dark" ? BRAND.white : BRAND.ink;
  return (
    <figure
      className={[styles.frame, styles[size], className].filter(Boolean).join(" ")}
      data-close-in={closeIn ? "" : undefined}
    >
      <div className={styles.field}>
        {children}
        <span className={styles.corners} aria-hidden="true">
          {CORNERS.map((c) => (
            <svg
              key={c.pos}
              className={`${styles.corner} ${styles[c.pos]}`}
              viewBox="-72 -72 72 72"
              style={{ transform: `rotate(${c.rot}deg)` }}
            >
              <path d={CORNER_PATH} fill={c.blue ? BRAND.blue : neutral} />
            </svg>
          ))}
        </span>
      </div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}

export default Frame;
