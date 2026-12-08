# Handoff

> Ne contient que le travail **en cours** et ce qu'il faut **garder en tête**. Tout ce qui est terminé est supprimé (historique : git et PR ; décisions : [docs/decisions.md](docs/decisions.md)). Règles : [AGENTS.md](AGENTS.md#en-fin-de-session).
>
> Dernière mise à jour : 2026-12-08

## En cours

- Migration Expo (#41, Maxime) : Accueil, Prévention, Signaler et Suivi portés dans `apps/app`, données simulées en mémoire. Recette sur appareil Android et validation des contenus O1 avec les services compétents à faire. Voir [prise en main du front](docs/front-end-expo.md) pour les simulations de remontées et de votes et les futurs raccordements.
- Signalements : démo locale avec nature, catégorie, confidentialité et brouillons séparés. Le contrat, l’affectation aux services et les garanties d’accès anonyme restent à valider. Voir [raccordement des signalements](docs/report-integration.md).
- Nouvel accueil Expo sur le dépôt personnel : le fil « Toutes les actualités » et les trois actualités de l’accueil utilisent le même fournisseur local CRUD. Il reste à définir les permissions, le contrat et le raccordement des publications avec l’équipe. Voir [prise en main du front](docs/front-end-expo.md).
- Assistant (`✅ D-42`, `✅ D-43`) : service en ligne, déployé par Workers Builds à chaque merge sur `main`. Le bouton Assistant de l’en-tête commun ouvre un panneau provisoire. Front à faire : écran de chat, boutons des liens `links`, `nativeID` des éléments de `contracts/app-map.ts`, et bandeau PCC fixe. La route `/infirmiere` ouvre déjà l’aperçu désactivé de Prévention. Recherche de posts quand `posts` aura son contrat.
- Messagerie infirmière : aperçu intégré à Prévention, modes et saisie sans service actif. Le contrat, les droits et les garanties de confidentialité restent à valider avec l’équipe. Voir [raccordement infirmier](docs/nurse-integration.md).
- Prototype isolé sur `prototype/c3-votes` (Victor-Le-Roux, sans PR) : carte C3 et votes locaux sur des tronçons, à montrer à l'équipe ; l'intégrer demande une nouvelle décision qui remplace « pas de carte au MVP » (`✅ D-26`).
- @Victor-Le-Roux, @Mouxio et @Cyl-at-42 ont accès au dépôt (écriture). À faire : leur attribuer rôles et zones dans `docs/team.md` (pas dans `.github/CODEOWNERS`, voir `✅ D-37`).
- Sujet officiel reçu le 2026-12-07 (dépôt zip : dossier PDF, livrets internes, manuel Mobi Me, logos ; synthèse dans `docs/vision.md`). À trancher avec Robin avant toute fonctionnalité (consigne : cadrage et infrastructure seulement) : alignement de `✅ D-20` et `🟡 D-21` sur les lots obligatoires O1 à O4 (O1 et O3 non couverts), recoupement de `announcements` et `polls` avec Mobi Me (messages, actualités, sondages), contenus critiques hors ligne sans serveur, sens de `incidents` et `journeys` (pas de remplacement du PCC, pas de suivi de position), notifications, police Verdana absente d'Android, accès du jury au dépôt privé (`🔒 D-02`).
- À trancher avec l'équipe : composants et styles `❓ D-27` (charte : angles droits, Verdana) ; sources de données `❓ D-25` (Transdev ne fournit aucune donnée).
- Gel des dépôts vendredi 11 décembre à 08h30 : README avec lots traités avant cette heure.
- `docs/guide-debutant.md` (PR #31) : le clone est en SSH, comme `CONTRIBUTING.md` ; proposer l'URL HTTPS ou `gh repo clone` pour les débutants sans clé SSH.
- `✅ D-35` : Cloudflare Containers exige le plan Workers Paid (5 $/mois) ; vérifier le plan du compte avant le premier service hors TypeScript, sinon Fly.io.
- Release React Native jamais exécutée : au prochain tag, vérifier dans le log que le certificat est `CN=Hackathon TransDev` (pas la clé debug) et installer l'APK par-dessus la v0.1.0 sur un téléphone.
- Thème sombre perdu à la migration React Native : à refaire avec la charte Transdev (`docs/design.md`).
- APK sans reanimated, worklets ni gesture-handler (PR #33) jamais installé sur un téléphone : installer `app-test-apk` du dernier run CI de `main` et ouvrir l'app (navigation, appel `hello`) ; s'il plante au démarrage, retirer le module fautif de `apps/app/react-native.config.js`.
- Gain de ccache non mesuré : comparer la durée de l'étape « Build APK » du prochain run APK (cache rempli le 2026-12-07) aux ~8 min du premier.

## À garder en tête

- La keystore de release Android est seulement sur le poste de Robin (`C:/Users/luizr/.android-keystores/`) : la sauvegarder (gestionnaire de mots de passe). La perdre empêche toute mise à jour de l'APK installé.
- Le compte Cloudflare héberge d'autres sites de Robin. Le jeton de Workers Builds peut modifier tous ses Workers : merge sur `main` seulement avec l'approbation de Robin (`✅ D-37`), aucun build des autres branches, aucun jeton Cloudflare dans GitHub.
- Un nouveau service doit être déployé avant le gateway (`npm run deploy` le fait dans cet ordre ; avec Workers Builds, relancer le build du gateway) : un service binding vers un Worker absent fait échouer le déploiement du gateway.
- Toujours appeler l'API via `serviceClient` (`apps/app/src/shared/runtime.ts`) : URL absolue dans l'APK, relative dans la version web.
- Vitest ne charge pas React Native : garder la logique testée dans des modules sans import de `react-native`.
- L'APK de test de la CI (~10 min, arm64 seul, sans R8) n'est construit en PR que si le natif peut changer (`package.json`, lockfile, `app.config.ts`, `plugins/`, `assets/`, `react-native.config.js`) : en ajouter le chemin dans le job `changes` de `ci.yml` si un autre fichier touche au natif. `react-native.config.js` exclut de l'autolinking reanimated, worklets et gesture-handler (absents du bundle) : les retirer de la liste avant d'en importer un.
- Fichiers générés absents après un clone : ils apparaissent au premier `npm run gen` (lancé par `typecheck`, `test`, `build`, `dev:api`, `deploy`).
- `openapi-typescript` déclare TypeScript 5 en dépendance : le dépôt force TypeScript 6 (`overrides` dans `package.json`). TypeScript 7 ignoré par Dependabot (PR #2 fermée) : typescript-eslint n'accepte que TypeScript < 6.1.0.
