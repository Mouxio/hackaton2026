# Documentation projet

Point d'entrée de toute la documentation. Chaque page indique son **propriétaire** et sa **date de dernière revue** en tête ; un `TODO` signale une section encore à remplir.

**Ce qui est décidé et ce qui n'est qu'une piste** : voir le [registre des décisions](decisions.md). Dans toutes les pages, un choix porte son statut et son identifiant : `🔒 D-xx` imposé, `✅ D-xx` validé (les deux font foi), `🟡` proposé, `❓` à décider, `💡` piste, `❌` écarté.

| Page                                       | Contenu                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------- |
| [decisions.md](decisions.md)               | **Registre des décisions** : imposées, validées, proposées, à décider, écartées       |
| [vision.md](vision.md)                     | Contexte du hackathon, problème, utilisateurs, objectifs, critères du jury            |
| [features/](features/README.md)            | Une fiche par fonctionnalité + index et statuts                                       |
| [roadmap.md](roadmap.md)                   | Jalons, MVP, backlog priorisé                                                         |
| [architecture.md](architecture.md)         | Vue d'ensemble, livrables du front, organisation du dépôt, contraintes par plateforme |
| [api.md](api.md)                           | API-first : contrats, gateway, simulation, créer un service, conventions              |
| [stack.md](stack.md)                       | Stack technique : choisie, en évaluation, critères                                    |
| [adr/](adr/README.md)                      | Décisions d'architecture (une par fichier)                                            |
| [design.md](design.md)                     | UX/UI, charte, accessibilité, contraintes mobiles                                     |
| [data-and-apis.md](data-and-apis.md)       | Sources de données, API, clés, quotas                                                 |
| [security-privacy.md](security-privacy.md) | RGPD, données personnelles, permissions, secrets                                      |
| [development.md](development.md)           | Installer, lancer, déboguer sur appareil                                              |
| [testing.md](testing.md)                   | Stratégie de test, appareils, recette                                                 |
| [deployment.md](deployment.md)             | CI/CD, versions, signature Android, hébergement de la web app                         |
| [guide-debutant.md](guide-debutant.md)     | Guide express : branche, PR, CI, merge et déploiement, pas à pas                      |
| [team.md](team.md)                         | Équipe, rôles, zones de responsabilité, rituels                                       |
| [pitch.md](pitch.md)                       | Démo, pitch, checklist du jour J                                                      |
| [glossary.md](glossary.md)                 | Vocabulaire métier et technique                                                       |

Règles : une information vit à un seul endroit (les autres pages y renvoient) ; une PR qui change un comportement met à jour la page concernée ; une PR qui prend ou change une décision met à jour le registre. Le travail en cours entre deux sessions (humaines ou d'agent IA) est dans [HANDOFF.md](../HANDOFF.md).
