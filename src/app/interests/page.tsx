import CaseCard from "@/components/CaseCard";
import { interests } from "@/data/site";
import styles from "./interests.module.css";

export const metadata = { title: "Interests — Rashmi" };

export default function InterestsPage() {
  return (
    <section
      aria-labelledby="interests-title"
      className={`${styles.list} footer-gap-tight`}
    >
      <h1 id="interests-title" className={styles.srOnly}>
        Interests
      </h1>
      {interests.map((item) => (
        <CaseCard key={item.slug} study={item} />
      ))}
    </section>
  );
}
