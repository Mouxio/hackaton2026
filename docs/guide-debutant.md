# Guide express : de mon code au site en ligne

> Propriétaire : @R-luiz · Dernière revue : 2026-12-07 · Pour aller plus loin : [CONTRIBUTING.md](../CONTRIBUTING.md), [deployment.md](deployment.md)

Ce guide sert à mettre son travail en ligne sans rien casser. Règle d'or : **on ne pousse jamais sur `main`**. On travaille sur une branche, on ouvre une Pull Request (PR), Robin valide, et le site se met à jour tout seul.

```mermaid
flowchart LR
  A[Ma branche] -->|git push| B[Pull Request]
  B --> C{CI verte ?}
  C -->|non| A
  C -->|oui| D[Approbation de Robin]
  D --> E[Squash and merge]
  E --> F[Déploiement automatique]
```

## 1. Une seule fois : installer

```bash
git clone git@github.com:R-luiz/Hackathon-TransDev.git
cd Hackathon-TransDev
git config pull.rebase true
npm ci
```

`npm ci` installe aussi un hook qui reformate le code à chaque commit : c'est normal si des fichiers changent un peu.

## 2. À chaque tâche

```bash
git switch main
git pull                                  # partir de la dernière version
git switch -c feat/mon-ecran              # une branche par tâche
```

Noms de branche : `feat/…` (nouveauté), `fix/…` (correction), `docs/…` (documentation).

Coder, puis vérifier sur son PC **avant** de pousser :

```bash
npm run lint && npm run typecheck && npm test
```

Si une de ces commandes affiche une erreur, la CI échouera aussi : corriger d'abord.

## 3. Enregistrer et pousser

```bash
git add .
git commit -m "feat: écran des fiches sécurité"
git push -u origin HEAD
```

Le message commence par `feat:`, `fix:` ou `docs:`, puis une phrase courte en français.

## 4. Ouvrir la Pull Request

Après le `git push`, le terminal affiche un lien `https://github.com/R-luiz/Hackathon-TransDev/pull/new/...` : l'ouvrir et cliquer **Create pull request**. Ou en ligne de commande : `gh pr create --fill`.

Décrire en une ou deux phrases ce que fait la PR, et comment la tester.

## 5. La CI : le robot qui vérifie

Dès que la PR est ouverte, GitHub lance automatiquement des vérifications (onglet **Checks** de la PR, ou les pastilles en bas de la page) :

| Vérification                        | Ce qu'elle contrôle                                                                                    | Durée     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------ | --------- |
| **Fichiers modifiés**               | Quelles vérifications lancer selon les fichiers de la PR                                               | ~ 10 s    |
| **Web (lint, types, tests, build)** | Style du code, types TypeScript, tests, build de la web app                                            | 1 à 2 min |
| **APK Android (test)**              | L'app Android se construit (seulement si la PR touche aux dépendances, à la config Expo ou aux images) | ~ 10 min  |

- ✅ vert : tout va bien.
- ❌ rouge : cliquer sur **Details**, descendre jusqu'à l'étape en rouge et lire le message d'erreur. Corriger sur son PC, puis `git add .`, `git commit`, `git push` : la CI se relance toute seule.
- Une PR qui ne touche que de la documentation (`docs/`, fichiers `.md`) ne lance que la vérification **Fichiers modifiés** ; les autres apparaissent comme sautées (« skipped »), ce qui compte comme réussi.

Bonus : une fois la CI verte, l'APK de test se télécharge dans l'onglet **Actions** → le run → **Artifacts** → `app-test-apk`.

## 6. Approbation et merge

1. Prévenir Robin que la PR est prête. Son approbation est obligatoire : sans elle, GitHub bloque le merge.
2. Une fois la PR approuvée **et** la CI verte, cliquer **Squash and merge** (le seul bouton proposé). Ou, dès l'ouverture, **Enable auto-merge** : GitHub merge tout seul quand les deux conditions sont réunies.
3. Attention : pousser un nouveau commit **après** l'approbation l'annule. Il faut redemander une validation.

## 7. Le déploiement

Rien à faire : chaque merge sur `main` est déployé automatiquement par Cloudflare. Après quelques minutes, la nouvelle version est en ligne sur **https://hackathon.robinluiz.fr**.

- Le suivi du déploiement apparaît dans les checks du commit sur `main` (pastille à côté du commit, sur la page d'accueil du dépôt).
- Si le site ne change pas, faire un rechargement forcé (Ctrl+Maj+R) : l'app garde une copie hors ligne.
- Les branches autres que `main` ne sont jamais déployées.

## En cas de problème

| Problème                                               | Solution                                                                                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `git push` refusé sur `main`                           | Normal, `main` est protégée : créer une branche (`git switch -c feat/…`) et pousser celle-ci                                                    |
| GitHub annonce un conflit dans la PR                   | `git fetch && git rebase origin/main`, corriger les fichiers signalés, `git add .`, `git rebase --continue`, puis `git push --force-with-lease` |
| Conflit dans `package-lock.json`                       | Ne pas l'éditer à la main : `git checkout --theirs package-lock.json && npm install`, puis continuer                                            |
| La CI échoue sur « Versions alignées sur le SDK Expo » | Installer les paquets de l'app avec `npx expo install <paquet>` (dans `apps/app`), pas `npm install`                                            |
| Je ne sais pas                                         | Demander dans le canal de l'équipe avant de forcer quoi que ce soit                                                                             |

Rappel : le dépôt est gelé **vendredi 11 décembre à 08h30**. Tout ce qui doit compter pour le jury doit être mergé avant.
