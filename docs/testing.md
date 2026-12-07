# Tests

> Propriétaire : TODO · Dernière revue : TODO

## Automatisés

POC : la CI reste légère (quelques minutes) et ne bloque que sur ce qui casse vraiment.

| Niveau        | Outil              | Où                 | Lancé par                               |
| ------------- | ------------------ | ------------------ | --------------------------------------- |
| Lint + types  | ESLint, TypeScript | tout `src/`        | `npm run lint`, `npm run typecheck`, CI |
| Unitaires     | Vitest             | `src/**/*.test.ts` | `npm test`, CI                          |
| Build Android | Gradle             | `android/`         | CI (APK debug à chaque PR)              |

Écrire un test unitaire pour la logique non triviale (calculs, transformations de données), pas pour l'UI. Le reste se vérifie par la recette ci-dessous.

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
