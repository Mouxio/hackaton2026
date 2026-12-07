# CI/CD et déploiement

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## Pipelines

| Workflow      | Déclencheur                                                  | Étapes                                                                                                            | Sortie                                         |
| ------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `ci.yml`      | PR, push `main` ; ignoré si seuls `docs/` ou `*.md` changent | 2 jobs parallèles : lint (code + contrats) + types + tests + build web + validation des Workers · build APK debug | Artefacts `web-app`, `app-debug-apk` (14 j)    |
| `release.yml` | tag `vX.Y.Z`                                                 | contrôle tag = `package.json`, build web, APK + AAB release signés, vérification `apksigner`                      | Release GitHub avec `.apk`, `.aab`, `-web.zip` |

## Publier une version

`✅ D-14`

`main` n'accepte que des PR : la version est montée par PR, puis le tag est posé sur `main`.

```bash
git switch -c chore/release-0.2.0 origin/main
npm version minor --no-git-tag-version   # ou patch / major : package.json racine + lock
git commit -am "chore: release v0.2.0" && git push -u origin HEAD
# … PR mergée …
git switch main && git pull
git tag v0.2.0 && git push origin v0.2.0   # déclenche release.yml
```

Version Android : `versionName` = version du `package.json` racine, `versionCode` = `MAJOR*10000 + MINOR*100 + PATCH` (toujours croissant, condition pour qu'Android accepte la mise à jour).

## Signature Android

- Keystore release : PKCS12, alias `release`, valable 30 ans. L'original est conservé **hors du dépôt** par le propriétaire du projet ; le perdre empêche toute mise à jour de l'app installée (et sur le Play Store).
- L'APK debug de la CI est signé avec une clé debug éphémère : installer une release par-dessus nécessite de désinstaller d'abord.

### Secrets

| Secret                      | Contenu                                               |
| --------------------------- | ----------------------------------------------------- |
| `ANDROID_KEYSTORE_BASE64`   | Keystore encodée en base64                            |
| `ANDROID_KEYSTORE_PASSWORD` | Mot de passe du magasin                               |
| `ANDROID_KEY_ALIAS`         | `release`                                             |
| `ANDROID_KEY_PASSWORD`      | Mot de passe de la clé (= celui du magasin en PKCS12) |

Recréer une keystore (nouvelle app uniquement) :

```bash
keytool -genkeypair -keystore release.jks -storetype PKCS12 -alias release \
  -keyalg RSA -keysize 4096 -validity 10950 -dname "CN=Hackathon TransDev"
base64 -w0 release.jks | gh secret set ANDROID_KEYSTORE_BASE64
gh secret set ANDROID_KEYSTORE_PASSWORD   # saisie interactive
gh secret set ANDROID_KEY_ALIAS --body release
gh secret set ANDROID_KEY_PASSWORD
```

## Héberger la web app et les API

En place (`🔒 D-06`, `✅ D-11`) : **https://hackathon.robinluiz.fr**, servi par le gateway, Worker Cloudflare `hackathon-transdev` (compte de Robin, zone `robinluiz.fr`, domaine personnalisé Workers : l'enregistrement DNS est géré par Cloudflare). Le site est public (`❓ D-24`). GitHub Pages n'est pas utilisé (`❌ D-29`).

| Worker               | Rôle                                                                                | URL publique             |
| -------------------- | ----------------------------------------------------------------------------------- | ------------------------ |
| `hackathon-transdev` | Gateway : web app (`apps/web/dist`), `/api/health`, `/api/docs`, `/api/<service>/*` | `hackathon.robinluiz.fr` |
| `hackathon-<nom>`    | Un par service de `services/` avec `"worker"` dans `service.json`                   | Aucune (service binding) |

Les fichiers de la web app sont servis sans exécuter de code ; une URL inconnue renvoie `index.html` (routage côté client) ; seules les requêtes `/api/*` passent par le gateway. Les URL `*.workers.dev` et de prévisualisation sont désactivées partout. La PWA a besoin de HTTPS pour s'installer et fonctionner hors ligne : c'est le cas.

### Déployer

```bash
npx wrangler login   # une fois, compte Cloudflare de Robin
npm run deploy       # gen, build web, chaque service Worker, puis le gateway
```

L'ordre compte : un service binding doit viser un Worker déjà déployé. `npm run check:workers` valide toutes les configurations sans rien publier (lancé par la CI).

Le déploiement est manuel, depuis le poste de Robin (`✅ D-12`). La CI ne déploie pas : un jeton Cloudflare en secret GitHub serait utilisable par tout collaborateur ayant le droit d'écrire sur le dépôt, et le compte héberge d'autres sites (`❌ D-31`). Déploiement automatique, si besoin : Cloudflare Workers Builds, sans jeton dans le dépôt (`🟡 D-19`).

### Faire évoluer

| Besoin                                   | Où                                                                                    | Statut    |
| ---------------------------------------- | ------------------------------------------------------------------------------------- | --------- |
| Nouvelle API                             | `npm run new:service -- <nom>`, voir [api.md](api.md#flux)                            | `✅ D-10` |
| Base de données, fichiers, temps réel    | Bindings D1, KV, R2, Durable Objects dans `services/<nom>/wrangler.jsonc`             | `❓ D-23` |
| Secrets d'un service                     | `npx wrangler secret put NOM -c services/<nom>/wrangler.jsonc` (jamais dans le dépôt) |           |
| Service hébergé ailleurs (Fly.io, BaaS…) | `services/<nom>/service.json` → `{"url": "https://…"}`                                | `✅ D-11` |
| Accès restreint (jury, équipe)           | Cloudflare Access sur le sous-domaine (tableau de bord Zero Trust)                    | `💡 D-24` |

Si la web app est servie sous un sous-chemin (`https://exemple.fr/app/`), builder avec `BASE_PATH=/app/`.

## Play Store (`❓ D-28`)

L'AAB de la release est prêt pour la Play Console (compte développeur payant, fiche, politique de confidentialité).
