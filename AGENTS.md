# Instructions pour les agents IA

Projet : application mobile du Hackathon TransDev (APK Android + web app), architecture API-first et microservices. Monorepo npm : `apps/app` (front React Native / Expo), `contracts/` (OpenAPI), `gateway/` (Worker public), `services/<nom>/` (microservices).

## Au début de chaque session

1. Lire [HANDOFF.md](HANDOFF.md) : travail en cours et points à garder en tête.
2. `git fetch` et comparer avec `origin/main` avant de modifier ou de déployer.
3. Pour toute question de choix (stack, architecture, données, accès), lire [docs/decisions.md](docs/decisions.md).

## Décisions

- Seuls `🔒 Imposée` et `✅ Validée` font foi. `🟡`, `❓`, `💡` ne sont pas des faits : ne rien présenter ni construire comme acquis sur cette base sans le dire.
- Un agent peut ajouter une décision `🟡 Proposée` (auteur : « agent IA ») ou une piste `💡`, jamais valider, imposer, ni réécrire une ligne validée. Il signale les choix qu'il a dû faire.
- Une décision structurante a aussi son ADR (`docs/adr/`).

## Règles du dépôt

- Documentation et interface en français ; code et identifiants en anglais.
- API-first : le contrat `contracts/<nom>.openapi.yaml` change avant ou avec le code, jamais après ([docs/api.md](docs/api.md)). Nouveau service : `npm run new:service -- <nom>`.
- Ne jamais versionner les fichiers générés (`npm run gen`) ni le projet Android `apps/app/android/` (généré par `expo prebuild` : réglages natifs dans `app.config.ts` ou un config plugin).
- Front : `npx expo install <paquet>` dans `apps/app` (versions compatibles avec le SDK Expo) ; documentation versionnée d'Expo : https://docs.expo.dev/llms.txt.
- `main` protégée : branche, PR (`gh pr create --fill`), squash merge après approbation de Robin (`✅ D-37`). Conventional Commits. Ne jamais ajouter d'autre personne dans `.github/CODEOWNERS`.
- Vérifier avant de rendre la main : `npm run lint && npm run typecheck && npm test`, `npm run build` si `apps/app/` change, et `npm run check:workers` si `gateway/` ou `services/` change.
- Déploiement : automatique au merge sur `main` (Workers Builds, `✅ D-19`). `npm run deploy` manuel seulement à la demande de Robin, avec son compte Cloudflare. Ne jamais ajouter de jeton Cloudflare dans GitHub (`❌ D-31`).
- Ne jamais supprimer un secret Cloudflare ni lancer une migration de base distante sans l'accord explicite de Robin.

## En fin de session

Mettre à jour [HANDOFF.md](HANDOFF.md) :

- ne garder que **ce qui est en cours** et **ce qu'il faut garder en tête** ;
- supprimer tout ce qui est terminé : l'historique est dans git, les PR et le registre des décisions ;
- une décision prise ou proposée va dans [docs/decisions.md](docs/decisions.md), pas dans le handoff ;
- rester court : si une ligne ne servira pas à la prochaine session, la retirer.
