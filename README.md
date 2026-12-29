# PliQuartz

[**Essayer les six projets**](https://pliquartz.github.io/) · [**Try all six projects**](https://pliquartz.github.io/#en/pochoir)

Un trait traverse deux cadres. Le stylo doit-il se lever au milieu du dessin ? Passez de **Direct** à **evenodd** puis à **nonzero**. Le même fichier, à une règle près, produit deux traits courts ou un seul trait long.

One stroke crosses two outlines. Should the pen lift halfway across? Switch from **Direct** to **evenodd**, then **nonzero**. Only the clipping rule changes between the last two examples. Compare the gap with the result in Pochoir.

| Essai · Preview | À vérifier · Check | Source |
|---|---|---|
| [Pochoir](https://pliquartz.github.io/#pochoir) · [English](https://pliquartz.github.io/#en/pochoir) | De 44 à 76 mm, le stylo se lève-t-il ? · A 32 mm gap or one continuous line? | [evenodd](https://github.com/PliQuartz/pochoir/blob/v1.0.1/exemples/reserve.svg) · [nonzero](https://github.com/PliQuartz/pochoir/blob/v1.0.1/exemples/plein.svg) |
| [Fond de boîte](https://pliquartz.github.io/#boite) · [English](https://pliquartz.github.io/#en/boite) | Le rang 3 de la tulipe avec 9 pièces vertes · The next row with 9 green tiles | [tulipe.json](https://github.com/PliQuartz/fond-de-boite/blob/v1.1.0/exemples/tulipe.json) |
| [Les 28 poses](https://pliquartz.github.io/#poses) · [English](https://pliquartz.github.io/#en/poses) | Longueurs AB et BC entre les poses 10 et 11 · Side lengths between frames | [mesures.csv](https://github.com/PliQuartz/les-28-poses/blob/v1.0.1/mesures.csv) |
| [Rattrape](https://pliquartz.github.io/#rattrape) · [English](https://pliquartz.github.io/#en/rattrape) | Le dernier départ possible avant la visio de 09:30 · Latest restart without moving the call | [Dessin · Drawing](https://github.com/PliQuartz/rattrape/blob/v1.2.1/exemples.js) |
| [Raccord SRT](https://pliquartz.github.io/#raccord) · [English](https://pliquartz.github.io/#en/raccord) | La durée de la cloche entre les repères 4 et 5 · How long does the bell ring after the edit? | [pont.html](https://pliquartz.github.io/raccord-srt/pont.html#r4-avant) |
| [Écho seul](https://pliquartz.github.io/#echo) · [English](https://pliquartz.github.io/#en/echo) | Où revient le choc en (13, 51) ? · Peak location after 480 steps in each tank | [zone.csv](https://github.com/PliQuartz/echo-seul/blob/v1.1.0/donnees/zone.csv) |

## Hors ligne · Offline

Téléchargez les sources du site et ouvrez `index.html`. Les six aperçus utilisent JavaScript et fonctionnent hors ligne. Les liens vers les projets, les versions et les ZIP nécessitent une connexion. Les dessins reprennent les valeurs des exemples indiqués. Le polygone utilise les pas 1800, 1900 et 2000 de la loi `cam`.

Download the site sources and open `index.html`. The six previews use JavaScript and run offline without a build step. Links to the projects, releases and ZIP files require a connection. Each drawing uses values from the example in the table. The polygon uses samples 1800, 1900 and 2000 from the `cam` data.

## Vérifier · Check

Le premier lien au clavier mène aux commandes de l’essai. Dans **Raccord SRT**, passez à **Même texte**, puis en anglais. La cloche doit toujours durer 1,4 s. [Signalez un écart](https://github.com/PliQuartz/pliquartz.github.io/issues) en précisant l’essai, la langue et la commande. Gardez vos fichiers et vos captures privés.

The first keyboard link jumps to the preview controls. In **Raccord SRT**, choose **Same text**, then switch to French. The bell should still last 1.4 seconds. To [report a mismatch](https://github.com/PliQuartz/pliquartz.github.io/issues), give the preview, language and control you used. Leave private files and screenshots out of reports.

PliQuartz · [MIT](LICENSE)
