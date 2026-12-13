# Transdev Le Havre — Espace conducteurs

Premier prototype mobile du hackathon. Les quatre écrans reprennent la composition de la [référence HTML](../transdev-reference.html), avec les couleurs, la typographie, les angles droits et les logos de la [charte](../Synthese_Charte_Hackathon.md).

## Démarrer

Depuis `hackaton-app`, avec Node.js 24 et npm :

```sh
npm ci
npm run dev
```

Ouvrez l’adresse indiquée par Vite. Pour vérifier le projet, lancez `npm run build` et `npm run lint`.

## Modifier le prototype

- **Couleurs, tailles et typographies** — modifiez les variables de `src/styles/theme.css`. Le corps utilise Verdana système, avec un repli sans empattement. La police fournie est uniquement italique et sert aux notes du formulaire.
- **Écran existant** — ouvrez le fichier correspondant dans `src/pages/` (`Home`, `Prevention`, `Report` ou `Tracking`). Chaque écran importe son propre fichier CSS. `src/styles/global.css` contient les règles partagées.
- **Nouveau composant** — ajoutez un fichier JSX à `src/components/`, exportez une fonction puis importez-la depuis l’écran concerné. Passez-lui les informations via ses props, comme `<ReportCard report={report} />`.
- **Données fictives** — modifiez `src/data/mockData.js`. Les identifiants de catégories relient les signalements aux pictogrammes. Les dates de la chronologie utilisent le format ISO.
- **Navigation et état** — `src/App.jsx` choisit l’écran, conserve les nouvelles remontées et ouvre la chronologie sélectionnée.
- **Futur back-end** — `src/services/api.js` expose la lecture et la création fictives. Une fois le contrat défini, adaptez ces fonctions et leurs appels dans `App.jsx` pour gérer les requêtes, le chargement et les erreurs.

## Périmètre et décisions

La sélection d’une catégorie ouvre un formulaire. Après envoi simulé, la remontée apparaît dans le suivi avec le statut « Reçu », le service concerné et une première étape. Les ajouts sont conservés en mémoire jusqu’au rechargement. Les notifications et les conseils sont des exemples.

Le logo rouge officiel remplace le mot-symbole de la maquette. La carte d’action utilise le bordeaux officiel pour le contraste du texte blanc, avec un liseré rouge Transdev. Sur ordinateur, la colonne mobile reste centrée. Les indicateurs système factices de la maquette sont omis.

Dans l’environnement Cloud, l’installation a nécessité un cache npm inscriptible (`npm ci --cache /tmp/transdev-npm-cache`). Lucide React fournit les pictogrammes.

Le dock Vite DevTools est désactivé dans `vite.config.js` car il recouvrait la navigation sur petit écran.
