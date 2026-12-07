# Données et API

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

Nos propres API sont décrites dans [api.md](api.md). Cette page couvre les données et API **externes** que nos services consomment.

## Sources de données

Toutes à l'état de piste tant que `❓ D-25` n'est pas tranchée.

| Source                                                                                     | Contenu                  | Format        | Accès / licence                  | Fraîcheur | Utilisée par    |
| ------------------------------------------------------------------------------------------ | ------------------------ | ------------- | -------------------------------- | --------- | --------------- |
| TODO (ex. informations officielles fournies par Transdev)                                  | Annonces officielles     |               |                                  |           | `announcements` |
| TODO (ex. [transport.data.gouv.fr](https://transport.data.gouv.fr/) — GTFS, GTFS-RT, SIRI) | Lignes, arrêts, horaires | GTFS, GTFS-RT | Licence ouverte / ODbL selon jeu |           | `journeys`      |

## API externes

| API  | Usage | Authentification | Quota | Clé stockée où |
| ---- | ----- | ---------------- | ----- | -------------- |
| TODO |       |                  |       |                |

Les clés ne sont jamais committées : voir [security-privacy.md](security-privacy.md). Elles vivent dans les secrets du Worker du service qui les utilise.

## Accès aux API externes

- Le front n'appelle pas d'API externe directement : un service de `services/` le fait, avec ses clés en secret Worker, et expose un contrat à nous (`✅ D-10`). Plus de problème de CORS ni de clé exposée dans l'app.
- Stockage côté serveur : une base Cloudflare D1 par service, fichiers dans R2 (`✅ D-23`).
- Données nécessaires hors ligne : TODO (précache, IndexedDB).

## Jeu de données de démo

TODO : données locales de secours pour la démo si les API tombent.
