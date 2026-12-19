import { ContactBand, Container, PageHero, Section, TextLink } from "@/components/ui";
import type { ContentPage, FaqGroup } from "@/content/types";
import { BreadcrumbJsonLd, FaqJsonLd } from "./JsonLd";
import styles from "./FaqView.module.css";

interface Props {
  path: string;
  h1: string;
  lede: string;
  groups: FaqGroup[];
  next: ContentPage["next"];
}

/** Every answer is visible. Groups have anchors and a contents list. */
export function FaqView({ path, h1, lede, groups, next }: Props) {
  return (
    <>
      <BreadcrumbJsonLd path={path} />
      <FaqJsonLd groups={groups} />
      <PageHero title={h1} lede={lede} path={path} surface="haze" />
      <Section surface="light" className={styles.body}>
        <Container>
          <div className={styles.layout}>
            <nav aria-label="Question groups" className={styles.toc}>
              <p className={styles.tocTitle}>On this page</p>
              <ol className={styles.tocList}>
                {groups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className={styles.tocLink}>{g.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.groups}>
              {groups.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className={styles.group}>
                  <h2 id={`${g.id}-title`} className={styles.groupTitle}>{g.title}</h2>
                  <div className={styles.items}>
                    {g.items.map((item) => (
                      <article key={item.id} id={item.id} className={styles.item} aria-labelledby={`${item.id}-q`}>
                        <h3 id={`${item.id}-q`} className={styles.q}>{item.q}</h3>
                        <div className={styles.a}>
                          {item.a.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                          {item.links?.length ? (
                            <ul className={styles.links}>
                              {item.links.map((l) => (
                                <li key={l.href}>
                                  <TextLink href={l.href}>{l.label}</TextLink>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <ContactBand {...next} />
    </>
  );
}
