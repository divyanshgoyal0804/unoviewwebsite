import { CORNER_PATH, BRAND } from "../ui/corners";
import { Root, type DiagramProps } from "./shared";
import styles from "./Architecture.module.css";

const LABEL =
  "How UNOview connects a branch to headquarters. At the branch, cameras feed recorders, and recordings stay on the recorders. " +
  "A branch machine on the same local network reads from the recorders and runs analytics. The branch machine opens a control connection to the central application, " +
  "which holds users and access, alert pictures and camera logins stored encrypted. Staff open the central application in a browser. " +
  "Live video goes from the branch machine straight to the viewer's browser, or through a relay. " +
  "This needs the browser to be able to reach the branch machine or a relay.";

/** One brand corner at a rectangle corner. */
function Corner({ x, y, rot, s = 0.62, blue }: { x: number; y: number; rot: number; s?: number; blue?: boolean }) {
  return (
    <path
      d={CORNER_PATH}
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      fill={blue ? BRAND.blue : "var(--v-fg)"}
    />
  );
}
function ZoneCorners({ x0, y0, x1, y1, s = 0.62 }: { x0: number; y0: number; x1: number; y1: number; s?: number }) {
  const o = 72 * s;
  return (
    <g>
      <Corner x={x0 + o} y={y0 + o} rot={0} s={s} />
      <Corner x={x1 - o} y={y0 + o} rot={90} s={s} blue />
      <Corner x={x1 - o} y={y1 - o} rot={180} s={s} />
      <Corner x={x0 + o} y={y1 - o} rot={270} s={s} blue />
    </g>
  );
}
/** Small camera glyph: four corners round a point. */
function Cam({ x, y, size = 52 }: { x: number; y: number; size?: number }) {
  const s = size / 144;
  return (
    <g transform={`translate(${x + size / 2} ${y + size / 2}) scale(${s})`}>
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d={CORNER_PATH} transform={`rotate(${r})`} fill={r === 90 || r === 270 ? BRAND.blue : "var(--v-fg)"} />
      ))}
      <circle r="14" fill={BRAND.blue} />
    </g>
  );
}
function Arrow({ x, y, dir = "right" }: { x: number; y: number; dir?: "right" | "down" | "up" }) {
  const d = {
    right: `M${x - 14} ${y - 9} L${x} ${y} L${x - 14} ${y + 9}`,
    down: `M${x - 9} ${y - 14} L${x} ${y} L${x + 9} ${y - 14}`,
    up: `M${x - 9} ${y + 14} L${x} ${y} L${x + 9} ${y + 14}`,
  }[dir];
  return <path d={d} fill="none" stroke={BRAND.blue} strokeWidth="3" strokeLinecap="square" />;
}

