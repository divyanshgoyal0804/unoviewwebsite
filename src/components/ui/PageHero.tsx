import type { ReactNode } from "react";
import { Section } from "./Section";
import { Container } from "./Container";
import { Breadcrumbs } from "./Breadcrumbs";
import { Frame } from "./Frame";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  /** The page's single h1 */
  title: string;
  lede?: string;
  /** Route path for the breadcrumb trail; omit on pages without one */
  path?: string;
  surface?: "dark" | "light" | "haze";
  /** Optional visual (a <Visual/> or <Scene/>), placed in a Frame on the right at desktop */
  visual?: ReactNode;
  visualCaption?: ReactNode;
  /** Buttons or links under the lede */
  actions?: ReactNode;
}

export function PageHero({ title, lede, path, surface = "light", visual, visualCaption, actions }: PageHeroProps) {
  const frameSurface = surface === "dark" ? "dark" : "light";
  return (
    <Section surface={surface} className={styles.hero}>
      <Container>
        {path && path !== "/" ? <div className={styles.crumbs}><Breadcrumbs path={path} /></div> : null}
        <div className={visual ? styles.withVisual : styles.plain}>
          <div className={styles.copy}>
            <h1 className={styles.title}>{title}</h1>
            {lede ? <p className={styles.lede}>{lede}</p> : null}
            {actions ? <div className={styles.actions}>{actions}</div> : null}
          </div>
          {visual ? (
            <div className={styles.visual}>
              <Frame surface={frameSurface} caption={visualCaption}>
                {visual}
              </Frame>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

export default PageHero;
