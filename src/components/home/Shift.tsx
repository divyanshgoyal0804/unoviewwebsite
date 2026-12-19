import { Section, Container, Frame, TextLink } from "../ui";
import { Visual } from "./visuals";
import type { HomeContent } from "./types";
import styles from "./Shift.module.css";

/** Selected capabilities as asymmetric spreads. Three compositions repeat in turn. */
export function Shift({ shift }: { shift: HomeContent["shift"] }) {
  return (
    <Section surface="haze" className={styles.shift} aria-labelledby="shift-title">
      <Container>
        <div className={styles.head}>
          <h2 id="shift-title" className={styles.title}>
            {shift.title}
          </h2>
          {shift.intro ? <p className={styles.intro}>{shift.intro}</p> : null}
        </div>
        <div className={styles.spreads}>
          {shift.items.map((item, i) => (
            <article key={item.id} className={styles.spread} data-pattern={i % 3}>
              <div className={styles.visual}>
                <Frame surface="light" size="sm" caption={item.visual.caption}>
                  <Visual visual={item.visual} surface="light" sizes="(min-width: 1024px) 55vw, 100vw" />
                </Frame>
              </div>
              <div className={styles.text}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.link ? <TextLink href={item.link.href}>{item.link.label}</TextLink> : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
