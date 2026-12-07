# Design et UX

> Propriétaire : TODO · Dernière revue : 2026-12-07

## Identité

| Élément            | Valeur                                                         |
| ------------------ | -------------------------------------------------------------- |
| Couleur principale | `#0b5394` (💡 provisoire)                                      |
| Typographie        | Police système (💡 provisoire)                                 |
| Logo / icône       | `apps/web/public/icon.svg` (PWA), `apps/web/assets/` (Android) |
| Maquettes          | TODO : lien Figma                                              |

TODO : charte TransDev à respecter ? Validation des logos par l'organisateur ?

## Principes mobiles

- Conçu d'abord pour un téléphone tenu à une main, en portrait.
- Zones tactiles ≥ 44 × 44 px ; respect des encoches (`env(safe-area-inset-*)`, déjà en place).
- Thème clair et sombre (`prefers-color-scheme`, déjà en place).
- États vides, chargement, erreur et hors ligne prévus pour chaque écran.

## Accessibilité

Objectif RGAA / WCAG 2.2 AA : contrastes, libellés des contrôles, navigation au lecteur d'écran (TalkBack, VoiceOver), textes agrandis.

## Écrans

| Écran   | Fonctionnalité                           | Maquette | Statut     |
| ------- | ---------------------------------------- | -------- | ---------- |
| Accueil | [F-000](features/F-000-squelette-app.md) | —        | Provisoire |
