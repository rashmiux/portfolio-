import { footerLinks, site } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.cta}>
        Bleeding revenue ? Lets talk{" "}
        <a href={`mailto:${site.email}`} className={styles.link}>
          {site.email}
        </a>
      </p>
      <ul className={styles.links}>
        {footerLinks.map((item) => (
          <li key={item.href}>
            {/* plain links: some of these are standalone HTML pages */}
            <a href={item.href} className={styles.link}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
