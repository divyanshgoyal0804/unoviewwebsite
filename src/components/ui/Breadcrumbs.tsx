import Link from "next/link";
import { trail } from "@/content/routes";
import styles from "./Breadcrumbs.module.css";

/** Trail from the route manifest, Home first and the page itself last. Colour follows the surface. */
export function Breadcrumbs({ path }: { path: string }) {
  const items = trail(path);
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className={styles.item}>
              {last ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.path} className={styles.link}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
