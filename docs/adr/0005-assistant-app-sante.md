# 0005 — Assistant : connaissance de l'app, liens, santé et urgences

- Statut : 🟡 Proposée (D-43)
- Date : 2026-12-08
- Décideurs : @R-luiz

## Contexte

Le chatbot (`✅ D-42`) doit connaître l'app et ses fonctionnalités, envoyer l'utilisateur vers une page ou un élément précis, et être ouvert depuis une bulle visible sur toutes les pages. Plus tard, il cherchera des posts par tag et mot-clé. Il ne doit jamais répondre sur la santé physique, mentale ou médicale : il renvoie vers une page dédiée, un chat avec l'infirmière. Les messages envoyés au modèle partent chez NVIDIA, dont les conditions interdisent les données de santé.

Choix de Robin le 2026-12-08 : filtre par mots-clés et décision du modèle pour la santé ; une urgence concernant un voyageur renvoie au PCC, pas à l'infirmière ; route `/infirmiere`.

## Options

1. **Carte de l'app partagée** (`contracts/app-map.ts`) — une liste typée des pages et éléments, lue par le service (consignes du modèle, validation des liens) et par le front (navigation, mise en évidence). Une fonctionnalité devient connue de l'assistant en y ajoutant ses entrées.
2. **Le front envoie sa carte à chaque message** — pas de fichier partagé, mais des centaines de jetons en plus par appel et un contenu modifiable par le client.
3. **Recherche dans une base de documents (RAG)** — inutile pour quelques dizaines d'entrées.

Pour les liens : le modèle écrit `[[/route#element]]` dans le texte. Ce format marche chez les deux fournisseurs, en un seul appel. L'appel d'outils (`tools`) demanderait un second appel quand le modèle ne renvoie que l'outil.

## Décision

Option 1, avec ces règles dans le service :

- **Urgence** (malaise, accident, agression, incendie…) dans le dernier message : réponse fixe qui renvoie au PCC, sans appel au modèle ni conseil médical. Si une réponse de suite de conversation oublie le PCC, le service l'ajoute en tête.
- **Santé** repérée par mots-clés : réponse fixe et lien vers `/infirmiere`, sans appel au modèle. Pour ce que les mots-clés ratent, le modèle écrit `[[sante]]` et le service renvoie la même réponse fixe : ce message est alors parti une fois chez le fournisseur. Aux tours suivants, tout message de santé (mots-clés, ou suivi du refus fixe) est retiré de l'historique avec le refus.
- **Liens** : seuls ceux de la carte, vers une page disponible, sont gardés. Le service les remplace dans le texte par leur libellé et les renvoie dans `links` (`{ route, element?, label }`).

## Conséquences

- Le front reste à faire : bulle dans `apps/app/src/app/_layout.tsx`, écran de chat, boutons des liens (navigation expo-router, `nativeID` des éléments), bandeau PCC fixe, page `/infirmiere`.
- Chaque nouvelle page doit être ajoutée à la carte dans la PR qui la crée, sinon l'assistant l'ignore.
- Les mots-clés de santé produisent des faux positifs (« traitement d'une réclamation » renvoie à l'infirmière) : c'est voulu, refuser à tort coûte moins qu'envoyer une donnée de santé.
- Recherche de posts : un lien vers le service `posts` (service binding) quand son contrat existera ; les posts de santé en seront exclus.
