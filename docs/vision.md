# Vision

> Propriétaire : @R-luiz · Dernière revue : 2026-12-07 · Source : dépôt du sujet remis le 7 décembre 2026 (dossier PDF, cahier des charges, consignes, charte et logos, livrets internes, manuel Mobi Me), non versionné ici · Sujet de l'équipe : `✅ D-20`

## Contexte

Le Hackathon Innovation & Sécurité est organisé par Transdev Le Havre (TDLH, exploitant du réseau LiA) et l'École 42 Le Havre, du lundi 7 au vendredi 11 décembre 2026. Le planning est dans [roadmap.md](roadmap.md#planning-de-la-semaine).

- **Thème** : application santé et sécurité au travail.
- **Public cible** : les conductrices et conducteurs du réseau LiA (bus, tramway, transport à la demande).
- **Formule du sujet** : « Imaginer le "coach numérique" de demain au service de la santé et de la sécurité des conducteurs. »
- **Question centrale** : comment les nouvelles technologies peuvent-elles aider les conducteurs de transport public à devenir acteurs de leur santé et de leur sécurité au quotidien, tout en simplifiant l'accès aux informations, aux bonnes pratiques et aux démarches essentielles à leur métier ?
- **Mission** : une application mobile qui accompagne tous les conducteurs au quotidien. Elle rend visibles les informations et dispositifs utiles, y compris pour ceux qui passent peu en salle de pause. Elle favorise la prévention des risques et les bonnes pratiques de santé et d'ergonomie au poste de conduite. Elle reste pratique et bienveillante : **jamais un outil de surveillance ni de notation**.

Sujet retenu par l'équipe (`✅ D-20`) : une application de partage d'information entre les conducteurs et les autres employés de Transdev, qui met en avant les informations utiles. Son but : améliorer la santé, la sécurité et le bien-être des professionnels de Transdev.

## Problème

D'après le sujet, les conducteurs doivent concilier au quotidien :

| Contrainte                | Détail                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Sécurité routière et tram | Ville dense, voirie partagée (piétons, cyclistes, trottinettes), météo havraise (pluie, brouillard, verglas), points singuliers des lignes |
| Santé et rythme physique  | Horaires décalés (prises de service tôt, retours tardifs), station assise prolongée, postures, vibrations, fatigue                         |
| Cadre réglementaire       | Procédures d'exploitation, interdiction du téléphone au volant, signalement des incidents                                                  |
| Relation voyageurs        | Accueil à bord, imprévus d'exploitation                                                                                                    |
| Accès à l'information     | Services en ligne, relèves et horaires décalés : tous ne voient pas les affichages des salles de pause ni les outils numériques du groupe  |

## Outils et dispositifs déjà en place

L'app doit les compléter sans les remplacer : c'est un critère du jury. Sources : manuel Mobi Me, Livret d'accueil, Règlement Intérieur 2022 et Rapport RSE 2025-2026 du dépôt du sujet.

| Outil ou dispositif                                                | Ce qu'il couvre déjà                                                                                                                                                                                            |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mobi Me** (app conducteur, compte nominatif ; web, Android, iOS) | Planning et détail des services, **messages de l'exploitation** et notifications, **actualités de l'entreprise**, **sondages**, documents, échanges de service, absences, compteurs, volontariat, liens rapides |
| Extranet `transdevlehavre.fr`                                      | Actualités de l'entreprise, évènements, plannings, infos pratiques                                                                                                                                              |
| Affichage sur les sites                                            | Écrans dynamiques (réseau, entreprise, déviations) et affichage papier : c'est ce que les conducteurs en ligne ne voient pas (voir « Problème »)                                                                |
| Site et app LiA                                                    | Info trafic, itinéraires, horaires temps réel (pour les voyageurs)                                                                                                                                              |
| PCC                                                                | Seul destinataire des urgences : accident ou incident de circulation signalé par téléphone ou radio (Règlement Intérieur, art. 8)                                                                               |
| Santé                                                              | Infirmière (consultations confidentielles, permanences sur plusieurs sites), psychologue du travail, assistant social (4S Prévention), ateliers QVT (nutrition, sommeil, stress), CAPA (addictions)             |
| Sécurité et prévention                                             | Sauveteurs secouristes (liste dans les boîtes à pharmacie), défibrillateurs sur tous les sites, deux préventeurs, causeries sécurité, programme contre les incivilités avec soutien après incident              |
| Ergonomie                                                          | Cabines renouvelées, formations posture, ergonome, évaluation des postes de conduite, kiné et ostéopathie pendant la semaine santé                                                                              |

