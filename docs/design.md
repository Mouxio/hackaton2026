# Design et UX

> Propriétaire : TODO · Dernière revue : 2026-12-07

## Identité

| Élément            | Valeur                                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| Couleur principale | `#0b5394` (💡 provisoire)                                                                                          |
| Typographie        | Police système (💡 provisoire)                                                                                     |
| Logo / icône       | Sources `apps/app/assets/source/*.svg` ; PNG générés dans `apps/app/assets/` (APK) et `apps/app/public/` (web app) |
| Maquettes          | TODO : lien Figma                                                                                                  |

TODO : charte TransDev à respecter ? Validation des logos par l'organisateur ?

## Principes mobiles

- Conçu d'abord pour un téléphone tenu à une main, en portrait.
- Zones tactiles ≥ 44 × 44 px ; respect des encoches (react-native-safe-area-context ; l'en-tête d'Expo Router les gère déjà).
- Thème clair seul pour l'instant (`userInterfaceStyle: light` dans `app.config.ts`) ; thème sombre à ajouter (`useColorScheme`).
- États vides, chargement, erreur et hors ligne prévus pour chaque écran.

## Accessibilité

Objectif RGAA / WCAG 2.2 AA : contrastes, libellés des contrôles, navigation au lecteur d'écran (TalkBack, VoiceOver), textes agrandis.

## Écrans

| Écran   | Fonctionnalité                           | Maquette | Statut     |
| ------- | ---------------------------------------- | -------- | ---------- |
| Accueil | [F-000](features/F-000-squelette-app.md) | —        | Provisoire |
