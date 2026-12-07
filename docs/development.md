# Développement

> Propriétaire : TODO · Dernière revue : TODO

## Prérequis

| Outil                | Version       | Pour                                               |
| -------------------- | ------------- | -------------------------------------------------- |
| Node.js              | 24 (`.nvmrc`) | Tout                                               |
| Git                  | récent        | Tout                                               |
| JDK                  | 21            | Builder l'APK en local (optionnel : la CI le fait) |
| Android Studio + SDK | récent        | Lancer/déboguer l'APK en local (optionnel)         |

## Web

```bash
npm ci
npm run dev                 # http://localhost:5173, rechargement à chaud
npm run dev -- --host       # accessible depuis un téléphone sur le même Wi-Fi
```

Le service worker n'est actif qu'en build (`npm run build && npm run preview`). Sur téléphone, le service worker et l'installation exigent HTTPS (sauf `localhost`) : utiliser un tunnel (`cloudflared tunnel --url http://localhost:4173`, `ngrok`…) ou l'URL déployée.

## Android

```bash
npm run android:sync        # build web + copie dans android/
npm run android:open        # Android Studio → Run sur un émulateur ou un téléphone en débogage USB
```

Ou en ligne de commande : `cd android && ./gradlew assembleDebug` → `android/app/build/outputs/apk/debug/app-debug.apk`, installable avec `adb install`.

Sans environnement Android : télécharger l'artefact `app-debug-apk` de la CI (onglet Actions → run → Artifacts).

Débogage de la WebView : `chrome://inspect` sur le PC, téléphone branché en USB.

## iOS

Pas de build natif : la cible iOS est la PWA. Tester dans Safari sur iPhone (via l'URL déployée ou un tunnel HTTPS), puis « Sur l'écran d'accueil ». Débogage : Safari macOS → Développement → [iPhone].

## Ajouter un plugin natif

`npm i @capacitor/<plugin>` puis `npx cap sync android`, et documenter la permission dans [security-privacy.md](security-privacy.md). Vérifier l'équivalent web pour la PWA.
