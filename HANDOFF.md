# Handoff

> Ne contient que le travail **en cours** et ce qu'il faut **garder en tête**. Tout ce qui est terminé est supprimé (historique : git et PR ; décisions : [docs/decisions.md](docs/decisions.md)). Règles : [AGENTS.md](AGENTS.md#en-fin-de-session).
>
> Dernière mise à jour : 2026-12-07

## En cours

- Inviter les 3 collaborateurs sur le dépôt (identifiants GitHub à récupérer), puis compléter `docs/team.md` et `.github/CODEOWNERS`.
- Faire relire par l'équipe les décisions `✅` posées pendant la mise en place (D-07 à D-16) et les `🟡` (D-17 à D-19).
- Trancher au kick-off : sujet `❓ D-20`, découpage en services `❓ D-21`, framework `❓ D-22`.
- PR Dependabot ouvertes : #2 (TypeScript 7, majeure : vérifier d'abord la compatibilité d'openapi-typescript, qui déclare TypeScript 5) ; #1 et #3 visent l'ancien chemin `/android`, à fermer (Dependabot les recrée sur `apps/web/android`).

## À garder en tête

- La keystore de release Android est seulement sur le poste de Robin (`C:/Users/luizr/.android-keystores/`) : la sauvegarder (gestionnaire de mots de passe). La perdre empêche toute mise à jour de l'APK installé.
- Le compte Cloudflare héberge d'autres sites de Robin : déploiement manuel uniquement, aucun jeton dans GitHub.
- `npm run deploy` déploie les services avant le gateway : un service binding vers un Worker absent fait échouer le déploiement du gateway.
- Dans l'APK, l'app tourne sur `https://localhost` : toujours appeler l'API via `serviceClient` / `apiUrl` (URL absolue), le gateway autorise cette origine.
- Fichiers générés absents après un clone : ils apparaissent au premier `npm run gen` (lancé par `typecheck`, `test`, `build`, `dev:api`, `deploy`).
- `openapi-typescript` déclare TypeScript 5 en dépendance : le dépôt force TypeScript 6 (`overrides` dans `package.json`).
