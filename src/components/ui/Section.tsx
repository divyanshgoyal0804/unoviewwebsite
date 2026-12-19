import type { ReactNode } from "react";
import styles from "./Section.module.css";

export type SectionSurface = "dark" | "steel" | "light" | "haze" | "signal";

interface SectionProps {
  surface?: SectionSurface;
  id?: string;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
  /** Removes vertical padding, for sections that manage their own */
  flush?: boolean;
}

/** Full-bleed band. Sets the surface-aware custom properties for everything inside. */
export function Section({ surface = "light", id, className, children, flush, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      data-surface={surface}
      aria-labelledby={rest["aria-labelledby"]}
      className={[styles.section, styles[surface], flush ? styles.flush : "", className].filter(Boolean).join(" ")}
    >
      {children}
    </section>
  );
}

export default Section;
