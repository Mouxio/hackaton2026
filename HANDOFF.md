# Handoff

> Ne contient que le travail **en cours** et ce qu'il faut **garder en tête**. Tout ce qui est terminé est supprimé (historique : git et PR ; décisions : [docs/decisions.md](docs/decisions.md)). Règles : [AGENTS.md](AGENTS.md#en-fin-de-session).
>
> Dernière mise à jour : 2026-12-07

## En cours

- @Mouxio et @Victor-Le-Roux sont invités (droit d'écriture), invitations à accepter ; 4e membre à définir. Ensuite : attribuer les zones dans `docs/team.md` (pas dans `.github/CODEOWNERS`, voir `✅ D-37`).
- À faire confirmer par Robin : `🟡 D-39` (livrables React Native : APK par prebuild en CI, iOS par la version web), `🟡 D-08` (contrat de build), `🟡 D-34` (TypeScript front et gateway, monorepo), `🟡 D-21` (découpage en services).
- À trancher : composants et styles `❓ D-27`, stockage `❓ D-23`, sources `❓ D-25`, hébergement hors TypeScript `❓ D-35`, votes sans compte `❓ D-36`.
- PR Dependabot ouvertes : #2 (TypeScript 7, majeure : vérifier d'abord la compatibilité d'openapi-typescript, qui déclare TypeScript 5) .

## À garder en tête

- La keystore de release Android est seulement sur le poste de Robin (`C:/Users/luizr/.android-keystores/`) : la sauvegarder (gestionnaire de mots de passe). La perdre empêche toute mise à jour de l'APK installé.
- Le compte Cloudflare héberge d'autres sites de Robin. Le jeton de Workers Builds peut modifier tous ses Workers : merge sur `main` seulement avec l'approbation de Robin (`✅ D-37`), aucun build des autres branches, aucun jeton Cloudflare dans GitHub.
- Un nouveau service doit être déployé avant le gateway (`npm run deploy` le fait dans cet ordre ; avec Workers Builds, relancer le build du gateway) : un service binding vers un Worker absent fait échouer le déploiement du gateway.
- Toujours appeler l'API via `serviceClient` (`apps/app/src/shared/runtime.ts`) : URL absolue dans l'APK, relative dans la version web.
- Vitest ne charge pas React Native : garder la logique testée dans des modules sans import de `react-native`.
- Le build APK de la CI compile du code natif (~20 min) : l'APK de test ne contient que l'architecture arm64.
- Fichiers générés absents après un clone : ils apparaissent au premier `npm run gen` (lancé par `typecheck`, `test`, `build`, `dev:api`, `deploy`).
- `openapi-typescript` déclare TypeScript 5 en dépendance : le dépôt force TypeScript 6 (`overrides` dans `package.json`).
