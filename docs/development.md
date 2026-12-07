# Développement

> Propriétaire : TODO · Dernière revue : 2026-12-07

## Prérequis

| Outil                | Version       | Pour                                               |
| -------------------- | ------------- | -------------------------------------------------- |
| Node.js              | 24 (`.nvmrc`) | Tout                                               |
| Git                  | récent        | Tout                                               |
| JDK                  | 21            | Builder l'APK en local (optionnel : la CI le fait) |
| Android Studio + SDK | récent        | Lancer/déboguer l'APK en local (optionnel)         |

## Web app + API en local

```bash
npm ci
npm run dev:api             # terminal 1 : gateway + services sur http://localhost:8787
npm run dev                 # terminal 2 : web app sur http://localhost:5173, /api relayé vers 8787
npm run dev -- --host       # variante : accessible depuis un téléphone sur le même Wi-Fi
```

`npm run dev:api` lance tous les Workers dans un seul process, avec les service bindings comme en production ; les contrats sans service y répondent en simulation. Après une modification de contrat ou de `service.json`, relancer `npm run dev:api` (il exécute `npm run gen`). La documentation des API est sur http://localhost:8787/api/docs.

Sans `npm run dev:api`, la web app fonctionne mais ses appels à `/api` échouent.

Le service worker n'est actif qu'en build (`npm run build && npm run preview -w @hackathon/web`). Sur téléphone, le service worker et l'installation exigent HTTPS (sauf `localhost`) : utiliser un tunnel (`cloudflared tunnel --url http://localhost:4173`, `ngrok`…) ou l'URL déployée.

## Fichiers générés

`npm run gen` produit les types des contrats (`contracts/generated/`), la table de routage et la configuration du gateway. Ces fichiers ne sont pas versionnés ; `typecheck`, `test`, `build`, `dev:api` et `deploy` lancent `gen` eux-mêmes. Lancer `npm run gen` à la main après un changement de contrat pour que l'éditeur voie les nouveaux types.

## Créer un service

```bash
npm run new:service -- lignes --contract-only   # contrat seul : le gateway le simule
npm run new:service -- lignes                   # contrat + Worker TypeScript dans services/lignes/
```

Le flux complet est dans [api.md](api.md#flux).

## Android

```bash
npm run android:sync        # build web + copie dans apps/web/android/
npm run android:open        # Android Studio → Run sur un émulateur ou un téléphone en débogage USB
```

Ou en ligne de commande : `cd apps/web/android && ./gradlew assembleDebug` → `app/build/outputs/apk/debug/app-debug.apk`, installable avec `adb install`.

Sans environnement Android : télécharger l'artefact `app-debug-apk` de la CI (onglet Actions → run → Artifacts).

L'APK appelle l'API en ligne (`https://hackathon.robinluiz.fr`), pas le serveur local.

Débogage de la WebView : `chrome://inspect` sur le PC, téléphone branché en USB.

## iOS

Pas de build natif (`✅ D-07`) : la cible iOS est la PWA. Tester dans Safari sur iPhone (via l'URL déployée ou un tunnel HTTPS), puis « Sur l'écran d'accueil ». Débogage : Safari macOS → Développement → [iPhone].

## Ajouter un plugin natif

`npm i @capacitor/<plugin> -w @hackathon/web` puis `npm run android:sync`, et documenter la permission dans [security-privacy.md](security-privacy.md). Vérifier l'équivalent web pour la PWA.
