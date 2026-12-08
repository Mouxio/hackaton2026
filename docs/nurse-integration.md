# Raccorder la messagerie infirmière

L’application embarque un aperçu de l’interface dans l’onglet Prévention. Les deux modes peuvent être sélectionnés pour voir leur rendu. Le fournisseur par défaut déclare le service et ses opérations indisponibles. L’aperçu ne crée ni identité, ni conversation, ni message et ne conserve que le mode et l’écran courant en mémoire. La saisie et l’envoi sont désactivés.

## Écrans et personnalisation

| Fichier dans `apps/app/src`                                                                   | Rôle                                                                          |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `app/_layout.tsx`                                                                             | Monte le fournisseur au-dessus des onglets et conserve l’en-tête commun.      |
| `features/shell/AppHeader.tsx`, `AppSettings.tsx`                                             | Logo, paramètres, assistant général et ancre `install-app`.                   |
| `features/prevention/Prevention.tsx`                                                          | Navigation entre ressources, choix de confidentialité et messagerie intégrée. |
| `features/prevention/NurseCard.tsx`, `Resources.tsx`, `data.ts`                               | Carte infirmière, listes, contenu provisoire et détails réutilisables.        |
| `features/prevention/preventionStyles.ts`                                                     | Couleurs de section, marges, tailles, lignes et seuils d’adaptation.          |
| `features/nurse/PrivacyDialog.tsx`, `NurseChat.tsx`, `MessageList.tsx`, `MessageComposer.tsx` | Sélection des modes, en-tête, bandeau, historique et composition.             |
| `features/nurse/nurseStyles.ts`, `shared/ui.tsx`                                              | Palette locale, tailles, rayons et typographie commune.                       |

Les ressources tiennent dans la scène mesurée entre l’en-tête et la barre d’onglets. Un défilement de secours apparaît si cette scène fait moins de 488 points de haut ou 340 de large, ou si la police système dépasse 115 %. Dans le chat standard, l’historique défile seul. Les panneaux de détail ont leur propre défilement.

Le fil et la gestion des publications sont accessibles depuis **Accueil → Toutes les actualités**, via `/publications`. Cette route réutilise la collection, les votes et les opérations existants.

## Modèles et fournisseur

Les types de `features/nurse/nurseTypes.ts` décrivent le modèle d’affichage interne. `PrivacyMode` distingue `anonymous` et `identified`. Une `Conversation` porte son identifiant, le mode confirmé, le statut et le nombre de réponses non lues. Un `NurseMessage` porte un identifiant stable, son rôle, le texte, l’horodatage et l’état d’envoi.

`NurseConversationProvider.tsx` détient les capacités, l’état de chargement, l’aperçu, la conversation, l’historique, le brouillon, l’opération en cours et les erreurs. Il reste monté lorsqu’on change d’onglet. Revenir aux ressources conserve une éventuelle conversation et permet de la reprendre. Seule la confirmation de clôture déclenche son opération. L’écran affiche un aperçu, une conversation active ou une conversation terminée. Une erreur d’envoi garde le brouillon. Une réponse non lue peut être signalée depuis les ressources puis marquée comme lue à l’ouverture du chat si le service l’autorise.

## Brancher le service après validation

1. Définir collectivement le contrat OpenAPI et les droits. Créer un adaptateur dans `features/nurse/` à partir des types générés de `@hackathon/contracts`. Utiliser `serviceClient` et `shared/runtime.ts` pour respecter l’origine configurée via `EXPO_PUBLIC_API_ORIGIN`.
2. Implémenter `NurseMessagingService` et passer cette instance stable au prop `service` de `NurseConversationProvider` dans `app/_layout.tsx`. Le design ne nécessite aucun changement.
3. Déclarer les capacités et les modes réellement pris en charge via `getCapabilities`. `startConversation(mode)` doit retourner une conversation avec le même mode confirmé ou échouer. `getConversation` et `getMessages` chargent l’état courant. `sendMessage`, `closeConversation` et `markAsRead` doivent valider les droits côté serveur.
4. Si nécessaire, implémenter `subscribe(id, onChange)` pour notifier le fournisseur qu’une synchronisation est nécessaire. Le fournisseur relit alors la conversation et les messages. Le choix du transport appartient à l’équipe. Le rappel doit être désinscrit par la fonction de nettoyage retournée par l’adaptateur.
5. Pour reprendre après fermeture de l’application, définir avec l’équipe comment retrouver une conversation autorisée. Le fournisseur actuel conserve uniquement l’état de la session en mémoire.

`nurseService.ts` contient l’adaptateur désactivé et les règles de sélection. Les opérations accidentellement appelées sur cet adaptateur lèvent `NurseServiceUnavailable`. Le fournisseur refuse un mode non proposé par le service ou une confirmation incohérente. Un changement de mode détecté pendant l’échange suspend celui-ci côté interface.

## Routes et carte de l’assistant

Le lien direct `/infirmiere` redirige vers Prévention et ouvre le choix de confidentialité. Il n’ajoute aucun onglet visible. Le mode est choisi avant toute nouvelle conversation. Une conversation active conserve son mode confirmé.

La [carte de l’assistant](../contracts/app-map.ts) garde `/infirmiere` avec `available: false`. Quand le service sera autorisé et opérationnel, valider avec l’équipe sa mise à jour et l’éventuel ajout d’une ancre pour la carte infirmière. Les descriptions de l’accueil et de Prévention devront également refléter le fil complet et la position actuelle du bouton `install-app`. Voir la [décision D-43](adr/0005-assistant-app-sante.md).

## Décisions avant activation

- Faire valider les règles d’accès salarié et infirmière, le modèle d’identité du mode nominatif, ainsi que l’application et les limites de l’anonymat côté serveur. Un libellé masqué côté interface ne fournit aucune garantie.
- Définir avec l’équipe la finalité, le traitement des données de santé, la durée de conservation, la suppression, la journalisation, l’hébergement et le contrôle des accès. Respecter les restrictions de la [démo](security-privacy.md) jusqu’à validation explicite.
- Maintenir une séparation complète avec l’assistant général et ses fournisseurs de modèles. Le service infirmier reste hors du parcours d’urgence du réseau, qui renvoie au PCC.
- Faire valider les contenus provisoires de Prévention et les états de messagerie avec les personnes compétentes.
