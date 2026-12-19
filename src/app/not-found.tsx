import type { Metadata } from "next";
import Link from "next/link";
import { Section, Container, Frame } from "@/components/ui";
import { getRoute } from "@/content/routes";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const destinations = ["/", "/features", "/contact"] as const;

/** Next returns a real 404 status for this file. */
export default function NotFound() {
  return (
    <Section surface="light" className={styles.wrap} aria-labelledby="nf-title">
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h1 id="nf-title" className={styles.title}>Nothing in view at this address.</h1>
            <p className={styles.lede}>
              The page may have moved, or the link may be mistyped. These three places will get you back on track.
            </p>
            <ul className={styles.list}>
              {destinations.map((path) => {
                const r = getRoute(path);
                return (
                  <li key={path}>
                    <Link href={path} className={styles.row}>
                      <span className={styles.rowLabel}>{path === "/" ? "Home page" : r.label}</span>
                      <span className={styles.rowSummary}>{r.summary}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={styles.frameWrap} aria-hidden="true">
            <Frame surface="light" size="lg">
              <div className={styles.empty} />
            </Frame>
          </div>
        </div>
      </Container>
    </Section>
  );
}
