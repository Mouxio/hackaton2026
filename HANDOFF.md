# Handoff

> Ne contient que le travail **en cours** et ce qu'il faut **garder en tête**. Tout ce qui est terminé est supprimé (historique : git et PR ; décisions : [docs/decisions.md](docs/decisions.md)). Règles : [AGENTS.md](AGENTS.md#en-fin-de-session).
>
> Dernière mise à jour : 2026-12-07

## En cours

- @Victor-Le-Roux a accès au dépôt ; @Mouxio et @Cyl-at-42 sont invités (écriture), invitations à accepter. Ensuite : attribuer les zones dans `docs/team.md` (pas dans `.github/CODEOWNERS`, voir `✅ D-37`).
- Sujet officiel reçu le 2026-12-07 (dépôt zip : dossier PDF, livrets internes, manuel Mobi Me, logos ; synthèse dans `docs/vision.md`). À trancher avec Robin avant toute fonctionnalité (consigne : cadrage et infrastructure seulement) : alignement de `✅ D-20` et `🟡 D-21` sur les lots obligatoires O1 à O4 (O1 et O3 non couverts), recoupement de `announcements` et `polls` avec Mobi Me (messages, actualités, sondages), contenus critiques hors ligne sans serveur, sens de `incidents` et `journeys` (pas de remplacement du PCC, pas de suivi de position), notifications, police Verdana absente d'Android, accès du jury au dépôt privé (`🔒 D-02`).
- À trancher avec l'équipe : composants et styles `❓ D-27` (charte : angles droits, Verdana) ; sources de données `❓ D-25` (Transdev ne fournit aucune donnée).
- Gel des dépôts vendredi 11 décembre à 08h30 : README avec lots traités avant cette heure.
- PR #30 (logos officiels, icône, en-tête rouge) : job Web vert, job APK en cours au 2026-12-07 ; merger (`--admin`) quand la CI est verte. Avant ou après : réduire le symbole de l'icône adaptative Android de 50 % à ~46 % (demi-diagonale 0,32 > zone sûre 0,306 : pointes rognées sur lanceur rond) et corriger la phrase « dans la zone sûre » de `docs/design.md`.
- `docs/guide-debutant.md` (PR #31) : le clone est en SSH, comme `CONTRIBUTING.md` ; proposer l'URL HTTPS ou `gh repo clone` pour les débutants sans clé SSH.
- `✅ D-35` : Cloudflare Containers exige le plan Workers Paid (5 $/mois) ; vérifier le plan du compte avant le premier service hors TypeScript, sinon Fly.io.
- Release React Native jamais exécutée : au prochain tag, vérifier dans le log que le certificat est `CN=Hackathon TransDev` (pas la clé debug) et installer l'APK par-dessus la v0.1.0 sur un téléphone.
- Thème sombre perdu à la migration React Native : à refaire avec la charte Transdev (`docs/design.md`).
- PR Dependabot ouvertes : #2 (TypeScript 7, majeure : vérifier d'abord la compatibilité d'openapi-typescript, qui déclare TypeScript 5).

## À garder en tête

- La keystore de release Android est seulement sur le poste de Robin (`C:/Users/luizr/.android-keystores/`) : la sauvegarder (gestionnaire de mots de passe). La perdre empêche toute mise à jour de l'APK installé.
- Le compte Cloudflare héberge d'autres sites de Robin. Le jeton de Workers Builds peut modifier tous ses Workers : merge sur `main` seulement avec l'approbation de Robin (`✅ D-37`), aucun build des autres branches, aucun jeton Cloudflare dans GitHub.
- Un nouveau service doit être déployé avant le gateway (`npm run deploy` le fait dans cet ordre ; avec Workers Builds, relancer le build du gateway) : un service binding vers un Worker absent fait échouer le déploiement du gateway.
- Toujours appeler l'API via `serviceClient` (`apps/app/src/shared/runtime.ts`) : URL absolue dans l'APK, relative dans la version web.
- Vitest ne charge pas React Native : garder la logique testée dans des modules sans import de `react-native`.
- Le build APK de la CI compile du code natif (~20 min) : l'APK de test ne contient que l'architecture arm64.
- Fichiers générés absents après un clone : ils apparaissent au premier `npm run gen` (lancé par `typecheck`, `test`, `build`, `dev:api`, `deploy`).
- `openapi-typescript` déclare TypeScript 5 en dépendance : le dépôt force TypeScript 6 (`overrides` dans `package.json`).
