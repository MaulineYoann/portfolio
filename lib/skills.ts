import type { Locale } from "./i18n";

export const skillGroups: {
  title: Record<Locale, string>;
  items: [string, string][];
}[] = [
  {
    title: { fr: "Front", en: "Front" },
    items: [
      ["Next.js", "#ffffff"],
      ["TypeScript", "#3178c6"],
      ["React", "#61dafb"],
      ["JavaScript", "#f7df1e"],
      ["HTML", "#e34f26"],
    ],
  },
  {
    title: { fr: "Design", en: "Design" },
    items: [
      ["CSS", "#1572b6"],
      ["Tailwind CSS", "#38bdf8"],
      ["styled-components", "#db7093"],
      ["Design system", "#60a5fa"],
      ["Accessibilité", "#34d399"],
      ["Figma", "#a259ff"],
    ],
  },
  {
    title: { fr: "Back et données", en: "Back and data" },
    items: [
      ["Node.js", "#5fa04e"],
      ["Express.js", "#ffffff"],
      ["REST", "#f59e0b"],
      ["GraphQL", "#e10098"],
      ["SQL", "#38bdf8"],
      ["TanStack Query", "#ff4154"],
      ["Redux Toolkit", "#764abc"],
    ],
  },
  {
    title: { fr: "Outils", en: "Tools" },
    items: [
      ["Git", "#f05032"],
      ["GitHub Actions", "#2088ff"],
      ["Docker", "#2496ed"],
      ["Tests", "#34d399"],
      ["CI", "#60a5fa"],
    ],
  },
  {
    title: { fr: "IA", en: "AI" },
    items: [
      ["Claude Code", "#d97757"],
      ["Codex", "#ffffff"],
    ],
  },
];
