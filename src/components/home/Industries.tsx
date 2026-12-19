import Link from "next/link";
import { Section, Container } from "../ui";
import { Scene } from "./visuals";
import type { HomeContent } from "./types";
import styles from "./Industries.module.css";

/** Industry index: large names, one row each, with an image that changes scale on hover and focus. */
export function Industries({ industries }: { industries: HomeContent["industries"] }) {
  return (
    <Section surface="light" className={styles.industries} aria-labelledby="industries-title">
      <Container>
        <div className={styles.head}>
          <h2 id="industries-title" className={styles.title}>
            {industries.title}
          </h2>
          {industries.intro ? <p className={styles.intro}>{industries.intro}</p> : null}
        </div>
        <ul className={styles.list}>
          {industries.items.map((item, i) => (
            <li key={item.href} className={styles.li}>
              <Link href={item.href} className={styles.row} data-i={i % 4}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.summary}>{item.summary}</p>
                <span className={styles.thumb}>
                  <Scene id={item.scene} alt={item.alt} sizes="(min-width: 960px) 440px, 92vw" className={styles.img} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