export function Architecture({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.wide}>
        <svg viewBox="-70 -60 1310 700" className={styles.svg}>
          {/* Branch zone */}
          <ZoneCorners x0={0} y0={10} x1={510} y1={540} />
          <text x="34" y="78" className={styles.zone}>At the branch</text>

          {/* cameras */}
          {[150, 218, 286].map((y) => (
            <g key={y}>
              <Cam x={32} y={y} size={52} />
              <line x1="84" y1={y + 26} x2="150" y2={y + 26} className={styles.rule} />
            </g>
          ))}
          <text x="32" y="368" className={styles.sub}>Cameras</text>

          {/* recorders */}
          <rect x="150" y="150" width="150" height="160" className={styles.box} />
          <text x="166" y="196" className={styles.name}>Recorders</text>
          <text x="166" y="232" className={styles.sub}>Recordings</text>
          <text x="166" y="256" className={styles.sub}>stay here</text>

          {/* branch machine */}
          <line x1="300" y1="230" x2="338" y2="230" className={styles.rule} />
          <rect x="338" y="150" width="150" height="160" className={styles.box} />
          <text x="354" y="196" className={styles.name}>Branch</text>
          <text x="354" y="224" className={styles.name}>machine</text>
          <text x="354" y="262" className={styles.sub}>Analytics</text>
          <text x="354" y="286" className={styles.sub}>run here</text>

          {/* same network bracket */}
          <path d="M32 410 V424 H488 V410" className={styles.rule} fill="none" />
          <text x="32" y="462" className={styles.sub}>All on the branch&apos;s own network</text>

          {/* Central application */}
          <rect x="730" y="40" width="290" height="210" className={styles.boxStrong} />
          <text x="750" y="82" className={styles.name}>Central application</text>
          {["Users and access", "Alert pictures", "Camera logins, encrypted"].map((t, i) => (
            <g key={t}>
              <line x1="750" y1={104 + i * 46} x2="1000" y2={104 + i * 46} className={styles.hair} />
              <text x="750" y={136 + i * 46} className={styles.item}>{t}</text>
            </g>
          ))}

          {/* Browser */}
          <rect x="1070" y="170" width="170" height="140" className={styles.box} />
          <text x="1086" y="216" className={styles.name}>Browser</text>
          <text x="1086" y="246" className={styles.sub}>at headquarters</text>
          <text x="1086" y="270" className={styles.sub}>or any office</text>
          <line x1="1020" y1="210" x2="1070" y2="210" className={styles.rule} />

          {/* control connection, opened from the branch */}
          <path d="M413 150 V104 H730" className={styles.line} fill="none" />
          <circle cx="413" cy="150" r="6" fill={BRAND.blue} />
          <text x="480" y="148" className={styles.label}>Control connection,</text>
          <text x="480" y="172" className={styles.label}>opened from the branch</text>

          {/* live video, direct */}
          <path d="M488 280 H1056" className={styles.video} fill="none" />
          <Arrow x={1070} y={280} />
          <text x="560" y="338" className={styles.label}>Live video goes from the branch machine</text>
          <text x="560" y="362" className={styles.label}>to the browser, direct or through a relay</text>

          {/* relay alternative */}
          <path d="M532 280 V440 H700 M820 440 H1155 V310" className={styles.dashed} fill="none" />
          <rect x="700" y="418" width="120" height="44" className={styles.box} />
          <text x="720" y="447" className={styles.item}>Relay</text>
          <Arrow x={1155} y={312} dir="up" />

          {/* condition */}
          <text x="560" y="512" className={styles.note}>The browser must be able to reach the branch machine, or the relay.</text>
        </svg>
      </div>

      <div className={styles.mid}>
        <svg viewBox="-50 -40 790 780" className={styles.svg}>
          <ZoneCorners x0={0} y0={0} x1={290} y1={570} s={0.5} />
          <text x="26" y="50" className={styles.zoneMid}>At the branch</text>
          <text x="26" y="76" className={styles.subMid}>On one local network</text>
          {[26, 82, 138].map((x) => (
            <g key={x}>
              <Cam x={x} y={96} size={46} />
              <line x1={x + 23} y1={142} x2={x + 23} y2={158} className={styles.rule} />
            </g>
          ))}
          <path d="M49 158 H161" className={styles.rule} fill="none" />
          <line x1="105" y1="158" x2="105" y2="178" className={styles.rule} />
          <text x="206" y="125" className={styles.subMid}>Cameras</text>
          <rect x="26" y="178" width="240" height="80" className={styles.box} />
          <text x="42" y="212" className={styles.nameMid}>Recorders</text>
          <text x="42" y="240" className={styles.subMid}>Recordings stay here</text>
          <line x1="146" y1="258" x2="146" y2="288" className={styles.rule} />
          <rect x="26" y="288" width="240" height="80" className={styles.box} />
          <text x="42" y="322" className={styles.nameMid}>Branch machine</text>
          <text x="42" y="350" className={styles.subMid}>Analytics run here</text>

          <rect x="490" y="224" width="250" height="180" className={styles.boxStrong} />
          <text x="506" y="258" className={styles.nameMid}>Central application</text>
          {["Users and access", "Alert pictures", "Camera logins, encrypted"].map((t, i) => (
            <g key={t}>
              <line x1="506" y1={274 + i * 42} x2="724" y2={274 + i * 42} className={styles.hair} />
              <text x="506" y={302 + i * 42} className={styles.itemMid}>{t}</text>
            </g>
          ))}

          {/* control connection, opened from the branch */}
          <path d="M266 328 H490" className={styles.line} fill="none" />
          <circle cx="266" cy="328" r="6" fill={BRAND.blue} />
          <text x="300" y="262" className={styles.labelMid}>Control connection,</text>
          <text x="300" y="284" className={styles.labelMid}>opened from the</text>
          <text x="300" y="306" className={styles.labelMid}>branch machine</text>

          {/* browser */}
          <line x1="615" y1="404" x2="615" y2="456" className={styles.rule} />
          <rect x="490" y="456" width="250" height="100" className={styles.box} />
          <text x="506" y="490" className={styles.nameMid}>Browser</text>
          <text x="506" y="516" className={styles.subMid}>at headquarters or any office</text>

          {/* live video */}
          <path d="M146 368 V506 H476" className={styles.video} fill="none" />
          <Arrow x={490} y={506} />
          <text x="170" y="470" className={styles.labelMid}>Live video goes direct to the</text>
          <text x="170" y="492" className={styles.labelMid}>browser, or through a relay</text>

          {/* relay */}
          <path d="M350 506 V640 H400 M520 640 H680 V556" className={styles.dashed} fill="none" />
          <rect x="400" y="618" width="120" height="44" className={styles.box} />
          <text x="424" y="646" className={styles.itemMid}>Relay</text>
          <Arrow x={680} y={558} dir="up" />

          <text x="26" y="712" className={styles.noteMid}>The browser must be able to reach the branch machine, or the relay.</text>
        </svg>
      </div>

      <div className={styles.narrow}>
        <svg viewBox="0 0 340 986" className={styles.svg}>
          <line x1="0" y1="0" x2="340" y2="0" className={styles.zoneRule} />
          <text x="22" y="46" className={styles.zoneM}>At the branch</text>
          <text x="22" y="76" className={styles.subM}>On one local network</text>

          {[22, 82, 142].map((x) => (
            <g key={x}>
              <Cam x={x} y={100} size={46} />
              <line x1={x + 23} y1={146} x2={x + 23} y2={162} className={styles.rule} />
            </g>
          ))}
          <path d="M45 162 H165" className={styles.rule} fill="none" />
          <line x1="105" y1="162" x2="105" y2="182" className={styles.rule} />
          <text x="214" y="130" className={styles.subM}>Cameras</text>

          <rect x="22" y="182" width="296" height="96" className={styles.box} />
          <text x="40" y="218" className={styles.nameM}>Recorders</text>
          <text x="40" y="248" className={styles.subM}>Recordings stay here</text>

          <line x1="170" y1="278" x2="170" y2="310" className={styles.rule} />
          <rect x="22" y="310" width="296" height="96" className={styles.box} />
          <text x="40" y="346" className={styles.nameM}>Branch machine</text>
          <text x="40" y="376" className={styles.subM}>Analytics run here</text>

          {/* video rail leaves the zone on the left, control line on the right */}
          <path d="M40 406 V776" className={styles.video} fill="none" />
          <circle cx="290" cy="406" r="5" fill={BRAND.blue} />
          <path d="M290 406 V596" className={styles.line} fill="none" />

          <text x="58" y="466" className={styles.labelM}>Live video goes direct</text>
          <text x="58" y="486" className={styles.labelM}>to the browser, or</text>
          <text x="58" y="506" className={styles.labelM}>through a relay</text>
          <text x="274" y="532" className={styles.labelM} textAnchor="end">Control connection,</text>
          <text x="274" y="552" className={styles.labelM} textAnchor="end">opened from the</text>
          <text x="274" y="572" className={styles.labelM} textAnchor="end">branch machine</text>

          <rect x="74" y="596" width="244" height="150" className={styles.boxStrong} />
          <text x="90" y="630" className={styles.nameM}>Central application</text>
          {["Users and access", "Alert pictures", "Camera logins, encrypted"].map((t, i) => (
            <g key={t}>
              <line x1="90" y1={644 + i * 32} x2="302" y2={644 + i * 32} className={styles.hair} />
              <text x="90" y={668 + i * 32} className={styles.itemM}>{t}</text>
            </g>
          ))}

          <line x1="196" y1="746" x2="196" y2="796" className={styles.rule} />
          <rect x="74" y="796" width="244" height="86" className={styles.box} />
          <text x="90" y="832" className={styles.nameM}>Browser</text>
          <text x="90" y="860" className={styles.subM}>at headquarters or any office</text>
          <path d="M40 776 V839 H74" className={styles.video} fill="none" />
          <Arrow x={74} y={839} />

          <text x="22" y="936" className={styles.noteM}>The browser must be able to reach the</text>
          <text x="22" y="958" className={styles.noteM}>branch machine, or the relay.</text>
        </svg>
      </div>
    </Root>
  );
}
export default Architecture;
