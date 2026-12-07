# Hackathon TransDev

Application mobile livrée sous deux formes à partir d'une seule base de code web :

| Livrable          | Cible                                 | Installation                                                                                                                                                                                          |
| ----------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **APK Android**   | Android 8+ (API 26)                   | Télécharger l'APK de la [dernière release](../../releases/latest), autoriser « sources inconnues »                                                                                                    |
| **Web app (PWA)** | Android (Chrome) + iOS (Safari 16.4+) | Ouvrir l'URL HTTPS de la web app (hébergement à venir, voir [docs/deployment.md](docs/deployment.md#héberger-la-web-app)), puis « Installer » (Android) ou Partager → « Sur l'écran d'accueil » (iOS) |

La stack front n'est pas encore choisie ([ADR 0002](docs/adr/0002-choix-framework-front.md)) : le squelette actuel est en TypeScript sans framework, et tout framework qui produit un site statique dans `dist/` s'y branche sans toucher à la CI.

## Démarrer

```bash
nvm use            # Node 24 (.nvmrc)
npm ci
npm run dev        # http://localhost:5173
```

| Commande                                                | Rôle                                                 |
| ------------------------------------------------------- | ---------------------------------------------------- |
| `npm run dev`                                           | Serveur de dev (web)                                 |
| `npm run build` / `npm run preview`                     | Build de production de la PWA dans `dist/` et aperçu |
| `npm run lint` · `npm run typecheck` · `npm run format` | Qualité                                              |
| `npm test`                                              | Tests unitaires (Vitest)                             |
| `npm run android:sync`                                  | Build web + copie dans le projet Android (Capacitor) |
| `npm run android:open`                                  | Ouvre `android/` dans Android Studio                 |
| `npm run android:assets`                                | Régénère les icônes Android depuis `assets/`         |

Détails : [docs/development.md](docs/development.md).

## CI/CD

| Workflow                                 | Déclencheur                              | Produit                                                                                                   |
| ---------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [CI](.github/workflows/ci.yml)           | PR et push sur `main` (hors docs seules) | Lint, types, tests unitaires, build web ; APK debug en parallèle ; artefacts `web-app` et `app-debug-apk` |
| [Release](.github/workflows/release.yml) | Tag `vX.Y.Z`                             | Release GitHub : APK + AAB signés, zip de la web app                                                      |

Détails : [docs/deployment.md](docs/deployment.md).

## Travailler à plusieurs

Lire [CONTRIBUTING.md](CONTRIBUTING.md) avant la première PR. Toute la documentation projet est dans [docs/](docs/README.md).
