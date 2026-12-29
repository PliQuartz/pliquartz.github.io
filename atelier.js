/* PliQuartz. Les aperçus utilisent les exemples fournis dans chaque version. */
(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const tous = s => [...document.querySelectorAll(s)];
  const ns = "http://www.w3.org/2000/svg";
  let en = false, page = "", etat = 0;
  const t = (fr,anglais) => en ? anglais : fr;
  const points = [[[-0.433883739118,0],[0,0],[0.270522086532,0.339223966973],[0.173973871675,0.762229334881],[-0.216941869559,0.950484433951],[-0.607857610793,0.762229334881],[-0.70440582565,0.339223966973]],[[-0.473868662473,0],[-0.04042181541,-0.019466120347],[0.165871260129,0.207995981361],[0.146405139782,0.641442828424],[-0.204614178747,0.896473291487],[-0.613470064238,0.769267128898],[-0.728899125536,0.351019318529]],[[-0.623489801859,0],[-0.200484433951,-0.096548214857],[0.138739533022,0.173973871675],[0.138739533022,0.607857610793],[-0.200484433951,0.878379697325],[-0.623489801859,0.781831482468],[-0.811744900929,0.390915741234]]];
  const couleur="var(--touche)", blanc="var(--creme)", encre="var(--panneau)";
  const refs = {
    registre:{
      nom:"Sous le trait", depot:"sous-le-trait", version:"1.0.0",
      titre:()=>"Sous le trait",
      sujet:()=>t("Relecture de registres","Transcription checks"),
      question:()=>t("Sur les 448,5 mm de l’année, il reste 61,5 mm pour février et juin. Les deux copies donnent cette somme. Février suffit-il à les départager ?","Of the year’s 448.5 mm, February and June account for 61.5 mm. Both copies fit. Is checking February enough to tell them apart?"),
      action:()=>t("Relire le registre","Check the register"),
      acces:()=>t("","#en"),
      complement:()=>t("Comment choisir une ligne","How to choose a row"),
      lien:"CALCUL.md",
      note:()=>t("Dans le registre, relevez le chiffre manuscrit de février. Le total permet de déduire juin. Gardez l’original pour vérifier la déduction.","In the register, record the handwritten number for February. The total gives you June. Keep the original to check that inference."),
      legende:()=>t("Pluie · février et juin","Rain · February and June"),
      etiquette:()=>t("Extrait","Excerpt"),
      consigne:()=>t("Afficher une copie ou relire février","Show a copy or check February"),
      choix:()=>[t("Copie A","Copy A"),t("Copie B","Copy B"),t("Original","Original")],
      resultat:k=>[
        t("A donne <b>18,6 + 42,9</b>. Les deux mois valent 61,5 mm.","A gives <b>18.6 + 42.9</b>. The two months add up to 61.5 mm."),
        t("B donne <b>18,8 + 42,7</b>. Le même total ne départage pas les deux lectures.","B gives <b>18.8 + 42.7</b>. The same total cannot settle the difference."),
        t("Le manuscrit porte <b>18,6</b>. Juin à 42,9 mm reste une déduction.","The original reads <b>18.6</b>. June’s 42.9 mm is still an inference.")
      ][k],
      rendu:pluie
    },
    place:{
      nom:"Une place de plus", depot:"une-place-de-plus", version:"1.0.0",
      titre:()=>t("Une place de plus","One character wider"),
      sujet:()=>t("Composition à chasse fixe","Monospaced type"),
      question:()=>t("Un mot déborde ? Coupez à la barre si le début et le tiret tiennent, jamais deux lignes de suite.","Word too long? Split at the bar if the first part and hyphen fit. Never split on two lines in a row."),
      action:()=>t("Composer quatre titres","Set four headlines"),
      acces:()=>t("","#en"),
      complement:()=>t("Essai au crayon","Pencil trial"),
      fichier:()=>t("ESSAI.txt","TRY.txt"),
      note:()=>t("Peut-on gagner une ligne en retirant une coupure ? Essayez aussi le titre avec et sans point final.","Can removing one break save a line? Try a headline with and without a full stop, too."),
      legende:()=>t("Le titre du lapin","A rabbit headline"),
      etiquette:()=>t("Une case par lettre","Fixed width"),
      consigne:()=>t("Largeur et première coupure","Width and first split"),
      choix:()=>[t("9 cases","9 slots"),t("10 cases","10 slots"),t("Lapin entier","Keep lapin")],
      resultat:k=>[
        t("<b>3 lignes</b> de neuf cases. « lapin » reste entier. La deuxième ligne finit par « de- ».","<b>3 lines</b> at nine slots. “lapin” stays whole. The second line ends in “de-”."),
        t("<b>4 lignes</b> à dix cases. « la- » tient, mais le trait interdit ensuite « pin de- ».","<b>4 lines</b> at ten slots. “la-” fits but rules out “pin de-” on the next line."),
        t("<b>3 lignes</b> à dix cases. En gardant « lapin » entier, « de- » tient à nouveau.","<b>3 lines</b> at ten slots. Keeping “lapin” whole allows “de-” again.")
      ][k],
      rendu:titreLapin
    },
    pochoir:{
      nom:"Pochoir", depot:"pochoir", version:"1.0.1",
      titre:()=>"<em>Pochoir</em>",
      sujet:()=>t("Dessin au traceur","Pen plotting"),
      question:()=>t("Un même trait traverse deux cadres. Le traceur doit-il lever le stylo au milieu ? Essayez les deux règles de découpe SVG.","One stroke crosses two outlines. Should the pen lift in the middle? Try both SVG clipping rules."),
      action:()=>t("Essayer sur le phare","Try the lighthouse"),
      acces:()=>t("#essai","#en/essai"),
      complement:()=>t("Découper un SVG","Trim an SVG"),
      lien:"README.md",
      note:()=>t("Choisissez « Direct » puis « Pochoir ». Les hachures quittent le faisceau. Python 3.12 ou 3.13 pour traiter vos fichiers.","Select Direct, then Pochoir. The hatch lines disappear from the beam. Use Python 3.12 or 3.13 for your own files."),
      legende:()=>t("Le trait du milieu","The middle stroke"),
      etiquette:()=>t("Papier 120 mm","120 mm sheet"),
      consigne:()=>t("Découpe du trait","Stroke clipping"),
      choix:()=>[t("Direct","Direct"),"evenodd","nonzero"],
      resultat:k=>[
        t("Sans découpe, le trait court de 4 à 116 mm. Longueur <b>112 mm</b>.","The untrimmed stroke runs from 4 to 116 mm. Length <b>112 mm</b>."),
        t("Deux traits de 32 mm séparés par <b>32 mm</b> de blanc.","Two 32 mm strokes with a <b>32 mm</b> gap."),
        t("Un seul trait de <b>96 mm</b>. Les deux contours tournent dans le même sens.","One <b>96 mm</b> stroke. The two outlines run in the same direction.")
      ][k],
      rendu:decoupe
    },
    boite:{
      nom:"Fond de boîte", depot:"fond-de-boite", version:"1.2.0",
      titre:()=>"Fond de boîte",
      sujet:()=>t("Mosaïque","Mosaic planner"),
      question:()=>t("Deux rangs sont collés. Il reste 31 pièces pour 32 cases. Un carré vert de plus suffit-il pour terminer la tulipe ?","Two rows are in place. You have 31 tiles left for 32 spaces. Is one more green tile enough to finish the tulip?"),
      action:()=>t("Ouvrir l’atelier","Open the workshop"),
      acces:()=>t("","#en"),
      complement:()=>t("Reprendre la tulipe","Find the missing tile"),
      lien:"README.md",
      note:()=>t("Dans Exemples, choisissez La tulipe. Le point marque une pièce rouge déjà comptée parmi les trois B du pot.","Under Examples, choose The tulip. The marked tile is one of the three red tiles in your stock."),
      legende:()=>t("La tulipe","The tulip"),
      etiquette:()=>t("8 × 6 cases","8 × 6 tiles"),
      consigne:()=>t("Étape de la mosaïque","Mosaic stage"),
      choix:()=>[t("8 vertes","8 green"),t("9 vertes","9 green"),t("Rang 3 posé","Row 3 laid")],
      resultat:k=>[
        t("20 A, 3 B, 8 C. Il manque <b>1 pièce</b>.","20 A, 3 B, 8 C. You’re <b>1 tile short</b>."),
        t("Stock exact. Au rang 3, posez <b>AABBBAAA</b>.","Enough for every space. Lay <b>AABBBAAA</b> in row 3."),
        t("Il reste <b>15 A, 0 B, 9 C</b> pour les 24 cases.","You have <b>15 A, 0 B, 9 C</b> left for 24 spaces.")
      ][k],
      rendu:tulipe
    },
    poses:{
      nom:"Les 28 poses", depot:"les-28-poses", version:"1.0.1",
      titre:()=>t("Les <em>28</em> poses","<em>28</em> frames"),
      sujet:()=>t("Géométrie","Geometry"),
      question:()=>t("Sur les photos 10 et 11, AB et BC ont la même longueur. Et à mi‑temps entre les deux prises ?","AB and BC are equal in frames 10 and 11. Are they still equal halfway in time?"),
      action:()=>t("Essayer les 28 poses","Explore all 28 frames"),
      acces:()=>t("#pose-10","#en-10"),
      complement:()=>t("Imprimer le pari · PDF","Print the challenge · PDF"),
      lien:"le-pari-des-deux-pointes.pdf",
      note:()=>t("Dans le navigateur, en français et en anglais. Deux feuilles A4 pour jouer à plusieurs.","Runs in English and French. The two-page A4 challenge is in French."),
      legende:()=>t("La photo manquante","The missing frame"),
      etiquette:()=>t("7 rails","7 tracks"),
      consigne:()=>t("Choisir un instant","Choose an instant"),
      choix:()=>[t("Pose 10","Frame 10"),t("Mi-temps","Halfway"),t("Pose 11","Frame 11")],
      resultat:k=>k===1?t("À 50 % du temps, AB vaut 100 et BC tombe à <b>70,77</b>.","Halfway in time, AB is 100 and BC drops to <b>70.77</b>."):t("AB et BC mesurent <b>100</b> sur cette photo.","AB and BC both measure <b>100</b> in this frame."),
      rendu:plaque
    },
    rattrape:{
      nom:"Rattrape", depot:"rattrape", version:"1.2.1",
      titre:()=>"Rattrape",
      sujet:()=>t("Atelier","Workshop"),
      question:()=>t("Tour de table, puis croquis. En gardant cet ordre, à quelle heure pouvez-vous reprendre au plus tard avant la visio de 09:30 ?","Introductions first, then sketching. Keeping that order, how late can you restart and still make the 09:30 call?"),
      action:()=>t("Recaler un atelier","Adjust a schedule"),
      acces:()=>t("","#en"),
      complement:()=>t("Mode d’emploi","Quick guide"),
      lien:"README.md",
      note:()=>t("En français et en anglais. Enregistrez le programme sur votre appareil et reprenez-le plus tard.","In English and French. Save the plan on your device and pick it up later."),
      legende:()=>t("L’atelier de dessin","Drawing workshop"),
      etiquette:()=>t("Reprise","Restart"),
      consigne:()=>t("Heure de reprise","Restart time"),
      choix:()=>["09:12","09:15","09:16"],
      resultat:k=>[
        t("Il reste <b>18 min</b> pour les présentations et les croquis.","<b>18 min</b> left for introductions and sketches."),
        t("Les croquis finissent à <b>09:30</b>, juste à temps.","Sketching ends at <b>09:30</b>, just in time."),
        t("Il manque <b>1 min</b>. La visio reste à 09:30.","<b>1 min</b> short. The call stays at 09:30.")
      ][k],
      rendu:horaire
    },
    raccord:{
      nom:"Raccord SRT", depot:"raccord-srt", version:"1.1.0",
      titre:()=>"Raccord <strong>SRT</strong>",
      sujet:()=>t("Sous-titres","Subtitles"),
      question:()=>t("Deux sous-titres apparaissent à la même seconde. Leurs numéros changent au montage. La cloche sonne-t-elle plus longtemps ?","Two captions start at the same second. Their numbers switch after an edit. Does the bell ring any longer?"),
      action:()=>t("Suivre la cloche","Follow the bell"),
      acces:()=>"pont.html#r4-avant",
      complement:()=>t("Comparer deux fichiers","Compare two files"),
      lien:"README.md",
      note:()=>t("Au n° 4, suivez « Voir le n° 5 (après) ». Tab puis Entrée pour revenir. Gardez vos propres rapports privés, ils contiennent les dialogues.","In the French report, follow “Voir le n° 5 (après)” at cue 4. Press Tab then Enter to return. Your own reports include the full dialogue. Keep them private."),
      legende:()=>t("Le pont","The bridge"),
      etiquette:()=>t("Avant / Après","Before / After"),
      consigne:()=>t("Comment comparer les répliques","How to match captions"),
      choix:()=>[t("Même numéro","Same number"),t("Même texte","Same text")],
      resultat:k=>k===0?t("Le panneau finit <b>600 ms</b> après la cloche. Deux textes différents.","The sign ends <b>600 ms</b> after the bell. Two different captions."):t("La cloche passe du 4 au 5. Sa durée reste de <b>1,4 s</b>.","The bell moves from cue 4 to 5. It still lasts <b>1.4 s</b>."),
      rendu:rapport
    },
    echo:{
      nom:"Écho seul", depot:"echo-seul", version:"1.1.0",
      titre:()=>"Écho <em>seul</em>",
      sujet:()=>t("Simulation","Simulation"),
      question:()=>t("Un capteur rejoue l’écho d’un choc. Les obstacles dans la cuve l’aident-ils à retrouver le point de départ ?","One sensor plays back the echo of an impact. Do the obstacles in the tank help locate its source?"),
      action:()=>t("Comparer les cuves","Compare the tanks"),
      acces:()=>t("#blind","#en-blind"),
      complement:()=>t("Refaire le calcul","Reproduce the result"),
      lien:"PROTOCOLE.md",
      note:()=>t("Simulation silencieuse. Dans l’expérience, gardez (13, 51) et rejouez avec les disques, puis choisissez « Vide ».","Keep (13, 51), select “Replay with discs”, then “Empty”. The simulation is silent."),
      legende:()=>t("Choc en (13, 51)","Impact at (13, 51)"),
      etiquette:()=>t("480 pas","480 steps"),
      consigne:()=>t("Contenu de la cuve","Tank contents"),
      choix:()=>[t("9 disques","9 discs"),t("Cuve vide","Empty tank")],
      resultat:k=>k===0?t("Le pic en (20, 48) manque la source de <b>7,6 cases</b>.","The peak at (20, 48) misses by <b>7.6 cells</b>."):t("Le pic en (13, 50) est à <b>1 case</b> de la source.","The peak at (13, 50) is <b>1 cell</b> from the source."),
      rendu:cuve
    },
    jeu:{
      nom:"Le piège du 50/50", depot:"deux-questions", version:"1.0.0",
      titre:()=>t("Le piège du <em>50/50</em>","The <em>50/50</em> trap"),
      sujet:()=>t("Jeu de logique","Logic game"),
      question:()=>t("Une seule de ces îles relie les deux ports par la terre, sans diagonale. En B4, les deux répondent « eau ». Quelle autre case les distingue ?","Only one island connects the two ports by land, with no diagonal steps. Both maps show water at B4. Which other square tells them apart?"),
      action:()=>t("Jouer avec six cartes","Play with six maps"),
      acces:()=>t("","#en"),
      complement:()=>t("Jouer à deux sur papier","Two players on paper"),
      suite:()=>t("#jouer","#play"),
      lien:"README.md",
      note:()=>t("Dans le jeu, une carte reste secrète. Posez deux questions pour décider si la traversée est possible. Vous pouvez adapter la seconde à la réponse.","In the game, one map stays hidden. Use two questions to decide if you can cross. You may choose the second after hearing the first answer."),
      legende:()=>t("Deux îles","Two islands"),
      etiquette:()=>t("Ports A1 et E1","Ports A1 and E1"),
      consigne:()=>t("Comparer une case des deux cartes","Compare one square on both maps"),
      choix:()=>["B4","B1","B3"],
      resultat:k=>k===2?t("<b>Terre puis eau.</b> B3 distingue ces deux cartes. La première permet de traverser.","<b>Land, then water.</b> B3 tells these maps apart. You can cross the first one."):t("En "+(k?"B1":"B4")+", <b>de l’eau</b> sur les deux cartes. La première seule permet de traverser.","At "+(k?"B1":"B4")+", <b>water</b> on both maps. Only the first has a crossing."),
      rendu:iles
    },
    aire:{
      nom:"L’aire en commun", depot:"aire-en-commun", version:"1.0.0",
      titre:()=>t("L’aire en commun","Pooling area estimates"),
      sujet:()=>t("Géométrie","Geometry"),
      question:()=>t("Quatre groupes mesurent le même triangle. Son aire vaut 10,125. Qui s’en approche en remplaçant sa mesure par la moyenne ?","Four groups measure the same triangle. Its area is 10.125. Who gets closer by swapping their estimate for the average?"),
      action:()=>t("Déplacer les grilles","Shift the grids"),
      acces:()=>t("","#en"),
      complement:()=>t("Défi A4 à imprimer","Print the A4 challenge"),
      fichier:()=>t("defi.html","challenge.html"),
      note:()=>t("Chaque signe dans le triangle compte pour un point dans son groupe. En Q, les quatre grilles ont glissé d’un quart de pas vers la gauche.","Count one point per mark inside the triangle for its group. At Q, all four grids have moved a quarter step to the left."),
      legende:()=>t("Quatre mesures","Four estimates"),
      etiquette:()=>t("Aire 10,125","Area 10.125"),
      consigne:()=>t("Position des quatre grilles","Four grid positions"),
      choix:()=>[t("K · départ","K · start"),t("Q · ¼ de pas","Q · ¼ step")],
      resultat:k=>k?t("15, 10, 10 et 10. Moyenne <b>11,25</b>. Seul A se rapproche.","15, 10, 10 and 10. Mean <b>11.25</b>. Only A gets closer."):t("10, 10, 10 et 6. Moyenne <b>9</b>. Seul D se rapproche.","10, 10, 10 and 6. Mean <b>9</b>. Only D gets closer."),
      rendu:grilles
    },
    frappe:{
      nom:"La quatrième frappe", depot:"la-quatrieme-frappe", version:"1.0.0",
      titre:()=>t("La quatrième frappe","The fourth hit"),
      sujet:()=>t("Rythme","Rhythm"),
      question:()=>t("Chaque anneau doit entourer un point plein. Et si l’on en ajoute un au pas 13 ?","Each ring must surround a solid dot. What if you add one at step 13?"),
      action:()=>t("Essayer les 24 paires","Try all 24 pairs"),
      acces:()=>t("","#en"),
      complement:()=>t("Découper les bandes A4","Cut out the A4 strips"),
      fichier:()=>t("feuille.svg","sheet.svg"),
      note:()=>t("Sur la paire 04, les points pleins sont les frappes. Le zéro est en haut. Tournez dans le sens des aiguilles d’une montre. Le son est facultatif.","Solid dots are hits on pair 04. Count clockwise from zero at the top. Sound is optional in the full experiment."),
      legende:()=>t("Paire 04","Pair 04"),
      etiquette:()=>t("Départ 8","Start at 8"),
      consigne:()=>t("Nombre de trous sur la paire 04","Number of holes on pair 04"),
      choix:()=>[t("3 trous","3 holes"),t("4 trous","4 holes")],
      resultat:k=>k?t("Au pas 13, <b>B seul</b> a une frappe. Le cercle vide de A casse la série.","At step 13, <b>only B</b> has a hit. The empty ring breaks the run on A."):t("Trois trous, trois frappes sur <b>A et B</b> aux pas 8, 10 et 11.","Three holes, three hits on <b>A and B</b> at steps 8, 10 and 11."),
      rendu:disques
    },
    lectures:{
      nom:"Deux lectures", depot:"deux-lectures", version:"1.0.0",
      titre:()=>t("Deux lectures","Read it twice"),
      sujet:()=>t("Données · PNG","Data · PNG"),
      question:()=>t("Les deux pixels du milieu diffèrent d’une unité sur 65 536 niveaux de gris. Lesquels atteignent le seuil choisi ?","The middle pixels are one unit apart on a scale of 65,536 grays. Which ones reach your threshold?"),
      action:()=>t("Tester l’arrondi","Test the rounding"),
      acces:()=>t("#png","#en-png"),
      complement:()=>t("Autre essai · YAML","Also try YAML"),
      fichier:()=>t("","#en"),
      note:()=>t("Comparez ensuite les valeurs exactes au résultat d’une lecture sur 8 bits. Les exemples et les tests Python et Node.js sont fournis.","Compare the original values with the result of an 8-bit read. The examples and the Python and Node.js tests are included."),
      legende:()=>t("Pixel du milieu","Middle pixel"),
      etiquette:()=>t("Gris 16 bits","16-bit gray"),
      consigne:()=>t("Niveau de gris minimal","Minimum gray value"),
      choix:()=>["1023","1024","1025"],
      resultat:k=>[
        t("N vaut 1023, S vaut 1024. <b>Les deux</b> atteignent le seuil.","N is 1023, S is 1024. <b>Both</b> reach the threshold."),
        t("N vaut 1023, S vaut 1024. <b>S seul</b> atteint le seuil.","N is 1023, S is 1024. <b>Only S</b> reaches the threshold."),
        t("N vaut 1023, S vaut 1024. <b>Aucun</b> n’atteint le seuil.","N is 1023, S is 1024. <b>Neither</b> reaches the threshold.")
      ][k],
      rendu:seuil
    }
  };

  // Dessins vectoriels calculés à partir de l'exemple. Les nombres restent lisibles sous les commandes.
  const xy=(x,y)=>x.toFixed(3)+" "+y.toFixed(3);
  function trait(x,y,u,v,c=blanc,w=2,style=""){
    return '<path d="M'+xy(x,y)+'L'+xy(u,v)+'" stroke="'+c+'" stroke-width="'+w+'" '+style+'/>';
  }
  function rond(x,y,r,f="none",c=blanc,w=1,extra=""){
    return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" '+extra+'/>';
  }
  function texte(x,y,s,r=20,c=blanc,ancre="middle",gras=600){
    return '<text x="'+x+'" y="'+y+'" text-anchor="'+ancre+'" fill="'+c+'" font-size="'+r+'" font-weight="'+gras+'">'+s+'</text>';
  }
  // La tulipe de la version 1.2.0. Les deux premiers rangs sont déjà collés.
  const rangs=["AABAABAA","AABBBBAA","AABBBAAA","AAACCACA","ACACCACA","AACCAAAA"];
  function tulipe(k){
    const col={A:"#ffe9b6",B:"#db452c",C:"#2a715b"};
    const pots=[[20,3,8],[20,3,9],[15,0,9]][k];
    const fixes=k===2?3:2;
    const carre=(x,y,z,ton,bord="",r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+z+'" height="'+z+'" rx="'+r+'" fill="'+ton+'" '+bord+'/>';
    let s="";
    for(let j=0;j<6;j++){
      const y=35+j*44;
      if(j<fixes)s+='<path d="M5 '+(y+19)+'l7 7 13-15" fill="none" stroke="'+blanc+'" stroke-width="4" stroke-linecap="round"/>';
      if(j===fixes)s+='<path d="M3 '+(y+20)+'h21m-10-10 10 10-10 10" stroke="'+couleur+'" stroke-width="4" fill="none" stroke-linejoin="round"/>';
      for(let i=0;i<8;i++){
        const x=36+i*44,c=rangs[j][i],repere=j===2&&i===2&&k<2;
        const pose=j<fixes, libre=!pose&&!repere&&k===0;
        s+='<g data-case="'+(j*8+i)+'">';
        if(libre)s+=carre(x,y,39,"#ffffff0d",'stroke="#f8f4dd88" stroke-width="1.8" stroke-dasharray="5 4"');
        else{
          s+=carre(x,y,39,col[c],'stroke="#ffffef80" stroke-width="1"');
          if(!pose||c!=="A")s+=texte(x+19.5,y+27,c,22,c==="A"?"#102725":"#fffef7","middle",750);
          if(repere)s+=rond(x+32,y+6,6,"#142121",blanc,2);
        }
        s+='</g>';
      }
    }
    s+=trait(35,32+fixes*44,384,32+fixes*44,couleur,2.6,'stroke-dasharray="7 5"');
    s+=texte(455,71,t("En pot","Stock"),21,blanc);
    for(let i=0;i<3;i++){
      const c="ABC"[i],y=94+58*i;
      s+=carre(410,y,38,col[c],'stroke="#ffffff70" stroke-width="1"');
      s+=texte(429,y+27,c,21,c==="A"?"#102725":"#fffef7");
      s+=texte(505,y+29,pots[i],28,i===2?couleur:blanc,"end");
    }
    return s;
  }
  function plaque(k){
    // mesures.csv, loi cam, pas 1800, 1900 et 2000. L’axe y du fichier pointe vers le haut.
    const taille=240, cx=309, cy=272;
    const dessin=points[k].map(([x,y])=>[cx+taille*x,cy-taille*y]);
    let s='<g opacity=".42" stroke-linecap="round">';
    for(let i=0;i<7;i++){
      const a=2*i*Math.PI/14, u=Math.cos(a),v=-Math.sin(a);
      s+=trait(cx-taille*u,cy-taille*v,cx+taille*u,cy+taille*v,blanc,1.25);
      for(const signe of [-1,1]){
        s+=rond(cx+taille*u*signe,cy+taille*v*signe,4,encre,blanc,1.25);
      }
    }
    s+=rond(cx,cy,taille,"none",blanc,1,'stroke-dasharray="2 6"')+'</g>';
    for(let j=0;j<112;j++){
      const a=2*Math.PI*j/112, u=Math.cos(a),v=-Math.sin(a), l=j%4?4:10;
      s+=trait(cx+(taille+6)*u,cy+(taille+6)*v,cx+(taille+6+l)*u,cy+(taille+6+l)*v,blanc,1.4,'opacity=".5"');
    }
    s+='<polygon points="'+dessin.map(p=>xy(...p)).join(" ")+'" fill="#79dfbf" fill-opacity=".25" stroke="'+blanc+'" stroke-width="3"/>';
    if(k===1){
      const [x,y]=dessin[1],[u,v]=dessin[2],z=taille*Math.sin(Math.PI/7)/Math.hypot(u-x,v-y);
      const a=x+z*(u-x),b=y+z*(v-y);
      s+=rond(x,y,taille*Math.sin(Math.PI/7),"none",couleur,2,'stroke-dasharray="4 6"');
      s+=rond(a,b,8,encre,couleur,2);
    }
    for(let i=0;i<2;i++)s+=trait(...dessin[i],...dessin[i+1],couleur,7);
    dessin.forEach(([x,y],i)=>{
      s+=rond(x,y,i<3?17:8,i<3?couleur:blanc,encre,2);
      if(i<3)s+=texte(x,y+7,"ABC"[i],21,encre,"middle",700);
    });
    s+=texte(15,45,"AB",18,blanc,"start")+texte(15,76,"100",29,couleur,"start");
    s+=texte(15,124,"BC",18,blanc,"start")+texte(15,155,k===1?t("70,77","70.77"):"100",29,couleur,"start");
    return s;
  }

  function horaire(k){
    // Les deux premières séquences de Dessin. L'heure fixe impose une borne à la fin du bloc.
    const debut=[12,15,16][k],a=[6,5,5][k],b=[12,10,10][k],x=m=>37+18*(m-8);
    let s="";
    for(let m=9;m<=32;m++){
      s+=trait(x(m),98,x(m),242,blanc,1,'opacity=".19"');
      s+=trait(x(m),87,x(m),m%5===0?99:94,blanc,1.6);
      if(m%5===0)s+=texte(x(m),76,"09:"+m,18,m===30?couleur:blanc);
    }
    const bord=x(debut),fin=x(debut+a+b);
    s+='<rect x="'+bord+'" y="114" width="'+(18*a-2)+'" height="102" fill="'+blanc+'"/>';
    s+='<rect x="'+x(debut+a)+'" y="114" width="'+(18*b)+'" height="102" fill="'+couleur+'"/>';
    s+=texte(bord+9*a,163,String(a),38,encre)+texte(bord+9*a,192,"min",18,encre);
    s+=texte(fin-9*b,163,String(b),38,encre)+texte(fin-9*b,192,"min",18,encre);
    s+=trait(bord,99,bord,235,blanc,2)+texte(bord-10,260,"09:"+debut,20,blanc);
    s+=trait(x(30),85,x(30),246,encre,5)+trait(x(30),85,x(30),246,couleur,2.5);
    s+=texte(x(30),46,t("Visio","Call"),19,couleur);
    if(k===2){
      for(let y=119;y<208;y+=12)s+=trait(fin-16,y+9,fin-2,y,encre,2);
      s+=texte(x(30)+7,265,"+1",23,couleur);
    }
    s+=rond(38,305,7,blanc,blanc)+texte(56,311,t("Tour de table","Introductions"),19,blanc,"start");
    s+=rond(273,305,7,couleur,couleur)+texte(291,311,t("Croquis","Sketches"),19,blanc,"start");
    return s;
  }

  // Deux contours de même sens et la ligne des exemples reserve.svg et plein.svg.
  function decoupe(k){
    const X=x=>20+x*4, y=152;
    const intervalles=[[[4,116]],[[12,44],[76,108]],[[12,108]]][k];
    let s='<defs><pattern id="hachures" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(23)"><path d="M0 0V11" stroke="'+blanc+'" opacity=".24" stroke-width="3"/></pattern></defs>';
    const contours="M68 24 H452 V280 H68 Z M196 88 H324 V216 H196 Z";
    s+='<path d="'+contours+'" fill="url(#hachures)" fill-rule="'+(k===2?"nonzero":"evenodd")+'" stroke="'+blanc+'" stroke-dasharray="5 4" stroke-width="1.6"/>';
    for (const [g,d] of [[68,452],[196,324]]){
      const haut=g===68?24:88;
      s+='<path d="M'+((g+d)/2-8)+' '+(haut-6)+'l14 6 -14 6" stroke="'+blanc+'" stroke-width="3" fill="none"/>';
    }
    s+=trait(X(4),y,X(116),y,blanc,2,'stroke-dasharray="3 6" opacity=".5"');
    for(const [a,b] of intervalles){
      s+=trait(X(a),y,X(b),y,couleur,8);
      for (const x of [a,b]) {
        s+=rond(X(x),y,7.5,couleur,encre,2)+texte(X(x),y+37,String(x),21,couleur);
      }
    }
    for(let j=0;j<=120;j+=4)s+=trait(X(j),300,X(j),j%20?306:314,blanc,j%20?1:2);
    for(let j=0;j<=120;j+=20)s+=texte(X(j),332,String(j),18,blanc);
    return s;
  }
  function rapport(k){
    // Les repères 4 et 5 commencent ensemble. Seul le numéro de la cloche change.
    let s="";
    for(let i=0;i<2;i++){
      const y=i*151+22;
      s+='<rect x="16" y="'+y+'" width="488" height="138" rx="3" fill="#121c3d" fill-opacity=".82"/>';
      for(let j=0;j<19;j++)for(const bord of [6,124])
        s+='<rect x="'+(27+25.3*j)+'" y="'+(y+bord)+'" width="11" height="7" rx="1" fill="#b8c7eb" opacity=".55"/>';
      const panneau=i===1&&!k;
      s+=texte(36,y+49,(i?t("APRÈS","AFTER"):t("AVANT","BEFORE"))+"   "+(4+i*k),20,i?couleur:blanc,"start");
      s+=texte(481,y+49,(en?"8.000 → ":"8,000 → ")+(panneau?t("10,000","10.000"):t("9,400","9.400"))+" s",21,panneau?couleur:blanc,"end");
      s+=texte(260,y+98,panneau?"PONT LEVÉ":"[La cloche tinte]",31,panneau?couleur:blanc);
    }
    return s;
  }
  function cuve(k){
    // zone.csv, ligne 13,51. Le cadre respecte les dimensions 121 × 85 de la grille.
    const x=u=>53+3.45*u,y=v=>14+3.45*v;
    let s='<rect x="51.275" y="12.275" width="417.45" height="293.25" fill="#ffffff" fill-opacity=".045" stroke="'+blanc+'" stroke-width="1.4"/>';
    s+='<rect x="'+x(8.5)+'" y="'+y(8.5)+'" width="141.45" height="231.15" fill="none" stroke="'+blanc+'" stroke-dasharray="3 5" opacity=".7"/>';
    if(!k)for(const [a,b,r] of [[59,14,6],[61,41,7],[56,68,5],[77,25,7],[75,54,6],[81,75,4],[94,10,4],[96,39,6],[97,65,6]]){
      s+=rond(x(a),y(b),r*3.45,blanc,encre,1.7);
      for(let j=-2;j<=2;j++){
        const u=Math.sqrt(r*r*3.45*3.45-j*j*25);
        s+=trait(x(a)-u,y(b)+j*5,x(a)+u,y(b)+j*5,encre,1.1,'opacity=".62"');
      }
    }
    const px=x(k?13:20),py=y(k?50:48),sx=x(13),sy=y(51);
    s+=rond(x(111),y(34),8,couleur,couleur);
    s+=texte(x(115),y(34)-19,t("Capteur","Sensor"),18,blanc,"end");
    s+=trait(sx,sy,px,py,couleur,2.3);
    s+=rond(sx,sy,11,"none",blanc,2.5);
    s+=trait(px-8,py-8,px+8,py+8,couleur,3)+trait(px+8,py-8,px-8,py+8,couleur,3);
    s+=texte(x(12),y(22),"× "+t("Pic","Peak"),22,couleur,"start");
    s+=texte(x(12),y(31),"○ Source",20,blanc,"start");
    return s;
  }

  // Cartes 1 et 2. Les quatre côtés d'une case sont ses seules sorties.
  const ilots=[
    ["#.###","###..","####.","...##","###.#"],
    ["#..##","###..","#.###","..###","###.."]
  ];
  function iles(k){
    const ligne=[3,0,2][k], cote=42;
    let g="";
    ilots.forEach((carte,no)=>{
      const x=35+no*268, y=48;
      g+='<g data-ile="'+(no+1)+'" transform="translate('+x+' '+y+')">';
      for(let i=0;i<5;i++){
        g+=texte(cote*i+21,-9,"ABCDE"[i],22,i===1?couleur:blanc);
        g+=texte(-20,cote*i+29,i+1,22,i===ligne?couleur:blanc);
      }
      g+='<rect width="210" height="210" fill="#afe0df"/>';
      carte.forEach((rang,j)=>[...rang].forEach((c,i)=>{
        const u=cote*i,v=cote*j,terre=c==="#";
        g+='<g data-case="'+"ABCDE"[i]+(j+1)+'" data-sol="'+Number(terre)+'" transform="translate('+u+' '+v+')">';
        if(terre){
          g+='<rect width="42" height="42" fill="#ffe6a0"/>';
          if(j===0&&(i===0||i===4))g+=rond(21,21,10,"#102e31","#fffdf6",3);
          else if((i+j+no)%3===1)g+='<path d="M12 24l-3-5m10 4v-9m7 10 4-6" stroke="#b27b25" stroke-linecap="round" stroke-width="2.5"/>';
        }else{
          g+='<path d="M10 22q3-8 6 0t6 0 6 0 4 0" stroke="#176673" stroke-width="3" stroke-linecap="round" fill="none"/>';
        }
        g+='</g>';
      }));
      for(let i=1;i<5;i++){
        g+=trait(cote*i,0,cote*i,210,"#152a2e",1,'opacity=".32"')+trait(0,cote*i,210,cote*i,"#152a2e",1,'opacity=".32"');
      }
      g+=rond(63,ligne*cote+21,16,"none","#fff",9)+rond(63,ligne*cote+21,16,"none","#bd330f",5);
      if(!no){
        // Depuis le port de gauche, le chemin passe par B2 puis C2.
        g+='<path d="M21 21V63H105V21H189" fill="none" stroke="#132e30" stroke-width="4" stroke-dasharray="4 6" stroke-linecap="round"/>';
      }
      g+=texte(105,257,no===0?t("1 · Passage","1 · Crossing"):t("2 · Impasse","2 · Blocked"),23,blanc);
      g+='</g>';
    });
    return g;
  }

  // K et Q. Coordonnées en huitièmes de pas. Aucun point sur le bord ici.
  function grilles(k){
    let g="",recap="",n=[0,0,0,0];
    function repere(i,x,y,s,attr=""){
      const c=["#ffde82","#d4efec","#ffa280","#c2e4a9"][i];
      return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+c+'" stroke="'+c+'" '+attr+'>'+
        ['<circle r="5.8"/>','<path d="M0-8 8 0 0 8-8 0Z" fill="none" stroke-width="3"/>',
         '<path d="M0-8 8 6H-8Z"/>','<path d="M-8 0H8M0-8V8" stroke-width="4"/>'][i]+'</g>';
    }
    const u=7.1,x=42,y=296;
    g+='<path d="M'+xy(x,y)+'v-'+(36*u)+'l'+xy(36*u,36*u)+'Z" fill="#19545a" stroke="#fffaf0" stroke-width="3"/>';
    for(let j=-1;j<=9;j++)for(let i=-1;i<=9;i++){
      const a=3+4*i-2*k,b=2+4*j,t=(i&1)+2*(j&1);
      const dedans=a>0&&b>0&&a+b<36;
      if(dedans)n[t]++;
      g+=repere(t, x+u*a,y-u*b,.94,'data-groupe="'+t+'" data-compte="'+Number(dedans)+'" opacity="'+(dedans?1:.25)+'"');
    }
    g+=trait(342,32,342,301,"#a9c9c4",1);
    for(let i=0;i<4;i++){
      const cy=65+i*66;
      recap+=repere(i,379,cy,1.45)+texte(418,cy+10,"ABCD"[i],29)+texte(501,cy+11,n[i],34,couleur,"end");
    }
    return g+recap;
  }

  // Boucles de la paire 04, lues en tournant vers la droite depuis le zéro.
  const boucles=["110001001111001110110000","100110001111011001110000"];
  function disques(k){
    let g="";
    const pas=k?[8,10,11,13]:[8,10,11];
    boucles.forEach((b,i)=>{
      const x=128+i*264,y=154,accent=i?"#70e4d1":"#ff9c58";
      g+='<g data-boucle="'+"AB"[i]+'">';
      g+=rond(x,y,124,"#102831","#5d7a80",1);
      for(let r=36;r<=84;r+=6)g+=rond(x,y,r,"none","#27444a",1.6);
      g+=texte(x,y+19,"AB"[i],55,accent);
      g+=texte(x,27,"0",20);
      for(let p=0;p<24;p++){
        const a=p*Math.PI/12,dx=Math.sin(a),dy=-Math.cos(a);
        const cx=x+105*dx,cy=y+105*dy;
        const oui=b[p]==="1",actif=pas.includes(p);
        g+=rond(cx,cy,oui?8.3:5.7,oui?accent:"none",oui?accent:"#789398",oui?1:2.6,'data-pas="'+p+'" data-frappe="'+b[p]+'"');
        if(actif)g+=rond(cx,cy,12.9,"none",blanc,3.6,'data-trou="'+p+'"');
      }
      g+=texte(x,y+161,k?"8 · 10 · 11 · 13":"8 · 10 · 11",23,accent);
      g+='</g>';
    });
    return g;
  }

  // N et S sont les deux profils opaques de trois pixels. Les nombres sont exacts.
  // Les deux possibilités de février et juin ont la même somme.
  function pluie(k){
    const decimal=n=>t(n.replace(".",","),n);
    const a=k!==1,original=k===2,gris="#c3cee0";
    let s='<g font-family="Consolas,monospace" data-copie="'+["A","B","original"][k]+'">';
    for(const y of [108,204,211,296])s+=trait(28,y,492,y,gris,y===211?1:2);
    s+=trait(206,20,206,290,gris,1)+trait(214,20,214,290,gris,2);
    s+=texte(45,78,t("Février","February"),30,blanc,"start",400);
    s+=texte(45,174,t("Juin","June"),30,blanc,"start",400);
    if(original){
      const glyphes=["M1 10C4 9 10 4 12 1L9 24M5 25L14 24","M7 12C0 7 5 1 10 1 17 1 14 9 8 12-2 17-1 25 6 25 13 25 17 18 7 12Z",t("M4 23Q5 26 1 30","M4 24 4.2 24"),"M14 2C8 0 1 12 1 19 1 27 11 27 14 18 16 10 8 8 2 16"];
      s+='<g transform="translate(313 31) scale(1.87)" fill="none" stroke="'+couleur+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lu="18.6">';
      glyphes.forEach((p,i)=>{s+='<path d="'+p+'" transform="translate('+[0,21,42,52][i]+' '+[1,2,0,1][i]+') rotate('+[3,-3,0,3][i]+' 8 13) skewX(-7)"/>'});
      s+='</g>';
    }else s+=texte(450,82,decimal(a?"18.6":"18.8"),51,couleur,"end");
    s+=texte(450,176,decimal(a?"42.9":"42.7"),51,blanc,"end");
    if(original)s+=texte(267,168,t("déduit","inferred"),20,gris);
    s+=texte(45,271,t("Somme","Sum"),30,blanc,"start",400);
    s+=texte(450,271,decimal("61.5"),48,blanc,"end");
    return s+'</g>';
  }
  function titreLapin(k){
    const colonnes=k===0?9:10, largeur=35, x0=(520-largeur*colonnes)/2;
    const lignes=k===1?["Chaque la-","pin","devient","roi"]:["Chaque","lapin de-","vient roi"];
    let s='<g font-family="Consolas,monospace" data-largeur="'+colonnes+'">';
    s+=texte(260,37,k===2?"Chaque lapin de|vient roi":"Chaque la|pin de|vient roi",26,blanc);
    s+=trait(x0,81,520-x0,81,couleur,2)+trait(520-x0,81,520-x0,314,couleur,2);
    for(let i=0;i<=colonnes;i++){
      const x=x0+i*largeur;
      s+=trait(x,(i===0||i===colonnes)?60:70,x,81,couleur,2);
    }
    for(const [i,ligne] of lignes.entries()){
      const y=132+i*56;
      s+='<g data-ligne="'+ligne+'">';
      [...ligne].forEach((lettre,j)=>{s+=texte(x0+(j+.5)*largeur,y,lettre,46,lettre==="-"?couleur:blanc)});
      s+='</g>';
    }
    return s+'</g>';
  }
  function seuil(k){
    let g='<g font-family="Consolas,monospace">';
    const seuil=1023+k;
    for(let i=0;i<3;i++)g+=texte(125+144*i,43,"Pixel "+(i+1),24,i===1?couleur:blanc);
    [[1024,1023,1285],[1023,1024,1285]].forEach((rang,i)=>{
      const y=63+i*112,ok=rang[1]>=seuil;
      g+=texte(21,y+59,i?"S":"N",32);
      rang.forEach((v,j)=>{
        const x=55+j*144;
        const centre=j===1;
        const fond=centre?(ok?"#d5f4d4":"#ffdbb3"):"#23394c";
        const c=centre?"#152535":blanc;
        g+='<g data-gris="'+v+'"><rect x="'+x+'" y="'+y+'" width="136" height="104" fill="'+fond+'"/>';
        g+=texte(x+68,y+46,v,34,c);
        const hex=v.toString(16).padStart(4,"0").toUpperCase();
        g+=texte(x+68,y+83,hex.slice(0,2)+" "+hex.slice(2),23,c,"middle",400);
        g+='</g>';
      });
      g+=texte(502,y+63,ok?"✓":"×",35,ok?"#d5f4d4":"#ffdbb3");
    });
    g+=texte(279,319,t("Valeur / octets en hexadécimal","Value / bytes in hex"),22,blanc);
    return g+'</g>';
  }
  function cadre(interieur,largeur=520,hauteur=334){
    const svg=document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 "+largeur+" "+hauteur);
    svg.setAttribute("focusable","false");
    // Contenu fixe du dessin, sans donnée de navigation ou de formulaire.
    svg.innerHTML=interieur;
    return svg;
  }
  function dessiner(k) {
    const r=refs[page];
    etat=k;
    $(".estampe").replaceChildren(cadre(r.rendu(k)));
    tous(".choix button").forEach((b,i)=>b.setAttribute("aria-pressed",String(k===i)));
    $(".mesure").innerHTML="<span>"+r.resultat(k)+"</span>";
  }
  function rubrique(){
    const h=location.hash.slice(1);
    if(h==="essai" && page)return;
    const chaine=h.split("/");
    const anglais=chaine[0]==="en";
    const cle=chaine[anglais?1:0];
    const suivante=Object.hasOwn(refs,cle)?cle:"jeu";
    if(page!==suivante)etat=0;
    en=anglais;
    page=suivante;
    const r=refs[page];
    const github="https://github.com/PliQuartz/"+r.depot;
    const demo="https://pliquartz.github.io/"+r.depot+"/";
    document.documentElement.lang=en?"en":"fr";
    const titrePage=en&&["jeu","aire","frappe","lectures","poses","place"].includes(page)
      ?$(".index [data-page="+page+"] b span").dataset.en:r.nom;
    document.title=titrePage+" · PliQuartz";
    document.body.dataset.actif=page;
    for(const el of tous("[data-en]")){
      if(!el.dataset.fr)el.dataset.fr=el.textContent;
      el.textContent=t(el.dataset.fr,el.dataset.en);
    }
    for(const nav of tous("[data-label-en]")){
      if(!nav.dataset.labelFr)nav.dataset.labelFr=nav.getAttribute("aria-label");
      nav.setAttribute("aria-label",t(nav.dataset.labelFr,nav.dataset.labelEn));
    }
    for(const a of tous("#langues a")){
      a.href=(a.lang==="en"?"#en/":"#")+page;
      if(a.lang===document.documentElement.lang)a.setAttribute("aria-current","true");
      else a.removeAttribute("aria-current");
    }
    for(const a of tous("[data-page]")){
      const cle=a.dataset.page;
      a.href=t("#","#en/")+cle;
      if(page===cle)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    }
    $("#discipline").textContent=r.sujet();
    $("#version").textContent="v"+r.version;
    $("h1").innerHTML=r.titre();
    $(".question").textContent=r.question();
    $("#ouvrir").href=demo+r.acces();
    $("#ouvrir span").textContent=r.action();
    $("#archive").href=github+"/releases/download/v"+r.version+"/"+r.depot+"-"+r.version+".zip";
    $("#archive").setAttribute("aria-label",t("Télécharger le ZIP de ","Download ZIP for ")+titrePage+" "+r.version);
    $(".condition").textContent=r.note();
    const documentLie=page==="echo"&&en?"RESEARCH.md":page==="boite"&&en?"README.en.md":r.lien;
    const ancre=r.suite?r.suite():page==="rattrape"&&en?"#english":page==="boite"?t("#il-manque-une-pièce","#find-the-missing-tile"):"";
    $("#lire").href=r.fichier?demo+r.fichier():page==="poses"?demo+r.lien:github+"/blob/v"+r.version+"/"+documentLie+ancre;
    $("#lire").textContent=r.complement();
    $("#sources").href=github;
    $("#retour").href=github+"/issues";
    $("#retour").textContent=t("Signaler un écart · ","Report an issue · ")+titrePage;
    $("#titre").textContent=r.legende();
    $("#indication").textContent=r.etiquette();
    $(".choix").setAttribute("aria-label",r.consigne());
    $(".choix").replaceChildren(...r.choix().map((libelle,i)=>{
      const b=document.createElement("button");
      b.type="button";b.textContent=libelle;
      b.addEventListener("click",()=>{dessiner(i);memoriser("essai");rejoindre(false)});
      return b;
    }));
    dessiner(etat);
    $("#essai").hidden=false;
  }
  // Une sélection amène à l'essai. « Précédent » ramène à la ligne d'origine.
  const liens=tous(".index a[data-page]");
  let attente="";
  const direct=e=>!(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey);
  function memoriser(place){
    try{history.replaceState({...history.state,place,selection:etat},"")}
    catch{/* L'historique reste utilisable si son état n'est pas modifiable. */}
  }
  function rejoindre(focus){
    const essai=$("#essai"),b=$(".choix [aria-pressed=true]");
    if(!b||essai.hidden)return;
    if(focus)b.focus({preventScroll:true});
    const haut=essai.getBoundingClientRect().top,bas=$(".mesure").getBoundingClientRect().bottom;
    const bouton=b.getBoundingClientRect();
    if(haut>=0&&bas<=innerHeight-8&&bouton.top>=8)return;
    const y=Math.min(bouton.top-10,Math.max(haut-8,bas+12-innerHeight));
    if(Math.abs(y)>1)window.scrollBy({top:y,behavior:"instant"});
  }
  function ligne(cle){
    const a=liens.find(el=>el.dataset.page===cle);
    if(!a)return;
    a.focus({preventScroll:true});
    const b=a.getBoundingClientRect(),n=$(".index").getBoundingClientRect();
    if(b.top<8||b.bottom>innerHeight-8||innerWidth<1120){
      const haut=n.height+18<=innerHeight?n.top-9:b.top-innerHeight/3;
      window.scrollBy({top:haut,behavior:"instant"});
    }
  }
  for(const a of liens)a.addEventListener("click",e=>{
    if(!direct(e))return;
    if(a.hash===location.hash){
      e.preventDefault();
      rejoindre(true);
    }else{
      memoriser(a.dataset.page);
      attente=a.hash;
    }
  });
  $(".passer").addEventListener("click",e=>{
    if(direct(e)){e.preventDefault();rejoindre(true)}
  });
  $(".sommaire").addEventListener("click",e=>{
    if(direct(e)){e.preventDefault();ligne(page)}
  });
  for(const a of tous("#langues a"))a.addEventListener("click",e=>{
    if(direct(e)&&a.hash!==location.hash){
      memoriser("langue");
      attente=a.hash;
    }
  });
  function changement(){
    const neuf=attente&&attente===location.hash;
    attente="";
    rubrique();
    if(neuf){
      memoriser("essai");
      rejoindre(true);
    }else{
      const mem=history.state;
      if(!mem)return;
      if(Number.isInteger(mem.selection)&&mem.selection>=0&&mem.selection<refs[page].choix().length){
        dessiner(mem.selection);
      }
      if(mem.place==="essai")rejoindre(true);
      else if(mem.place==="langue")$("#langues [aria-current]").focus();
      else if(mem.place)ligne(mem.place);
    }
  }
  addEventListener("hashchange",changement);
  rubrique();
  // Un lien direct place le dessin dans le champ, sans voler le focus.
  const entree=performance.getEntriesByType("navigation")[0];
  if(location.hash&&(!entree||entree.type==="navigate")&&liens.some(a=>a.hash===location.hash)){
    requestAnimationFrame(()=>{if(!scrollY&&document.activeElement===document.body)rejoindre(false)});
  }
})();
