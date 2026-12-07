# Fonctionnalités

Un dossier par fonctionnalité (`src/features/<nom>/`) contenant son UI, sa logique et ses tests. Une fonctionnalité n'importe pas le code interne d'une autre : ce qui est partagé va dans `src/shared/`. Exemple : `hello/` appelle le service `hello` avec un client typé par son contrat. Voir [docs/architecture.md](../../../../docs/architecture.md#organisation-du-dépôt).
