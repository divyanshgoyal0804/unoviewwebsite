import type { ReactNode } from "react";
import { CORNER_PATH, BRAND } from "../ui/corners";
import styles from "./shared.module.css";

export type Surface = "dark" | "light";
export interface DiagramProps {
  surface?: Surface;
  className?: string;
}

/** Wrapper for every diagram: sets surface tokens, a container for responsive compositions, and the accessible name. */
export function Root({
  surface = "light",
  label,
  className,
  children,
}: {
  surface?: Surface;
  /** Full text alternative for the whole illustration */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")} data-surface={surface} role="img" aria-label={label}>
      <div className={styles.inner} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

/** The brand mark's four corners around one point, small: means "a camera's view". */
export function ViewGlyph({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="-76 -76 152 152" aria-hidden="true" focusable="false">
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d={CORNER_PATH} transform={`rotate(${r})`} fill={r === 90 || r === 270 ? BRAND.blue : "currentColor"} />
      ))}
    </svg>
  );
}

/** Four brand corners laid over a rectangle's corners (absolutely positioned, fills parent). */
export function Corners({ unit = 22 }: { unit?: number }) {
  const rots = [0, 90, 180, 270];
  const pos = [
    { top: 0, left: 0 },
    { top: 0, right: 0 },
    { bottom: 0, right: 0 },
    { bottom: 0, left: 0 },
  ];
  return (
    <span className={styles.corners} aria-hidden="true">
      {rots.map((r, i) => (
        <svg
          key={r}
          width={unit}
          height={unit}
          viewBox="-72 -72 72 72"
          style={{ position: "absolute", ...pos[i], transform: `rotate(${r}deg)` }}
        >
          <path d={CORNER_PATH} fill={r === 90 || r === 270 ? BRAND.blue : "var(--v-fg)"} />
        </svg>
      ))}
    </span>
  );
}
