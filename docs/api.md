# API

> Propriétaire : TODO · Dernière revue : 2026-12-07

Approche API-first et microservices : [ADR 0003](adr/0003-api-first-microservices.md), décisions `🔒 D-03`, `✅ D-10`, `✅ D-11`.

```mermaid
flowchart LR
  web[Web app / APK] -->|/api/hello/greeting| gw[Gateway<br/>hackathon.robinluiz.fr]
  gw -->|service binding<br/>/greeting| hello[Worker hackathon-hello]
  gw -->|HTTPS| ext[Service externe<br/>tout langage]
  gw -->|exemples du contrat| mock[Réponse simulée]
  contracts[contracts/*.openapi.yaml] -.->|npm run gen| types[Types TS front + services]
  contracts -.->|npm run gen| gw
```

## Ce qui existe

| URL                           | Rôle                                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| `/api/health`                 | État du gateway et mode de chaque service (`worker`, `url`, `mock`)                             |
| `/api/docs`                   | Documentation interactive de tous les contrats                                                  |
| `/api/<service>/openapi.json` | Contrat du service                                                                              |
| `/api/<service>/<chemin>`     | Transmis au service en `/<chemin>`                                                              |
| `/api/hello/greeting?name=…`  | Service d'exemple `hello`, modèle des suivants                                                  |
| `/api/assistant/chat`         | Chatbot des conducteurs (`✅ D-42`), voir [services/assistant](../services/assistant/README.md) |

## Flux

1. **Contrat** : `npm run new:service -- <nom> --contract-only` crée `contracts/<nom>.openapi.yaml`. Le décrire (chemins, schémas, exemples), ouvrir la PR : relue par le futur propriétaire du service et par au moins une personne du front.
2. **Front sans attendre** : une fois mergé, `/api/<nom>/…` répond déjà avec les exemples du contrat (en-tête `X-Mock: contract`), en local comme en ligne. Le front appelle le service avec un client typé :

   ```ts
   import type { paths } from '@hackathon/contracts/<nom>';
   import { serviceClient } from '../../shared/api';

   const client = serviceClient<paths>('<nom>');
   const { data, error } = await client.GET('/chemin', { params: { query: { … } } });
   ```

3. **Service** : `npm run new:service -- <nom>` crée `services/<nom>/` (Worker TypeScript, test, configuration). Implémenter les routes du contrat ; les types `components['schemas'][…]` viennent de `@hackathon/contracts/<nom>`.
4. **Déployer** : automatique au merge, par Workers Builds ([deployment.md](deployment.md#déployer)). Le gateway passe ce service de `mock` à `worker`.
5. **Faire évoluer** : modifier le contrat d'abord, dans la même PR que le code qui le suit. `npm run typecheck` signale le code qui ne correspond plus.

Service dans un autre langage ou hébergé ailleurs : créer `services/<nom>/service.json` avec `{"url": "https://origine-du-service"}` (le code et son déploiement vivent dans ce dossier) ; le gateway lui transmet `/<chemin>` avec l'en-tête `X-Request-Id`.

## Conventions

`✅ D-17`, `✅ D-38` :

- Noms de services : anglais, minuscules et tirets (`posts`, `traffic-alerts`), identiques au fichier de contrat et au dossier.
- JSON en camelCase ; dates en ISO 8601 UTC.
- Erreurs : statut HTTP adapté et corps `{ "error": "code_snake_case", "message": "explication" }` (schéma `Error` du modèle).
- Chaque réponse 2xx a un `example` dans le contrat : c'est lui que le gateway renvoie en simulation.
- Changement incompatible (champ retiré, type changé) : nouveau chemin versionné (`/v2/…`) ou accord explicite des consommateurs dans la PR.
- Authentification : aucune (`security: []` dans chaque contrat), l'app est publique (`✅ D-24`).

## Fichiers

| Chemin                                                        | Rôle                                                   | Versionné |
| ------------------------------------------------------------- | ------------------------------------------------------ | --------- |
| `contracts/<nom>.openapi.yaml`                                | Contrat du service (source de vérité)                  | Oui       |
| `contracts/redocly.yaml`                                      | Règles de lint des contrats                            | Oui       |
| `contracts/generated/<nom>.ts`                                | Types générés (`paths`, `components`)                  | Non       |
| `services/<nom>/service.json`                                 | Cible du gateway : `worker` ou `url`                   | Oui       |
| `services/<nom>/wrangler.jsonc`                               | Configuration du Worker du service                     | Oui       |
| `gateway/wrangler.base.json`                                  | Configuration du gateway (domaine, web app)            | Oui       |
| `gateway/wrangler.jsonc`, `gateway/src/registry.generated.ts` | Générés : service bindings, table de routage, contrats | Non       |
| `templates/service/`                                          | Modèle copié par `npm run new:service`                 | Oui       |
