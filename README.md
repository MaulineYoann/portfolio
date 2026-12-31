# Portfolio Yoann Mauline

Portfolio personnel Next.js, TypeScript, Tailwind CSS. Français et anglais.

Direction : dark éditorial bleu, héros plein écran centré, seul grand titre,
formes géométriques fines, sections sobres, projets en pages détail avec route
interceptée depuis l’accueil.

## Lancer

```bash
npm install
npm run dev
```

## Vérifier

```bash
npm run check
```

`check` lance Prettier, ESLint, TypeScript, les tests et le build Next.js.

## Architecture

- `app/[locale]/` : routes FR/EN, layout racine par langue, modale projet.
- `features/home/` : héros, projets, citation, compétences, à propos, contact.
- `features/projects/` : détail projet et modale, seul composant client.
- `components/` : en-tête et pied de page partagés.
- `lib/i18n.ts` : textes FR/EN. `lib/projects.ts` : projets.
  `lib/skills.ts` : compétences par catégorie, sans niveau.

Pages statiques, images Next optimisées AVIF/WebP avec `sizes`, accordéons
natifs, focus visible, mouvement réduit respecté.
