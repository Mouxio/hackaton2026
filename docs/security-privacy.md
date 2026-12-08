# Sécurité et données personnelles

> Propriétaire : TODO · Dernière revue : 2026-12-08 · Statuts : [registre des décisions](decisions.md)

## Exigences du sujet (Privacy by Design)

Critère du jury « Éthique, réglementation et confidentialité » ([vision.md](vision.md#critères-du-jury)) :

- **aucune donnée personnelle réelle** dans l'application ;
- les données de **bien-être, de santé ou d'auto-évaluation restent sur l'appareil** : jamais envoyées à un service ni stockées dans D1 ;
- **aucun contrôle ni notation du conducteur**, aucun suivi médical, aucune surveillance ;
- aucune clé d'API ni aucun secret en clair dans le dépôt.

## Données personnelles (RGPD)

| Donnée                  | Finalité | Stockage (appareil / serveur) | Durée | Base légale |
| ----------------------- | -------- | ----------------------------- | ----- | ----------- |
| TODO (ex. position GPS) |          |                               |       |             |

Point de vigilance (`✅ D-20` : santé, sécurité, bien-être) : un signalement d'incident ou un message peut contenir une donnée de santé ou permettre d'identifier une personne. Les données de santé sont une catégorie particulière du RGPD (article 9) : ne pas en demander, et prévoir la modération des contenus partagés.

Principe : collecter le minimum, garder sur l'appareil quand c'est possible, pas de traceur tiers sans consentement.

## Accès et authentification

`✅ D-24` : app et API publiques, sans compte ; chaque contrat le déclare (`security: []`).

Conséquences à garder en tête :

- Votes et sondages : sans compte, une même personne peut voter plusieurs fois ; risque accepté pour la démo (`✅ D-36`).
- Tout ce qui est publié est lisible par n'importe qui sur Internet, pas seulement par les employés Transdev : pas d'information interne confidentielle, de nom de collègue ni de donnée de santé dans la démo.
- Si l'accès doit être restreint plus tard : 💡 Cloudflare Access sur le sous-domaine (équipe, jury), ou 💡 un service `auth` qui émet des jetons vérifiés par le gateway.

Les services Worker n'ont pas d'URL publique : seul le gateway peut les appeler (`✅ D-11`). Un service externe (`"url"`, langage libre `✅ D-33`) est joignable directement par Internet : à protéger lui-même, par exemple en exigeant un secret partagé que seul le gateway envoie.

## Chatbot

`✅ D-42` : les messages du chatbot partent chez NVIDIA (via OpenRouter), qui peut les réutiliser pour améliorer ses produits ; ses conditions interdisent d'y envoyer des données personnelles ou de santé.

- Avertissement visible avant la saisie : ni nom, ni information de santé.
- Santé physique, mentale ou médicale (`🟡 D-43`) : le service repère ces messages par mots-clés et répond par un refus fixe avec un lien vers la page infirmière, sans appeler le modèle. Le modèle signale les cas que les mots-clés ratent, et le service renvoie le même refus : ces messages-là partent une fois chez le fournisseur. Aux tours suivants, tout échange de santé est retiré de l'historique envoyé au modèle.
- Urgence : réponse fixe qui renvoie au PCC, sans appel au modèle ni conseil médical.
- Aucune conversation stockée côté serveur.
- Le chatbot ne remplace ni les fiches hors ligne ni l'appel au PCC.

## Permissions demandées

| Permission | APK (AndroidManifest) | Web | Justification affichée à l'utilisateur |
| ---------- | --------------------- | --- | -------------------------------------- |
| Internet   | Oui                   | —   |                                        |
| TODO       |                       |     |                                        |

## Secrets

- Jamais dans le code ni dans `.env` committé (`.env*` est ignoré par git).
- Services : secrets Worker (`npx wrangler secret put NOM -c services/<nom>/wrangler.jsonc`), jamais dans le code ni dans `wrangler.jsonc`.
- CI : secrets GitHub (Settings → Secrets and variables → Actions), seulement pour la signature Android ; liste dans [deployment.md](deployment.md#secrets). Aucun jeton Cloudflare dans GitHub (`✅ D-19`, `❌ D-31`).
- La keystore Android et son mot de passe ne sont **pas** dans le dépôt.

## Dépendances

Dependabot ouvre les mises à jour ; `npm audit` à lancer avant chaque release.
