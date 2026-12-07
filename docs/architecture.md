# Architecture

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## Vue d'ensemble

API-first et microservices (`🔒 D-03`, [ADR 0003](adr/0003-api-first-microservices.md)) ; une base web, deux livrables (`✅ D-07`, [ADR 0001](adr/0001-une-base-web-deux-livrables.md)).

```mermaid
flowchart LR
  subgraph clients[Clients]
    apk[APK Android<br/>Capacitor]
    pwa[Web app<br/>Android + iOS]
  end
  subgraph cf[Cloudflare · hackathon.robinluiz.fr]
    gw[Gateway<br/>Worker hackathon-transdev]
    assets[(Fichiers de la web app)]
    svc[Services<br/>Workers internes]
  end
  ext[Services externes<br/>tout langage]
  pwa -->|pages| assets
  pwa -->|/api/…| gw
  apk -->|https://hackathon.robinluiz.fr/api/…| gw
  gw -->|service binding| svc
  gw -->|HTTPS| ext
```

| Bloc      | Rôle                                                                                               | Statut               |
| --------- | -------------------------------------------------------------------------------------------------- | -------------------- |
| Web app   | Front unique (`apps/web`), PWA pour Android et iOS, embarquée dans l'APK par Capacitor             | `✅ D-07`            |
| Gateway   | Seul point d'entrée public : web app, `/api/health`, `/api/docs`, routage `/api/<service>/*`, CORS | `✅ D-11`            |
| Contrats  | `contracts/<service>.openapi.yaml`, source de vérité de chaque API ; types et routage générés      | `✅ D-10`            |
| Services  | Un dossier et un propriétaire par service ; Worker TypeScript par défaut, ou URL externe           | `✅ D-11`, `🟡 D-18` |
| Découpage | Quels services : selon le sujet                                                                    | `❓ D-21`            |
| Données   | Stockage des services : bindings Cloudflare (D1, KV, R2, Durable Objects) ou externe               | `❓ D-23`            |
| Accès     | Authentification, restriction d'accès                                                              | `❓ D-24`            |

Le détail du flux API-first (contrat, simulation, client typé, service) est dans [api.md](api.md).

## Livrables du front

```mermaid
flowchart LR
  src[apps/web/src + index.html] -->|npm run build| dist[apps/web/dist<br/>site statique + manifeste + service worker]
  dist -->|npm run deploy : gateway| pwa[hackathon.robinluiz.fr<br/>Android Chrome + iOS Safari]
  dist -->|cap sync android| android[apps/web/android<br/>projet Gradle Capacitor]
  android -->|gradlew assemble/bundle| apk[APK / AAB Android]
```

- **Contrat de build** (`✅ D-08`) : le front produit un site statique dans `apps/web/dist/`. Tout framework (ou aucun, `❓ D-22`) respectant ce contrat fonctionne avec la CI, Capacitor et le gateway.
- **APK** : [Capacitor](https://capacitorjs.com/) embarque `apps/web/dist/` dans une WebView Android servie sur `https://localhost` ; les API natives passent par des plugins qui ont un équivalent web.
- **PWA** : [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) génère le manifeste, les icônes (depuis `apps/web/public/icon.svg`) et un service worker Workbox qui précache l'application, sans jamais répondre à la place de `/api/*`.
- **Appels d'API** : `serviceClient<paths>('<service>')` (`apps/web/src/shared/api.ts`) : relatif dans la web app, absolu (`https://hackathon.robinluiz.fr`) dans l'APK ; le gateway autorise l'origine de l'APK (CORS).
- **Détection de la cible** : `apps/web/src/platform.ts` (`android-apk`, `installed-pwa`, `browser`). Le service worker n'est enregistré que hors APK.

## Organisation du dépôt

| Chemin                         | Contenu                                                     | Règle                                      |
| ------------------------------ | ----------------------------------------------------------- | ------------------------------------------ |
| `apps/web/src/main.ts`         | Point d'entrée, coquille de l'app                           | Modifié rarement, annoncer les changements |
| `apps/web/src/features/<nom>/` | Code d'une fonctionnalité (UI, logique, tests)              | Une personne propriétaire par dossier      |
| `apps/web/src/shared/`         | Code partagé du front (client API, UI de base, utilitaires) | Changements signalés à l'équipe            |
| `apps/web/public/`, `assets/`  | Icône PWA (`icon.svg`), sources des icônes Android          | `npm run android:assets`                   |
| `apps/web/android/`            | Projet natif Android (généré par Capacitor puis versionné)  | Voir [deployment.md](deployment.md)        |
| `contracts/`                   | Contrats OpenAPI, règles de lint ; `generated/` est produit | Relus par producteur + consommateur        |
| `gateway/`                     | Worker public : routage, CORS, simulation, docs             | Changements signalés à l'équipe            |
| `services/<nom>/`              | Un service : `service.json`, code, tests, configuration     | Une personne propriétaire par service      |
| `templates/service/`           | Modèle copié par `npm run new:service`                      |                                            |
| `scripts/`                     | Génération, déploiement, création de service                |                                            |

TODO : compléter le front quand le framework est choisi (`❓ D-22` : routing, état, styles).

## Contraintes par plateforme

| Capacité           | APK Android                                 | PWA Android (Chrome)             | PWA iOS (Safari)                                                    |
| ------------------ | ------------------------------------------- | -------------------------------- | ------------------------------------------------------------------- |
| Installation       | APK (sources inconnues) ou Play Store (AAB) | Invite native                    | Manuelle : Partager → Sur l'écran d'accueil                         |
| Hors ligne         | Fichiers embarqués                          | Service worker                   | Service worker                                                      |
| Notifications push | Plugin Capacitor (FCM)                      | Web Push                         | Web Push, iOS 16.4+ et **seulement une fois installée**             |
| Géolocalisation    | Plugin / API web                            | API web (HTTPS)                  | API web (HTTPS), redemandée souvent                                 |
| Caméra / QR code   | Plugin / `getUserMedia`                     | `getUserMedia`                   | `getUserMedia`                                                      |
| Arrière-plan       | Possible (services natifs)                  | Limité                           | Quasi inexistant                                                    |
| Bluetooth / NFC    | Plugins natifs                              | Web Bluetooth / Web NFC (Chrome) | Non disponible                                                      |
| Stockage           | Persistant                                  | Persistant si demandé            | Peut être purgé après ~7 j d'inactivité (Safari hors app installée) |
| Mise à jour        | Nouvelle version APK                        | Automatique (service worker)     | Automatique (service worker)                                        |

Toute fonctionnalité qui dépend d'une ligne « non disponible » sur iOS doit prévoir un mode dégradé dans sa fiche.
