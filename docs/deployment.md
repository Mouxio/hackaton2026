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

Hébergement prévu sur un service externe (Cloudflare, Fly.io…), pas encore en place. GitHub Pages n'est pas utilisé : son site serait public alors que le dépôt est privé.

| Option                                   | Type                                    | Mise en place                                                                      |
| ---------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------- |
| Cloudflare Pages / Workers static assets | Statique, CDN                           | Brancher le dépôt (ou `wrangler deploy`), commande `npm run build`, dossier `dist` |
| Fly.io                                   | Conteneur (utile si un back-end arrive) | Image servant `dist/` (ex. Caddy/nginx), `fly deploy`                              |
| Netlify / Vercel                         | Statique                                | Brancher le dépôt, commande `npm run build`, dossier `dist`                        |
| Zip de la release                        | Manuel                                  | Décompresser sur n'importe quel serveur statique HTTPS                             |

Choix à tracer dans un ADR, puis ajouter ici l'URL et les secrets de déploiement.

Si le site est servi sous un sous-chemin (`https://exemple.fr/app/`), builder avec `BASE_PATH=/app/`.

## Play Store (optionnel)

L'AAB de la release est prêt pour la Play Console (compte développeur payant, fiche, politique de confidentialité).
