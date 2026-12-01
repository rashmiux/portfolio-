import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/site";
import styles from "./CaseCard.module.css";

export default function CaseCard({ study }: { study: CaseStudy }) {
  const content = (
    <>
      <h2 className={styles.title}>{study.title}</h2>
      <div className={styles.bottom}>
        <p className={styles.meta}>
          <span>{study.tag}</span>
          <span>{study.company}</span>
        </p>
        <Image
          src={study.icon}
          alt=""
          width={240}
          height={240}
          unoptimized
          className={styles.icon}
        />
      </div>
    </>
  );

  // Standalone pages (e.g. the password-protected case study) are plain
  // HTML, so they need a normal link rather than client-side navigation.
  if (study.href) {
    return (
      <a href={study.href} className={styles.card}>
        {content}
      </a>
    );
  }
  return (
    <Link href={`/work/${study.slug}/`} className={styles.card}>
      {content}
    </Link>
  );
}
