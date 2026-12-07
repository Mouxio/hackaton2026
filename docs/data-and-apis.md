# Données et API

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

Nos propres API sont décrites dans [api.md](api.md). Cette page couvre les données et API **externes** que nos services consomment.

## Cadre du sujet

- Transdev ne fournit **ni accès à ses données internes ni jeu de données simulées**. L'app doit fonctionner avec des données conçues et embarquées par l'équipe, complétables par l'Open Data ([vision.md](vision.md#contraintes-du-sujet)).
- Les contenus critiques (fiches de sécurité O2, fiches techniques O3, contacts des sites) doivent être accessibles **sans réseau**.
- Aucune donnée personnelle réelle ([security-privacy.md](security-privacy.md)). Le Livret d'accueil et le Rapport RSE nomment des responsables et des formateurs : ne reprendre que des fonctions, des sites et des numéros de service.

## Sources de données

Toutes à l'état de piste tant que `❓ D-25` n'est pas tranchée. Les sources ci-dessous sont celles que liste le sujet (dossier PDF, section 4, et `04_Resources/` du dépôt). Le dépôt présente le Rapport RSE, le Rapport d'activité et le Plan général comme publics et en ligne ; le Livret d'accueil, le Règlement Intérieur et le manuel Mobi Me sont des documents internes remis pour le hackathon.

| Source                                                                                                                                       | Contenu                                                                                                                                                                                             | Format              | Utilisable pour                           |
| -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------------------------------------- |
| Contenus rédigés par l'équipe                                                                                                                | Fiches santé, sécurité, gestes métier, contacts des sites, actualités fictives                                                                                                                      | À définir, embarqué | O1, O2, O3, F1                            |
| Livret d'accueil (dépôt du sujet)                                                                                                            | 6 sites avec adresses (Grand Hameau, Toulouzan, Funiculaire, La Plage, La Station, La Boutique), standard, infirmerie, SST et défibrillateurs, assistance sociale, canaux de communication, lexique | PDF                 | Contacts des sites (hors ligne), F1       |
| Règlement Intérieur 2022 (dépôt du sujet)                                                                                                    | Art. 2 : ni téléphone à la main ni appareil sonore à l'oreille en conduite ; art. 8 : conduite à tenir en cas d'accident (PCC, secours, constat, déclaration)                                       | PDF                 | Fiches réflexes O2                        |
| Rapport RSE 2025-2026, Rapport d'activité LiA 2025 (dépôt du sujet)                                                                          | Dispositifs santé et prévention ; flotte : 152 bus (diesel, GNV, 1 électrique, articulés, midibus), 22 rames, 2 lignes de tramway, 21 lignes de bus                                                 | PDF                 | Fiches O1 et O3 par matériel              |
| Plan général LiA (sept. 2026), manuel Mobi Me (dépôt du sujet)                                                                               | Lignes, arrêts, terminus ; fonctions de l'outil conducteur existant                                                                                                                                 | PDF                 | Points de vigilance (O2), complémentarité |
| [transport.data.gouv.fr — réseau LiA](https://transport.data.gouv.fr/datasets/reseau-de-transport-en-commun-lia-gtfs-siri)                   | Lignes, arrêts, horaires théoriques et temps réel                                                                                                                                                   | GTFS, GTFS-RT, SIRI | Lignes et arrêts, points de vigilance     |
| [SIRI LiA](https://opendata.siri.transports-lia.fr/Documentation.html) et son [requêteur](https://opendata.siri.transports-lia.fr/index.php) | `GeneralMessage` (perturbations), `StopMonitoring`, `LinesDiscovery`, `StopPointsDiscovery` (coordonnées des arrêts), `CheckStatus` ; le requêteur teste les requêtes XML                           | SIRI (XML)          | Messages d'exploitation, arrêts           |
| [Open-Meteo](https://open-meteo.com/), [Météo-France Open Data](https://meteo.data.gouv.fr/)                                                 | Météo, vigilance du département 76                                                                                                                                                                  | JSON                | Hydratation, conseils météo (O1)          |
| [ARS Normandie (RSS)](https://normandie.ars.sante.fr/rss.xml)                                                                                | Alertes sanitaires régionales (canicule, grand froid)                                                                                                                                               | RSS                 | O1                                        |
| INRS (transport de voyageurs, horaires atypiques, TMS), Ameli, Sécurité routière (angles morts, visibilité)                                  | Références santé et prévention                                                                                                                                                                      | Pages web           | Matière des fiches et quiz (O1, O2, F2)   |
| Info Trafic LiA, réseaux sociaux LiA (Instagram, Facebook, websérie YouTube « Au cœur du réseau LiA »), LinkedIn Transdev Le Havre           | Actualités du réseau et de l'entreprise                                                                                                                                                             | Pages web           | Fil d'actualités (F1)                     |
| OpenStreetMap, Leaflet, Nominatim                                                                                                            | Cartes, géocodage                                                                                                                                                                                   | Tuiles, JSON        | Pas de carte au MVP (`✅ D-26`)           |

Licences, quotas et fraîcheur : à vérifier pour chaque source retenue.

## API externes

| API  | Usage | Authentification | Quota | Clé stockée où |
| ---- | ----- | ---------------- | ----- | -------------- |
| TODO |       |                  |       |                |

Les clés ne sont jamais committées : voir [security-privacy.md](security-privacy.md). Elles vivent dans les secrets du Worker du service qui les utilise.

## Accès aux API externes

- Le front n'appelle pas d'API externe directement : un service de `services/` le fait, avec ses clés en secret Worker, et expose un contrat à nous (`✅ D-10`). Plus de problème de CORS ni de clé exposée dans l'app.
- Stockage côté serveur : une base Cloudflare D1 par service, fichiers dans R2 (`✅ D-23`).
- Données nécessaires hors ligne : TODO (contenus embarqués dans l'app, précache, stockage local).

## Jeu de données de démo

TODO : données embarquées de secours pour la démo si les API tombent.
