# 0004 — Chatbot : Nemotron 3 Ultra gratuit via OpenRouter

- Statut : ✅ Validée (D-42)
- Date : 2026-12-08
- Décideurs : @R-luiz

## Contexte

L'équipe veut un chatbot dans l'app pour le POC du hackathon, sans payer de modèle. Toute réponse passe par un service derrière le gateway (`✅ D-11`) : la clé d'API ne doit jamais être dans le front ni dans le dépôt.

Les options ont été testées le 2026-12-08 avec la même question (malaise d'un voyageur, prompt système LiA) :

| Accès                                               | Quota gratuit                                              | Latence mesurée | Réponse                            |
| --------------------------------------------------- | ---------------------------------------------------------- | --------------- | ---------------------------------- |
| OpenRouter `nvidia/nemotron-3-ultra-550b-a55b:free` | 20 requêtes/min, 1000/jour (compte de Robin)               | 2,8 à 3,6 s     | Bonne, PCC cité                    |
| NVIDIA build, `nvidia/nemotron-3-ultra-550b-a55b`   | Jusqu'à 40 requêtes/min, pas de plafond journalier annoncé | 3,4 à 8,6 s     | Bonne                              |
| Gemini API, `gemini-3.1-flash-lite`                 | 15 requêtes/min, 500/jour                                  | 1,7 s           | Bonne                              |
| Workers AI (10 000 neurones/jour)                   | Environ 50 messages/jour                                   | Non testé       | Nemotron Super seulement, déprécié |

## Options

1. **Nemotron 3 Ultra `:free` via OpenRouter** — meilleur modèle testé, quota suffisant pour l'équipe et la démo, API compatible OpenAI. Servi par NVIDIA sous les [NVIDIA API Trial Terms](https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf) : usage d'essai et d'évaluation, pas de production (§1.2, §1.4), pas de mise à disposition de tiers (§4.2), contenus réutilisés par NVIDIA pour améliorer ses produits (§3.3), aucune donnée personnelle ni de santé (§2.6, §4.3).
2. **NVIDIA build en direct** — même modèle, mêmes conditions, quota indépendant de celui d'OpenRouter.
3. **Gemini API gratuite** — interdite pour une app proposée à des utilisateurs de l'Espace économique européen (seuls les services payants y sont permis), et interdite pour donner un avis médical ([Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms)).
4. **Workers AI** — pas un essai et sans clé, mais environ 50 messages par jour et pas de Nemotron Ultra.

## Décision

Option 1 pour le POC du hackathon, avec l'option 2 comme secours (même modèle, quota indépendant). Les conditions d'essai NVIDIA ne visent pas une app publique en production : le risque est accepté par Robin parce qu'il s'agit d'un POC de hackathon.

## Conséquences

- Le front appelle un service `assistant` par le gateway ; les clés sont des secrets Worker (`wrangler secret put`).
- Tous les modèles `:free` d'OpenRouter partagent le même quota : un repli entre modèles `:free` ne protège que d'une panne, pas d'un quota épuisé. Le secours réel est NVIDIA build.
- Les conversations partent chez NVIDIA, qui les réutilise : avertissement visible dans l'app, prompt système qui refuse les données personnelles et de santé, aucune conversation stockée côté serveur ([security-privacy.md](../security-privacy.md#chatbot)).
- Le chatbot a besoin du réseau : il ne remplace pas les fiches hors ligne (O2, O3) ni l'appel au PCC.
- API publique sans compte (`✅ D-24`) : limiter les appels par IP et la taille des réponses pour qu'un tiers ne vide pas le quota du jour.
- Réflexion désactivée (`reasoning.enabled: false` sur OpenRouter, `chat_template_kwargs.enable_thinking: false` sur NVIDIA), sinon la latence monte nettement.
- Pour la production, il faudrait un fournisseur payant ou Workers AI, et une nouvelle décision.
