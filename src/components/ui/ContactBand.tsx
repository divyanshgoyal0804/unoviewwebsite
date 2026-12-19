import { Section } from "./Section";
import { Container } from "./Container";
import { Button } from "./Button";
import type { LinkRef } from "@/content/types";
import styles from "./ContactBand.module.css";

interface ContactBandProps {
  title: string;
  body: string;
  primary: LinkRef;
  secondary?: LinkRef;
}

/** Closing contact band. The only full-blue surface on the site. */
export function ContactBand({ title, body, primary, secondary }: ContactBandProps) {
  return (
    <Section surface="signal" className={styles.band} aria-labelledby="contact-band-title">
      <Container>
        <div className={styles.grid}>
          <h2 id="contact-band-title" className={styles.title}>{title}</h2>
          <div className={styles.side}>
            <p className={styles.body}>{body}</p>
            <div className={styles.actions}>
              <Button href={primary.href} variant="primary" surface="signal">{primary.label}</Button>
              {secondary ? (
                <Button href={secondary.href} variant="secondary" surface="signal">{secondary.label}</Button>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default ContactBand;
