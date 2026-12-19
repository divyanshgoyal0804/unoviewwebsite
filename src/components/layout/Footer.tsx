import Link from "next/link";
import { routesIn, type RouteGroup } from "@/content/routes";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";
import styles from "./Footer.module.css";

const columns: { group: RouteGroup; title: string }[] = [
  { group: "platform", title: "Platform" },
  { group: "features", title: "Features" },
  { group: "industries", title: "Industries" },
  { group: "company", title: "Company" },
];

/** Complete directory from the route manifest. No invented company facts. */
export function Footer() {
  const year = new Date().getFullYear();
  const legal = routesIn("legal");
  return (
    <footer className={styles.footer} data-surface="dark">
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label="UNOview, home">
            <Wordmark surface="dark" />
          </Link>
          <p className={styles.tagline}>{site.strings.footerLine}</p>
        </div>

        <nav className={styles.directory} aria-label="Footer">
          {columns.map((c) => (
            <section key={c.group} className={styles.col} aria-labelledby={`f-${c.group}`}>
              <h2 id={`f-${c.group}`} className={styles.heading}>
                {c.title}
              </h2>
              <ul className={styles.links}>
                {routesIn(c.group)
                  .filter((r) => r.path !== "/")
                  .map((r) => (
                    <li key={r.path}>
                      <Link href={r.path} className={styles.link}>
                        {r.path === "/platform" ? "Platform overview" : r.label}
                      </Link>
                    </li>
                  ))}
                {c.group === "company" && (
                  <li>
                    <a className={styles.link} href={site.contact.linkedInUrl} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  </li>
                )}
              </ul>
            </section>
          ))}
        </nav>

        <div className={styles.base}>
          <p className={styles.note}>
            <strong>UNOview</strong>
            <br />
            {site.contact.address}
            <br />
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <br />
            <a href={`tel:+91${site.contact.phone}`}>{site.contact.phoneDisplay}</a>
            {" · "}
            <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </p>
          <div className={styles.legal}>
            <span className={styles.copy}>&copy; {year} UNOview</span>
            <ul className={styles.legalLinks}>
              {legal.map((r) => (
                <li key={r.path}>
                  <Link href={r.path} className={styles.legalLink}>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
