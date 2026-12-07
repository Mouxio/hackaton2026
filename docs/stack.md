# Stack technique

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## En place

| Couche            | Choix                                                                                                                    | Statut                          | Pourquoi                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------- | ----------------------------------------------------------------------------------------- |
| Architecture      | API-first, microservices derrière un gateway                                                                             | `🔒 D-03`, `✅ D-11`            | [ADR 0003](adr/0003-api-first-microservices.md)                                           |
| Langage           | TypeScript (front, gateway) ; libre par service, TypeScript sur Workers par défaut, Python (FastAPI) pour un besoin data | `✅ D-34`, `✅ D-33`, `✅ D-41` | Typage de bout en bout depuis les contrats                                                |
| Dépôt             | Monorepo npm workspaces                                                                                                  | `✅ D-34`                       | Un clone, une CI, des dossiers indépendants                                               |
| Contrats d'API    | OpenAPI 3.1, Redocly (lint), openapi-typescript (types)                                                                  | `✅ D-10`                       | Standard, outillé, lisible par tous les langages                                          |
| Client d'API      | openapi-fetch                                                                                                            | `✅ D-10`                       | Client typé par le contrat, 6 Ko                                                          |
| Gateway, services | Cloudflare Workers (service bindings)                                                                                    | `✅ D-11`, `✅ D-33`            | Déjà le compte de Robin ; pas de serveur à gérer ; appels internes                        |
| Hébergement       | `hackathon.robinluiz.fr`, compte Cloudflare de Robin                                                                     | `🔒 D-06`                       | [deployment.md](deployment.md)                                                            |
| Front             | React Native avec Expo (SDK 58), Expo Router                                                                             | `✅ D-22`                       | Un seul code pour l'APK et la version web ; [ADR 0002](adr/0002-choix-framework-front.md) |
| Version web       | react-native-web (`expo export`), Workbox (service worker), manifeste                                                    | `✅ D-39`                       | Installable et hors ligne sur Android et iOS sans App Store                               |
| Android           | Expo prebuild + Gradle dans la CI (sans EAS)                                                                             | `✅ D-39`                       | Pas de compte ni de quota Expo ; signature par config plugin                              |
| Tests             | Vitest (unitaires)                                                                                                       | `🔒 D-40`                       | Rapide ; la recette sur appareil couvre le reste (POC)                                    |
| Qualité           | ESLint, Prettier, simple-git-hooks + lint-staged                                                                         | `✅ D-16`                       | Formatage identique pour tous = moins de conflits                                         |
| Authentification  | Aucune pour la démo                                                                                                      | `✅ D-24`                       | App publique                                                                              |
| Cartographie      | Pas de carte pour le MVP : liste d'arrêts                                                                                | `✅ D-26`                       | Moins de travail ; une carte reste possible ensuite (MapLibre)                            |
| Stockage          | Cloudflare D1 (SQL), une base par service ; R2 pour les fichiers                                                         | `✅ D-23`                       | Même compte, binding sans serveur ni mot de passe, offre gratuite suffisante              |
| CI/CD             | GitHub Actions (CI, release) ; déploiement par Cloudflare Workers Builds                                                 | `🔒 D-40`, `✅ D-19`            | Voir [deployment.md](deployment.md)                                                       |

## À décider

| Sujet                               | Pistes (💡)                                                    | Statut    | ADR |
| ----------------------------------- | -------------------------------------------------------------- | --------- | --- |
| Bibliothèque de composants / styles | `StyleSheet` (actuel), React Native Paper, Tamagui, NativeWind | `❓ D-27` |     |
| Découpage en services               | `announcements`, `posts`, `polls`, `incidents`, `journeys`     | `🟡 D-21` |     |

## Critères de choix

- Maîtrisé par au moins deux membres de l'équipe.
- Front : bibliothèque compatible React Native **et** react-native-web (la version web en dépend), installée par `npx expo install`.
- Service : respecte son contrat OpenAPI ; tourne sur Workers ou derrière une URL HTTPS (`✅ D-11`).
- Fonctionne dans l'APK Android et dans Safari iOS 16.4+ (version web).
- Poids raisonnable (chargement en 4G, démo en réseau dégradé).

## Versions

Node 24 (`.nvmrc`), JDK 21 (Android), Expo SDK 58 (React Native 0.88, React 19.3) ; minSdk et targetSdk sont ceux du SDK Expo. Les dépendances sont mises à jour par Dependabot, sauf celles dont le SDK Expo fixe la version (react, react-dom, react-native, react-native-screens, react-native-safe-area-context, react-native-web) : elles changent avec le SDK, par `npx expo install --fix` dans `apps/app`. La CI échoue si une version sort de celles du SDK (`npx expo install --check`).
