# Sécurité et données personnelles

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## Données personnelles (RGPD)

| Donnée                  | Finalité | Stockage (appareil / serveur) | Durée | Base légale |
| ----------------------- | -------- | ----------------------------- | ----- | ----------- |
| TODO (ex. position GPS) |          |                               |       |             |

Principe : collecter le minimum, garder sur l'appareil quand c'est possible, pas de traceur tiers sans consentement.

## Accès et authentification

`❓ D-24` : aucune authentification aujourd'hui. Le site et `/api/*` sont publics ; chaque contrat le déclare (`security: []`). Pistes : Cloudflare Access sur le sous-domaine (équipe, jury), ou un service `auth` qui émet des jetons vérifiés par le gateway.

Les services Worker n'ont pas d'URL publique : seul le gateway peut les appeler (`✅ D-11`). Un service externe (`"url"`) est joignable directement par Internet : à protéger lui-même.

## Permissions demandées

| Permission | APK (AndroidManifest) | Web | Justification affichée à l'utilisateur |
| ---------- | --------------------- | --- | -------------------------------------- |
| Internet   | Oui                   | —   |                                        |
| TODO       |                       |     |                                        |

## Secrets

- Jamais dans le code ni dans `.env` committé (`.env*` est ignoré par git).
- Services : secrets Worker (`npx wrangler secret put NOM -c services/<nom>/wrangler.jsonc`), jamais dans le code ni dans `wrangler.jsonc`.
- CI : secrets GitHub (Settings → Secrets and variables → Actions), seulement pour la signature Android ; liste dans [deployment.md](deployment.md#secrets). Aucun jeton Cloudflare dans GitHub (`✅ D-12`, `❌ D-31`).
- La keystore Android et son mot de passe ne sont **pas** dans le dépôt.

## Dépendances

Dependabot ouvre les mises à jour ; `npm audit` à lancer avant chaque release.
