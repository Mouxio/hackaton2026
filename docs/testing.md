# Tests

> Propriétaire : TODO · Dernière revue : 2026-12-07

## Automatisés

POC : la CI reste légère (quelques minutes) et ne bloque que sur ce qui casse vraiment (`🔒 D-40`).

| Niveau        | Outil                       | Où                                                            | Lancé par                                                                     |
| ------------- | --------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Versions Expo | `expo install --check`      | `apps/app/package.json`                                       | CI (`npx expo install --check` dans `apps/app`)                               |
| Lint + types  | ESLint, TypeScript          | tout le code TypeScript                                       | `npm run lint`, `npm run typecheck`, CI                                       |
| Contrats      | Redocly ; types générés     | `contracts/*.openapi.yaml`                                    | `npm run lint` ; `npm run typecheck` casse si le code ne suit plus le contrat |
| Unitaires     | Vitest                      | `apps/app/src`, `gateway/src`, `services/*/src` (`*.test.ts`) | `npm test`, CI                                                                |
| Workers       | `wrangler deploy --dry-run` | `gateway/`, `services/*/`                                     | `npm run check:workers`, CI                                                   |
| Build Android | Expo prebuild + Gradle      | `apps/app/`                                                   | CI (APK de test si une PR touche au natif, et sur `main`)                     |

Écrire un test unitaire pour la logique non triviale (calculs, transformations de données) et pour chaque route d'un service (appel direct de `fetch`, voir `services/hello/src/index.test.ts`), pas pour l'UI. Vitest ne charge pas React Native : la logique testée vit dans des modules sans import de `react-native` (exemple : `apps/app/src/shared/platform.ts`). Le reste se vérifie par la recette ci-dessous.

## Appareils de recette

| Appareil | OS        | Navigateur   | Propriétaire |
| -------- | --------- | ------------ | ------------ |
| TODO     | Android … | Chrome / APK |              |
| TODO     | iOS …     | Safari       |              |

## Recette avant release

- [ ] APK installé depuis la release, lancement, icône, écran d'accueil
- [ ] PWA installée sur Android, fonctionne en mode avion
- [ ] PWA installée sur iPhone, fonctionne en mode avion
- [ ] Parcours MVP de bout en bout sur les trois cibles
