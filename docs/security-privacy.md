# Sécurité et données personnelles

> Propriétaire : TODO · Dernière revue : TODO

## Données personnelles (RGPD)

| Donnée                  | Finalité | Stockage (appareil / serveur) | Durée | Base légale |
| ----------------------- | -------- | ----------------------------- | ----- | ----------- |
| TODO (ex. position GPS) |          |                               |       |             |

Principe : collecter le minimum, garder sur l'appareil quand c'est possible, pas de traceur tiers sans consentement.

## Permissions demandées

| Permission | APK (AndroidManifest) | Web | Justification affichée à l'utilisateur |
| ---------- | --------------------- | --- | -------------------------------------- |
| Internet   | Oui                   | —   |                                        |
| TODO       |                       |     |                                        |

## Secrets

- Jamais dans le code ni dans `.env` committé (`.env*` est ignoré par git).
- CI : secrets GitHub (Settings → Secrets and variables → Actions). Liste dans [deployment.md](deployment.md#secrets).
- La keystore Android et son mot de passe ne sont **pas** dans le dépôt.

## Dépendances

Dependabot ouvre les mises à jour ; `npm audit` à lancer avant chaque release.
