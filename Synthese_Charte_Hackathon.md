# 4.1 — Charte graphique Transdev

Repères essentiels du **Brand Book officiel Transdev 2024** ([`fr_transdev-brandbook_2024.pdf`](fr_transdev-brandbook_2024.pdf)) pour concevoir une interface mobile cohérente avec l'identité du groupe.

## 1. Principes visuels

* **Couleurs dominantes** : Rouge Transdev (`#FF0000`), Noir (`#1E1E1E`) et Blanc (`#FFFFFF`).
* **Typographie** : `Verdana` (police système et web officielle Transdev).
* **Géométrie** : Angles droits (`border-radius: 0px`) sur les boutons, cartes et encadrés.
* **Logos** : Utiliser exclusivement les fichiers fournis sans déformation ni modification de couleur.

## 2. Logos Transdev Le Havre

Les déclinaisons officielles du logo et du symbole à fond transparent sont fournies dans ce dossier :

| Aperçu | Fichier | Version | Usage |
| :---: | :--- | :--- | :--- |
| ![Logo rouge](Transdev_lehavre_red%20RVB%20HD.png) | `Transdev_lehavre_red RVB HD.png` | Rouge officiel | Version principale sur fond blanc ou gris clair (`#F3F3F3`). |
| ![Logo blanc](Transdev_lehavre_white%20RVB%20HD.png) | `Transdev_lehavre_white RVB HD.png` | Blanc négatif | Sur fond rouge Transdev, fond sombre (`#1E1E1E`) ou visuel photo. |
| ![Logo noir](Transdev_lehavre_black%20RVB%20HD.png) | `Transdev_lehavre_black RVB HD.png` | Noir monochrome | Affichages monochromes ou contraintes de contraste spécifiques. |
| ![Symbole Transdev](tra_symbol_RGB_HR.png) | `tra_symbol_rgb.svg` / `tra_symbol_RGB_HR.png` / `tra_symbol_RGB_LR.png` | Symbole seul | Icône d'application, favicon ou repère graphique (vectoriel, HD et léger). |

**Contraintes d'utilisation :** conserver une marge libre autour du logo équivalente au moins à la hauteur de la tête du symbole humain ; respecter les proportions d'origine ; ne pas changer les couleurs ni dissocier le symbole du texte « Transdev Le Havre » ; ne pas poser le logo rouge sur fond sombre ni le logo blanc sur fond clair.

## 3. Palette de couleurs

### Couleurs primaires

| Nom | HEX | RVB | Rôle dans l'interface |
| :--- | :--- | :--- | :--- |
| Rouge Transdev | `#FF0000` | `255, 0, 0` | Actions fortes, boutons d'urgence, alertes prioritaires, en-têtes |
| Blanc Transdev | `#FFFFFF` | `255, 255, 255` | Fonds de cartes, texte sur aplats colorés |
| Noir profond | `#1E1E1E` | `30, 30, 30` | Texte principal sur fond clair |

### Palette secondaire

| Teinte | HEX | RVB |
| :--- | :--- | :--- |
| Bordeaux | `#920024` | `146, 0, 36` |
| Corail | `#EA5045` | `234, 80, 69` |
| Pêche | `#ED936D` | `237, 147, 109` |
| Bleu Transdev | `#0077A3` | `0, 119, 163` |
| Sarcelle | `#36A5AC` | `54, 165, 172` |
| Prune | `#392150` | `57, 33, 80` |
| Gris fond écran | `#F3F3F3` | `243, 243, 243` |
| Gris filet | `#D6D6D6` | `214, 214, 214` |

## 4. Typographie : standard Verdana

`Verdana` est la police système et web officielle désignée par le Brand Book pour les environnements numériques où la police propriétaire (*Karbon*) n'est pas installée. Disponible nativement sur iOS, Android, Windows et macOS, elle offre une bonne lisibilité à bout de bras ou sous des éclairages variables.

* **Spécifications officielles** : [Microsoft Typography — Verdana](https://learn.microsoft.com/en-us/typography/font-list/verdana)
* **Import webfont alternatif** : `https://fonts.cdnfonts.com/css/verdana`

Hiérarchie recommandée sur mobile :
* **Titres d'écrans et alertes** : `Verdana Bold` (majuscules sur les mots-clés d'urgence).
* **Sous-titres et onglets** : `Verdana Bold`.
* **Corps de texte et contenus détaillés** : `Verdana Regular`, dans une taille confortable à lire sur smartphone.

## 5. Composants d'interface et ergonomie

* **Angles droits stricts** : appliquer `border-radius: 0px` sur les cartes, boutons, modales et badges.
* **Cartes et structures** : privilégier des aplats nets et contrastés, structurés librement avec les couleurs de la palette officielle.
* **Contrastes** : texte `#1E1E1E` sur fond blanc ou gris clair ; texte `#FFFFFF` sur fond `#FF0000` ou `#920024`.
* **Iconographie** : le choix de la bibliothèque d'icônes est libre, sous réserve de conserver une cohérence graphique sobre (trait plein ou contour) et des zones tactiles confortables au pouce.
