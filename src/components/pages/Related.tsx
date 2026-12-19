import Link from "next/link";
import { Container, Section } from "@/components/ui";
import { getCapability } from "@/content/capabilities";
import type { Capability } from "@/content/types";
import type { BlockSurface } from "./Blocks";
import styles from "./Related.module.css";

/** Capability ids to compact links into the catalogue. Unknown ids are skipped. */
export function Related({ ids, surface, title = "Related capabilities" }: { ids: string[]; surface: BlockSurface; title?: string }) {
  const items = ids.map((id) => getCapability(id)).filter((c): c is Capability => Boolean(c));
  if (!items.length) return null;
  return (
    <Section surface={surface} aria-labelledby="related-title" className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <h2 id="related-title" className={styles.title}>{title}</h2>
          <ul className={styles.list}>
            {items.map((c) => (
              <li key={c.id} className={styles.item}>
                <Link href={`/features#${c.id}`} className={styles.link}>
                  <span className={styles.name}>{c.name}</span>
                  <span className={styles.does}>{c.does}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
