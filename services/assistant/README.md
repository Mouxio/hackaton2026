# Service assistant

- Contrat : [`contracts/assistant.openapi.yaml`](../../contracts/assistant.openapi.yaml)
- Public : `https://hackathon.robinluiz.fr/api/assistant/chat` (via le gateway)
- Propriétaire : à compléter
- Décision : `✅ D-42`, [ADR 0004](../../docs/adr/0004-chatbot-nemotron-openrouter.md) ; règles de confidentialité : [security-privacy.md](../../docs/security-privacy.md#chatbot)

Le service essaie Nemotron 3 Ultra gratuit via OpenRouter, puis le même modèle via NVIDIA build si OpenRouter échoue (quota du jour, panne, plus de 12 s). Il ne stocke aucune conversation et ne journalise que le statut des fournisseurs, jamais le contenu des messages. Il limite chaque adresse IP à 10 messages par minute. Les consignes données au modèle sont dans [`src/prompt.ts`](src/prompt.ts). Le modèle ne les suit pas toujours : quand un message évoque une urgence et que la réponse ne cite pas le PCC, le service ajoute en tête « Urgence : alertez d'abord le PCC, qui déclenche les secours. »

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
