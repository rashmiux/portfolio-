// All homepage copy lives here — edit text without touching components.

export const site = {
  name: "Rashmi",
  email: "rashmiasokan18@gmail.com",
  headline: "I design clarity in complex systems",
  headlineScramble: "clarity", // word in the headline that decodes from gibberish
  tagline:
    "I untangle revenue critical B2B complex workflows. I sit at the nexus of business, data, and product experience.",
  previously: "Previously at SuperOps, Kynhood",
  resumeUrl: "/resume.pdf", // public/resume.pdf — replace the file to update it
  resumeFileName: "Rashmi - Growth Product Designer.pdf", // name it downloads as
};

export const nav = [
  { label: "Speaking engagements", href: "/speaking" },
  { label: "Work", href: "/#work" },
  { label: "Interests", href: "/interests" },
];

export const footer = {
  note: "Thanks for stopping by and here are some cookies from me to you ! Have a good day !",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/rashmi.ux/", icon: "instagram" },
    { label: "X", href: "https://x.com/rashexplores", icon: "x" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rashmi-asokan/", icon: "linkedin" },
  ] as const,
};

export type CaseStudy = {
  slug: string;
  title: string;
  tag: string;
  company: string;
  icon: string; // white line-art SVG in public/icons
  /** Set when the case study is a standalone page (e.g. password protected). */
  href?: string;
};

export const work: CaseStudy[] = [
  {
    slug: "ai-native-product-adoption",
    title: "Driving Product Adoption in an AI Native Product",
    tag: "Product adoption",
    company: "Stealth",
    icon: "/icons/collection.svg",
    href: "/case-studies/medlawgpt.html", // MedLawGPT, password protected
  },
  {
    slug: "ticketing-churn-mitigation",
    title:
      "Mitigating churn risk by fixing communication vulnerability in ticketing",
    tag: "Churn mitigation",
    company: "SuperOps",
    icon: "/icons/inbox-full.svg",
  },
  {
    slug: "halopsa-integration",
    title:
      "Improved acquisition and product adoption by revamping HaloPSA integration",
    tag: "Acquisition & adoption",
    company: "SuperOps",
    icon: "/icons/diagram-successor.svg",
  },
];

// Interests page cards. Both open standalone data-story pages in public/.
export const interests: CaseStudy[] = [
  {
    slug: "toilet-tales-city",
    title: "Toilet Tales - the city",
    tag: "Ethnographic research",
    company: "IHE Delft, Netherlands - Greater Corp Chennai",
    icon: "/icons/square-poll-vertical.svg",
    href: "/toilet-mapping/",
  },
  {
    slug: "toilet-tales-settlement",
    title: "Toilet Tales - the settlement",
    tag: "Ethnographic research",
    company: "IHE Delft, Netherlands - Greater Corp Chennai",
    icon: "/icons/house.svg",
    href: "/ethnographic-research/",
  },
];
