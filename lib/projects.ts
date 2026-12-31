export type Project = {
  slug: string;
  name: string;
  image?: string;
  demo: string;
  github: string;
  stack: string[];
  fr: {
    short: string;
    what: string;
    problem: string;
    built: string;
    how: string;
  };
  en: {
    short: string;
    what: string;
    problem: string;
    built: string;
    how: string;
  };
};

export const projects: Project[] = [
  {
    slug: "nucleus-ui",
    name: "Nucleus UI",
    image: "/projects/nucleus.png",
    demo: "https://nucleus-ui-eosin.vercel.app",
    github: "https://github.com/MaulineYoann/nucleus-ui",
    stack: ["React", "TypeScript", "Accessibilité", "Tests"],
    fr: {
      short: "Des composants React simples à brancher, sans imposer un style.",
      what: "Une bibliothèque de composants React en accès libre. Elle gère le comportement, tu gardes la main sur le visuel.",
      problem:
        "On refait souvent les mêmes boutons, champs et menus. Et on oublie vite le clavier ou les lecteurs d’écran.",
      built:
        "Button, Input, Textarea, Avatar et Collapsible, avec une documentation en ligne et des exemples qu’on peut essayer.",
      how: "React et TypeScript, aucune dépendance à l’exécution, tests sur les interactions. Le code reste petit, exprès.",
    },
    en: {
      short: "React components you can plug in, without a forced look.",
      what: "An open source React component library. It handles behaviour, you keep control of the look.",
      problem:
        "Teams rebuild the same buttons, fields and menus again and again. Keyboard and screen reader support often gets forgotten.",
      built:
        "Button, Input, Textarea, Avatar and Collapsible, with live docs and examples you can try.",
      how: "React and TypeScript, zero runtime dependencies, interaction tests. The code stays small on purpose.",
    },
  },
  {
    slug: "agency-reporting-ai",
    name: "Agency Reporting AI",
    image: "/projects/agency.png",
    demo: "https://agency-reporting-ai.vercel.app",
    github: "https://github.com/MaulineYoann/agency-reporting-ai",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Dataviz"],
    fr: {
      short:
        "Un tableau de bord clair pour suivre les rapports clients d’une agence.",
      what: "Un outil de démonstration pour les agences qui envoient des rapports à leurs clients chaque mois.",
      problem:
        "Les chiffres sont partout, le temps manque, et le client reçoit souvent un rapport qu’il ne lit pas.",
      built:
        "Un tableau de bord, une page rapport par client, des alertes quand un chiffre bouge trop, et un texte de commentaire à relire avant envoi. Les données sont fictives, c’est une démo.",
      how: "Next.js, TypeScript et Tailwind CSS. Graphique accessible avec tableau de données, tests, structure pensée pour rester simple.",
    },
    en: {
      short: "A clear dashboard to follow client reports in an agency.",
      what: "A demo tool for agencies that send monthly reports to their clients.",
      problem:
        "Numbers live everywhere, time is short, and clients often get a report they never read.",
      built:
        "A dashboard, one report page per client, alerts when a number moves too much, and draft commentary to review before sending. Data is fictional, this is a demo.",
      how: "Next.js, TypeScript and Tailwind CSS. Accessible chart with a data table, tests, and a structure kept simple.",
    },
  },
  {
    slug: "template-next",
    name: "template-next",
    demo: "https://github.com/MaulineYoann/template-next",
    github: "https://github.com/MaulineYoann/template-next",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "CI"],
    fr: {
      short:
        "Mon point de départ pour un nouveau produit Next.js, prêt sans être lourd.",
      what: "Un modèle Next.js que je peux reprendre au début d’un projet, sans repartir de zéro.",
      problem:
        "Au début, on perd du temps sur les mêmes réglages. Et on oublie souvent les pages d’erreur, les tests ou l’accessibilité.",
      built:
        "Une base complète : pages d’erreur, exemples qu’on peut enlever, composants utiles, tests, intégration continue et en-têtes de sécurité.",
      how: "Next.js, React, TypeScript et Tailwind CSS. Rien d’imposé pour la base de données ou les paiements, chaque produit choisit.",
    },
    en: {
      short:
        "My starting point for a new Next.js product, ready without the weight.",
      what: "A Next.js template I can reuse at the start of a project, instead of starting from zero.",
      problem:
        "Early on, teams lose time on the same setup. Error pages, tests and accessibility often get forgotten.",
      built:
        "A complete base: error pages, removable examples, useful components, tests, continuous integration and security headers.",
      how: "Next.js, React, TypeScript and Tailwind CSS. No forced database or payments, each product chooses.",
    },
  },
];
