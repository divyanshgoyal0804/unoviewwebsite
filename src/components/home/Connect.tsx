import { Section, Container, Frame, TextLink } from "../ui";
import { Visual } from "./visuals";
import type { HomeContent } from "./types";
import styles from "./Connect.module.css";

/** How sites connect: heading, then the architecture drawing at full width, then three plain facts. */
export function Connect({ connect }: { connect: HomeContent["connect"] }) {
  return (
    <Section surface="dark" className={styles.connect} aria-labelledby="connect-title">
      <Container>
        <div className={styles.head}>
          <h2 id="connect-title" className={styles.title}>
            {connect.title}
          </h2>
          <div className={styles.copy}>
            {connect.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {connect.link ? <TextLink href={connect.link.href}>{connect.link.label}</TextLink> : null}
          </div>
        </div>
        <div className={styles.drawing}>
          <Frame surface="dark" size="md" caption={connect.visual.caption}>
            <Visual visual={connect.visual} surface="dark" sizes="(min-width: 1440px) 1296px, 92vw" />
          </Frame>
        </div>
        <dl className={styles.points}>
          {connect.points.map((p) => (
            <div key={p.term} className={styles.point}>
              <dt>{p.term}</dt>
              <dd>{p.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
