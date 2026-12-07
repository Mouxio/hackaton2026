# Roadmap

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Dates : planning du dossier du sujet ([vision.md](vision.md))

## Jalons

| Date / heure                  | Jalon                     | Livrable                                                                                                       |
| ----------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Lun. 7 déc.                   | Kick-off                  | Découpage en services (`D-21`) et framework (`D-22`) validés ; premiers contrats en PR ; MVP découpé en issues |
| Mar. 8, mer. 9, jeu. 10 16h45 | Checkpoints organisateurs | Questions/réponses ; démo interne de `main`                                                                    |
| Mer. 9 déc. (TODO : heure)    | Point mi-parcours         | Contrats MVP mergés, services déployés, MVP fonctionnel sur `main`, release `v0.x` installable                 |
| Jeu. 10 déc. (TODO : heure)   | Gel des fonctionnalités   | Plus que des correctifs ; répétition de la démo ; README complet                                               |
| **Ven. 11 déc. 08h30**        | **Gel des dépôts**        | Release finale taguée, README (présentation, lots traités, choix techniques, lancement), appareils installés   |
| Ven. 11 déc. 09h00–12h30      | Soutenances               | Pitch, démo en main du jury (hors ligne compris), dialogue ([pitch.md](pitch.md))                              |
| Ven. 11 déc. 14h30            | Résultats                 | Remise des prix au siège TDLH                                                                                  |

## Planning de la semaine

| Jour    | Matin                                                                              | Après-midi                                                                                                                   |
| ------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Lun. 7  | 09h–11h ouverture, équipes et sujet (42LH) ; 11h15 visite du dépôt Toulouzan (PDS) | Rencontres infirmière, prévention, BEP et Mobi Me ; visite du dépôt tramway (CMT) ; ateliers CAPA, STUP et simulateur (gare) |
| Mar. 8  | 09h30–12h30 travail (42LH)                                                         | 13h30–16h45 travail, tenues de vieillissement ; 16h45 checkpoint ; 17h–18h atelier accessibilité                             |
| Mer. 9  | 09h éveil musculaire ; 09h30–12h30 travail                                         | 13h30–16h45 travail ; 16h45 checkpoint ; 17h massage Amma                                                                    |
| Jeu. 10 | 09h éveil musculaire ; 09h30–12h30 travail                                         | 13h30–16h45 travail ; 16h45 checkpoint ; 17h réflexologie                                                                    |
| Ven. 11 | 08h30 gel des dépôts ; 09h–12h30 soutenances et délibération (42LH)                | 13h brunch, 14h30 résultats (siège TDLH, Grand Hameau)                                                                       |

## MVP

Au minimum les lots obligatoires O1 à O4 du sujet ([vision.md](vision.md#attendus-du-sujet)), avec leurs contenus critiques hors ligne. TODO : lister ici les fonctionnalités `Must` de [features/](features/README.md) une fois découpées.

## Backlog

Géré dans les issues GitHub (labels `type:*`, `area:*`, `priority:*`). Ce fichier ne garde que la vue d'ensemble.

## Risques

| Risque                                          | Probabilité | Impact | Parade                                                                              |
| ----------------------------------------------- | ----------- | ------ | ----------------------------------------------------------------------------------- |
| Aucune donnée fournie par Transdev              | Certaine    | Élevé  | Contenus rédigés et embarqués par l'équipe, complétés par l'Open Data               |
| Réseau instable pendant la démo                 | Moyenne     | Élevé  | Contenus critiques embarqués (exigés hors ligne), APK préinstallé, vidéo de secours |
| Lots O1 à O4 incomplets au gel du vendredi      | Moyenne     | Élevé  | Couvrir chaque lot obligatoire avant les lots facultatifs                           |
| Limites PWA iOS (notifications, stockage)       | TODO        | TODO   | Voir [architecture.md](architecture.md#contraintes-par-plateforme)                  |
| Contrats instables, front et services divergent | Moyenne     | Moyen  | Contrat relu avant le code, types générés, simulation (`✅ D-10`)                   |
| Décisions prises oralement puis oubliées        | Moyenne     | Moyen  | Registre [decisions.md](decisions.md) mis à jour en fin de point d'équipe           |
