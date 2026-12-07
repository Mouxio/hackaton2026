# Stack technique

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## En place

| Couche            | Choix                                                                              | Statut               | Pourquoi                                                                 |
| ----------------- | ---------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------ |
| Architecture      | API-first, microservices derrière un gateway                                       | `🔒 D-03`, `✅ D-11` | [ADR 0003](adr/0003-api-first-microservices.md)                          |
| Langage           | TypeScript (front, gateway) ; libre par service, TypeScript sur Workers par défaut | `🟡 D-34`, `✅ D-33` | Typage de bout en bout depuis les contrats                               |
| Dépôt             | Monorepo npm workspaces                                                            | `🟡 D-34`            | Un clone, une CI, des dossiers indépendants                              |
| Contrats d'API    | OpenAPI 3.1, Redocly (lint), openapi-typescript (types)                            | `✅ D-10`            | Standard, outillé, lisible par tous les langages                         |
| Client d'API      | openapi-fetch                                                                      | `✅ D-10`            | Client typé par le contrat, 6 Ko                                         |
| Gateway, services | Cloudflare Workers (service bindings)                                              | `✅ D-11`, `✅ D-33` | Déjà le compte de Robin ; pas de serveur à gérer ; appels internes       |
| Hébergement       | `hackathon.robinluiz.fr`, compte Cloudflare de Robin                               | `🔒 D-06`            | [deployment.md](deployment.md)                                           |
| Build web         | Vite                                                                               | `🟡 D-34`            | Rapide, agnostique du framework                                          |
| PWA               | vite-plugin-pwa (Workbox) + @vite-pwa/assets-generator                             | `✅ D-07`            | Manifeste, service worker, icônes générés                                |
| Android           | Capacitor                                                                          | `✅ D-07`            | Emballe n'importe quel site statique, plugins natifs avec équivalent web |
| Tests             | Vitest (unitaires)                                                                 | `🔒 D-05`            | Rapide ; la recette sur appareil couvre le reste (POC)                   |
| Qualité           | ESLint, Prettier, simple-git-hooks + lint-staged                                   | `✅ D-16`            | Formatage identique pour tous = moins de conflits                        |
| CI/CD             | GitHub Actions (CI, release) ; déploiement par Cloudflare Workers Builds           | `🔒 D-05`, `✅ D-19` | Voir [deployment.md](deployment.md)                                      |

## À décider

| Sujet                               | Pistes (💡)                                                | Statut    | ADR                                       |
| ----------------------------------- | ---------------------------------------------------------- | --------- | ----------------------------------------- |
| Framework UI                        | Aucun (vanilla), React, Vue, Svelte, Solid, Angular…       | `❓ D-22` | [0002](adr/0002-choix-framework-front.md) |
| Bibliothèque de composants / styles | Selon le framework                                         | `❓ D-27` |                                           |
| Découpage en services               | `announcements`, `posts`, `polls`, `incidents`, `journeys` | `🟡 D-21` |                                           |
| Stockage                            | D1, KV, R2, Durable Objects, Supabase, données statiques   | `❓ D-23` |                                           |
| Authentification                    | Aucune pour la démo (décidé)                               | `✅ D-24` |                                           |
| Cartographie (si besoin)            | Leaflet, MapLibre GL                                       | `❓ D-26` |                                           |

## Critères de choix

- Maîtrisé par au moins deux membres de l'équipe.
- Front : produit un site statique dans `apps/web/dist/` (`🟡 D-08`).
- Service : respecte son contrat OpenAPI ; tourne sur Workers ou derrière une URL HTTPS (`✅ D-11`).
- Fonctionne dans Safari iOS 16.4+ et la WebView Android.
- Poids raisonnable (chargement en 4G, démo en réseau dégradé).

## Versions

Node 24 (`.nvmrc`), JDK 21 (Android), Android minSdk 26 / targetSdk 37. Les dépendances sont mises à jour par Dependabot.
