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

1. **Une issue** par tâche (modèles « Fonctionnalité » / « Bug »), assignée à soi avant de commencer.
2. **Une branche courte** depuis `main` : `feat/12-carte-arrets`, `fix/31-icone-ios`, `docs/…`, `chore/…`, `ci/…` (numéro d'issue inclus).
3. **Rebase souvent** : `git fetch && git rebase origin/main` au moins à chaque reprise de travail.
4. **PR petite** (idéalement < 300 lignes, < 1 jour de travail), en brouillon dès le premier push pour rendre le travail visible.
5. **CI verte**, une relecture conseillée (non bloquante pour garder le rythme), puis **Squash and merge** (seule méthode activée) ; la branche est supprimée automatiquement.
6. `main` est protégée (règle GitHub) : PR obligatoire, pas de push direct ni de `push --force`. Sur sa propre branche, `--force-with-lease` seulement.

## Messages de commit

[Conventional Commits](https://www.conventionalcommits.org/fr/) : `feat: …`, `fix: …`, `docs: …`, `chore: …`, `ci: …`, `refactor: …`, `test: …`. Le titre de la PR devient le commit de `main` après le squash : c'est lui qui doit respecter la convention.

## Éviter les conflits

| Source de conflit                   | Règle                                                                                                                                                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Formatage, fins de ligne            | Prettier tourne au commit (hook) et en CI ; `.editorconfig` et `.gitattributes` imposent LF                                                                                                                         |
| Deux personnes dans le même fichier | Code rangé **par fonctionnalité** (`src/features/<nom>/`), une personne propriétaire par zone ([docs/team.md](docs/team.md)) ; toucher au code partagé (`src/shared/`, config) = le signaler dans le canal d'équipe |
| `package-lock.json`                 | Ne jamais le résoudre à la main : `git checkout --theirs package-lock.json && npm install`, puis commit                                                                                                             |
| Documentation                       | Un fichier par fonctionnalité (`docs/features/F-xxx-….md`) et par décision (`docs/adr/NNNN-….md`) ; les index ne reçoivent que des lignes ajoutées                                                                  |
| Numéros F-xxx / ADR                 | Prendre le numéro de l'issue GitHub comme identifiant de fonctionnalité : unique par construction                                                                                                                   |
| Dossier `android/`                  | Modifié seulement par la personne propriétaire de la zone Android ; ne jamais committer `android/app/src/main/assets/public` (généré)                                                                               |

## Avant d'ouvrir la PR

```bash
npm run lint && npm run typecheck && npm test
```

Et tester sur au moins un vrai appareil ou une cible émulée (voir [docs/testing.md](docs/testing.md)).
