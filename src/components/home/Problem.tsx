import { Section, Container, TextLink } from "../ui";
import type { HomeContent } from "./types";
import styles from "./Problem.module.css";

/** The operational problem as editorial text: one large statement, then plain paragraphs. */
export function Problem({ problem }: { problem: HomeContent["problem"] }) {
  const [lead, ...rest] = problem.body;
  return (
    <Section surface="light" className={styles.problem}>
      <Container>
        <h2 className={styles.statement}>{problem.statement}</h2>
        <div className={styles.body}>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.rest}>
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p><TextLink href={problem.link.href}>{problem.link.label}</TextLink></p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
