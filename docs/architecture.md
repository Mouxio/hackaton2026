# Architecture

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## Vue d'ensemble

API-first et microservices (`🔒 D-03`, [ADR 0003](adr/0003-api-first-microservices.md)) ; une base React Native (Expo), deux livrables (`✅ D-22`, `✅ D-39`, [ADR 0002](adr/0002-choix-framework-front.md)).

```mermaid
flowchart LR
  subgraph clients[Clients]
    apk[APK Android<br/>React Native]
    pwa[Version web<br/>Android + iOS]
  end
  subgraph cf[Cloudflare · hackathon.robinluiz.fr]
    gw[Gateway<br/>Worker hackathon-transdev]
    assets[(Fichiers de la version web)]
    svc[Services<br/>Workers internes]
  end
  ext[Services externes<br/>tout langage]
  pwa -->|pages| assets
  pwa -->|/api/…| gw
  apk -->|https://hackathon.robinluiz.fr/api/…| gw
  gw -->|service binding| svc
  gw -->|HTTPS| ext
```

| Bloc      | Rôle                                                                                                   | Statut               |
| --------- | ------------------------------------------------------------------------------------------------------ | -------------------- |
| App       | Front unique React Native (`apps/app`) : APK Android, version web installable pour Android et iOS      | `✅ D-22`, `✅ D-39` |
| Gateway   | Seul point d'entrée public : version web, `/api/health`, `/api/docs`, routage `/api/<service>/*`, CORS | `✅ D-11`            |
| Contrats  | `contracts/<service>.openapi.yaml`, source de vérité de chaque API ; types et routage générés          | `✅ D-10`            |
| Services  | Un dossier et un propriétaire par service ; Worker TypeScript par défaut, ou URL externe               | `✅ D-11`, `✅ D-33` |
| Découpage | `announcements`, `posts` (votes), `polls`, `incidents`, `journeys`                                     | `🟡 D-21`            |
| Données   | Une base D1 par service (seul le service y accède), fichiers dans R2                                   | `✅ D-23`            |
| Accès     | Public, sans compte                                                                                    | `✅ D-24`            |

Le détail du flux API-first (contrat, simulation, client typé, service) est dans [api.md](api.md).

## Livrables du front

```mermaid
flowchart LR
  src[apps/app<br/>src + app.config.ts] -->|npm run build<br/>expo export + Workbox| dist[apps/app/dist<br/>site statique + manifeste + service worker]
  dist -->|Workers Builds : gateway| pwa[hackathon.robinluiz.fr<br/>Android Chrome + iOS Safari]
  src -->|expo prebuild, en CI| android[apps/app/android<br/>projet Gradle généré, non versionné]
  android -->|gradlew assemble/bundle| apk[APK / AAB Android]
```

- **Contrat de build** (`✅ D-08`) : `npm run build -w @hackathon/app` produit la version web statique dans `apps/app/dist/` (`expo export --platform web`, une seule page), servie par le gateway.
- **APK** : `expo prebuild` génère le projet Android depuis `app.config.ts` et les config plugins ; Gradle le compile avec le JavaScript embarqué. Le dossier `android/` n'est jamais modifié à la main ni versionné : tout passe par `app.config.ts` ou un config plugin (`apps/app/plugins/`, exemple : la signature release).
- **PWA** : `apps/app/public/` (modèle `index.html`, `manifest.json`, icônes) est copié dans `dist/` ; Workbox (`workbox-config.cjs`) génère ensuite un service worker qui précache l'application, sans jamais répondre à la place de `/api/*`.
- **Appels d'API** : `serviceClient<paths>('<service>')` (`apps/app/src/shared/runtime.ts`) : relatif dans la version web, absolu (`https://hackathon.robinluiz.fr`) dans l'APK, ou l'origine de `EXPO_PUBLIC_API_ORIGIN` en développement.
- **Détection de la cible** : `apps/app/src/shared/platform.ts` (`android-apk`, `installed-pwa`, `browser`) ; `Platform.OS` de React Native distingue l'APK (`android`) de la version web (`web`).

## Organisation du dépôt

| Chemin                         | Contenu                                                                                                                    | Règle                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `apps/app/src/app/`            | Écrans : une route Expo Router par fichier (`_layout.tsx` = coquille)                                                      | Annoncer les changements de `_layout.tsx` |
| `apps/app/src/features/<nom>/` | Code d'une fonctionnalité (composants, logique, tests)                                                                     | Une personne propriétaire par dossier     |
| `apps/app/src/shared/`         | Code partagé du front (client API, UI de base, utilitaires)                                                                | Changements signalés à l'équipe           |
| `apps/app/app.config.ts`       | Configuration Expo : nom, icônes, identifiant Android, plugins                                                             | Changements signalés à l'équipe           |
| `apps/app/public/`, `assets/`  | Fichiers de la version web (manifeste, icônes), icônes et splash de l'APK (logos officiels Transdev dans `assets/source/`) |                                           |
| `apps/app/plugins/`            | Config plugins Expo (modifient le projet Android généré)                                                                   | Voir [deployment.md](deployment.md)       |
| `contracts/`                   | Contrats OpenAPI, règles de lint ; `generated/` est produit                                                                | Relus par producteur + consommateur       |
| `gateway/`                     | Worker public : routage, CORS, simulation, docs                                                                            | Changements signalés à l'équipe           |
| `services/<nom>/`              | Un service : `service.json`, code, tests, configuration                                                                    | Une personne propriétaire par service     |
| `templates/service/`           | Modèle copié par `npm run new:service`                                                                                     |                                           |
| `scripts/`                     | Génération, déploiement, création de service                                                                               |                                           |

Routing : Expo Router (fichiers de `src/app/`). Styles : `StyleSheet` de React Native, bibliothèque de composants à choisir (`❓ D-27`). État : `useState` local tant qu'un besoin partagé n'apparaît pas.

## Contraintes par plateforme

| Capacité           | APK Android                                 | Version web Android (Chrome)     | Version web iOS (Safari)                                            |
| ------------------ | ------------------------------------------- | -------------------------------- | ------------------------------------------------------------------- |
| Installation       | APK (sources inconnues) ou Play Store (AAB) | Invite native                    | Manuelle : Partager → Sur l'écran d'accueil                         |
| Hors ligne         | JavaScript embarqué                         | Service worker                   | Service worker                                                      |
| Notifications push | expo-notifications (FCM)                    | Web Push                         | Web Push, iOS 16.4+ et **seulement une fois installée**             |
| Géolocalisation    | expo-location                               | API web (HTTPS)                  | API web (HTTPS), redemandée souvent                                 |
| Caméra / QR code   | expo-camera                                 | `getUserMedia`                   | `getUserMedia`                                                      |
| Arrière-plan       | Possible (services natifs)                  | Limité                           | Quasi inexistant                                                    |
| Bluetooth / NFC    | Bibliothèques natives (config plugin)       | Web Bluetooth / Web NFC (Chrome) | Non disponible                                                      |
| Stockage           | Persistant                                  | Persistant si demandé            | Peut être purgé après ~7 j d'inactivité (Safari hors app installée) |
| Mise à jour        | Nouvelle version APK                        | Automatique (service worker)     | Automatique (service worker)                                        |

Un module Expo de l'APK n'a pas toujours d'équivalent web : vérifier la colonne « Web » de sa page dans la [documentation Expo](https://docs.expo.dev/versions/latest/), sinon prévoir une variante `.web.tsx`. Toute fonctionnalité qui dépend d'une ligne « non disponible » sur iOS doit prévoir un mode dégradé dans sa fiche.
