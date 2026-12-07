# Stack technique

> Propriétaire : TODO · Dernière revue : TODO

## En place

| Couche    | Choix                                                  | Pourquoi                                                                 |
| --------- | ------------------------------------------------------ | ------------------------------------------------------------------------ |
| Langage   | TypeScript                                             | Typage, outillage, connu de tous                                         |
| Build web | Vite                                                   | Rapide, agnostique du framework                                          |
| PWA       | vite-plugin-pwa (Workbox) + @vite-pwa/assets-generator | Manifeste, service worker, icônes générés                                |
| Android   | Capacitor                                              | Emballe n'importe quel site statique, plugins natifs avec équivalent web |
| Tests     | Vitest (unitaires)                                     | Rapide ; la recette sur appareil couvre le reste (POC)                   |
| Qualité   | ESLint, Prettier, simple-git-hooks + lint-staged       | Formatage identique pour tous = moins de conflits                        |
| CI/CD     | GitHub Actions                                         | Voir [deployment.md](deployment.md)                                      |

## À décider

| Sujet                               | Options                                                                  | Statut | ADR                                       |
| ----------------------------------- | ------------------------------------------------------------------------ | ------ | ----------------------------------------- |
| Framework UI                        | Aucun (vanilla), React, Vue, Svelte, Solid, Angular…                     | Ouvert | [0002](adr/0002-choix-framework-front.md) |
| Bibliothèque de composants / styles | TODO                                                                     | Ouvert |                                           |
| Gestion d'état / données            | TODO                                                                     | Ouvert |                                           |
| Back-end / BaaS                     | Aucun, Supabase, Firebase, API dédiée…                                   | Ouvert |                                           |
| Cartographie (si besoin)            | Leaflet, MapLibre GL…                                                    | Ouvert |                                           |
| Hébergement de la web app           | GitHub Pages (en place) ; alternatives Cloudflare Pages, Netlify, Vercel | Choisi |                                           |

## Critères de choix

- Maîtrisé par au moins deux membres de l'équipe.
- Produit un site statique dans `dist/` (contrat de build, [ADR 0001](adr/0001-une-base-web-deux-livrables.md)).
- Fonctionne dans Safari iOS 16.4+ et la WebView Android.
- Poids raisonnable (chargement en 4G, démo en réseau dégradé).

## Versions

Node 24 (`.nvmrc`), JDK 21 (Android), Android minSdk 26 / targetSdk 37. Les dépendances sont mises à jour par Dependabot.
