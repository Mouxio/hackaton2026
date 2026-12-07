# Données et API

> Propriétaire : TODO · Dernière revue : TODO

## Sources de données

| Source                                                                                     | Contenu                          | Format        | Accès / licence                  | Fraîcheur | Utilisée par |
| ------------------------------------------------------------------------------------------ | -------------------------------- | ------------- | -------------------------------- | --------- | ------------ |
| TODO (ex. données fournies par TransDev)                                                   |                                  |               |                                  |           |              |
| TODO (ex. [transport.data.gouv.fr](https://transport.data.gouv.fr/) — GTFS, GTFS-RT, SIRI) | Horaires théoriques / temps réel | GTFS, GTFS-RT | Licence ouverte / ODbL selon jeu |           |              |

## API externes

| API  | Usage | Authentification | Quota | Clé stockée où |
| ---- | ----- | ---------------- | ----- | -------------- |
| TODO |       |                  |       |                |

Les clés ne sont jamais committées : voir [security-privacy.md](security-privacy.md). Une clé utilisée côté client (dans le JS de l'app) est publique par nature : la restreindre par domaine / application.

## CORS et hors ligne

- Une API sans en-têtes CORS ne peut pas être appelée depuis la PWA : prévoir un proxy.
- Données nécessaires hors ligne : TODO (précache, IndexedDB).

## Jeu de données de démo

TODO : données locales de secours pour la démo si les API tombent.
