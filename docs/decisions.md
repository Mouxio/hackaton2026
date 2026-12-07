# Registre des décisions

> Propriétaire : @R-luiz · Dernière revue : 2026-12-07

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
2. **Valider** : en point d'équipe, ou par une approbation de la PR par le porteur (@R-luiz) ou par deux membres. La ligne passe en `✅ Validée`, avec qui et quand.
3. **Changer d'avis** : ne jamais réécrire une ligne validée. Ajouter une nouvelle décision et passer l'ancienne en `♻️ Remplacée → D-xx`.
4. **Numéroter** : prendre le numéro suivant ; en cas de collision entre deux PR, la seconde renumérote.

Un agent IA peut proposer (🟡) ou noter une piste (💡), jamais valider (✅) ni imposer (🔒) de lui-même.

## Imposées

| ID   | Décision                                                                                                        | Source  | Date       |
| ---- | --------------------------------------------------------------------------------------------------------------- | ------- | ---------- |
| D-01 | Livrer une application mobile : APK Android installable + web app utilisable sur Android et iOS                 | @R-luiz | 2026-12-07 |
| D-02 | Dépôt GitHub privé `R-luiz/Hackathon-TransDev` ; aucun site public tiré du dépôt (pas de GitHub Pages)          | @R-luiz | 2026-12-07 |
| D-03 | Architecture **API-first** et **microservices**                                                                 | @R-luiz | 2026-12-07 |
| D-04 | Quatre personnes sur le dépôt, organisation pensée pour éviter les conflits                                     | @R-luiz | 2026-12-07 |
| D-05 | CI légère de POC : lint, types, tests unitaires, build, APK debug ; pas d'E2E ni de contrôle de formatage en CI | @R-luiz | 2026-12-07 |
| D-06 | Web app servie sur `hackathon.robinluiz.fr` (domaine personnel de Robin), compte Cloudflare de Robin            | @R-luiz | 2026-12-07 |

## Validées

