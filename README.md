# Hackathon TransDev

Projet du Hackathon Innovation & Sécurité de Transdev Le Havre (réseau LiA) et de l'École 42 Le Havre (7–11 décembre 2026) : une application de santé et de sécurité au travail pour les conducteurs ([sujet et attendus](docs/vision.md)).

**Lots traités** : TODO avant le gel des dépôts (vendredi 11 décembre, 08h30) ; le sujet exige ici la présentation, les lots traités, les choix techniques et la procédure de lancement.

Application mobile livrée sous deux formes à partir d'une seule base de code React Native (Expo) :

| Livrable          | Cible                                 | Installation                                                                                                      |
| ----------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **APK Android**   | Android 7+ (API 24)                   | Télécharger l'APK de la [dernière release](../../releases/latest), autoriser « sources inconnues »                |
| **Web app (PWA)** | Android (Chrome) + iOS (Safari 16.4+) | Ouvrir https://hackathon.robinluiz.fr, puis « Installer » (Android) ou Partager → « Sur l'écran d'accueil » (iOS) |

Architecture **API-first et microservices** : chaque service est décrit par un contrat OpenAPI avant d'être codé, et un gateway unique sur `hackathon.robinluiz.fr` sert la web app et route `/api/<service>/*`. Documentation des API en ligne : https://hackathon.robinluiz.fr/api/docs.

**Ce qui est décidé et ce qui ne l'est pas** : [docs/decisions.md](docs/decisions.md). Le front est en React Native avec Expo (`✅ D-22`, [ADR 0002](docs/adr/0002-choix-framework-front.md)).

## Dépôt

| Dossier                                   | Contenu                                                           |
| ----------------------------------------- | ----------------------------------------------------------------- |
| [`apps/app/`](apps/app)                   | App React Native (Expo) : APK Android et web app (PWA)            |
| [`contracts/`](contracts)                 | Contrats OpenAPI, un par service : la source de vérité des API    |
| [`gateway/`](gateway)                     | Worker public : web app, routage `/api/*`, CORS, simulation, docs |
| [`services/`](services)                   | Un dossier par microservice (exemple : `hello`)                   |
| [`templates/service/`](templates/service) | Modèle utilisé par `npm run new:service`                          |
| [`docs/`](docs/README.md)                 | Documentation projet                                              |

## Démarrer

```bash
nvm use            # Node 24 (.nvmrc)
npm ci
npm run dev:api    # terminal 1 : gateway + services, http://localhost:8787
EXPO_PUBLIC_API_ORIGIN=http://localhost:8787 npm run dev   # terminal 2 : Expo ; w = web, QR code = Expo Go
```

| Commande                                                | Rôle                                                                              |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `npm run dev` · `npm run dev:api`                       | App (Expo) · gateway et services en local (Wrangler)                              |
| `npm run new:service -- <nom> [--contract-only]`        | Nouveau contrat (et service Worker) : voir [docs/api.md](docs/api.md)             |
| `npm run gen`                                           | Régénère types et routage depuis les contrats (lancé par les scripts)             |
| `npm run build`                                         | Build de production de la web app dans `apps/app/dist/`                           |
| `npm run lint` · `npm run typecheck` · `npm run format` | Qualité (code et contrats)                                                        |
| `npm test`                                              | Tests unitaires (Vitest) : app, gateway, services                                 |
| `npm run check:workers`                                 | Valide la configuration des Workers sans déployer                                 |
| `npm run deploy`                                        | Déploiement manuel (Robin) ; normalement automatique au merge (Workers Builds)    |
| `npm run android:prebuild`                              | Génère le projet Android (`apps/app/android/`, non versionné) pour un build local |

Détails : [docs/development.md](docs/development.md).

## CI/CD

| Workflow                                 | Déclencheur           | Produit                                                                                                                                                                                                                                                                                    |
| ---------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [CI](.github/workflows/ci.yml)           | PR et push sur `main` | Selon les fichiers modifiés : rien pour la doc seule ; versions alignées sur le SDK Expo, lint (code, contrats), types, tests, build web, bundle Android, validation des Workers pour du code ; APK de test si le natif peut changer et sur `main` ; artefacts `web-app` et `app-test-apk` |
| [Release](.github/workflows/release.yml) | Tag `vX.Y.Z`          | Release GitHub : APK + AAB signés, zip de la web app                                                                                                                                                                                                                                       |

Détails : [docs/deployment.md](docs/deployment.md).

## Travailler à plusieurs

Première fois ? Le [guide express](docs/guide-debutant.md) explique pas à pas comment pousser son code, passer la CI et voir le résultat en ligne. Lire ensuite [CONTRIBUTING.md](CONTRIBUTING.md) avant la première PR. Toute la documentation projet est dans [docs/](docs/README.md). Agents IA : [AGENTS.md](AGENTS.md), puis [HANDOFF.md](HANDOFF.md).
