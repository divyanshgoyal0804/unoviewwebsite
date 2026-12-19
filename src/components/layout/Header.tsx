import Link from "next/link";
import { navGroups } from "./nav";
import { HeaderMenu } from "./HeaderMenu";
import { Wordmark } from "./Wordmark";
import styles from "./Header.module.css";

/** Server shell: logo plus the interactive menu client component. */
export function Header() {
  const groups = navGroups();
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="UNOview, home">
          <Wordmark surface="dark" />
        </Link>
        <HeaderMenu groups={groups} />
      </div>
    </header>
  );
}

export default Header;
