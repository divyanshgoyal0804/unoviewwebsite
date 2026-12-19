import { TextLink } from "@/components/ui";
import type { Capability } from "@/content/types";
import styles from "./Capabilities.module.css";

/** One capability as a compact, fully visible row. Linkable by id. */
export function CapabilityRow({ capability: c }: { capability: Capability }) {
  return (
    <li id={c.id} className={styles.row}>
      <h3 className={styles.name}>{c.name}</h3>
      <div className={styles.cell}>
        <span className={styles.label}>What it does</span>
        <p>{c.does}</p>
      </div>
      <div className={styles.cell}>
        <span className={styles.label}>Why it matters</span>
        <p>{c.matters}</p>
      </div>
      {c.condition || c.href ? (
        <div className={styles.extra}>
          {c.condition ? (
            <p className={styles.condition}>
              <span className={styles.label}>Conditions</span>
              {c.condition}
            </p>
          ) : null}
          {c.href ? <TextLink href={c.href}>Read more<span className="sr-only"> about {c.name}</span></TextLink> : null}
        </div>
      ) : null}
    </li>
  );
}

/** Column headings for wide screens, hidden from assistive tech (rows carry their own labels). */
export function CapabilityHead() {
  return (
    <div className={styles.head} aria-hidden="true">
      <span>Capability</span>
      <span>What it does</span>
      <span>Why it matters</span>
    </div>
  );
}

export function CapabilityList({ items, ariaLabel }: { items: Capability[]; ariaLabel?: string }) {
  return (
    <div>
      <CapabilityHead />
      <ul className={styles.list} aria-label={ariaLabel}>
        {items.map((c) => (
          <CapabilityRow key={c.id} capability={c} />
        ))}
      </ul>
    </div>
  );
}
