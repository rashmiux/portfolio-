import Image from "next/image";
import { site } from "@/data/site";
import ScrambleText from "./ScrambleText";
import styles from "./Hero.module.css";

export default function Hero() {
  const [before, after] = site.headline.split(site.headlineScramble);
  return (
    <section className={styles.hero}>
      <div className={styles.photoFrame}>
        <Image
          src="/images/rashmi-devfest.jpg"
          alt="Rashmi speaking at DevFest Chennai"
          width={1280}
          height={853}
          priority
          className={styles.photo}
          sizes="(max-width: 760px) 90vw, 440px"
        />
      </div>
      <div className={styles.copy}>
        <h1 className={styles.headline}>
          {before}
          <ScrambleText text={site.headlineScramble} loop pause={3000} />
          {after}
        </h1>
        <p className={styles.body}>{site.tagline}</p>
        <p className={styles.body}>{site.previously}</p>
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>
      </div>
    </section>
  );
}
