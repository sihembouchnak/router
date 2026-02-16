
# React Router Checkpoint — Movie App

Contenu:

- `src/data/movies.ts` : liste d'exemples de films avec `description` et `trailer` (embed URL).
- `src/pages/Home.tsx` : page d'accueil listant les films (cliquables).
- `src/pages/MovieDetail.tsx` : page de description affichant la description et la vidéo embed.

Étapes pour vérifier localement:

1. Installer les dépendances:

```bash
npm install
```

2. Lancer le serveur de développement (Vite):

```bash
npm run dev
```

3. Lancer la vérification TypeScript (sans build):

```bash
npm run type-check
```

Notes:

- L'application utilise `react-router-dom` pour la navigation.
- Chaque film contient `id`, `title`, `year`, `description` et `trailer`.
- Cliquer sur une carte mène à la page de description et trailer; un lien permet de revenir à l'accueil.
