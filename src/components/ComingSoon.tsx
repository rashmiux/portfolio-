import Link from "next/link";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <section
      style={{
        maxWidth: 880,
        margin: "0 auto",
        padding: "120px 20px 0",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 400,
          fontSize: "clamp(28px, 5vw, 44px)",
          lineHeight: 1.25,
        }}
      >
        {title}
      </h1>
      <p style={{ fontSize: 16 }}>This page is being written. Check back soon.</p>
      <Link href="/" style={{ fontFamily: "var(--font-hand)", fontSize: 22 }}>
        ← Back home
      </Link>
    </section>
  );
}
