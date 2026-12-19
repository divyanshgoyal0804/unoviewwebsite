import { Container, PageHero, Section } from "@/components/ui";
import type { LegalPage } from "@/content/types";
import { BreadcrumbJsonLd } from "./JsonLd";
import styles from "./LegalView.module.css";

/** Privacy and terms: contents on the left, readable sections on the right. */
export function LegalView({ page }: { page: LegalPage }) {
  return (
    <>
      <BreadcrumbJsonLd path={page.path} />
      <PageHero title={page.h1} lede={page.lede} path={page.path} surface="haze" />
      <Section surface="light" className={styles.body}>
        <Container>
          <div className={styles.layout}>
            <nav aria-label="Sections" className={styles.toc}>
              <p className={styles.tocTitle}>On this page</p>
              <ol className={styles.tocList}>
                {page.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={styles.tocLink}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.sections}>
              {page.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={styles.section}>
                  <h2 id={`${s.id}-title`} className={styles.h2}>{s.title}</h2>
                  <div className={styles.prose}>
                    {s.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {s.list ? (
                      <ul className={styles.list}>
                        {s.list.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
