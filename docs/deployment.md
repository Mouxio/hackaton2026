# CI/CD et déploiement

> Propriétaire : TODO · Dernière revue : TODO

## Pipelines

| Workflow      | Déclencheur                                                  | Étapes                                                                                       | Sortie                                         |
| ------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `ci.yml`      | PR, push `main` ; ignoré si seuls `docs/` ou `*.md` changent | 2 jobs parallèles : lint + types + tests unitaires + build web · build APK debug             | Artefacts `web-app`, `app-debug-apk` (14 j)    |
| `release.yml` | tag `vX.Y.Z`                                                 | contrôle tag = `package.json`, build web, APK + AAB release signés, vérification `apksigner` | Release GitHub avec `.apk`, `.aab`, `-web.zip` |

## Publier une version

`main` n'accepte que des PR : la version est montée par PR, puis le tag est posé sur `main`.

```bash
git switch -c chore/release-0.2.0 origin/main
npm version minor --no-git-tag-version   # ou patch / major : met à jour package.json + lock
git commit -am "chore: release v0.2.0" && git push -u origin HEAD
# … PR mergée …
git switch main && git pull
git tag v0.2.0 && git push origin v0.2.0   # déclenche release.yml
```

Version Android : `versionName` = version du `package.json`, `versionCode` = `MAJOR*10000 + MINOR*100 + PATCH` (toujours croissant, condition pour qu'Android accepte la mise à jour).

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

## Héberger la web app

La PWA doit être servie en **HTTPS** pour être installable et fonctionner hors ligne.

En place : **https://hackathon.robinluiz.fr**, servi par le Worker Cloudflare `hackathon-transdev` (compte de Robin, zone `robinluiz.fr`, domaine personnalisé Workers : l'enregistrement DNS est géré par Cloudflare). Le site est public. GitHub Pages n'est pas utilisé.

| Fichier           | Rôle                                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `wrangler.jsonc`  | Nom du Worker, domaine, dossier `dist/` servi, routes `/api/*` confiées au code                                            |
| `worker/index.ts` | Code serveur : `/api/health` répond `{"status":"ok"}`, les autres `/api/*` 404 ; CORS ouvert à l'APK (`https://localhost`) |

Comportement : les fichiers de `dist/` sont servis directement ; une URL inconnue renvoie `index.html` (routage côté client possible) ; seules les requêtes `/api/*` exécutent le Worker. Les URL `*.workers.dev` et de prévisualisation sont désactivées.

### Déployer

```bash
npx wrangler login   # une fois, compte Cloudflare de Robin
npm run deploy       # vite build + wrangler deploy
```

Le déploiement est manuel, depuis le poste de Robin. La CI ne déploie pas : un jeton Cloudflare en secret GitHub serait utilisable par tout collaborateur ayant le droit d'écrire sur le dépôt, et le compte héberge d'autres sites. Pour un déploiement automatique, préférer Workers Builds (Cloudflare construit depuis GitHub, sans jeton dans le dépôt), à brancher dans le tableau de bord.

### Faire évoluer (spec ouverte)

| Besoin                                | Où                                                                                  |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| API, logique serveur                  | `worker/index.ts` sous `/api/*`                                                     |
| Base de données, fichiers, temps réel | Bindings D1, KV, R2, Durable Objects dans `wrangler.jsonc`, puis `npm run cf:types` |
| Secrets serveur                       | `npx wrangler secret put NOM` (jamais dans le dépôt)                                |
| Back-end ailleurs (Fly.io, BaaS…)     | Le Worker relaie `/api/*` vers ce service, ou l'enregistrement DNS est repointé     |
| Accès restreint (jury, équipe)        | Cloudflare Access sur le sous-domaine (tableau de bord Zero Trust)                  |

Développement local du Worker : `npm run cf:dev` (build puis `wrangler dev`, http://localhost:8787).

Si le site est servi sous un sous-chemin (`https://exemple.fr/app/`), builder avec `BASE_PATH=/app/`.

## Play Store (optionnel)

L'AAB de la release est prêt pour la Play Console (compte développeur payant, fiche, politique de confidentialité).
