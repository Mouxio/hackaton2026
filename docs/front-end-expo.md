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

## Personnaliser le nouvel accueil

- `features/home/homeStyles.ts` regroupe les marges, tailles, couleurs locales, rayons et seuils d’adaptation. La typographie partagée reste dans `shared/ui.tsx`. La largeur des photos se règle via `imageWidthFraction`, leur proportion via `imageRatio` et la hauteur minimale des cartes via `card` et `cardCompact`.
- `AppHeader`, `PreventionCarousel` et `NewsSection` reçoivent leurs contenus ou leurs actions par props. Les quatre onglets restent dans `app/_layout.tsx`. L’en-tête commun est monté dans le layout. Le bouton Paramètres conserve l’ancre `install-app` et donne accès au diagnostic, aux notifications et aux rappels santé.
- L’accueil utilise la hauteur mesurée dans la scène Expo Router, après les zones sûres et la barre d’onglets. Le défilement vertical de secours est réservé aux vues de moins de 500 points de hauteur ou de 340 points de largeur, ou à un agrandissement du texte supérieur à 115 %. Les détails et formulaires peuvent défiler dans leur panneau.

## Modifier les données ou raccorder une API

- `features/home/homeData.ts` fournit les cartes au carrousel via `useHomePrevention`. Le fournisseur de démonstration réutilise des contenus de `features/prevention/data.ts`. Un adaptateur peut fournir une nouvelle liste et son état de chargement via le type `PreventionSource`.
- `features/publications/data.ts` contient les publications initiales et le catalogue d’illustrations. Les trois JPEG dans `apps/app/assets/home/` sont des illustrations générées de démonstration. Sur l’accueil, `NewsSection` affiche les trois publications les plus récentes. Le fil « Toutes les actualités » utilise les mêmes lignes, le même détail et les mêmes votes.
- Dans **Accueil → Toutes les actualités → Créer une publication**, le formulaire permet de choisir une image du catalogue ou de laisser le visuel de remplacement. Ouvrir une publication dans ce fil donne accès à la modification et à la suppression pendant la démo. Les changements et les votes restent en mémoire le temps de la session.
- Pour raccorder les publications, remplacer `LocalPublicationProvider` dans `app/_layout.tsx` par un adaptateur qui alimente `PublicationProvider`. L’interface `PublicationSource` expose la collection, son état, les illustrations, les droits d’affichage de la gestion et les opérations `get`, `add`, `update` et `remove`. L’adaptateur doit convertir les dates et illustrations en modèles front-end et actualiser la collection après chaque opération. Les composants et le formulaire reçoivent déjà ces données et actions par props ou via le fournisseur.
- Le diagnostic utilise le contrat `hello` via `features/hello/hello.ts` et `serviceClient`. Le contrat et le Worker `assistant` existent. Le bouton de l’accueil ouvre un panneau provisoire en attendant l’interface de chat. Tout nouvel appel passe par le client typé, `@hackathon/contracts` et l’origine API existante. Voir [api.md](api.md).
- `features/reports/data.ts` contient les catégories, remontées initiales et notifications. `ReportState.tsx` conserve les nouvelles remontées en mémoire et les partage entre les routes. D-24 et D-36 permettent la démo sans compte. Les permissions et la modération des publications restent à définir avec l’équipe.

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

Le formulaire Signaler et son fournisseur sont décrits dans le [guide de raccordement des signalements](report-integration.md).
