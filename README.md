# PliQuartz

[**Douze essais dans le navigateur**](https://pliquartz.github.io/) · [**Try twelve projects in your browser**](https://pliquartz.github.io/#en/jeu)

Deux ports, deux îles. Une seule carte permet de traverser à pied. En **B4**, les deux montrent de l’eau. Essayez **B1** et **B3** pour trouver une différence. Avec [les six cartes du jeu](https://pliquartz.github.io/deux-questions/), vous avez droit à deux questions pour décider si la traversée est possible.

Two ports, two islands. Only one map has a path between the ports. Both show water at **B4**. Try **B1** and **B3** to find a difference. With [all six maps](https://pliquartz.github.io/deux-questions/#en), you have two questions to decide whether you can cross.

## Outils · Tools

| Essai · Preview | À vérifier · Check | Source |
|---|---|---|
| [Pochoir](https://pliquartz.github.io/#pochoir) · [English](https://pliquartz.github.io/#en/pochoir) | De 44 à 76 mm, le stylo se lève-t-il ? · A 32 mm gap or one continuous line? | [evenodd](https://github.com/PliQuartz/pochoir/blob/v1.0.1/exemples/reserve.svg) · [nonzero](https://github.com/PliQuartz/pochoir/blob/v1.0.1/exemples/plein.svg) |
| [Fond de boîte](https://pliquartz.github.io/#boite) · [English](https://pliquartz.github.io/#en/boite) | Le rang 3 de la tulipe avec 9 pièces vertes · The next row with 9 green tiles | [tulipe.json](https://github.com/PliQuartz/fond-de-boite/blob/v1.2.0/exemples/tulipe.json) |
| [Rattrape](https://pliquartz.github.io/#rattrape) · [English](https://pliquartz.github.io/#en/rattrape) | Le dernier départ possible avant la visio de 09:30 · Latest restart without moving the call | [Dessin · Drawing](https://github.com/PliQuartz/rattrape/blob/v1.2.1/exemples.js) |
| [Raccord SRT](https://pliquartz.github.io/#raccord) · [English](https://pliquartz.github.io/#en/raccord) | La durée de la cloche entre les repères 4 et 5 · How long does the bell ring after the edit? | [pont.html](https://pliquartz.github.io/raccord-srt/pont.html#r4-avant) |
| [Sous le trait](https://pliquartz.github.io/#registre) · [English](https://pliquartz.github.io/#en/registre) | Le même sous-total pour février et juin · Two ways to reach 61.5 mm | [rain.json](https://github.com/PliQuartz/sous-le-trait/blob/v1.0.0/exemples/rain.json) |

## Découvertes · Discoveries

| Essai · Preview | À vérifier · Check | Source |
|---|---|---|
| [Le piège du 50/50](https://pliquartz.github.io/#jeu) · [English](https://pliquartz.github.io/#en/jeu) | Une case qui sépare les cartes 1 et 2 · A square that tells maps 1 and 2 apart | [cotes.js](https://github.com/PliQuartz/deux-questions/blob/v1.0.0/cotes.js) |
| [Les 28 poses](https://pliquartz.github.io/#poses) · [English](https://pliquartz.github.io/#en/poses) | Longueurs AB et BC entre les poses 10 et 11 · Side lengths between frames | [mesures.csv](https://github.com/PliQuartz/les-28-poses/blob/v1.0.1/mesures.csv) |
| [Écho seul](https://pliquartz.github.io/#echo) · [English](https://pliquartz.github.io/#en/echo) | Où revient le choc en (13, 51) ? · Peak location after 480 steps in each tank | [zone.csv](https://github.com/PliQuartz/echo-seul/blob/v1.1.0/donnees/zone.csv) |
| [L’aire en commun](https://pliquartz.github.io/#aire) · [English](https://pliquartz.github.io/#en/aire) | À qui la moyenne profite-t-elle en K puis en Q ? · Who gets closer at K, then at Q? | [cartes.csv](https://github.com/PliQuartz/aire-en-commun/blob/v1.0.0/cartes.csv) |
| [La quatrième frappe](https://pliquartz.github.io/#frappe) · [English](https://pliquartz.github.io/#en/frappe) | Le pas 13 sur la paire 04 · Step 13 on pair 04 | [paires.js](https://github.com/PliQuartz/la-quatrieme-frappe/blob/v1.0.0/donnees/paires.js) |
| [Deux lectures](https://pliquartz.github.io/#lectures) · [English](https://pliquartz.github.io/#en/lectures) | Les gris N et S avant arrondi · Gray values in N and S before rounding | [PNG](https://github.com/PliQuartz/deux-lectures/blob/v1.0.0/png/README.md) |
| [Une place de plus](https://pliquartz.github.io/#place) · [English](https://pliquartz.github.io/#en/place) | Élargir un titre de 9 à 10 places · Where does the fourth line come from? | [composition.js](https://github.com/PliQuartz/une-place-de-plus/blob/v1.0.0/composition.js) |

## Hors ligne · Offline

Téléchargez les sources du site et ouvrez `index.html`. Les douze aperçus utilisent JavaScript et fonctionnent hors ligne. Les liens vers les projets, les versions et les ZIP nécessitent une connexion. Les dessins reprennent les données des exemples indiqués. Le polygone utilise les pas 1800, 1900 et 2000 de la loi `cam`.

Download the site sources and open `index.html`. All twelve previews use JavaScript and run offline without a build step. Links to the projects, releases and ZIP files require a connection. Each drawing uses values from the example in the table. The polygon uses samples 1800, 1900 and 2000 from the `cam` data.

## Vérifier · Check

Dans le sommaire, choisissez **Horaires**. Appuyez sur Tab puis Espace. La reprise à **09:15** permet d’arriver à **09:30**. Le bouton Précédent du navigateur vous ramène à la ligne choisie. [Signalez un écart](https://github.com/PliQuartz/pliquartz.github.io/issues) en précisant l’essai, la langue et la commande. Gardez vos fichiers et vos captures privés.

In the index select **Schedules**, then press Tab and Space. Resuming at **09:15** gets you to **09:30**. Use the browser’s Back button to return to the same row. To [report a mismatch](https://github.com/PliQuartz/pliquartz.github.io/issues), give the preview, language and control you used. Leave private files and screenshots out of reports.

PliQuartz · [MIT](LICENSE)
