import Image from "next/image";
import { photos, talks } from "@/data/speaking";
import styles from "./speaking.module.css";

export const metadata = { title: "Speaking engagements — Rashmi" };

export default function Page() {
  return (
    <>
      <ul className={styles.gallery} aria-label="Photos from talks">
        {photos.map((photo, i) => (
          <li key={photo.src} className={styles.card} tabIndex={0}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={i < 4}
              sizes="(max-width: 900px) 50vw, 450px"
              className={styles.photo}
            />
          </li>
        ))}
      </ul>

      <section className={styles.list} aria-labelledby="speaking-heading">
        <h1 id="speaking-heading" className={styles.heading}>
          Speaking engagements
        </h1>
        <ol className={styles.talks}>
          {talks.map((talk) => (
            <li key={talk.event} className={styles.talk}>
              <div>
                <h2 className={styles.event}>{talk.event}</h2>
                <p className={styles.title}>{talk.title}</p>
                {talk.note && <p className={styles.note}>{talk.note}</p>}
                {talk.video && (
                  <a
                    href={talk.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.watch}
                    aria-label={`Watch the talk: ${talk.title} (opens YouTube in a new tab)`}
                  >
                    Watch the talk
                  </a>
                )}
              </div>
              <p className={styles.date}>{talk.date}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
