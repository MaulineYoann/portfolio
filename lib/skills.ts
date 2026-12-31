import type { Locale } from "./i18n";

export const skillGroups: {
  title: Record<Locale, string>;
  items: [string, string, string?][];
}[] = [
  {
    title: { fr: "Front", en: "Front" },
    items: [
      ["Next.js", "#ffffff", "nextdotjs"],
      ["TypeScript", "#3178c6", "typescript"],
      ["React", "#61dafb", "react"],
      ["JavaScript", "#f7df1e", "javascript"],
      ["HTML", "#e34f26", "html5"],
    ],
  },
  {
    title: { fr: "Design", en: "Design" },
    items: [
      ["CSS", "#1572b6", "css"],
      ["Tailwind CSS", "#38bdf8", "tailwindcss"],
      ["styled-components", "#db7093", "styledcomponents"],
      ["Design system", "#60a5fa"],
      ["Accessibilité", "#34d399"],
      ["Figma", "#a259ff", "figma"],
    ],
  },
  {
    title: { fr: "Back et données", en: "Back and data" },
    items: [
      ["Node.js", "#5fa04e", "nodedotjs"],
      ["Express.js", "#ffffff", "express"],
      ["REST", "#f59e0b"],
      ["GraphQL", "#e10098", "graphql"],
      ["SQL", "#38bdf8"],
      ["TanStack Query", "#ff4154", "tanstack"],
      ["Redux Toolkit", "#764abc", "redux"],
    ],
  },
  {
    title: { fr: "Outils", en: "Tools" },
    items: [
      ["Git", "#f05032", "git"],
      ["GitHub Actions", "#2088ff", "github"],
      ["Docker", "#2496ed", "docker"],
      ["Tests", "#34d399", "testinglibrary"],
      ["CI", "#60a5fa", "github"],
    ],
  },
  {
    title: { fr: "IA", en: "AI" },
    items: [
      ["Claude Code", "#d97757", "claude"],
      ["Codex", "#ffffff"],
    ],
  },
];
