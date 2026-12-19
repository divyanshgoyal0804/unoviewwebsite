import { Scene } from "./Scene";
import { Root, type DiagramProps } from "./shared";
import styles from "./PlaybackTimeline.module.css";

const LABEL =
  "Playback for one camera, Front door, over a six hour window from 08:00 to 14:00. A picture of the camera sits above a timeline. " +
  "The timeline shows three recorded spans separated by two gaps where nothing was recorded, and a marker for the position being played. " +
  "Controls: jump back or forward 30 seconds, playback speeds such as 0.5, 1, 2 and 4 times depending on the recorder, and zoom levels 24 hours, 6 hours, 1 hour and 10 minutes.";

const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"];
// minutes from 08:00 within a 360 minute window
const SPANS: [number, number][] = [
  [0, 100],
  [125, 270],
  [290, 360],
];
const PLAYHEAD = 190;
const pct = (m: number) => `${(m / 360) * 100}%`;

export function PlaybackTimeline({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.top}>
        <div className={styles.pic}>
          <Scene id="store-entrance" alt="" sizes="(min-width: 860px) 480px, 100vw" />
          <span className={`${styles.chip} ${styles.c1}`}>Playback</span>
          <span className={`${styles.chip} ${styles.c2}`}>Front door</span>
        </div>
        <div className={styles.controls}>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Jump</span>
            <span className={styles.pills}>
              <span>30 s back</span>
              <span>30 s forward</span>
            </span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Speed</span>
            <span className={styles.pills}>
              <span>0.5×</span>
              <span className={styles.on}>1×</span>
              <span>2×</span>
              <span>4×</span>
            </span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Zoom</span>
            <span className={styles.pills}>
              <span>24 h</span>
              <span className={styles.on}>6 h</span>
              <span>1 h</span>
              <span>10 min</span>
            </span>
          </div>
          <p className={styles.hint}>Speeds offered depend on the recorder.</p>
        </div>
      </div>

      <div className={styles.timeline}>
        <div className={styles.ruler}>
          {HOURS.map((h, i) => (
            <span key={h} className={`${styles.tick} ${i % 2 ? styles.minor : ""}`} style={{ left: `${(i / 6) * 100}%` }} data-edge={i === 0 ? "start" : i === 6 ? "end" : undefined}>
              {h}
            </span>
          ))}
        </div>
        <div className={styles.track}>
          {HOURS.map((h, i) => (
            <span key={h} className={styles.grid} style={{ left: `${(i / 6) * 100}%` }} />
          ))}
          {SPANS.map(([a, b]) => (
            <span key={a} className={styles.span} style={{ left: pct(a), width: pct(b - a) }} />
          ))}
          <span className={styles.playhead} style={{ left: pct(PLAYHEAD) }}>
            <i className={styles.diamond} />
          </span>
        </div>
        <div className={styles.gaps}>
          {[
            [100, 125],
            [270, 290],
          ].map(([a, b]) => (
            <span key={a} className={styles.gap} style={{ left: pct(a), width: pct(b - a) }} />
          ))}
          <span className={styles.gapLabel} style={{ left: pct(100) }}>
            Gap: nothing recorded
          </span>
        </div>
        <div className={styles.legend}>
          <span><i className={styles.swatch} />Recorded</span>
          <span><i className={styles.swDiamond} />Playing position</span>
        </div>
      </div>
    </Root>
  );
}
export default PlaybackTimeline;
