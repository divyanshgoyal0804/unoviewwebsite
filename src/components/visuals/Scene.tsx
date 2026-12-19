import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import type { SceneId } from "@/content/types";
import { SCENE_TONES, TALL_SCENES } from "./scenes";
import styles from "./Scene.module.css";

export interface SceneProps {
  id: SceneId;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** "tall" uses the portrait crop when one exists (showroom, loading-dock, store-entrance) */
  variant?: "wide" | "tall";
}

const IMAGES_DIR = path.join(process.cwd(), "public", "images");

/** Resolve which file to serve. Returns null while the render has not landed. */
function resolveSrc(id: SceneId, variant: "wide" | "tall"): string | null {
  if (variant === "tall" && TALL_SCENES.includes(id) && existsSync(path.join(IMAGES_DIR, `${id}-tall.jpg`))) {
    return `/images/${id}-tall.jpg`;
  }
  if (existsSync(path.join(IMAGES_DIR, `${id}.jpg`))) return `/images/${id}.jpg`;
  return null;
}

/**
 * A rendered camera view. Fills its parent (which sets the size); no caption (the caller's Frame does that).
 * If the picture file is missing, a quiet drawn stand-in is shown instead, so nothing ever renders broken.
 */
export function Scene({ id, alt, priority, sizes = "100vw", className, variant = "wide" }: SceneProps) {
  const src = resolveSrc(id, variant);
  const cls = [styles.scene, className].filter(Boolean).join(" ");
  if (src) {
    return (
      <div className={cls}>
        <Image src={src} alt={alt} fill loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} sizes={sizes} className={styles.img} />
      </div>
    );
  }
  const [a, b, c] = SCENE_TONES[id];
  const tall = variant === "tall";
  const w = tall ? 900 : 1600;
  const h = tall ? 1200 : 900;
  const horizon = h * 0.58;
  return (
    <div className={cls}>
      <svg className={styles.img} role="img" aria-label={alt} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
        <rect width={w} height={h} fill={a} />
        <rect y={horizon} width={w} height={h - horizon} fill={b} />
        <rect y={horizon - 1} width={w} height="2" fill={c} opacity=".5" />
        <rect x={w * 0.16} y={horizon - h * 0.27} width={w * 0.26} height={h * 0.27} fill={b} stroke={c} strokeOpacity=".35" />
        <rect x={w * 0.54} y={horizon - h * 0.33} width={w * 0.3} height={h * 0.33} fill={b} stroke={c} strokeOpacity=".35" />
      </svg>
    </div>
  );
}

export default Scene;
