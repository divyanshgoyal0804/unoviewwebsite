import { Breadcrumbs, Container, Frame, Section } from "@/components/ui";
import { Visual } from "@/components/visuals/Visual";
import type { VisualRef } from "@/content/types";
import styles from "./ContentHero.module.css";

interface Props {
  title: string;
  lede: string;
  path: string;
  visual?: VisualRef;
}

/**
 * Hero for content pages. Scenes sit in the right column, level with the text's lower edge.
 * Diagrams get the full container width below the headline so their labels stay legible.
 */
export function ContentHero({ title, lede, path, visual }: Props) {
  const surface = visual ? "dark" : "haze";
  const diagram = visual?.kind === "diagram";
  return (
    <Section surface={surface} className={styles.hero}>
      <Container>
        <div className={styles.crumbs}>
          <Breadcrumbs path={path} />
        </div>
        <div className={visual ? `${styles.grid} ${diagram ? styles.stack : styles.bottom}` : styles.plain}>
          <div className={styles.copy}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lede}>{lede}</p>
          </div>
          {visual ? (
            <div className={styles.visual}>
              {diagram ? (
                // Diagrams carry their own place markers, so the brand corners would double up here.
                <figure className={styles.diagramFigure}>
                  <Visual visual={visual} surface="dark" />
                  {visual.caption ? <figcaption className={styles.diagramCaption}>{visual.caption}</figcaption> : null}
                </figure>
              ) : (
                <Frame surface="dark" caption={visual.caption}>
                  <Visual visual={visual} surface="dark" priority sizes="(min-width: 960px) 50vw, 92vw" />
                </Frame>
              )}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
