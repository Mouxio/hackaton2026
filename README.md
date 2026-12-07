# Hackathon TransDev

Application mobile livrée sous deux formes à partir d'une seule base de code web :

| Livrable          | Cible                                 | Installation                                                                                                      |
| ----------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **APK Android**   | Android 8+ (API 26)                   | Télécharger l'APK de la [dernière release](../../releases/latest), autoriser « sources inconnues »                |
| **Web app (PWA)** | Android (Chrome) + iOS (Safari 16.4+) | Ouvrir https://hackathon.robinluiz.fr, puis « Installer » (Android) ou Partager → « Sur l'écran d'accueil » (iOS) |

Architecture **API-first et microservices** : chaque service est décrit par un contrat OpenAPI avant d'être codé, et un gateway unique sur `hackathon.robinluiz.fr` sert la web app et route `/api/<service>/*`. Documentation des API en ligne : https://hackathon.robinluiz.fr/api/docs.

**Ce qui est décidé et ce qui ne l'est pas** : [docs/decisions.md](docs/decisions.md). Le framework front n'est pas choisi (`❓ D-22`) : tout framework qui produit un site statique s'y branche sans toucher à la CI.

## Dépôt

| Dossier                                   | Contenu                                                           |
| ----------------------------------------- | ----------------------------------------------------------------- |
| [`apps/web/`](apps/web)                   | Web app (PWA) et projet Android Capacitor (`apps/web/android/`)   |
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
npm run dev        # terminal 2 : web app, http://localhost:5173
```

| Commande                                                   | Rôle                                                                           |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `npm run dev` · `npm run dev:api`                          | Web app (Vite) · gateway et services en local (Wrangler)                       |
| `npm run new:service -- <nom> [--contract-only]`           | Nouveau contrat (et service Worker) : voir [docs/api.md](docs/api.md)          |
| `npm run gen`                                              | Régénère types et routage depuis les contrats (lancé par les scripts)          |
| `npm run build`                                            | Build de production de la web app dans `apps/web/dist/`                        |
| `npm run lint` · `npm run typecheck` · `npm run format`    | Qualité (code et contrats)                                                     |
| `npm test`                                                 | Tests unitaires (Vitest) : web app, gateway, services                          |
| `npm run check:workers`                                    | Valide la configuration des Workers sans déployer                              |
| `npm run deploy`                                           | Déploiement manuel (Robin) ; normalement automatique au merge (Workers Builds) |
| `npm run android:sync` · `android:open` · `android:assets` | Projet Android : synchroniser, ouvrir dans Android Studio, icônes              |

Détails : [docs/development.md](docs/development.md).

## CI/CD

| Workflow                                 | Déclencheur                              | Produit                                                                                                                                  |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [CI](.github/workflows/ci.yml)           | PR et push sur `main` (hors docs seules) | Lint (code, contrats), types, tests, build web, validation des Workers ; APK debug en parallèle ; artefacts `web-app` et `app-debug-apk` |
| [Release](.github/workflows/release.yml) | Tag `vX.Y.Z`                             | Release GitHub : APK + AAB signés, zip de la web app                                                                                     |

Détails : [docs/deployment.md](docs/deployment.md).

## Travailler à plusieurs

Lire [CONTRIBUTING.md](CONTRIBUTING.md) avant la première PR. Toute la documentation projet est dans [docs/](docs/README.md). Agents IA : [AGENTS.md](AGENTS.md), puis [HANDOFF.md](HANDOFF.md).
