import Link from "next/link";
import { Container, ContactBand, PageHero, Section } from "@/components/ui";
import type { ContentPage, IndustryPage } from "@/content/types";
import { Figure } from "./Figure";
import { Visual } from "@/components/visuals/Visual";
import { BreadcrumbJsonLd } from "./JsonLd";
import styles from "./IndustriesIndexView.module.css";

interface Props {
  path: string;
  h1: string;
  lede: string;
  howToChoose: { title: string; intro: string; rows: { term: string; detail: string }[] };
  pages: IndustryPage[];
  next: ContentPage["next"];
}

/** Four environments, each a spread with its own scene and the questions it raises. */
export function IndustriesIndexView({ path, h1, lede, howToChoose, pages, next }: Props) {
  return (
    <>
      <BreadcrumbJsonLd path={path} />
      <PageHero
        title={h1}
        lede={lede}
        path={path}
        surface="dark"
        visual={
          <div className={styles.mosaic}>
            {pages.map((p) => (
              <div key={p.path} className={styles.tile}>
                <Visual visual={{ ...p.hero, caption: undefined }} surface="dark" sizes="(min-width: 960px) 25vw, 45vw" />
              </div>
            ))}
          </div>
        }
      />
      <Section surface="light" aria-labelledby="choose-title">
        <Container>
          <div className={styles.choose}>
            <div>
              <h2 id="choose-title" className={styles.chooseTitle}>{howToChoose.title}</h2>
              <p className={styles.summary}>{howToChoose.intro}</p>
            </div>
            <dl className={styles.dl}>
              {howToChoose.rows.map((r, i) => (
                <div key={i} className={styles.dlRow}>
                  <dt>{r.term}</dt>
                  <dd>{r.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>
      {pages.map((p, i) => (
        <Section key={p.path} surface={i % 2 === 0 ? "haze" : "light"} aria-labelledby={`ind-${i}`}>
          <Container>
            <article className={`${styles.spread} ${i % 2 === 1 ? styles.flip : ""}`}>
              <div className={styles.text}>
                <h2 id={`ind-${i}`} className={styles.title}>
                  <Link href={p.path} className={styles.titleLink}>{p.name}</Link>
                </h2>
                <p className={styles.summary}>{p.summary}</p>
                <ul className={styles.questions}>
                  {p.questions.slice(0, 4).map((q, j) => (
                    <li key={j}>{q}</li>
                  ))}
                </ul>
                <p className={styles.go}>
                  <Link href={p.path} className={styles.goLink}>Read the {p.name} page</Link>
                </p>
              </div>
              <div className={styles.visual}>
                <Figure visual={p.hero} surface="light" sizes="(min-width: 960px) 56vw, 92vw" />
              </div>
            </article>
          </Container>
        </Section>
      ))}
      <ContactBand {...next} />
    </>
  );
}
