# 0002 — Choix du framework front

- Statut : ✅ Validée ([D-22](../decisions.md#validées)) ; livrables 🟡 ([D-39](../decisions.md#proposées)), contrat de build 🟡 ([D-08](../decisions.md#proposées)) ; remplace l'[ADR 0001](0001-une-base-web-deux-livrables.md)
- Date : 2026-12-07
- Décideurs : @R-luiz

## Contexte

Le premier squelette était en TypeScript sans framework (Vite + Capacitor, [ADR 0001](0001-une-base-web-deux-livrables.md)). Il fallait choisir avant de multiplier les fonctionnalités, pour que tout le monde écrive le même code.

## Options

| Option              | Compétences équipe | Écosystème mobile                            | Poids   | Remarques                   |
| ------------------- | ------------------ | -------------------------------------------- | ------- | --------------------------- |
| Vanilla TS          | TODO               | —                                            | Minimal | Suffisant pour peu d'écrans |
| React               | TODO               | Ionic React, nombreux composants             | Moyen   |                             |
| Vue                 | TODO               | Ionic Vue, Quasar                            | Moyen   |                             |
| Svelte              | TODO               | Konsta UI                                    | Faible  |                             |
| Angular             | TODO               | Ionic Angular                                | Élevé   |                             |
| React Native (Expo) | TODO               | Composants natifs ; web par react-native-web | Moyen   | Retenu                      |

## Décision

`✅ D-22` : **React Native avec Expo** (SDK 58, Expo Router), validé par Robin le 2026-12-07 (« oui on part sur react native »).

`🟡 D-39` : une seule base de code, deux livrables, sans service payant :

- **APK Android** : la CI génère le projet natif (`expo prebuild`, dossier `android/` non versionné) puis le compile avec Gradle. Pas d'EAS Build (compte Expo, quotas). Même `applicationId` (`com.hackathon.transdev`) et même keystore que l'APK Capacitor : la v0.1.0 installée se met à jour.
- **iOS et navigateurs** : la version web (`expo export --platform web`, react-native-web) reste installable (manifeste, service worker Workbox) et servie par le gateway. Une app iOS native demanderait un compte Apple Developer payant et TestFlight ou l'App Store.

## Conséquences

- Remplace Capacitor et Vite : `apps/web` disparaît au profit de `apps/app` (`@hackathon/app`). `♻️ D-07` et `♻️ D-30` sont remplacées.
- Les écrans sont des routes Expo Router dans `apps/app/src/app/`, le reste du code dans `src/features/` et `src/shared/` ([architecture.md](../architecture.md)).
- Composants React Native (`View`, `Text`, `Pressable`…) au lieu du HTML : pas de CSS, styles par `StyleSheet`. Bibliothèque de composants à choisir (`❓ D-27`).
- Inchangé : contrats, gateway, services, client d'API typé (`openapi-fetch`).
- Dans l'APK, l'API est appelée en absolu (`https://hackathon.robinluiz.fr`) ; React Native n'envoie pas d'en-tête `Origin`, le gateway n'a plus de CORS à gérer en production.
- Le job APK de la CI passe de ~3 à ~20 minutes (compilation native React Native, premier run sans cache Gradle).
- Développement : `npm run dev` lance Expo ; l'app Expo Go sur un téléphone affiche l'application sans build ([development.md](../development.md)).
