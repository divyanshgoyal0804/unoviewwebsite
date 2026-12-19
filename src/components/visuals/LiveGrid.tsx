import type { SceneId } from "@/content/types";
import { Scene } from "./Scene";
import { Root, type DiagramProps } from "./shared";
import styles from "./LiveGrid.module.css";

type Tile = { scene: SceneId; name: string; state?: "selected" | "nosignal" } | { empty: true };

const NINE: Tile[] = [
  { scene: "showroom", name: "Showroom" },
  { scene: "loading-dock", name: "Dock 1" },
  { scene: "store-entrance", name: "Front door" },
  { scene: "service-bay", name: "Bay 2" },
  { scene: "night-gate", name: "Gate", state: "selected" },
  { scene: "stockroom", name: "Stockroom" },
  { scene: "loading-dock", name: "Dock 2", state: "nosignal" },
  { empty: true },
  { empty: true },
];
const FOUR: Tile[] = [
  { scene: "showroom", name: "Showroom" },
  { scene: "store-entrance", name: "Front door", state: "selected" },
  { scene: "loading-dock", name: "Dock 1" },
  { scene: "service-bay", name: "Bay 2" },
];

const LABEL =
  "The live wall. A toolbar offers four layouts, 1, 4, 9 and 16 cameras, plus a camera chooser and a stream choice. " +
  "The wall shows a grid of camera views, each named, for example Showroom, Dock 1, Front door, Bay 2, Gate and Stockroom. " +
  "One tile is selected, one camera shows No signal with a Retry button, and two tiles are empty, waiting for a camera.";

function Wall({ tiles, cols, sizes }: { tiles: Tile[]; cols: 2 | 3; sizes: string }) {
  return (
    <div className={`${styles.wall} ${cols === 2 ? styles.w2 : styles.w3}`}>
      {tiles.map((t, i) =>
        "empty" in t ? (
          <div key={i} className={`${styles.tile} ${styles.empty}`}>
            <span className={styles.plus} />
            <span className={styles.emptyText}>Empty tile</span>
          </div>
        ) : (
          <div key={i} className={`${styles.tile} ${t.state === "selected" ? styles.selected : ""}`}>
            {t.state === "nosignal" ? (
              <div className={styles.noSignal}>
                <span className={styles.nsTitle}>No signal</span>
                <span className={styles.retry}>Retry</span>
              </div>
            ) : (
              <Scene id={t.scene} alt="" sizes={sizes} />
            )}
            <span className={styles.name}>{t.name}</span>
          </div>
        ),
      )}
    </div>
  );
}

export function LiveGrid({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.bar}>
        <span className={styles.seg}>
          {["1", "4", "9", "16"].map((n) => (
            <span key={n} className={n === "9" ? styles.on : undefined} data-m={n === "4" ? "on" : undefined}>
              {n}
            </span>
          ))}
        </span>
        <span className={styles.ctl}>Cameras</span>
        <span className={styles.ctl}>Stream: Automatic</span>
      </div>
      <div className={styles.wide}>
        <Wall tiles={NINE} cols={3} sizes="(min-width: 860px) 380px, 33vw" />
      </div>
      <div className={styles.narrow}>
        <Wall tiles={FOUR} cols={2} sizes="50vw" />
      </div>
    </Root>
  );
}
export default LiveGrid;
