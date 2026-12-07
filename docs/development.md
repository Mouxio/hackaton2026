# Développement

> Propriétaire : TODO · Dernière revue : 2026-12-07

## Prérequis

| Outil                | Version       | Pour                                               |
| -------------------- | ------------- | -------------------------------------------------- |
| Node.js              | 24 (`.nvmrc`) | Tout                                               |
| Git                  | récent        | Tout                                               |
| JDK                  | 21            | Builder l'APK en local (optionnel : la CI le fait) |
| Android Studio + SDK | récent        | Lancer/déboguer l'APK en local (optionnel)         |

## App + API en local

```bash
npm ci
npm run dev:api                                        # terminal 1 : gateway + services sur http://localhost:8787
EXPO_PUBLIC_API_ORIGIN=http://localhost:8787 npm run dev   # terminal 2 : Expo (Metro)
```

Dans le terminal d'Expo : `w` ouvre la version web sur http://localhost:8081, le QR code ouvre l'app sur un téléphone avec [Expo Go](https://expo.dev/go) (même Wi-Fi), sans build. Les modifications s'affichent à l'enregistrement.

`npm run dev:api` lance tous les Workers dans un seul process, avec les service bindings comme en production ; les contrats sans service y répondent en simulation. Après une modification de contrat ou de `service.json`, relancer `npm run dev:api` (il exécute `npm run gen`). La documentation des API est sur http://localhost:8787/api/docs.

`EXPO_PUBLIC_API_ORIGIN` choisit le gateway appelé ; sans elle, la version web appelle `/api` sur sa propre origine (rien en développement) et l'app sur téléphone appelle l'API en ligne (`https://hackathon.robinluiz.fr`). Le gateway local accepte les appels de http://localhost:8081 (CORS) ; un téléphone ne peut pas joindre `localhost` du PC.

Le service worker n'existe qu'en build : `npm run build`, puis `npm run dev:api` sert `apps/app/dist` sur http://localhost:8787 comme en production (enregistré sur `127.0.0.1`, pas sur `localhost`). Sur téléphone, le service worker et l'installation exigent HTTPS : utiliser un tunnel (`cloudflared tunnel --url http://localhost:8787`, `ngrok`…) ou l'URL déployée.

## Fichiers générés

`npm run gen` produit les types des contrats (`contracts/generated/`), la table de routage et la configuration du gateway. Ces fichiers ne sont pas versionnés ; `typecheck`, `test`, `build`, `dev:api` et `deploy` lancent `gen` eux-mêmes. Lancer `npm run gen` à la main après un changement de contrat pour que l'éditeur voie les nouveaux types.

## Créer un service

```bash
npm run new:service -- posts --contract-only   # contrat seul : le gateway le simule
npm run new:service -- posts                   # contrat + Worker TypeScript dans services/posts/
```

Le flux complet est dans [api.md](api.md#flux).

## Android

Expo Go suffit tant que l'app n'utilise que des modules inclus dans Expo Go. Pour construire l'APK en local (JDK 21 et SDK Android) :

```bash
npm run android:prebuild                 # génère apps/app/android/ depuis app.config.ts (non versionné)
cd apps/app/android && ./gradlew assembleRelease   # → app/build/outputs/apk/release/app-release.apk
```

Sans keystore configurée, le build release est signé avec la clé debug ; il s'installe avec `adb install`. `npx expo run:android` (dans `apps/app`) compile et lance l'app sur un émulateur ou un téléphone branché, en mode développement.

Ne jamais modifier `apps/app/android/` à la main : il est régénéré à chaque `prebuild`. Un réglage natif passe par `app.config.ts` ou un config plugin (`apps/app/plugins/`).

Sans environnement Android : télécharger l'artefact `app-test-apk` de la CI (onglet Actions → run → Artifacts).

Débogage : `j` dans le terminal d'Expo ouvre les DevTools React Native (app lancée par Expo Go ou `expo run:android`).

## iOS

Pas de build natif (`🟡 D-39`) : la cible iOS est la version web installable. Tester dans Safari sur iPhone (via l'URL déployée ou un tunnel HTTPS), puis « Sur l'écran d'accueil ». Expo Go sur iPhone permet aussi de voir l'app pendant le développement. Débogage web : Safari macOS → Développement → [iPhone].

## Ajouter un module natif

`npx expo install <paquet>` dans `apps/app` (il choisit la version compatible avec le SDK Expo), ajouter son config plugin dans `app.config.ts` s'il en a un, et documenter la permission dans [security-privacy.md](security-privacy.md). Vérifier que le module fonctionne sur le web (colonne « Platforms » de sa documentation) ou prévoir une variante `.web.tsx`.