## Utilisateurs cibles

| Persona                         | Besoin principal                                                              | Contexte d'usage (lieu, moment, appareil)                                                                    |
| ------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Conducteur LiA (bus, tram, TAD) | Trouver vite une information, une bonne pratique ou un réflexe santé/sécurité | **À l'arrêt seulement** : avant la prise de service, au terminus, en pause, au dépôt ; smartphone à une main |
| Autre employé Transdev (`D-20`) | TODO                                                                          | TODO (le sujet ne vise que les conducteurs)                                                                  |

## Attendus du sujet

### Lots obligatoires

Les lots O1 à O4 forment le socle évalué à la soutenance. Leurs objectifs sont ouverts.

| Lot | Objectif                                                           | Pistes du sujet                                                                                                                                                                                    | Exigence                                                                |
| --- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| O1  | Santé, énergie, rythmes de vie : préserver énergie et vigilance    | Éveil musculaire avant la PDS, gestion des pauses et battements, prévention des TMS et réglages cabine, hydratation selon la saison et la météo, récupération et stress selon les roulements       | Bienveillant, non intrusif, strictement confidentiel                    |
| O2  | Sécurité et réflexes opérationnels : la consigne devenue réflexe   | Rappel pas-à-pas des situations d'urgence (accident, choc, malaise voyageur, agression, appel prioritaire au PCC), points de vigilance de la ligne avant le départ, sécurité à pied au dépôt (EPI) | Aucune sollicitation ni distraction pendant la conduite                 |
| O3  | Transmission du geste : réussir une manipulation rare sans hésiter | Check-lists de prise de service, pas-à-pas des manipulations rares (sabrage d'aiguille tram, rampe UFR/PMR, réarmement), fiches par matériel (tram, bus thermique, GNV, électrique)                | Consultable partout, **y compris hors réseau**                          |
| O4  | Expérience mobile : utilisable sans mode d'emploi                  | Format smartphone, usage à une main, lisibilité immédiate dans l'identité Transdev                                                                                                                 | Format mobile, aucune donnée personnelle réelle, maîtrisée par l'équipe |

### Lots facultatifs

À choisir seulement s'ils renforcent la cohérence du projet, une fois O1 à O4 couverts.

| Lot | Objectif                            | Pistes du sujet                                                                                                 |
| --- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| F1  | Lien social et écosystème LiA       | Fil d'actualités du réseau, accès aux outils internes et contacts des sites, carnet de bord personnel           |
| F2  | Engagement et pédagogie positive    | Micro-défis et quiz (angles morts, signalisation tram), auto-évaluation de forme, valorisation de la régularité |
| F3  | Inclusion et ergonomie terrain      | Lecture ou commande vocale, haute visibilité et contraste jour/nuit, enseignements de l'atelier vieillissement  |
| F4  | Voix du terrain et remontée d'idées | Remontée au terminus d'un constat sur la voirie ou le matériel, saisie par boutons pré-remplis ou mémo          |

F4 ne concerne que les constats non urgents et les idées : il ne remplace jamais l'appel au PCC pour une urgence ou un incident d'exploitation.

### Contraintes du sujet

- **Interactions courtes** : fonctions clés en 2 à 3 actions au plus, prise en main sans mode d'emploi.
- **Mobile-First** : écrans de smartphone HD / Full HD, usage à une main, grandes zones tactiles, contrastes élevés de jour comme de nuit, charte Transdev ([design.md](design.md)).
- **Zéro distraction au volant** (Règlement Intérieur, partie I, art. 2) : application utilisable seulement à l'arrêt, même en urgence ; aucune notification ni interaction au volant, aucun dispositif à l'oreille.
- **Hors ligne** : fiches de sécurité (O2), fiches techniques (O3) et contacts des sites accessibles sans réseau.
- **Données** : Transdev ne fournit ni données internes ni jeu simulé ; l'app fonctionne avec des données conçues et embarquées par l'équipe, complétées librement par l'Open Data ([data-and-apis.md](data-and-apis.md)).
- **Confidentialité** : aucune donnée personnelle réelle ; bien-être et auto-évaluation stockés seulement sur l'appareil ; aucun contrôle ni notation du conducteur ([security-privacy.md](security-privacy.md)).
- **Complémentarité** : des fiches de rappel pour mémoriser les procédures, sans remplacer les outils ni les dispositifs en place.
- **Stack libre** : démo locale, PWA, APK ou Expo Go ; ni mise en production ni publication sur les stores exigées.
- **Dépôt** : Git à jour, README de lancement, code maintenable et compris par l'équipe, aucun secret en clair.

## Fonctionnalités envisagées

Liste de Robin ; découpage en services proposé (`🟡 D-21`) :

| Fonctionnalité                                                                | Service         |
| ----------------------------------------------------------------------------- | --------------- |
| Page d'affichage des informations officielles                                 | `announcements` |
| Partage d'information par catégorie, votes façon Reddit pour la mise en avant | `posts`         |
| Sondages                                                                      | `polls`         |
| Compteur d'incidents                                                          | `incidents`     |
| Parcours retracé station par station                                          | `journeys`      |

Ces fonctionnalités relèvent surtout des lots facultatifs F1 et F4. Aucune ne couvre encore O1 ni O3. Les annonces officielles et les sondages recoupent déjà Mobi Me (voir [HANDOFF.md](../HANDOFF.md)).

## Objectifs et mesure du succès

| Objectif | Indicateur | Cible |
| -------- | ---------- | ----- |
| TODO     |            |       |

## Critères du jury

Jury pluridisciplinaire : conducteurs, prévention/QSE, santé, informatique, communication, représentants du personnel et direction.

| Axe                                       | Ce qui est regardé                                                                                                  | Réponse du projet |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Utilité terrain et pertinence métier      | Réponse concrète aux besoins (santé, sécurité, gestes métier), couverture de O1 à O4, cohérence des lots F choisis  | TODO              |
| Ergonomie, charte et accessibilité        | Prise en main immédiate, confort mobile, charte Transdev, clarté des textes, tous profils de conducteurs            | TODO              |
| Éthique, réglementation, confidentialité  | Zéro distraction, complémentarité avec les outils en place, ni surveillance ni notation, Privacy by Design          | TODO              |
| Maîtrise technique, sobriété, évolutivité | Démo stable (hors ligne compris), architecture simple et légère, code expliqué et maintenu par l'équipe, évolutions | TODO              |
| Innovation et potentiel de suite          | Originalité, crédibilité pour un usage réel chez Transdev                                                           | TODO              |
| Qualité de la soutenance                  | Pitch concis, démo fluide, réponses pertinentes                                                                     | TODO              |

Déroulé de la soutenance : [pitch.md](pitch.md).

## Hors périmètre

Imposé par le sujet :

- toute interaction pendant la conduite (notification, saisie, audio à l'oreille) ;
- le remplacement des outils et dispositifs en place, dont l'appel au PCC pour une urgence ;
- la surveillance, le contrôle ou la notation des conducteurs, et le suivi médical ;
- les données personnelles réelles ;
- la publication sur le Play Store ou l'App Store.

TODO : ce que l'équipe choisit en plus de ne pas faire.
