# Reprendre le front-end Expo

## Lancer le projet

Depuis la racine du dépôt collectif, avec Node 24 (`.nvmrc`) :

```bash
npm ci
npm run gen
npm run dev -w @hackathon/app -- --web
```

Les écrans de démonstration fonctionnent sans serveur. Pour vérifier le service `hello` dans **Accueil → Installation et diagnostic**, démarrez `npm run dev:api` dans un terminal, puis `EXPO_PUBLIC_API_ORIGIN=http://localhost:8787 npm run dev -w @hackathon/app -- --web` dans un autre. Sur un téléphone, utilisez une origine de développement joignable depuis l’appareil.

Pour préparer la version web installable, lancez `npm run build` depuis la racine. Expo exporte dans `apps/app/dist/` et Workbox génère le service worker. La procédure pour produire et installer un APK se trouve dans [deployment.md](deployment.md). Le dossier Android est généré par `npm run android:prebuild`.

## Modifier les écrans

| Emplacement dans `apps/app/src`    | Rôle                                                                                                      |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `app/`                             | Routes Expo Router (`index`, `prevention`, `report`, `tracking`) et navigation commune dans `_layout.tsx` |
| `features/home/`                   | Accueil et en-tête, avec les notifications de démonstration                                               |
| `features/reports/`                | Signalement, suivi, cartes partagées, données et simulation                                               |
| `features/prevention/`             | Conseils de prévention et rappels santé                                                                   |
| `features/publications/`           | Actualités de démonstration, bouton de soutien, tri et état des votes                                     |
| `shared/ui.tsx`, `shared/Icon.tsx` | Palette, typographie, règles communes, composants et pictogrammes                                         |

Les balises Vite sont devenues des composants React Native (`View`, `Text`, `Pressable`, `TextInput`, `ScrollView`). Les styles communs sont dans `shared/ui.tsx`. Pour déplacer ou redimensionner seulement un élément, modifiez le `StyleSheet` du composant concerné. Pour ajouter un écran, créez son composant dans `features/`, exportez-le depuis un fichier de route dans `app/` et, s’il doit apparaître dans la navigation, ajoutez-le à `tabs` et aux `Tabs.Screen` de `_layout.tsx`.

Le logo rouge de l’en-tête et le fichier noir transféré sont dans `assets/source/`. Les pictogrammes Lucide du prototype sont rendus en PNG transparents et teintés par React Native. La version web sélectionne Verdana si elle est installée. Android utilise sa police système pour les textes courants. Les notes du formulaire sont en italique de cette même police : le fichier Verdana italique fourni n'est pas embarqué, Microsoft n'en autorise pas la redistribution. La colonne du prototype conserve une largeur maximale de 480 points. La barre inférieure reste visible pendant le défilement et respecte les zones sûres.

## Modifier les données ou raccorder une API

- Catégories, remontées initiales et notifications figurent dans `features/reports/data.ts`. `demoReports.ts` fabrique les nouvelles remontées. `ReportState.tsx` les conserve en mémoire et les partage entre les routes. Un rechargement complet réinitialise la démo.
- Conseils et rappels provisoires figurent dans `features/prevention/data.ts`. Les textes éditoriaux votables figurent dans `features/publications/data.ts`. Chaque soutien local se retire et reste synchronisé entre Accueil et Prévention pendant la session. Le fil s’appuie exclusivement sur ses publications de démonstration. La catégorie de sécurité d’une remontée reste visible indépendamment des votes.
- `hello` est le seul contrat existant, déjà utilisé via `features/hello/hello.ts` et `serviceClient`. Une nouvelle API commence par un contrat OpenAPI validé avec l’équipe. Lancez `npm run gen`, importez le type `paths` du service depuis `@hackathon/contracts` et créez l’adaptateur dans le dossier de la fonctionnalité avec `serviceClient<paths>('nom-du-service')`. Branchez cet adaptateur dans le fournisseur d’état correspondant aux remontées ou aux votes. Au raccordement, traitez les erreurs et l’attente de manière explicite avant d’afficher une confirmation de transmission. Voir [api.md](api.md).
- D-24 et D-36 permettent une démo sans compte et acceptent le risque de votes multiples. L’état local du bouton ne prouve aucune unicité côté serveur. Les contrats, le périmètre des publications, la modération, les permissions et la confidentialité du suivi restent à définir avec l’équipe. D-21 est une proposition.

## Couverture des lots

| Lot                        | Couverture de la migration                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| O1 — Santé                 | Cartes de rappel embarquées et provisoires. Contenus à faire valider.                                                                            |
| O2 — Sécurité              | Conseils de sensibilisation et remontées de démonstration. Procédures officielles et fiches opérationnelles hors ligne à cadrer avec le terrain. |
| O3 — Transmission du geste | Fiches par matériel, pas-à-pas et check-lists hors ligne à cadrer et faire valider.                                                              |
| O4 — Mobile                | Navigation à quatre onglets, format portrait et charte. Recette sur appareil Android à compléter.                                                |

## Récupérer la migration

Dans le dépôt **R-luiz/Hackathon-TransDev** :

```bash
git fetch origin
git switch --track origin/feat/migration-front-expo
git diff --stat origin/main...HEAD
```

Cette branche part du `main` collectif. La référence visuelle est `origin/front-end` au commit `1dba82c`. La recette locale reprend `npm run lint`, `npm run typecheck`, `npm test` et `npm run build`, puis le parcours Accueil → Signaler → Suivi, l’ouverture d’un conseil et le soutien d’une actualité depuis les deux écrans. Voir [CONTRIBUTING.md](../CONTRIBUTING.md) pour la revue et l’intégration.
