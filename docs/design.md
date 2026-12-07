# Design et UX

> Propriétaire : TODO · Dernière revue : 2026-12-07 · Charte : section 4.1 du dossier du sujet et Brand Book Transdev 2024 (dépôt du sujet)

## Charte Transdev

Le respect de la charte est un critère du jury ([vision.md](vision.md#critères-du-jury)).

| Élément     | Règle de la charte                                                                                                                                                                                                                                                                                                                                                                           |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Couleurs    | Rouge Transdev `#FF0000` (actions fortes, urgence, alertes prioritaires, en-têtes), blanc `#FFFFFF` (fonds de cartes), noir profond `#1E1E1E` (texte principal)                                                                                                                                                                                                                              |
| Secondaires | Bordeaux `#920024`, corail `#EA5045`, pêche `#ED936D`, bleu `#0077A3`, sarcelle `#36A5AC`, prune `#392150`, gris fond `#F3F3F3`, gris filet `#D6D6D6`                                                                                                                                                                                                                                        |
| Typographie | Verdana : Bold pour les titres d'écran et les alertes (mots-clés d'urgence en majuscules), Regular pour le corps. Le Brand Book en fait la police « de bureau » et de substitution ; la police institutionnelle Karbon est protégée par le droit d'auteur                                                                                                                                    |
| Formes      | Angles droits : `borderRadius: 0` sur boutons, cartes, modales et badges ; aplats nets et contrastés                                                                                                                                                                                                                                                                                         |
| Contrastes  | Texte `#1E1E1E` sur blanc ou gris clair ; texte blanc sur `#FF0000` ou `#920024`                                                                                                                                                                                                                                                                                                             |
| Logos       | Fichiers officiels seulement, fournis dans le dépôt du sujet (`04_Resources/Charte Transdev/`) : logo Transdev Le Havre rouge (fond clair), blanc (fond rouge, sombre ou photo), noir (monochrome) en PNG HD ; symbole seul en SVG et PNG pour l'icône d'app et le favicon. Marge libre, proportions et couleurs d'origine ; jamais le logo rouge sur fond sombre ni le blanc sur fond clair |
| Icônes      | Bibliothèque libre, style sobre et cohérent (trait plein ou contour)                                                                                                                                                                                                                                                                                                                         |

Points d'application :

- Texte blanc sur `#FF0000` : contraste 4,0:1, sous le seuil WCAG AA du texte courant (4,5:1) ; le réserver aux titres et boutons en gras ou en grand, et utiliser `#920024` (9,3:1) pour du texte courant sur fond coloré. Le rouge sur fond sombre `#1E1E1E` donne 4,2:1 : même réserve pour un thème sombre.
- Verdana est installée sur iOS, Windows et macOS, **pas sur Android** : dans l'APK et dans Chrome Android, il faut embarquer une police (licence à vérifier) ou accepter une police de repli.
- L'icône, le splash, le favicon et l'en-tête utilisent les logos officiels. La police (système) et les styles des composants restent provisoires (`❓ D-27`).

| Élément      | Valeur actuelle                                                                                                                                                                                                                                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Couleur      | Rouge `#FF0000` (`BRAND` dans `apps/app/app.config.ts`, `colors.brand` dans `apps/app/src/shared/ui.tsx`) : en-tête, couleur de thème ; fond blanc pour l'icône et le splash                                                                                                 |
| Typographie  | Police système (provisoire)                                                                                                                                                                                                                                                  |
| Logo / icône | Fichiers officiels dans `apps/app/assets/source/` (symbole SVG, logos Transdev Le Havre rouge et blanc). Icône, icône adaptative, favicon et icônes web : symbole rouge sur blanc ; splash : logo rouge sur blanc ; en-tête : logo blanc sur rouge (`assets/logo-white.png`) |
| Maquettes    | TODO : lien Figma                                                                                                                                                                                                                                                            |

Régénérer les PNG (`apps/app/assets/`, `apps/app/public/`) depuis `assets/source/` : symbole rendu en SVG puis centré sur un carré blanc, à 56 % de la largeur (50 % sur fond transparent pour l'icône adaptative Android), logos recadrés sur leur contenu. Icône adaptative : le pixel visible le plus éloigné du centre est à 0,28 du côté, dans la zone sûre de rayon 0,306 (33 dp sur 108 dp) ; les coins du rectangle englobant du symbole sont vides, ne pas mesurer sur ce rectangle.

## Principes mobiles

Exigences du sujet ([vision.md](vision.md#contraintes-du-sujet)) :

- Utilisable **seulement à l'arrêt** : aucune notification ni interaction pensée pour la conduite, aucun son à l'oreille.
- Fonctions clés en 2 à 3 actions au plus ; prise en main sans mode d'emploi.
- Téléphone tenu à une main, en portrait, écrans HD / Full HD.
- Grandes zones tactiles (au moins 48 × 48 dp, utilisables avec des gants) ; respect des encoches (react-native-safe-area-context ; l'en-tête d'Expo Router les gère déjà).
- Contrastes élevés de jour comme de nuit (reflets en cabine, services de nuit). Thème clair seul pour l'instant (`userInterfaceStyle: light` dans `app.config.ts`) ; thème sombre à refaire avec la charte (`useColorScheme`).
- Contenus critiques lisibles hors ligne ; états vides, chargement, erreur et hors ligne prévus pour chaque écran.
- Ton bienveillant : aucun score, classement ou jugement du conducteur.

## Accessibilité

Objectif RGAA / WCAG 2.2 AA : contrastes, libellés des contrôles, navigation au lecteur d'écran (TalkBack, VoiceOver), textes agrandis. Le lot facultatif F3 (lecture vocale, haute visibilité, vieillissement) et l'atelier accessibilité du mardi 8 décembre complètent ces repères.

## Écrans

| Écran   | Fonctionnalité                           | Maquette | Statut     |
| ------- | ---------------------------------------- | -------- | ---------- |
| Accueil | [F-000](features/F-000-squelette-app.md) | —        | Provisoire |
