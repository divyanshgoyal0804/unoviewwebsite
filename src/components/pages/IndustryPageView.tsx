import Link from "next/link";
import { ContactBand, Container, PageHero, Section } from "@/components/ui";
import { getCapability } from "@/content/capabilities";
import { site } from "@/content/site";
import type { Capability, IndustryPage } from "@/content/types";
import { Visual } from "@/components/visuals/Visual";
import { Figure } from "./Figure";
import { BreadcrumbJsonLd } from "./JsonLd";
import styles from "./IndustryPageView.module.css";

/** An industry page: its questions, one example operating day in three moments, and what to weigh. */
export function IndustryPageView({ page }: { page: IndustryPage }) {
  return (
    <>
      <BreadcrumbJsonLd path={page.path} />
      <PageHero
        title={page.h1}
        lede={page.lede}
        path={page.path}
        surface="dark"
        visual={<Visual visual={page.hero} surface="dark" priority sizes="(min-width: 960px) 50vw, 92vw" />}
        visualCaption={page.hero.caption}
      />

      <Section surface="light" aria-labelledby="questions-title">
        <Container>
          <div className={styles.questions}>
            <h2 id="questions-title" className={styles.h2}>Questions this environment raises</h2>
            <ol className={styles.questionList}>
              {page.questions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section surface="dark" aria-labelledby="day-title" id="operating-day">
        <Container>
          <div className={styles.dayHead}>
            <h2 id="day-title" className={styles.h2}>An operating day</h2>
            <p className={styles.dayNote}>
              {site.strings.exampleNote}
            </p>
          </div>
          <ol className={styles.day}>
            {page.day.map((d, i) => {
              const caps = d.capabilities.map((id) => getCapability(id)).filter((c): c is Capability => Boolean(c));
              return (
                <li key={i} className={styles.moment}>
                  <div className={styles.time}>
                    <span className={styles.tick} aria-hidden="true" />
                    <span className={styles.timeText}>{d.time}</span>
                  </div>
                  {d.visual ? (
                    <div className={styles.momentVisual}>
                      <Figure visual={d.visual} surface="dark" size="sm" sizes="(min-width: 960px) 30vw, 92vw" />
                    </div>
                  ) : null}
                  <h3 className={styles.momentTitle}>{d.title}</h3>
                  <p className={styles.situation}>{d.situation}</p>
                  <p className={styles.response}>
                    <span className={styles.respLabel}>What the team does</span>
                    {d.response}
                  </p>
                  {caps.length ? (
                    <ul className={styles.caps} aria-label="Capabilities used">
                      {caps.map((c) => (
                        <li key={c.id}>
                          <Link href={`/features#${c.id}`}>{c.name}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      <Section surface="haze" aria-labelledby="consider-title">
        <Container>
          <div className={styles.consider}>
            <h2 id="consider-title" className={styles.h2}>Worth weighing</h2>
            <dl className={styles.dl}>
              {page.consider.map((c, i) => (
                <div key={i} className={styles.dlRow}>
                  <dt>{c.title}</dt>
                  <dd>{c.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <ContactBand {...page.next} />
    </>
  );
}
