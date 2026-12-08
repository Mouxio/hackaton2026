# Registre des décisions

> Propriétaire : @R-luiz · Dernière revue : 2026-12-08

Ce registre dit **ce qui fait foi** dans le projet. Toute information de la documentation qui engage un choix renvoie à une ligne d'ici (`D-xx`). Une information sans référence n'engage rien.

## Statuts

| Statut       | Sens                                                                 | Peut-on construire dessus ?                   |
| ------------ | -------------------------------------------------------------------- | --------------------------------------------- |
| 🔒 Imposée   | Contrainte venue de l'extérieur de l'équipe (porteur, jury, infra)   | Oui. Non négociable dans l'équipe             |
| ✅ Validée   | Décidée et validée (voir « Valider une décision »)                   | Oui. La changer demande une nouvelle décision |
| 🟡 Proposée  | Option recommandée, rédigée, en attente de validation                | Avec prudence : prévoir qu'elle change        |
| ❓ À décider | Question identifiée, aucune option retenue ; les pistes sont listées | Non                                           |
| 💡 Piste     | Idée ou option possible                                              | Non : rien ne doit en dépendre                |
| ❌ Écartée   | Étudiée puis rejetée ; le motif est noté pour ne pas y revenir       | Non                                           |
| ♻️ Remplacée | Remplacée par une décision plus récente (`→ D-xx`)                   | Non : suivre la nouvelle                      |

**Déterminant** = 🔒 ou ✅. Tout le reste est révisable.

Dans les autres pages, marquer un choix par son statut et son identifiant, par exemple `✅ D-07` ou `💡 piste`. Une section « Pistes » ou « Questions ouvertes » n'engage rien.

## Valider une décision

1. **Proposer** : ajouter ou modifier la ligne en `🟡 Proposée` dans une PR avec le label `decision`, en expliquant le choix et les options. Une décision structurante (architecture, stack, données) a aussi son [ADR](adr/README.md).
2. **Valider** : en point d'équipe, ou par une approbation de la PR par le porteur (@R-luiz), seule approbation qui permet le merge (`✅ D-37`). La ligne passe en `✅ Validée`, avec qui et quand.
3. **Changer d'avis** : ne jamais réécrire une ligne validée. Ajouter une nouvelle décision et passer l'ancienne en `♻️ Remplacée → D-xx`.
4. **Numéroter** : prendre le numéro suivant ; en cas de collision entre deux PR, la seconde renumérote.

Un agent IA peut proposer (🟡) ou noter une piste (💡), jamais valider (✅) ni imposer (🔒) de lui-même.

## Imposées

| ID   | Décision                                                                                                                                                                                             | Source  | Date       |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- |
| D-01 | Livrer une application mobile : APK Android installable + web app utilisable sur Android et iOS                                                                                                      | @R-luiz | 2026-12-07 |
| D-02 | Dépôt GitHub privé `R-luiz/Hackathon-TransDev` ; aucun site public tiré du dépôt (pas de GitHub Pages)                                                                                               | @R-luiz | 2026-12-07 |
| D-03 | Architecture **API-first** et **microservices**                                                                                                                                                      | @R-luiz | 2026-12-07 |
| D-04 | Quatre personnes sur le dépôt, organisation pensée pour éviter les conflits                                                                                                                          | @R-luiz | 2026-12-07 |
| D-06 | Web app servie sur `hackathon.robinluiz.fr` (domaine personnel de Robin), compte Cloudflare de Robin                                                                                                 | @R-luiz | 2026-12-07 |
| D-40 | CI légère de POC : lint, types, tests unitaires, build, APK de test (build release signé avec la clé debug, installable sans serveur de développement) ; pas d'E2E ni de contrôle de formatage en CI | @R-luiz | 2026-12-07 |

## Validées

Toutes ont été confirmées par Robin le 2026-12-07 : questionnaire de cadrage, puis D-22 en discussion, puis D-08, D-23, D-26, D-28, D-34 à D-36, D-39 et D-41 par QCM. D-42 a été validée en discussion le 2026-12-08.

