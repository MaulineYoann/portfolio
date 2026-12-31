export type Locale = "fr" | "en";
export const locales: Locale[] = ["fr", "en"];
export function isLocale(value: string): value is Locale {
  return value === "fr" || value === "en";
}

export const copy = {
  fr: {
    nav: {
      projects: "Projets",
      skills: "Compétences",
      about: "À propos",
      contact: "Contact",
    },
    heroKicker: "Yoann Mauline, Paris",
    heroTitle: "Je transforme des produits complexes en interfaces claires.",
    heroText:
      "Je construis des pages et des outils que les gens comprennent vite, sans se battre avec l’écran.",
    seeProjects: "Voir les projets",
    contactMe: "Me contacter",
    proof: [
      ["4+ ans", "à construire des interfaces"],
      ["3 projets", "publics et en ligne"],
      ["Paris", "poste ou mission, selon le projet"],
    ],
    projectsTitle: "Projets",
    projectsText: "Trois projets que tu peux ouvrir, essayer et lire.",
    viewProject: "Voir le projet",
    quote: "« La simplicité est la sophistication suprême. »",
    skillsTitle: "Compétences",
    skillsText:
      "Ce que je sais utiliser, classé simplement. Sans jauge, sans niveau inventé.",
    aboutTitle: "À propos",
    about:
      "Quand un site est compliqué, on perd du temps. On cherche où cliquer, on ne comprend pas, on laisse tomber. Moi, je rends ça simple. Je prends un produit plein d’informations et je le transforme en page claire, rapide, facile à utiliser. Je travaille en React, TypeScript et Next.js, à Paris.",
    contactTitle: "On en parle ?",
    contactText:
      "Un poste, une mission, un produit à rendre plus clair. Écris-moi simplement.",
    footer: "Yoann Mauline, Paris. Interfaces claires, code simple.",
    detail: {
      what: "C’est quoi ?",
      problem: "Le problème",
      built: "Ce que j’ai construit",
      how: "Comment c’est fait",
      demo: "Voir la démo",
      github: "Voir le code",
      back: "Retour aux projets",
      close: "Fermer",
    },
    skip: "Aller au contenu",
  },
  en: {
    nav: {
      projects: "Projects",
      skills: "Skills",
      about: "About",
      contact: "Contact",
    },
    heroKicker: "Yoann Mauline, Paris",
    heroTitle: "I turn complex products into clear interfaces.",
    heroText:
      "I build pages and tools people understand fast, without fighting the screen.",
    seeProjects: "See projects",
    contactMe: "Contact me",
    proof: [
      ["4+ years", "building interfaces"],
      ["3 projects", "public and live"],
      ["Paris", "job or mission, depending on the project"],
    ],
    projectsTitle: "Projects",
    projectsText: "Three projects you can open, try and read.",
    viewProject: "View project",
    quote: "“Simplicity is the ultimate sophistication.”",
    skillsTitle: "Skills",
    skillsText: "What I can use, sorted simply. No gauges, no invented levels.",
    aboutTitle: "About",
    about:
      "When a website is complicated, people lose time. They look for where to click, they do not understand, they give up. I make it simple. I take a product full of information and turn it into a clear, fast page that is easy to use. I work with React, TypeScript and Next.js, in Paris.",
    contactTitle: "Shall we talk?",
    contactText:
      "A job, a mission, a product to make clearer. Just write to me.",
    footer: "Yoann Mauline, Paris. Clear interfaces, simple code.",
    detail: {
      what: "What is it?",
      problem: "The problem",
      built: "What I built",
      how: "How it is made",
      demo: "See the demo",
      github: "See the code",
      back: "Back to projects",
      close: "Close",
    },
    skip: "Skip to content",
  },
} as const;
