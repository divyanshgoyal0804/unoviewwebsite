import { Breadcrumbs, Container, Section } from "@/components/ui";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/content/site";
import { BreadcrumbJsonLd } from "./JsonLd";
import styles from "./ContactView.module.css";

type Step = string | { title: string; body: string };

interface Props {
  path: string;
  h1: string;
  lede: string;
  whatHappens: Step[];
  whatToHaveReady: string[];
}

function asStep(s: Step): { title?: string; body: string } {
  return typeof s === "string" ? { body: s } : s;
}

/** The form is the first thing in view; what happens next sits beside it. */
export function ContactView({ path, h1, lede, whatHappens, whatToHaveReady }: Props) {
  return (
    <>
      <BreadcrumbJsonLd path={path} />
      <Section surface="light" className={styles.section}>
        <Container>
          <div className={styles.crumbs}>
            <Breadcrumbs path={path} />
          </div>
          <div className={styles.grid}>
            <div className={styles.head}>
              <h1 className={styles.h1}>{h1}</h1>
              <p className={styles.lede}>{lede}</p>
            </div>
            <div className={styles.form} id="contact-form">
              <ContactForm />
            </div>
            <div className={styles.aside}>
              <section aria-labelledby="details-title" className={styles.block}>
                <h2 id="details-title" className={styles.h2}>Contact details</h2>
                <address className={styles.details}>
                  <span>{site.contact.address}</span>
                  <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                  <a href={`tel:+91${site.contact.phone}`}>Call {site.contact.phoneDisplay}</a>
                  <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp {site.contact.phoneDisplay}
                  </a>
                  <a href={site.contact.linkedInUrl} target="_blank" rel="noopener noreferrer">
                    {site.name} on LinkedIn
                  </a>
                </address>
              </section>
              <section aria-labelledby="happens-title" className={styles.block}>
                <h2 id="happens-title" className={styles.h2}>What happens next</h2>
                <ol className={styles.steps}>
                  {whatHappens.map((raw, i) => {
                    const s = asStep(raw);
                    return (
                      <li key={i} className={styles.step}>
                        <span className={styles.no} aria-hidden="true">{i + 1}</span>
                        <div>
                          {s.title ? <h3 className={styles.stepTitle}>{s.title}</h3> : null}
                          <p>{s.body}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
              <section aria-labelledby="ready-title" className={styles.block}>
                <h2 id="ready-title" className={styles.h2}>What to have ready</h2>
                <ul className={styles.ready}>
                  {whatToHaveReady.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
