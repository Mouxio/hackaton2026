# Contribuer

Quatre personnes sur le même dépôt pendant un hackathon : les règles ci-dessous existent pour que personne ne passe son temps à résoudre des conflits.

## Configuration initiale (une fois)

```bash
git clone git@github.com:R-luiz/Hackathon-TransDev.git
cd Hackathon-TransDev
git config pull.rebase true        # pas de commits de merge parasites
git config rerere.enabled true     # git rejoue les résolutions de conflit déjà faites
npm ci                             # installe aussi le hook pre-commit (formatage auto)
```

## Le flux

1. **Une issue** par tâche (modèles « Fonctionnalité » / « Bug »), assignée à soi avant de commencer. Une nouvelle API commence par une PR de contrat ([docs/api.md](docs/api.md#flux)).
2. **Une branche courte** depuis `main` : `feat/12-carte-arrets`, `fix/31-icone-ios`, `docs/…`, `chore/…`, `ci/…` (numéro d'issue inclus).
3. **Rebase souvent** : `git fetch && git rebase origin/main` au moins à chaque reprise de travail.
4. **PR petite** (idéalement < 300 lignes, < 1 jour de travail), en brouillon dès le premier push pour rendre le travail visible.
5. **CI verte** et **approbation de @R-luiz** (obligatoire, `✅ D-37` : chaque merge sur `main` est déployé avec un accès au compte Cloudflare de Robin ; un nouveau push après l'approbation la retire), puis **Squash and merge** (seule méthode activée) ; la branche est supprimée automatiquement. Pour ne pas attendre : `gh pr merge --auto --squash` (ou **Enable auto-merge**) merge la PR dès que les deux conditions sont réunies.
6. `main` est protégée (règle GitHub) : PR obligatoire, pas de push direct ni de `push --force`. Sur sa propre branche, `--force-with-lease` seulement.

## Messages de commit

[Conventional Commits](https://www.conventionalcommits.org/fr/) : `feat: …`, `fix: …`, `docs: …`, `chore: …`, `ci: …`, `refactor: …`, `test: …`. Le titre de la PR devient le commit de `main` après le squash : c'est lui qui doit respecter la convention.

## Éviter les conflits

| Source de conflit                   | Règle                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Formatage, fins de ligne            | Prettier tourne au commit (hook) ; `.editorconfig` et `.gitattributes` imposent LF                                                                                                                                                                                                                                                                                            |
| Deux personnes dans le même fichier | Front rangé **par fonctionnalité** (`apps/app/src/features/<nom>/`, écrans dans `apps/app/src/app/`), back **par service** (`services/<nom>/`, `contracts/<nom>.openapi.yaml`), un propriétaire par zone ([docs/team.md](docs/team.md)) ; toucher au code partagé (`apps/app/src/shared/`, `apps/app/app.config.ts`, `gateway/`, config) = le signaler dans le canal d'équipe |
| Ajouter un service                  | `npm run new:service` ne touche aucun fichier partagé : routage et configuration du gateway sont générés                                                                                                                                                                                                                                                                      |
| Front et back qui divergent         | Le contrat est mergé avant le code ; les types générés cassent le typecheck en cas d'écart                                                                                                                                                                                                                                                                                    |
| Fichiers générés                    | Jamais versionnés (`contracts/generated/`, `*.generated.ts`, `gateway/wrangler.jsonc`) : `npm run gen`                                                                                                                                                                                                                                                                        |
| `package-lock.json`                 | Ne jamais le résoudre à la main : `git checkout --theirs package-lock.json && npm install`, puis commit                                                                                                                                                                                                                                                                       |
| Documentation                       | Un fichier par fonctionnalité (`docs/features/F-xxx-….md`) et par décision structurante (`docs/adr/NNNN-….md`) ; les index ne reçoivent que des lignes ajoutées                                                                                                                                                                                                               |
| Décisions                           | Une ligne par décision dans [docs/decisions.md](docs/decisions.md), statut à jour ; jamais réécrire une décision validée                                                                                                                                                                                                                                                      |
| Numéros F-xxx / ADR / D-xx          | F-xxx = numéro de l'issue GitHub ; ADR et D-xx : le suivant, la seconde PR renumérote en cas de collision                                                                                                                                                                                                                                                                     |
| Projet Android                      | `apps/app/android/` est généré par `npm run android:prebuild` et jamais versionné : un réglage natif passe par `apps/app/app.config.ts` ou un config plugin (`apps/app/plugins/`), modifiés par la personne propriétaire de la zone Android                                                                                                                                   |
| `HANDOFF.md`                        | Chacun ne touche que ses propres lignes ; on supprime ce qui est terminé                                                                                                                                                                                                                                                                                                      |

## Décisions

Avant de s'appuyer sur un choix, vérifier son statut dans [docs/decisions.md](docs/decisions.md) : seuls `🔒` et `✅` font foi. Proposer une décision = PR avec le label `decision` ; elle est validée en point d'équipe ou par l'approbation du porteur.

## Avant d'ouvrir la PR

```bash
npm run lint && npm run typecheck && npm test   # + npm run check:workers si gateway/ ou services/ change
```

Et tester sur au moins un vrai appareil ou une cible émulée (voir [docs/testing.md](docs/testing.md)).
