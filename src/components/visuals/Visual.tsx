import type { VisualRef, DiagramId } from "@/content/types";
import { Scene } from "./Scene";
import { Architecture } from "./Architecture";
import { SiteTree } from "./SiteTree";
import { LiveGrid } from "./LiveGrid";
import { ZoneRule } from "./ZoneRule";
import { AlertRecord } from "./AlertRecord";
import { PlaybackTimeline } from "./PlaybackTimeline";
import { HealthStates } from "./HealthStates";
import { AccessMap } from "./AccessMap";
import styles from "./Visual.module.css";

export interface VisualProps {
  visual: VisualRef;
  priority?: boolean;
  sizes?: string;
  className?: string;
  surface?: "dark" | "light";
}

type DiagramComponent = (props: { surface?: "dark" | "light"; className?: string }) => React.JSX.Element;

export const DIAGRAMS: Record<DiagramId, DiagramComponent> = {
  architecture: Architecture,
  "site-tree": SiteTree,
  "live-grid": LiveGrid,
  "zone-rule": ZoneRule,
  "alert-record": AlertRecord,
  "playback-timeline": PlaybackTimeline,
  "health-states": HealthStates,
  "access-map": AccessMap,
};

/** Renders a scene picture or an explanatory diagram. Never renders the caption: the caller's Frame does. */
export function Visual({ visual, priority, sizes, className, surface = "light" }: VisualProps) {
  if (visual.kind === "scene") {
    return (
      <div className={[styles.scene, className].filter(Boolean).join(" ")}>
        <Scene id={visual.id} alt={visual.alt} priority={priority} sizes={sizes} />
      </div>
    );
  }
  const Diagram = DIAGRAMS[visual.id];
  return <Diagram surface={surface} className={className} />;
}

export default Visual;
