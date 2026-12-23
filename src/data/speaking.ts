// Speaking page content — add a new talk at the top of `talks`.

export const photos = [
  { src: "/images/speaking/devfest-2025-moderating.webp", alt: "Rashmi moderating a panel at DevFest Chennai" },
  { src: "/images/speaking/devfest-2025-panel.webp", alt: "Panel on stage at DevFest Chennai" },
  { src: "/images/speaking/devfest-2024-moderating.webp", alt: "Rashmi speaking into a microphone during a DevFest Chennai panel" },
  { src: "/images/speaking/devfest-2024-panel.webp", alt: "Auditorium view of a panel at DevFest Chennai 2024" },
  { src: "/images/speaking/devfest-2026-talk.webp", alt: "Rashmi giving a talk at the DevFest Chennai podium" },
  { src: "/images/speaking/devfest-2026-audience.webp", alt: "Rashmi presenting to a seated audience at DevFest Chennai" },
];

export const talks: {
  event: string;
  title: string;
  note?: string;
  date: string;
  video?: string;
}[] = [
  {
    event: "Google Developers Group - Dev Fest 2026",
    title: "Lessons from Building an AI Native Product ground up",
    date: "Oct 2026",
    video: "https://youtu.be/gr0R25ZUd6Q",
  },
  {
    event: "Google Developers Group - Dev Fest 2025",
    title: "What can possibly go wrong ?",
    note: "I moderated a panel with product & founding members of start-ups such as Rocketlane, Lyric, Oro, Chargebee, and SuperOps",
    date: "Nov 2025",
  },
  {
    event: "Google Developers Group - Dev Fest 2024",
    title: "Dev Design Banter",
    date: "Oct 2024",
    video: "https://youtu.be/9Lgp2N_Ooe8",
  },
  {
    event: "Madrasters Spotlight",
    title: "My work on Chennai bus app",
    date: "July 2024",
  },
];
