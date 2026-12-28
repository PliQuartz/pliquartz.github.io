# PliQuartz

[**Essayer les cinq projets**](https://pliquartz.github.io/) · [**Try the five projects**](https://pliquartz.github.io/#en/boite)

Une mosaïque inachevée, une minute de retard, une fin de sous-titre, la trace d’un choc et un mouvement entre deux images. Choisissez une expérience, changez une valeur, puis ouvrez le projet complet pour vérifier le résultat.

Five small interactive previews, each tied to a worked example. Pick a project, change one value, then open the full version to check the result.

| Essai · Preview | Point de comparaison · Check | Sources |
|---|---|---|
| [Fond de boîte](https://pliquartz.github.io/#boite) · [English](https://pliquartz.github.io/#en/boite) | La tulipe, 8 puis 9 pièces C et pose du rang 3 · Resume a mosaic | [tulipe.json](https://github.com/PliQuartz/fond-de-boite/blob/v1.0.0/exemples/tulipe.json) |
| [Les 28 poses](https://pliquartz.github.io/#poses) · [English](https://pliquartz.github.io/#en/poses) | AB et BC entre les poses 10 et 11 · Side lengths between frames | [mesures.csv](https://github.com/PliQuartz/les-28-poses/blob/v1.0.0/mesures.csv) |
| [Rattrape](https://pliquartz.github.io/#rattrape) · [English](https://pliquartz.github.io/#en/rattrape) | Dessin, de 09:12 à 09:16, ordre inchangé · Same workshop order | [Drawing](https://github.com/PliQuartz/rattrape/tree/v1.2.0) |
| [Raccord SRT](https://pliquartz.github.io/#raccord) · [English](https://pliquartz.github.io/#en/raccord) | Décalage commun de 1,8 s · Cues 4 and 9 after a 1.8 s shift | [rapport.html](https://github.com/PliQuartz/raccord-srt/blob/v1.0.0/rapport.html) |
| [Écho seul](https://pliquartz.github.io/#echo) · [English](https://pliquartz.github.io/#en/echo) | Choc au point (13, 51), 480 pas · Peak location in two tanks | [zone.csv](https://github.com/PliQuartz/echo-seul/blob/v1.0.0/donnees/zone.csv) |

## Hors ligne · Offline

Téléchargez les sources et ouvrez `index.html`. Les cinq aperçus fonctionnent avec JavaScript sans bibliothèque, compte ni connexion. Les liens vers les expériences complètes et leurs ZIP nécessitent une connexion. Les coordonnées du polygone sont extraites de la loi `cam` aux pas 1800, 1900 et 2000. Les quatre autres exemples utilisent les valeurs des versions indiquées.

Download the sources and open `index.html`. The previews need JavaScript and work offline without a build step. Online links lead to the complete projects and their ZIP files. The polygon uses samples 1800, 1900 and 2000 from the `cam` data. The other four examples use values from the linked releases.

## Vérifier · Check

Dans la tulipe, passez de 8 à 9 pièces vertes. Le rang 3 indique AABBBAAA. Dans Les 28 poses, passez en anglais à mi-temps. BC doit toujours mesurer 70,77. Avec le clavier, le premier lien mène directement aux commandes de l’essai. Si vous constatez un écart, [indiquez le projet, la langue et le bouton](https://github.com/PliQuartz/pliquartz.github.io/issues). Gardez vos fichiers personnels sur votre appareil.

Select 9 green tiles in the tulip preview. Row 3 should read AABBBAAA. In 28 frames, switch to French halfway between the two frames. BC should still read 70.77, written as 70,77. The first keyboard link jumps to the preview controls. To [report a problem](https://github.com/PliQuartz/pliquartz.github.io/issues), include the project, language and button name. Leave private files out of reports.

PliQuartz · [MIT](LICENSE)
