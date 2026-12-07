# CI/CD et déploiement

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Statuts : [registre des décisions](decisions.md)

## Pipelines

| Workflow      | Déclencheur     | Étapes                                                                                                                                                                                                                                                                                                                                                                  | Sortie                                         |
| ------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `ci.yml`      | PR, push `main` | Job `changes` (fichiers modifiés), puis selon eux : rien si seuls `docs/` ou `*.md` changent · web : versions alignées sur le SDK Expo + lint (code + contrats) + types + tests + build web + bundle Android + validation des Workers · APK de test (Expo prebuild + Gradle, arm64, sans R8, C++ en cache ccache) si le natif peut changer, et à chaque push sur `main` | Artefacts `web-app`, `app-test-apk` (14 j)     |
| `release.yml` | tag `vX.Y.Z`    | contrôle tag = `package.json`, build web, Expo prebuild, APK + AAB release signés, vérification `apksigner`                                                                                                                                                                                                                                                             | Release GitHub avec `.apk`, `.aab`, `-web.zip` |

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

Version Android : `versionName` = version du `package.json` racine, `versionCode` = `MAJOR*10000 + MINOR*100 + PATCH` (toujours croissant, condition pour qu'Android accepte la mise à jour). La release les passe à `expo prebuild` par `APP_VERSION` et `ANDROID_VERSION_CODE`, lues dans `apps/app/app.config.ts`.

## Signature Android

- Keystore release : PKCS12, alias `release`, valable 30 ans. L'original est conservé **hors du dépôt** par le propriétaire du projet ; le perdre empêche toute mise à jour de l'app installée (et sur le Play Store).
- La signature release est ajoutée au projet Android généré par le config plugin `apps/app/plugins/with-release-signing.js`, qui lit la keystore dans `ANDROID_KEYSTORE_PATH` et les mots de passe dans les variables ci-dessous ; sans `ANDROID_KEYSTORE_PATH`, il garde la clé debug.
- L'APK de test de la CI est un build release signé avec la clé debug d'Expo : installer une release par-dessus (ou l'inverse) nécessite de désinstaller d'abord.
- `applicationId` `com.hackathon.transdev` et keystore inchangés depuis l'APK Capacitor (v0.1.0) : une release React Native s'installe par-dessus.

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

En place (`🔒 D-06`, `✅ D-11`) : **https://hackathon.robinluiz.fr**, servi par le gateway, Worker Cloudflare `hackathon-transdev` (compte de Robin, zone `robinluiz.fr`, domaine personnalisé Workers : l'enregistrement DNS est géré par Cloudflare). Le site et les API sont publics, sans compte (`✅ D-24`). GitHub Pages n'est pas utilisé (`❌ D-29`).

| Worker               | Rôle                                                                                | URL publique             |
| -------------------- | ----------------------------------------------------------------------------------- | ------------------------ |
| `hackathon-transdev` | Gateway : web app (`apps/app/dist`), `/api/health`, `/api/docs`, `/api/<service>/*` | `hackathon.robinluiz.fr` |
| `hackathon-<nom>`    | Un par service de `services/` avec `"worker"` dans `service.json`                   | Aucune (service binding) |

Les fichiers de la web app sont servis sans exécuter de code ; une URL inconnue renvoie `index.html` (routage côté client) ; seules les requêtes `/api/*` passent par le gateway. Les URL `*.workers.dev` et de prévisualisation sont désactivées partout. La PWA a besoin de HTTPS pour s'installer et fonctionner hors ligne : c'est le cas.

### Déployer

`✅ D-19` : chaque merge sur `main` déploie automatiquement, par **Cloudflare Workers Builds**. Cloudflare lit le dépôt avec sa propre autorisation GitHub ; aucun jeton Cloudflare n'est dans GitHub (`❌ D-31`). Chaque Worker a son propre projet Workers Builds connecté au même dépôt (monorepo) :

| Worker               | Répertoire racine | Commande de build | Commande de déploiement                                |
| -------------------- | ----------------- | ----------------- | ------------------------------------------------------ |
| `hackathon-transdev` | `/`               | `npm run build`   | `npx wrangler deploy -c gateway/wrangler.jsonc`        |
| `hackathon-<nom>`    | `/`               | (aucune)          | `npx wrangler deploy -c services/<nom>/wrangler.jsonc` |

Branche de production : `main`. Builds des autres branches : **désactivés, obligatoirement**.

Sécurité : Cloudflare crée pour ces builds un jeton qui a « Workers Scripts (edit) » sur tout le compte et « Workers Routes (edit) » sur toutes les zones ; le build exécute le code du dépôt (`npm run build`, scripts, Wrangler) avec ce jeton. Du code non relu pourrait donc modifier les autres Workers de Robin. D'où deux règles :

- tout merge sur `main` exige l'approbation de Robin (`✅ D-37`) : ruleset GitHub (une approbation, celle d'un code owner, après le dernier push) et `.github/CODEOWNERS` qui désigne Robin seul ;
- aucun build sur les autres branches, que tous les collaborateurs peuvent pousser. La version de Node vient de `.nvmrc`. Le suivi de chaque build apparaît dans les checks GitHub du commit.

Branché le 2026-12-07 sur `hackathon-transdev` et `hackathon-hello` ; les deux utilisent le même jeton de build, « Workers Builds - hackathon ». Un nouveau service crée son Worker au premier déploiement : le connecter ensuite (Robin, tableau de bord Cloudflare) : Workers & Pages → le Worker → Settings → Builds → Connect → dépôt `R-luiz/Hackathon-TransDev`, branche `main`, les réglages du tableau, « Enable Preview builds » décoché, jeton « Workers Builds - hackathon » (Advanced settings).

Si la liste des branches reste vide (erreur Cloudflare 8000011, « internal issue with your Cloudflare Pages Git installation ») : dans « Git account », choisir « New GitHub connection ». GitHub ouvre la page de l'app installée ; « Save » y reste grisé tant que rien ne change : cocher « Only select repositories » puis revenir à « All repositories », et cliquer « Save ». Cela relie l'installation existante au compte Cloudflare ; ne pas désinstaller l'app, elle sert aux autres dépôts de Robin.

L'ordre compte : un service binding doit viser un Worker déjà déployé. Pour un nouveau service, si le build du gateway échoue parce que le Worker du service n'existe pas encore, relancer le build du gateway une fois celui du service terminé.

Déploiement manuel, toujours possible depuis le poste de Robin (premier déploiement, dépannage) :

```bash
npx wrangler login   # une fois, compte Cloudflare de Robin
npm run deploy       # gen, build web, chaque service Worker, puis le gateway
```

`npm run check:workers` valide toutes les configurations sans rien publier (lancé par la CI).

### Faire évoluer

| Besoin                                    | Où                                                                                                      | Statut                                     |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Nouvelle API                              | `npm run new:service -- <nom>`, voir [api.md](api.md#flux)                                              | `✅ D-10`                                  |
| Base de données, fichiers                 | Binding D1 (une base par service) et R2 dans `services/<nom>/wrangler.jsonc`                            | `✅ D-23`                                  |
| Secrets d'un service                      | `npx wrangler secret put NOM -c services/<nom>/wrangler.jsonc` (jamais dans le dépôt)                   |                                            |
| Service hors TypeScript, hébergé ailleurs | `services/<nom>/service.json` → `{"url": "https://…"}` ; Cloudflare Containers si gratuit, sinon Fly.io | `✅ D-33`, `✅ D-35`                       |
| Accès restreint (jury, équipe)            | Cloudflare Access sur le sous-domaine (tableau de bord Zero Trust)                                      | `💡 piste` (aujourd'hui public, `✅ D-24`) |

Si la web app est servie sous un sous-chemin (`https://exemple.fr/app/`), régler `experiments.baseUrl` dans `apps/app/app.config.ts` et les chemins absolus de `apps/app/public/` (`index.html`, `manifest.json`).

## Play Store

Pas de Play Store (`✅ D-28`) : l'APK de la release GitHub suffit. L'AAB reste produit, prêt pour la Play Console si l'on change d'avis (compte développeur payant, fiche, politique de confidentialité).
