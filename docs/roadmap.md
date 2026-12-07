# Roadmap

> Propriétaire : TODO · Dernière revue : 2026-12-07

## Jalons

| Date / heure | Jalon                   | Livrable                                                                                                                       |
| ------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| TODO         | Kick-off                | Sujet (`D-20`), découpage en services (`D-21`) et framework (`D-22`) validés ; premiers contrats en PR ; MVP découpé en issues |
| TODO         | Point mi-parcours       | Contrats MVP mergés, services déployés, MVP fonctionnel sur `main`, release `v0.x` installable                                 |
| TODO         | Gel des fonctionnalités | Plus que des correctifs ; répétition de la démo                                                                                |
| TODO         | Démo finale             | Release finale taguée, appareils de démo installés                                                                             |

## MVP

Les fonctionnalités `Must` de [features/](features/README.md). TODO : les lister ici une fois découpées.

## Backlog

Géré dans les issues GitHub (labels `type:*`, `area:*`, `priority:*`). Ce fichier ne garde que la vue d'ensemble.

## Risques

| Risque                                          | Probabilité | Impact | Parade                                                                    |
| ----------------------------------------------- | ----------- | ------ | ------------------------------------------------------------------------- |
| Données/API indisponibles le jour J             | TODO        | Élevé  | Jeu de données local embarqué en secours                                  |
| Réseau instable pendant la démo                 | Moyenne     | Élevé  | Mode hors ligne, APK préinstallé, vidéo de secours                        |
| Limites PWA iOS (notifications, stockage)       | TODO        | TODO   | Voir [architecture.md](architecture.md#contraintes-par-plateforme)        |
| Contrats instables, front et services divergent | Moyenne     | Moyen  | Contrat relu avant le code, types générés, simulation (`✅ D-10`)         |
| Décisions prises oralement puis oubliées        | Moyenne     | Moyen  | Registre [decisions.md](decisions.md) mis à jour en fin de point d'équipe |
