/* eslint-disable @next/next/no-img-element -- small decorative SVGs */
import { footerLinks, site, socialLinks } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <p className={styles.cta}>
          Bleeding revenue ? Lets talk{" "}
          <a href={`mailto:${site.email}`} className={styles.link}>
            {site.email}
          </a>
        </p>
        <p className={styles.note}>{site.footerNote}</p>

        <ul className={styles.social}>
          {socialLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.icon}>
                <img src={item.icon} alt={item.label} width={42} height={42} />
              </a>
            </li>
          ))}
          <li>
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className={styles.resume}>
              <span className={styles.link}>Resume</span>
              <img src="/icons/footer/arrow.svg" alt="" width={26} height={26} />
            </a>
          </li>
        </ul>

        <ul className={styles.pages}>
          {footerLinks.map((item) => (
            <li key={item.href}>
              {/* plain links: these are standalone HTML pages */}
              <a href={item.href} className={styles.link}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <img src="/icons/footer/cookie.svg" alt="" width={243} height={207} className={styles.cookie} />
    </footer>
  );
}
