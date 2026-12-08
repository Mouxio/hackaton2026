# Service assistant

- Contrat : [`contracts/assistant.openapi.yaml`](../../contracts/assistant.openapi.yaml)
- Public : `https://hackathon.robinluiz.fr/api/assistant/chat` (via le gateway)
- Propriétaire : à compléter
- Décision : `✅ D-42`, [ADR 0004](../../docs/adr/0004-chatbot-nemotron-openrouter.md) ; règles de confidentialité : [security-privacy.md](../../docs/security-privacy.md#chatbot)

Le service essaie Nemotron 3 Ultra gratuit via OpenRouter, puis le même modèle via NVIDIA build si OpenRouter échoue (quota du jour, panne, plus de 12 s). Il ne stocke aucune conversation et ne journalise que le statut des fournisseurs, jamais le contenu des messages. Il limite chaque adresse IP à 10 messages par minute. Les consignes données au modèle sont dans [`src/prompt.ts`](src/prompt.ts), construites depuis la carte de l'app [`contracts/app-map.ts`](../../contracts/app-map.ts) (`✅ D-43`, [ADR 0005](../../docs/adr/0005-assistant-app-sante.md)) : une nouvelle page y est ajoutée pour que l'assistant la connaisse et puisse y envoyer.

Règles fixes, dans [`src/safety.ts`](src/safety.ts) :

- urgence dans le dernier message : réponse fixe qui renvoie au PCC, sans appel au modèle ; si une réponse de suite oublie le PCC, le service l'ajoute en tête ;
- santé physique, mentale ou médicale (mots-clés, ou `[[sante]]` écrit par le modèle) : refus fixe et lien vers `/infirmiere`. Un message repéré par mots-clés n'est jamais envoyé au modèle ; un message repéré par le modèle lui a été envoyé une fois. Aux tours suivants, tout échange de santé est retiré de l'historique ;
- liens `[[/route#element]]` écrits par le modèle : gardés seulement s'ils sont dans la carte, remplacés par leur libellé et renvoyés dans `links`.

## Secrets

| Nom                  | Où le créer                                                                      |
| -------------------- | -------------------------------------------------------------------------------- |
| `OPENROUTER_API_KEY` | [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)               |
| `NVIDIA_API_KEY`     | [build.nvidia.com/settings/api-keys](https://build.nvidia.com/settings/api-keys) |

En ligne : `npx wrangler secret put NOM -c services/assistant/wrangler.jsonc`, une fois par secret.

En local (`npm run dev:api`) : fichier `services/assistant/.dev.vars`, ignoré par git :

```ini
OPENROUTER_API_KEY=…
NVIDIA_API_KEY=…
```
