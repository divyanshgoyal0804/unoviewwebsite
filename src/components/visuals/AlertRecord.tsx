import { Scene } from "./Scene";
import { Root, type DiagramProps } from "./shared";
import styles from "./AlertRecord.module.css";

const LABEL =
  "One alert, as it appears to the team. A picture from the camera with a box drawn round the detected person, a Warning severity marker, " +
  "and the camera name Stockroom door. Below the picture: the title After hours at Stockroom door, the status New, and Acknowledge and Resolve buttons. " +
  "Beside it: a View recording button with the note that the recording starts 10 seconds before the alert, and details: camera, type Person, rule After hours, seen twice, " +
  "and the alert picture kept centrally, 30 days by default. Status moves from New to Acknowledged to Resolved.";

export function AlertRecord({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.grid}>
        <div className={styles.left}>
          <div className={styles.pic}>
            <Scene id="stockroom" alt="" sizes="(min-width: 860px) 640px, 100vw" />
            <span className={styles.box}>
              <span className={styles.boxLabel}>Person</span>
            </span>
            <span className={`${styles.chip} ${styles.sev}`}>
              <i className={styles.dot} />
              Warning
            </span>
            <span className={`${styles.chip} ${styles.times}`}>2 times</span>
            <span className={`${styles.chip} ${styles.cam}`}>Stockroom door</span>
          </div>
          <div className={styles.meta}>
            <div className={styles.title}>After hours: Stockroom door</div>
            <div className={styles.actions}>
              <span className={styles.status}>New</span>
              <span className={styles.btn}>Acknowledge</span>
              <span className={styles.btn}>Resolve</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <span className={styles.primary}>View recording</span>
          <p className={styles.note}>The recording starts 10 seconds before the alert.</p>
          <dl className={styles.dl}>
            <div><dt>Camera</dt><dd>Stockroom door</dd></div>
            <div><dt>Type</dt><dd>Person</dd></div>
            <div><dt>Rule</dt><dd>After hours</dd></div>
            <div><dt>Times seen</dt><dd>2</dd></div>
            <div><dt>Status</dt><dd>New, then Acknowledged, then Resolved</dd></div>
            <div><dt>Picture</dt><dd>Kept centrally, 30 days by default</dd></div>
          </dl>
        </div>
      </div>
    </Root>
  );
}
export default AlertRecord;
