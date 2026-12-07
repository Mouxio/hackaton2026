# Architecture

> Propriétaire : TODO · Dernière revue : TODO

## Une base web, deux livrables

```mermaid
flowchart LR
  src[Code web<br/>src/ + index.html] -->|npm run build| dist[dist/<br/>site statique + manifeste + service worker]
  dist -->|npm run deploy : Worker Cloudflare| pwa[hackathon.robinluiz.fr<br/>Android Chrome + iOS Safari]
  dist -->|cap sync android| android[android/<br/>projet Gradle Capacitor]
  android -->|gradlew assemble/bundle| apk[APK / AAB Android]
```

- **Contrat de build** : `npm run build` produit un site statique dans `dist/`. Tout framework (ou aucun) respectant ce contrat fonctionne avec la CI, Capacitor et l'hébergement ([ADR 0001](adr/0001-une-base-web-deux-livrables.md)).
- **APK** : [Capacitor](https://capacitorjs.com/) embarque `dist/` dans une WebView Android ; les API natives (caméra, géolocalisation, notifications…) passent par des plugins Capacitor qui ont un équivalent web.
- **PWA** : [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) génère le manifeste, les icônes (depuis `public/icon.svg`) et un service worker Workbox qui précache l'application.
- **Détection de la cible** : `src/platform.ts` (`android-apk`, `installed-pwa`, `browser`). Le service worker n'est enregistré que hors APK.

## Organisation du code

| Chemin                              | Contenu                                                    | Règle                                      |
| ----------------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| `src/main.ts`                       | Point d'entrée, coquille de l'app                          | Modifié rarement, annoncer les changements |
| `src/features/<nom>/`               | Code d'une fonctionnalité (UI, logique, tests)             | Une personne propriétaire par dossier      |
| `src/shared/`                       | Code partagé (UI de base, client API, utilitaires)         | Changements signalés à l'équipe            |
| `src/platform.ts`, `src/install.ts` | Détection de cible, installation PWA                       |                                            |
| `public/`                           | Fichiers statiques copiés tels quels                       | `icon.svg` = source des icônes PWA         |
| `assets/`                           | Sources des icônes Android                                 | `npm run android:assets`                   |
| `android/`                          | Projet natif Android (généré par Capacitor puis versionné) | Voir [deployment.md](deployment.md)        |
| `worker/`, `wrangler.jsonc`         | Hébergement Cloudflare et code serveur `/api/*`            | Voir [deployment.md](deployment.md)        |

TODO : compléter quand la stack front est choisie (routing, état, styles).

## Back-end

Hébergement : Worker Cloudflare sur https://hackathon.robinluiz.fr, qui sert `dist/` et exécute du code pour `/api/*` (seule route serveur pour l'instant : `/api/health`). Base de données, BaaS ou back-end externe : à décider, à tracer dans un ADR ; les options sont dans [deployment.md](deployment.md#faire-évoluer-spec-ouverte).

Dans l'APK, l'app tourne sur `https://localhost` : un appel relatif à `/api/…` n'atteint pas le Worker. Appeler `https://hackathon.robinluiz.fr/api/…` en absolu et autoriser cette origine (CORS) côté Worker quand la première vraie route arrive.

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
