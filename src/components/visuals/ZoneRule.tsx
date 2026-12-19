import { Scene } from "./Scene";
import { Root, type DiagramProps } from "./shared";
import styles from "./ZoneRule.module.css";

const LABEL =
  "Two example analytics rules drawn over camera pictures. Left: an area rule on a loading dock camera. " +
  "A shaded area is drawn on the floor; the rule detects people who stay in it at least 30 seconds, every day from 22:00 to 06:00. " +
  "Right: a line rule on a gate camera. A line is drawn across the lane, with a direction from side A to side B; the rule detects vehicles crossing it. " +
  "A rule uses one area or one line.";

const BLUE = "#5488ff";

function Handle({ x, y }: { x: number; y: number }) {
  return <rect x={x - 1.6} y={y - 1.6} width="3.2" height="3.2" fill="#f5f7ff" stroke={BLUE} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
}

export function ZoneRule({ surface = "light", className }: DiagramProps) {
  const pts: [number, number][] = [
    [30, 56],
    [74, 52],
    [92, 90],
    [18, 92],
  ];
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.grid}>
        <figure className={styles.card}>
          <div className={styles.pic}>
            <Scene id="loading-dock" alt="" sizes="(min-width: 860px) 560px, 100vw" />
            <svg className={styles.over} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
              <polygon points={pts.map((p) => p.join(",")).join(" ")} fill={BLUE} fillOpacity="0.22" stroke={BLUE} strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              {pts.map(([x, y]) => (
                <Handle key={`${x}${y}`} x={x} y={y} />
              ))}
            </svg>
            <span className={styles.chip} style={{ left: "6%", top: "8%" }}>Dock 1</span>
            <span className={styles.chip} style={{ left: "13%", top: "58%" }}>Area</span>
          </div>
          <dl className={styles.dl}>
            <div><dt>Detect</dt><dd>People</dd></div>
            <div><dt>Where</dt><dd>One area</dd></div>
            <div><dt>Stay at least</dt><dd>30 seconds</dd></div>
            <div><dt>When</dt><dd>Every day, 22:00 to 06:00</dd></div>
          </dl>
        </figure>

        <figure className={styles.card}>
          <div className={styles.pic}>
            <Scene id="night-gate" alt="" sizes="(min-width: 860px) 560px, 100vw" />
            <svg className={styles.over} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
              <line x1="26" y1="66" x2="136" y2="58" stroke={BLUE} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <Handle x={26} y={66} />
              <Handle x={136} y={58} />
              {/* direction: from side A (above) to side B (below), perpendicular to the line */}
              <line x1="83" y1="46" x2="83" y2="76" stroke="#f5f7ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M78 70 L83 77 L88 70" fill="none" stroke="#f5f7ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className={styles.chip} style={{ left: "6%", top: "8%" }}>Gate</span>
            <span className={styles.chip} style={{ left: "58%", top: "30%" }}>A</span>
            <span className={styles.chip} style={{ left: "58%", top: "80%" }}>B</span>
          </div>
          <dl className={styles.dl}>
            <div><dt>Detect</dt><dd>Vehicles</dd></div>
            <div><dt>Where</dt><dd>One line</dd></div>
            <div><dt>Direction</dt><dd>A to B</dd></div>
            <div><dt>When</dt><dd>Always</dd></div>
          </dl>
        </figure>
      </div>
    </Root>
  );
}
export default ZoneRule;
