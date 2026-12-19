import Link from "next/link";
import { Container, PageHero, Section } from "@/components/ui";
import { routesIn, type RouteGroup } from "@/content/routes";
import { BreadcrumbJsonLd } from "./JsonLd";
import styles from "./SitemapView.module.css";

const GROUPS: { id: RouteGroup; title: string }[] = [
  { id: "platform", title: "Platform" },
  { id: "features", title: "Features" },
  { id: "industries", title: "Industries" },
  { id: "company", title: "Company" },
  { id: "legal", title: "Legal" },
];

/** Every page, straight from the route manifest. */
export function SitemapView({ path, h1, lede }: { path: string; h1: string; lede: string }) {
  return (
    <>
      <BreadcrumbJsonLd path={path} />
      <PageHero title={h1} lede={lede} path={path} surface="haze" />
      <Section surface="light">
        <Container>
          <div className={styles.groups}>
            {GROUPS.map((g) => (
              <section key={g.id} className={styles.group}>
                <h2 id={`sm-${g.id}`} className={styles.title}>{g.title}</h2>
                <ul className={styles.list}>
                  {routesIn(g.id).map((r) => (
                    <li key={r.path}>
                      <Link href={r.path} className={styles.link}>
                        <span className={styles.name}>{r.label}</span>
                        <span className={styles.summary}>{r.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
