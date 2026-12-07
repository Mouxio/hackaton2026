# F-000 — Squelette applicatif installable

> Statut : Livrée · Priorité : Must · Responsable : @R-luiz · Issue : —

## Récit utilisateur

En tant que membre de l'équipe, je veux une application installable sur Android (APK) et sur iOS/Android (web app) afin de construire les fonctionnalités sur une base déjà livrable.

## Critères d'acceptation

- [x] La CI produit un APK de test installable (PR qui touchent au natif, push sur `main`).
- [x] Un tag `vX.Y.Z` publie une release avec APK/AAB signés et la web app zippée.
- [x] La web app expose un manifeste installable, des icônes iOS, et fonctionne hors ligne (service worker).
- [x] L'écran d'accueil indique le mode d'exécution (APK, web app installée, navigateur), l'état réseau et la version.
- [x] L'écran d'accueil affiche la réponse du service `hello` via le gateway (chaîne API-first de bout en bout).
- [x] Sur iOS dans Safari, l'app explique comment l'ajouter à l'écran d'accueil ; sur Android, un bouton « Installer » apparaît quand Chrome le permet.

## Comportement par cible

| Cible       | Particularités                                                      |
| ----------- | ------------------------------------------------------------------- |
| APK Android | React Native, JavaScript embarqué dans l'APK, pas de service worker |
| PWA Android | Invite d'installation native (`beforeinstallprompt`)                |
| PWA iOS     | Installation manuelle via Partager ; Safari 16.4+ recommandé        |

## Tests

`apps/app/src/shared/platform.test.ts` (détection de la cible), `apps/app/src/shared/api.test.ts` (URL de l'API), `services/hello/src/index.test.ts`, `gateway/src/mock.test.ts` ; recette manuelle de [testing.md](../testing.md).
