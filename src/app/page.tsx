import Hero from "@/components/Hero";
import CaseCard from "@/components/CaseCard";
import { work } from "@/data/site";
import styles from "./home.module.css";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="work" aria-label="Work" className={styles.work}>
        {work.map((study) => (
          <CaseCard key={study.slug} study={study} />
        ))}
      </section>
    </>
  );
}
