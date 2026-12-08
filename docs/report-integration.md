# Raccorder les signalements

La version actuelle enregistre des exemples en mémoire pour la session. Les modes anonyme et nominatif sont simulés. Le formulaire ne collecte aucune identité et le fournisseur local n’envoie aucune donnée. La référence `DEMO-…` sert uniquement à repérer une carte dans Suivi.

## Écrans et personnalisation

| Fichier dans `apps/app/src`                                            | Rôle                                                                                                                 |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `app/report.tsx` et `features/reports/ReportScreen.tsx`                | Route Signaler et enchaînement sélection, confidentialité, formulaire et confirmation.                               |
| `features/reports/ReportSelection.tsx`                                 | Choix de la nature, catégories et consigne PCC.                                                                      |
| `features/reports/ReportForm.tsx`, `ReportFields.tsx`                  | Récapitulatif, champs configurables, gravité et danger.                                                              |
| `shared/PrivacyChoiceDialog.tsx`, `privacy.ts`                         | Présentation du choix, commune à Signaler et à Prévention. Chaque fonctionnalité conserve sa logique et ses données. |
| `features/reports/ReportReceipt.tsx`, `Tracking.tsx`, `ReportCard.tsx` | Confirmation après réussite et consultation du statut, de la description et de l’historique.                         |
| `features/reports/reportConfig.ts`, `reportStyles.ts`                  | Libellés, exemples, pictogrammes, limites, marges, tailles, couleurs et seuil compact.                               |

Les natures `accident`, `near-miss` et `daily` sont indépendantes des catégories `safety`, `vehicle`, `infrastructure`, `work` et `idea`. Une suggestion est réservée à `daily`. `reportKind` dérive la distinction entre risque, suggestion et événement du quotidien sans l’enregistrer en double. Les identifiants restent distincts des textes affichés.

Pour changer un libellé, un exemple, le champ contextuel ou le pictogramme, modifier `reportConfig.ts`. Un pictogramme inédit doit être ajouté à `shared/Icon.tsx`. Pour ajouter une nature ou une catégorie, faire valider l’identifiant avec l’équipe, l’ajouter dans `reportTypes.ts` et la configuration, puis vérifier les règles de compatibilité et de champs conditionnels dans `reportDrafts.ts`. Mettre à jour les tests. Les formulaires consomment la configuration commune.

## Brouillons et soumission

`ReportProvider` monte les brouillons au-dessus des onglets. La clé `nature:catégorie` isole chaque brouillon. Annuler le choix initial ne dispatch aucune création. Confirmer le choix crée le brouillon ou modifie seulement son mode. Chaque champ est gardé en mémoire. La validation nettoie les valeurs, contrôle les limites et retire les champs inapplicables. La gravité est une estimation déclarative sans effet automatique sur les urgences.

`ReportScreen` utilise le verrou asynchrone de `reportService.ts`. La confirmation apparaît après la résolution de `submit`. Une erreur laisse intact le brouillon et autorise une nouvelle tentative. La réussite efface uniquement le brouillon soumis. Le formulaire défile à l’intérieur de sa scène quand la hauteur disponible ou le clavier l’exige, tandis que l’en-tête et les onglets restent dans le layout commun.

## Remplacer la source locale

1. Définir et valider le contrat OpenAPI de signalement et ses droits d’accès. Les modèles internes dans `reportTypes.ts` représentent l’interface et ne définissent pas de format de transport.
2. Implémenter `ReportSource` dans un adaptateur front-end. Utiliser les types générés de `@hackathon/contracts`, `serviceClient` et `shared/runtime.ts`, avec `EXPO_PUBLIC_API_ORIGIN` pour l’origine configurable.
3. Dans `app/_layout.tsx`, remplacer `LocalReportProvider` par `ReportProvider` en lui passant cette source. L’interface de sélection, de formulaire et de suivi n’a pas à changer.
4. Retourner les capacités et le statut de chargement, fournir la liste autorisée via `reports` et `get`, puis actualiser cette liste via `refresh`. À la création, `submit` doit retourner une remontée confirmée et l’ajouter à la liste consultable avant que l’utilisateur ouvre Suivi. En cas d’échec, rejeter la promesse sans confirmation fictive.
5. Conserver séparément le mode demandé et le mode confirmé. Seul un mode confirmé est présenté comme tel dans le reçu. En mode actif, le bouton d’actualisation de Suivi utilise `refresh` et présente ses erreurs.

`demoReports.ts` fournit l’implémentation locale et les références d’affichage. Les anciennes remontées n’ont pas de nature ou de mode imposé. Suivi continue de présenter leurs événements d’historique et leur service. Le lien du reçu et celui des notifications passent `reportId` et un identifiant de navigation pour redéplier la bonne carte, même lors d’une seconde ouverture du même identifiant.

## Décisions avant activation

- Définir qui peut soumettre et consulter chaque type de signalement. Faire appliquer la confidentialité côté serveur, y compris les informations que voit le destinataire et les limites de l’anonymat. Identifier comment le service confirme ou refuse le mode demandé.
- Pour le suivi anonyme, définir avec l’équipe une autorisation d’accès privée, non devinable et vérifiée côté serveur. Une référence d’affichage ne confère aucun droit. Aucun mécanisme cryptographique ou stockage de jeton n’est introduit ici.
- Définir minimisation, traitement des données santé et personnelles, accès, journalisation, durée de conservation et suppression avec les référents concernés. Jusqu’à décision, appliquer les règles de la [démonstration](security-privacy.md).
- Définir la politique de déduplication et d’idempotence serveur avant des tentatives réseau après une réponse perdue. Le verrou front-end couvre seulement les doubles clics pendant une requête.
- Valider les catégories, l’affectation aux services, le traitement des accidents et les éventuelles pièces jointes. Le formulaire ne remplace ni le PCC ni les procédures officielles.
- Après accord, mettre à jour les descriptions de `/report` et `/tracking` dans [la carte de l’assistant](../contracts/app-map.ts) pour refléter les deux axes et les métadonnées consultables. Aucun nouveau lien contractuel n’est nécessaire pour la simulation.
