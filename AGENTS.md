# Instructions pour les agents IA

Projet : application mobile du Hackathon TransDev (APK Android + web app), architecture API-first et microservices. Monorepo npm : `apps/app` (front React Native / Expo), `contracts/` (OpenAPI), `gateway/` (Worker public), `services/<nom>/` (microservices).

## Périmètre Git et autorisations

- Travailler exclusivement dans `Mouxio/hackaton2026`, avec `frontend2` comme branche de référence.
- Créer toute branche de développement à partir de `frontend2` et cibler explicitement `frontend2` pour toute PR dans `Mouxio/hackaton2026`. Ne jamais partir de `main`.
- Ne jamais modifier le dépôt collectif `R-luiz/Hackathon-TransDev` ni y publier de branche ou de PR.
- Ne jamais effectuer de force push, y compris avec `--force-with-lease`, ni déclencher de déploiement.
- Toute modification du back-end, du gateway, des contrats API ou de la CI/CD exige une autorisation explicite.
- Les consignes de contribution et de déploiement héritées du dépôt collectif ne s'appliquent pas au flux Git de ce dépôt personnel.

## Au début de chaque session

1. Lire [HANDOFF.md](HANDOFF.md) : travail en cours et points à garder en tête.
2. Vérifier la racine du dépôt, les remotes, la branche active, le SHA de `HEAD` et l'état du répertoire de travail. Comparer la base de travail à `origin/frontend2` avant toute modification.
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
- Utiliser Conventional Commits et privilégier le squash merge après revue, lorsque la fusion est autorisée.
- Vérifier avant de rendre la main : `npm run lint && npm run typecheck && npm test`, `npm run build` si `apps/app/` change, et `npm run check:workers` si `gateway/` ou `services/` change.
- Ne jamais ajouter de jeton Cloudflare dans GitHub (`❌ D-31`).
- Ne jamais supprimer un secret Cloudflare ni lancer une migration de base distante sans l'accord explicite de Robin.

## En fin de session

Mettre à jour [HANDOFF.md](HANDOFF.md) lorsque le périmètre de la mission autorise sa modification :

- ne garder que **ce qui est en cours** et **ce qu'il faut garder en tête** ;
- supprimer tout ce qui est terminé : l'historique est dans git, les PR et le registre des décisions ;
- une décision prise ou proposée va dans [docs/decisions.md](docs/decisions.md), pas dans le handoff ;
- rester court : si une ligne ne servira pas à la prochaine session, la retirer.