| ID   | Décision                                                                                                                                                                                     | Référence                                                         | Validée par | Date       |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ----------- | ---------- |
| D-07 | Une base web, deux livrables : APK par Capacitor, iOS par la PWA (pas d'app iOS native)                                                                                                      | [ADR 0001](adr/0001-une-base-web-deux-livrables.md)               | @R-luiz     | 2026-12-07 |
| D-08 | Contrat de build du front : `npm run build -w @hackathon/web` produit un site statique dans `apps/web/dist/`, quel que soit le framework                                                     | [ADR 0001](adr/0001-une-base-web-deux-livrables.md)               | @R-luiz     | 2026-12-07 |
| D-09 | TypeScript partout, Vite pour le front, monorepo npm workspaces (`apps/`, `contracts/`, `gateway/`, `services/`)                                                                             | [stack.md](stack.md)                                              | @R-luiz     | 2026-12-07 |
| D-10 | Contrat d'abord : chaque service a un contrat OpenAPI 3.1 dans `contracts/`, relu avant tout code ; types TypeScript générés ; le gateway simule le contrat tant que le service n'existe pas | [ADR 0003](adr/0003-api-first-microservices.md), [api.md](api.md) | @R-luiz     | 2026-12-07 |
| D-11 | Un gateway (Worker `hackathon-transdev`) seul point d'entrée public : web app + `/api/<service>/*` ; chaque service est un Worker interne (service binding) ou une URL externe, tout langage | [ADR 0003](adr/0003-api-first-microservices.md)                   | @R-luiz     | 2026-12-07 |
| D-12 | Déploiement manuel `npm run deploy` depuis le poste de Robin ; aucun jeton Cloudflare dans GitHub                                                                                            | [deployment.md](deployment.md#déployer)                           | @R-luiz     | 2026-12-07 |
| D-13 | `main` protégée : PR obligatoire, squash merge seul, Conventional Commits, branches supprimées au merge                                                                                      | [CONTRIBUTING.md](../CONTRIBUTING.md)                             | @R-luiz     | 2026-12-07 |
| D-14 | Release par tag `vX.Y.Z` : APK + AAB signés, zip de la web app ; `versionCode = MAJOR*10000 + MINOR*100 + PATCH`                                                                             | [deployment.md](deployment.md#publier-une-version)                | @R-luiz     | 2026-12-07 |
| D-15 | Documentation et interface en français                                                                                                                                                       | —                                                                 | @R-luiz     | 2026-12-07 |
| D-16 | Formatage par Prettier au commit (hook), code rangé par fonctionnalité et par service, un propriétaire par zone                                                                              | [CONTRIBUTING.md](../CONTRIBUTING.md)                             | @R-luiz     | 2026-12-07 |

## Proposées

| ID   | Décision                                                                                                                                              | Référence                                       | Proposée par | Date       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------ | ---------- |
| D-17 | Conventions d'API : erreurs `{ "error": "code_snake_case", "message": "…" }`, JSON en camelCase, changement incompatible = nouvelle version du chemin | [api.md](api.md#conventions)                    | agent IA     | 2026-12-07 |
| D-18 | Services écrits par défaut en TypeScript sur Cloudflare Workers (`npm run new:service`) ; un autre langage passe par une URL externe                  | [ADR 0003](adr/0003-api-first-microservices.md) | agent IA     | 2026-12-07 |
| D-19 | Déploiement automatique, si besoin : Cloudflare Workers Builds (Cloudflare lit le dépôt, aucun jeton dans GitHub) plutôt qu'un jeton en secret GitHub | [deployment.md](deployment.md#déployer)         | agent IA     | 2026-12-07 |

## À décider

| ID   | Question                                | Pistes (💡)                                                                                       | Référence                                     |
| ---- | --------------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| D-20 | Sujet, problème, utilisateurs cibles    | Selon le sujet TransDev                                                                           | [vision.md](vision.md)                        |
| D-21 | Découpage en microservices              | Par domaine métier (lignes et horaires, trajets, alertes, comptes…) ; un propriétaire par service | [api.md](api.md)                              |
| D-22 | Framework UI                            | Vanilla TS, React, Vue, Svelte, Solid, Angular                                                    | [ADR 0002](adr/0002-choix-framework-front.md) |
| D-23 | Stockage des données                    | D1 (SQL), KV, R2 (fichiers), Durable Objects (temps réel), Supabase, données statiques            | [data-and-apis.md](data-and-apis.md)          |
| D-24 | Authentification et accès               | Aucune (démo publique), Cloudflare Access (équipe, jury), jetons signés par un service `auth`     | [security-privacy.md](security-privacy.md)    |
| D-25 | Sources de données de transport         | Données fournies par TransDev, transport.data.gouv.fr (GTFS, GTFS-RT, SIRI)                       | [data-and-apis.md](data-and-apis.md)          |
| D-26 | Cartographie                            | Leaflet, MapLibre GL, aucune                                                                      | [stack.md](stack.md)                          |
| D-27 | Bibliothèque de composants et de styles | Selon D-22                                                                                        | [stack.md](stack.md)                          |
| D-28 | Distribution Android au-delà de l'APK   | Play Store (AAB déjà produit), APK seul                                                           | [deployment.md](deployment.md)                |

## Écartées

| ID   | Option                                              | Motif                                                                                                           | Date       |
| ---- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------- |
| D-29 | GitHub Pages pour la web app                        | Le site serait public alors que le dépôt est privé                                                              | 2026-12-07 |
| D-30 | Applications natives séparées, React Native/Flutter | Double effort ou stack imposée, iOS exigerait l'App Store ([ADR 0001](adr/0001-une-base-web-deux-livrables.md)) | 2026-12-07 |
| D-31 | Jeton Cloudflare en secret GitHub                   | Utilisable par tout collaborateur ayant accès en écriture ; le compte héberge d'autres sites de Robin           | 2026-12-07 |
| D-32 | Tests E2E et contrôle de formatage en CI            | POC : CI courte (D-05) ; le formatage est fait par le hook de commit                                            | 2026-12-07 |
