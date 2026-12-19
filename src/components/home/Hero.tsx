import { Section, Container, Frame, Button } from "../ui";
import { Scene } from "./visuals";
import type { HomeContent } from "./types";
import styles from "./Hero.module.css";

/** Panoramic hero: three sites as one wide view, enclosed by one frame. */
export function Hero({ hero }: { hero: HomeContent["hero"] }) {
  return (
    <Section surface="dark" flush className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            {hero.headline}
          </h1>
          <p className={styles.text}>{hero.text}</p>
          <div className={styles.actions}>
            <Button href={hero.primary.href} surface="dark">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="secondary" surface="dark">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
        <div className={styles.stage}>
          <Frame surface="dark" size="lg" closeIn>
            <div className={styles.panorama} role="group" aria-label={hero.panoramaLabel}>
              {hero.views.map((v, i) => (
                <div key={v.scene} className={styles.view} data-view={i}>
                  <Scene
                    id={v.scene}
                    alt={v.alt}
                    priority={i < 2}
                    sizes={i === 1 ? "(min-width: 1440px) 530px, (min-width: 720px) 37vw, 91vw" : "(min-width: 1440px) 400px, (min-width: 720px) 28vw, 91vw"}
                    className={styles.img}
                  />
                  <span className={styles.caption}>{v.caption}</span>
                </div>
              ))}
            </div>
          </Frame>
        </div>
      </Container>
    </Section>
  );
}