| ID   | Décision                                                                                                                                                                                                                                                                              | Référence                                                                                               | Validée par | Date       |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------- | ---------- |
| D-08 | Contrat de build du front : `npm run build -w @hackathon/app` produit la version web statique dans `apps/app/dist/` (export Expo + service worker), servie par le gateway                                                                                                             | [ADR 0002](adr/0002-choix-framework-front.md)                                                           | @R-luiz     | 2026-12-07 |
| D-10 | Contrat d'abord : chaque service a un contrat OpenAPI 3.1 dans `contracts/`, relu avant tout code ; le gateway simule le contrat tant que le service n'existe pas                                                                                                                     | [ADR 0003](adr/0003-api-first-microservices.md), [api.md](api.md)                                       | @R-luiz     | 2026-12-07 |
| D-11 | Un gateway (Worker `hackathon-transdev`) seul point d'entrée public : web app + `/api/<service>/*` ; chaque service est un Worker interne (service binding) ou une URL externe                                                                                                        | [ADR 0003](adr/0003-api-first-microservices.md)                                                         | @R-luiz     | 2026-12-07 |
| D-13 | `main` protégée : PR obligatoire, squash merge seul, Conventional Commits, branches supprimées au merge                                                                                                                                                                               | [CONTRIBUTING.md](../CONTRIBUTING.md)                                                                   | @R-luiz     | 2026-12-07 |
| D-14 | Release par tag `vX.Y.Z` : APK + AAB signés, zip de la web app, publiés sur GitHub ; `versionCode = MAJOR*10000 + MINOR*100 + PATCH`                                                                                                                                                  | [deployment.md](deployment.md#publier-une-version)                                                      | @R-luiz     | 2026-12-07 |
| D-15 | Documentation et interface en français ; code et identifiants en anglais                                                                                                                                                                                                              | [api.md](api.md#conventions)                                                                            | @R-luiz     | 2026-12-07 |
| D-16 | Code rangé par fonctionnalité (front) et par service (back), un propriétaire par zone, formatage par Prettier au commit (hook)                                                                                                                                                        | [CONTRIBUTING.md](../CONTRIBUTING.md)                                                                   | @R-luiz     | 2026-12-07 |
| D-17 | Conventions d'API : erreurs `{ "error": "code_snake_case", "message": "…" }`, JSON en camelCase, changement incompatible = nouvelle version du chemin                                                                                                                                 | [api.md](api.md#conventions)                                                                            | @R-luiz     | 2026-12-07 |
| D-19 | Déploiement automatique à chaque merge sur `main` par Cloudflare Workers Builds (Cloudflare lit le dépôt, un projet par Worker) ; aucun jeton Cloudflare dans GitHub                                                                                                                  | [deployment.md](deployment.md#déployer)                                                                 | @R-luiz     | 2026-12-07 |
| D-20 | Sujet : application de partage d'information entre conducteurs et autres employés Transdev, avec mise en avant des informations ; but : améliorer la santé, la sécurité et le bien-être des professionnels de Transdev                                                                | [vision.md](vision.md)                                                                                  | @R-luiz     | 2026-12-07 |
| D-22 | Framework UI : React Native (Expo), un seul code pour l'APK Android et la version web (react-native-web) ; validée en discussion (« oui on part sur react native »)                                                                                                                   | [ADR 0002](adr/0002-choix-framework-front.md)                                                           | @R-luiz     | 2026-12-07 |
| D-23 | Stockage : Cloudflare D1 (SQL), une base par service (seul le service lit et écrit la sienne) ; R2 pour les fichiers                                                                                                                                                                  | [data-and-apis.md](data-and-apis.md)                                                                    | @R-luiz     | 2026-12-07 |
| D-24 | App et API publiques, sans compte (démo ouverte) ; voir D-36 pour les votes                                                                                                                                                                                                           | [security-privacy.md](security-privacy.md)                                                              | @R-luiz     | 2026-12-07 |
| D-26 | Cartographie : pas de carte pour le MVP, parcours affiché en liste d'arrêts                                                                                                                                                                                                           | [stack.md](stack.md)                                                                                    | @R-luiz     | 2026-12-07 |
| D-28 | Distribution Android : APK seul, publié dans les releases GitHub ; pas de Play Store                                                                                                                                                                                                  | [deployment.md](deployment.md)                                                                          | @R-luiz     | 2026-12-07 |
| D-33 | Langage libre par service : chaque service respecte son contrat OpenAPI ; TypeScript sur Workers reste le modèle fourni (`npm run new:service`), un autre langage est appelé par URL externe                                                                                          | [ADR 0003](adr/0003-api-first-microservices.md)                                                         | @R-luiz     | 2026-12-07 |
| D-34 | TypeScript et React Native (Expo, `✅ D-22`) pour le front, TypeScript pour le gateway ; monorepo npm workspaces (`apps/`, `contracts/`, `gateway/`, `services/`) (laissée sans réponse au questionnaire)                                                                             | [stack.md](stack.md)                                                                                    | @R-luiz     | 2026-12-07 |
| D-35 | Hébergement d'un service hors TypeScript : Cloudflare Containers s'il est utilisable sans payer, sinon Fly.io                                                                                                                                                                         | [deployment.md](deployment.md)                                                                          | @R-luiz     | 2026-12-07 |
| D-36 | Votes et sondages sans compte : aucune limite, le risque de votes multiples est accepté pour la démo                                                                                                                                                                                  | [security-privacy.md](security-privacy.md)                                                              | @R-luiz     | 2026-12-07 |
| D-37 | Tout merge sur `main` exige l'approbation de Robin (seul code owner, approbation après le dernier push) ; Robin seul contourne la règle. Raison : le build Workers Builds de `main` (D-19) s'exécute avec un jeton qui peut modifier tous les Workers du compte                       | [deployment.md](deployment.md#déployer), [CONTRIBUTING.md](../CONTRIBUTING.md)                          | @R-luiz     | 2026-12-07 |
| D-38 | Noms de services et chemins d'API en anglais (`announcements`, `posts`, `polls`, `incidents`, `journeys`)                                                                                                                                                                             | [api.md](api.md#conventions)                                                                            | @R-luiz     | 2026-12-07 |
| D-39 | Une base React Native (Expo), deux livrables : APK Android généré en CI par Expo prebuild + Gradle (sans service EAS), iOS et navigateurs par la version web (react-native-web) installable en PWA et servie par le gateway ; pas d'app iOS native ni d'App Store                     | [ADR 0002](adr/0002-choix-framework-front.md), [architecture.md](architecture.md)                       | @R-luiz     | 2026-12-07 |
| D-41 | Services en TypeScript sur Workers par défaut ; Python (FastAPI) seulement pour un service qui a besoin de son écosystème (traitement de données), hébergé selon D-35                                                                                                                 | [ADR 0003](adr/0003-api-first-microservices.md)                                                         | @R-luiz     | 2026-12-07 |
| D-42 | Chatbot du POC : Nemotron 3 Ultra gratuit (`nvidia/nemotron-3-ultra-550b-a55b:free`) via OpenRouter, appelé par un service derrière le gateway ; secours par NVIDIA build (même modèle, quota indépendant). Conditions d'essai NVIDIA (pas de production) acceptées pour le hackathon | [ADR 0004](adr/0004-chatbot-nemotron-openrouter.md), [security-privacy.md](security-privacy.md#chatbot) | @R-luiz     | 2026-12-08 |

## Proposées

| ID   | Décision                                                                                                                                                                                                                                                                            | Référence        | Proposée par | Date       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ------------ | ---------- |
| D-21 | Découpage en services, d'après la liste de Robin : `announcements` (informations officielles), `posts` (partage par catégorie, votes façon Reddit pour la mise en avant), `polls` (sondages), `incidents` (compteur d'incidents), `journeys` (parcours retracé station par station) | [api.md](api.md) | agent IA     | 2026-12-07 |

## À décider

| ID   | Question                                | Pistes (💡)                                                                                                                                                                                            | Référence                            |
| ---- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| D-25 | Sources de données                      | Transdev ne fournit aucune donnée (dossier du sujet) : contenus rédigés et embarqués par l'équipe ; Open Data listé par le sujet : GTFS et SIRI LiA, Open-Meteo, Météo-France, ARS Normandie           | [data-and-apis.md](data-and-apis.md) |
| D-27 | Bibliothèque de composants et de styles | `StyleSheet` de React Native (actuel), React Native Paper, Tamagui, NativeWind (Tailwind) ; compatibles react-native-web ; la charte Transdev impose angles droits et Verdana ([design.md](design.md)) | [stack.md](stack.md)                 |

## Remplacées

| ID   | Ancienne décision                                                                                               | Remplacée par                                                            | Date       |
| ---- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- |
| D-05 | CI légère de POC : lint, types, tests unitaires, build, APK debug ; pas d'E2E ni de contrôle de formatage en CI | D-40 (APK de test au lieu d'APK debug, depuis React Native)              | 2026-12-07 |
| D-07 | Une base web, deux livrables : APK par Capacitor, iOS par la PWA (pas d'app iOS native, pas d'App Store)        | D-22 (React Native), D-39 (livrables)                                    | 2026-12-07 |
| D-09 | TypeScript partout (front, gateway, services), Vite, monorepo npm workspaces                                    | D-33 (services), D-34 (front, gateway, monorepo)                         | 2026-12-07 |
| D-12 | Déploiement manuel `npm run deploy` depuis le poste de Robin                                                    | D-19                                                                     | 2026-12-07 |
| D-18 | Services en TypeScript sur Workers par défaut, autre langage par URL externe                                    | D-33                                                                     | 2026-12-07 |
| D-30 | Écartée : applications natives séparées, React Native/Flutter                                                   | D-22 : une seule base React Native pour Android et le web, pas deux apps | 2026-12-07 |

## Écartées

| ID   | Option                                   | Motif                                                                                                 | Date       |
| ---- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------- |
| D-29 | GitHub Pages pour la web app             | Le site serait public alors que le dépôt est privé                                                    | 2026-12-07 |
| D-31 | Jeton Cloudflare en secret GitHub        | Utilisable par tout collaborateur ayant accès en écriture ; le compte héberge d'autres sites de Robin | 2026-12-07 |
| D-32 | Tests E2E et contrôle de formatage en CI | POC : CI courte (D-05) ; le formatage est fait par le hook de commit                                  | 2026-12-07 |
