import { Root, ViewGlyph, type DiagramProps } from "./shared";
import styles from "./AccessMap.module.css";

const ROLES = [
  { name: "Administrator", does: "Sets everything up: devices, users, rules and settings. Sees every camera." },
  { name: "Operator", does: "Live and playback on every camera, and the alerts. Moves a PTZ camera only where granted." },
  { name: "Viewer", does: "Only the cameras they are given, each with its own Live, Playback and PTZ choice." },
];

const ROWS: { cam: string; site: string; g: [boolean, boolean, boolean] }[] = [
  { cam: "Showroom floor", site: "Pune showroom", g: [true, true, false] },
  { cam: "Front door", site: "Pune showroom", g: [true, false, false] },
  { cam: "Bay 2", site: "Pune showroom", g: [false, false, false] },
  { cam: "Dock 1", site: "Jaipur dock", g: [true, true, true] },
  { cam: "Gate", site: "Jaipur dock", g: [false, false, false] },
  { cam: "Entrance", site: "Noida store", g: [true, true, false] },
];

const LABEL =
  "Who can see what. There are three roles. Administrators set everything up and see every camera. Operators get live and playback on every camera plus alerts, and move a PTZ camera only where granted. " +
  "Viewers see only the cameras they are given. The grid shows one viewer's access, camera by camera, with separate Live, Playback and PTZ choices: " +
  "Showroom floor Live and Playback; Front door Live only; Bay 2 none; Dock 1 Live, Playback and PTZ; Gate none; Entrance Live and Playback. " +
  "Access follows cameras, not sites: two cameras at the same site can have different access.";

function Box({ on, label }: { on: boolean; label: string }) {
  return (
    <span className={`${styles.box} ${on ? styles.on : ""}`} data-label={label}>
      {on ? (
        <svg viewBox="0 0 16 16" width="14" height="14">
          <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
        </svg>
      ) : null}
    </span>
  );
}

export function AccessMap({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.grid}>
        <ol className={styles.roles}>
          {ROLES.map((r) => (
            <li key={r.name}>
              <span className={styles.roleName}>{r.name}</span>
              <span className={styles.roleDoes}>{r.does}</span>
            </li>
          ))}
        </ol>

        <div className={styles.matrix}>
          <div className={styles.mHead}>
            <span className={styles.mTitle}>One viewer, camera by camera</span>
          </div>
          <div className={`${styles.row} ${styles.cols}`}>
            <span />
            <span>Live</span>
            <span>Playback</span>
            <span>PTZ</span>
          </div>
          {ROWS.map((r) => (
            <div key={r.cam} className={styles.row}>
              <span className={styles.camCell}>
                <ViewGlyph size={18} className={styles.glyph} />
                <span>
                  <span className={styles.cam}>{r.cam}</span>
                  <span className={styles.site}>{r.site}</span>
                </span>
              </span>
              <Box on={r.g[0]} label="Live" />
              <Box on={r.g[1]} label="Playback" />
              <Box on={r.g[2]} label="PTZ" />
            </div>
          ))}
        </div>
      </div>
    </Root>
  );
}
export default AccessMap;
