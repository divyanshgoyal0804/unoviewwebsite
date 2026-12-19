import { Breadcrumbs, Container, ContactBand, Frame, Section, TextLink } from "@/components/ui";
import type { ContentPage, FeatureGroup } from "@/content/types";
import { CapabilityList } from "./Capabilities";
import { Figure } from "./Figure";
import { BreadcrumbJsonLd } from "./JsonLd";
import styles from "./FeaturesView.module.css";

interface Props {
  path: string;
  h1: string;
  lede: string;
  groups: FeatureGroup[];
  next: ContentPage["next"];
}

/** The full catalogue: sticky contents, editorial spreads for major groups, compact rows for the rest. */
export function FeaturesView({ path, h1, lede, groups, next }: Props) {
  const total = groups.reduce((n, g) => n + g.capabilities.length, 0);
  return (
    <>
      <BreadcrumbJsonLd path={path} />
      <Section surface="dark" className={styles.hero}>
        <Container>
          <div className={styles.crumbs}>
            <Breadcrumbs path={path} />
          </div>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.h1}>{h1}</h1>
              <p className={styles.lede}>{lede}</p>
            </div>
            <div className={styles.overview}>
              <Frame surface="dark" size="sm">
                <nav aria-label="Feature groups overview" className={styles.overviewPanel}>
                  <p className={styles.overviewTitle}>{total} capabilities in {groups.length} groups</p>
                  <ol className={styles.overviewList}>
                    {groups.map((g) => (
                      <li key={g.id}>
                        <a href={`#${g.id}`} className={styles.overviewLink}>
                          <span>{g.title}</span>
                          <span className={styles.overviewCount}>{g.capabilities.length}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </Frame>
            </div>
          </div>
        </Container>
      </Section>
      <Section surface="light" className={styles.catalogue}>
        <Container>
          <div className={styles.layout}>
            <nav aria-label="Feature groups" className={styles.toc}>
              <p className={styles.tocTitle}>On this page</p>
              <ol className={styles.tocList}>
                {groups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className={styles.tocLink}>
                      <span>{g.title}</span>
                      <span className={styles.count}>{g.capabilities.length}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.groups}>
              {groups.map((g) => (
                <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className={styles.group}>
                  <div className={g.visual ? `${styles.head} ${styles.major}` : styles.head}>
                    <div className={styles.headText}>
                      <h2 id={`${g.id}-title`} className={styles.title}>{g.title}</h2>
                      <p className={styles.intro}>{g.intro}</p>
                      {g.href ? (
                        <p className={styles.more}>
                          <TextLink href={g.href}>More about {g.title}</TextLink>
                        </p>
                      ) : null}
                    </div>
                    {g.visual ? (
                      <div className={styles.headVisual}>
                        <Figure visual={g.visual} surface="light" size="sm" sizes="(min-width: 1200px) 620px, 92vw" />
                      </div>
                    ) : null}
                  </div>
                  <CapabilityList items={g.capabilities} ariaLabel={g.title} />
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
