import { Root, type DiagramProps } from "./shared";
import styles from "./HealthStates.module.css";

const STATES = [
  { k: "online", word: "Online", means: "Answered at its last check." },
  { k: "offline", word: "Offline", means: "Did not answer." },
  { k: "rejected", word: "Sign-in rejected", means: "The device refused the saved login." },
  { k: "error", word: "Error", means: "The device answered with an error." },
  { k: "unchecked", word: "Not checked", means: "No check has run yet." },
] as const;

const ATTENTION = [
  { name: "Bay 2 recorder", k: "offline", word: "Offline" },
  { name: "Gate camera", k: "rejected", word: "Sign-in rejected" },
  { name: "Jaipur dock machine", k: "offline", word: "Offline" },
] as const;

const LABEL =
  "Device states and where they show. Every device is Online, Offline, Sign-in rejected, Error or Not checked, each marked with a dot and a word. " +
  "A background check runs about once a minute. Devices that are not online appear in the Needs attention list on the Overview, for example Bay 2 recorder Offline, Gate camera Sign-in rejected and Jaipur dock Offline. " +
  "The overview shows these states; no notification is sent.";

function Dot({ k }: { k: string }) {
  return <i className={`${styles.dot} ${styles[k]}`} />;
}

export function HealthStates({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.grid}>
        <div>
          <div className={styles.h}>Every device has one state</div>
          <ul className={styles.states}>
            {STATES.map((s) => (
              <li key={s.k}>
                <span className={styles.word}>
                  <Dot k={s.k} />
                  {s.word}
                </span>
                <span className={styles.means}>{s.means}</span>
              </li>
            ))}
          </ul>
          <p className={styles.checked}>Checked about once a minute.</p>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <span className={styles.panelTitle}>Overview</span>
            <span className={styles.panelSub}>3 devices need attention</span>
          </div>
          <div className={styles.listTitle}>Needs attention</div>
          <ul className={styles.list}>
            {ATTENTION.map((a) => (
              <li key={a.name}>
                <span className={styles.itemName}>{a.name}</span>
                <span className={styles.word}>
                  <Dot k={a.k} />
                  {a.word}
                </span>
              </li>
            ))}
          </ul>
          <p className={styles.note}>Shown here for your team to see. UNOview does not send a notification.</p>
        </div>
      </div>
    </Root>
  );
}
export default HealthStates;
