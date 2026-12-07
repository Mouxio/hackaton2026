# 0002 — Choix du framework front

- Statut : ❓ À décider ([D-22](../decisions.md#à-décider))
- Date : TODO
- Décideurs : TODO

## Contexte

Le squelette est en TypeScript sans framework. Il faut choisir avant de multiplier les fonctionnalités, pour que tout le monde écrive le même code.

## Options

| Option              | Compétences équipe | Écosystème mobile                            | Poids   | Remarques                                          |
| ------------------- | ------------------ | -------------------------------------------- | ------- | -------------------------------------------------- |
| Vanilla TS          | TODO               | —                                            | Minimal | Suffisant pour peu d'écrans                        |
| React               | TODO               | Ionic React, nombreux composants             | Moyen   |                                                    |
| Vue                 | TODO               | Ionic Vue, Quasar                            | Moyen   |                                                    |
| Svelte              | TODO               | Konsta UI                                    | Faible  |                                                    |
| Angular             | TODO               | Ionic Angular                                | Élevé   |                                                    |
| React Native (Expo) | TODO               | Composants natifs ; web par react-native-web | Moyen   | Probable selon Robin (2026-12-07), voir ci-dessous |

### Si React Native (Expo) est retenu

Ce que ça change, à valider avant de migrer :

- Remplace Capacitor et Vite (`✅ D-07`, `🟡 D-08`) : l'APK est construit par Expo (`expo prebuild` puis Gradle dans la CI, ou EAS Build), la version web par `expo export --platform web`, qui produit aussi un site statique servi par le gateway.
- iOS : une vraie app iOS demande un compte Apple Developer payant et TestFlight ou l'App Store ; sans eux, iOS reste servi par la version web, comme aujourd'hui.
- PWA : l'installation et le hors-ligne de la version web ne sont pas fournis par Expo, à refaire (manifeste, service worker) si on les garde.
- Inchangé : contrats, gateway, services, client d'API typé (`openapi-fetch` fonctionne dans React Native).
- `❌ D-30` (React Native écarté) serait à remplacer.

## Décision

TODO

## Conséquences

TODO : migration du squelette (`apps/web/src/main.ts`), plugin Vite à ajouter, conventions de composants.
