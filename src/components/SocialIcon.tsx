// Outline icons for the footer, drawn to match the hand-drawn line style.
type Name = "instagram" | "x" | "linkedin" | "external";

const paths: Record<Name, React.ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  x: (
    <path
      strokeWidth="1.2"
      d="M3.6 3.5h4.9l4.3 5.9 5-5.9h1.6l-5.9 6.9 6.9 9.6h-4.9l-4.7-6.4-5.5 6.4H3.7l6.4-7.4z M6.4 4.7l10.1 14.1h1.9L8.3 4.7z"
    />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M8 10.5v6" />
      <circle cx="8" cy="7.7" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 16.5v-6M11.5 13.2c0-1.7 1-2.8 2.5-2.8s2.5 1 2.5 2.8v3.3" />
    </>
  ),
  external: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M9.5 14.5l5-5M10.5 9.5h4v4" />
    </>
  ),
};

export default function SocialIcon({
  name,
  size = 40,
}: {
  name: Name;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
