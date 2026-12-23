import Image from "next/image";
import { footer, site } from "@/data/site";
import SocialIcon from "./SocialIcon";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.text}>
        <p className={styles.cta}>
          Bleeding revenue ? Lets talk{" "}
          <a href={`mailto:${site.email}`} className={styles.link}>
            {site.email}
          </a>
        </p>
        <p className={styles.note}>{footer.note}</p>
        <ul className={styles.row}>
          {footer.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className={styles.social}
                aria-label={`${s.label} (opens in a new tab)`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.resumeUrl}
              download={site.resumeFileName}
              className={styles.resume}
            >
              Resume
              <SocialIcon name="external" size={22} />
            </a>
          </li>
        </ul>
      </div>
      <Image
        src="/icons/cookie.svg"
        alt=""
        width={242}
        height={205}
        unoptimized
        className={styles.cookie}
      />
    </footer>
  );
}
