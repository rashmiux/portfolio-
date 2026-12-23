import Link from "next/link";
import { nav, site } from "@/data/site";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className={styles.nav}>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
