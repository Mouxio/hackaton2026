# 0003 — API-first et microservices

- Statut : ✅ Validée ([D-10, D-11](../decisions.md#validées))
- Date : 2026-12-07
- Décideurs : @R-luiz

## Contexte

Le porteur impose une approche API-first et microservices ([D-03](../decisions.md#imposées)). Quatre personnes doivent avancer en parallèle sans se marcher dessus, le front et le back n'ont pas le même rythme, et ni le sujet ni le découpage des services ne sont connus. L'hébergement est sur `hackathon.robinluiz.fr`, compte Cloudflare de Robin ([D-06](../decisions.md#imposées)).

## Options

1. **Code d'abord** (routes écrites dans le code, documentation générée ensuite) — rapide pour une personne ; le front attend le back, et le contrat change sans relecture.
2. **Un back-end unique** — simple ; contraire à D-03, et tout le monde modifie le même code.
3. **Contrat d'abord + gateway + services indépendants** — le contrat OpenAPI est écrit et relu avant le code ; le front code contre des réponses simulées ; chaque service se déploie seul.

## Décision

Option 3.

- **Contrats** : `contracts/<service>.openapi.yaml` (OpenAPI 3.1) est la source de vérité, lintée en CI (Redocly). `npm run gen` en tire les types TypeScript utilisés par le front et par le service : un écart au contrat casse le typecheck.
- **Gateway** : le Worker `hackathon-transdev` est le seul point d'entrée public. Il sert la web app, `/api/health`, la documentation `/api/docs`, et transmet `/api/<service>/<chemin>` au service en `/<chemin>`. CORS (APK), identifiant de requête : à un seul endroit.
- **Services** : un dossier `services/<nom>/` par service, avec `service.json` qui dit où il tourne :
  - `{"worker": "hackathon-<nom>"}` : Worker Cloudflare du dossier, joignable seulement par le gateway (service binding, pas d'URL publique) ;
  - `{"url": "https://…"}` : service hébergé ailleurs, dans n'importe quel langage.
  - Contrat sans service : le gateway répond avec les exemples du contrat (en-tête `X-Mock: contract`).
- **Pas de fichier partagé à modifier** pour ajouter un service : la table de routage et la configuration du gateway sont générées depuis `contracts/` et `services/*/service.json`.

## Conséquences

- Une fonctionnalité commence par une PR de contrat, relue par le producteur et au moins un consommateur ([api.md](../api.md#flux)).
- Chaque service a son propriétaire, ses tests et son déploiement ; un service peut changer d'hébergement sans toucher au front.
- Coût : un saut réseau de plus par appel (interne à Cloudflare pour les Workers), et des fichiers générés à régénérer (`npm run gen`, lancé par les scripts qui en ont besoin).
- Langage libre par service ([D-33](../decisions.md#validées)) : le contrat OpenAPI est le seul point commun ; un service hors TypeScript est appelé par URL externe, hébergement selon [D-35](../decisions.md#validées), TypeScript par défaut ([D-41](../decisions.md#validées)).
- App et API publiques, sans compte ([D-24](../decisions.md#validées)).
- Découpage proposé ([D-21](../decisions.md#proposées)) ; stockage : une base D1 par service ([D-23](../decisions.md#validées)).
