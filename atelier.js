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
      icone:'<path d="M6 40h36M13 36l5-20h12l5 20M13 16h22V9H13ZM18 9l6-6 6 6M5 24l9 1m20 0 9-1M4 30l9-1m22 0 9 1M24 9v7m0 16v4"/>',
      rendu:decoupe
    },
    boite:{
      nom:"Fond de boîte", depot:"fond-de-boite", version:"1.1.0",
      titre:()=>t("Fond de <em>boîte</em>","<em>Fond de boîte</em>"),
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
      icone:'<rect x="4" y="6" width="17" height="17" rx="2"/><rect x="4" y="27" width="17" height="17" rx="2"/><rect x="25" y="27" width="17" height="17" rx="2"/><path d="m27 8 15-5 5 15-15 5z"/><circle cx="12.5" cy="35.5" r="3" fill="currentColor"/>',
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
      icone:'<path d="M8 27 13 11 28 5 42 15 44 31 30 42 15 41Z M8 27 44 31 M13 11 30 42 M42 15 15 41 M28 5 15 41"/><circle cx="28" cy="5" r="3"/><circle cx="8" cy="27" r="3"/><circle cx="44" cy="31" r="3"/>',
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
      icone:'<path d="M11 11a18 18 0 1 1-4 20M25 6v5M25 37v5M37 24h5M25 13v11l9 6M2 16h13M1 22h10M4 28h5"/><circle cx="25" cy="24" r="2"/>',
      rendu:horaire
    },
    raccord:{
      nom:"Raccord SRT", depot:"raccord-srt", version:"1.1.0",
      titre:()=>"Raccord <em>SRT</em>",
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
      icone:'<rect x="3" y="8" width="42" height="31" rx="4"/><path d="M4 15h40M9 26h11m4 0h15M12 32h25M10 9v6m10-6v6m9-6v6m10-6v6"/>',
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
      icone:'<path d="M7 28a7 7 0 0 1 0-9m6 13a13 13 0 0 0 0-17m5 22a20 20 0 0 0 0-27m6-5a27 27 0 0 1 0 37M41 16v16"/><circle cx="8" cy="24" r="2"/>',
      rendu:cuve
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
  // La tulipe de la version 1.1.0. Les deux premiers rangs sont déjà collés.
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
    const suivante=Object.hasOwn(refs,cle)?cle:"pochoir";
    if(page!==suivante)etat=0;
    en=anglais;
    page=suivante;
    const r=refs[page];
    const github="https://github.com/PliQuartz/"+r.depot;
    const demo="https://pliquartz.github.io/"+r.depot+"/";
    document.documentElement.lang=en?"en":"fr";
    document.title=r.nom+" · PliQuartz";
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
    $("#archive").setAttribute("aria-label",t("Télécharger le ZIP de ","Download ZIP for ")+r.nom+" "+r.version);
    $(".condition").textContent=r.note();
    $("#lire").href=page==="poses"?demo+r.lien:github+"/blob/v"+r.version+"/"+(page==="echo"&&en?"RESEARCH.md":page==="boite"&&en?"README.en.md":r.lien)+(page==="rattrape"&&en?"#english":page==="boite"?t("#il-manque-une-pièce","#find-the-missing-tile"):"");
    $("#lire").textContent=r.complement();
    $("#sources").href=github;
    $("#retour").href=github+"/issues";
    $("#retour").textContent=t("Problème dans ","Report an issue with ")+r.nom;
    $("#titre").textContent=r.legende();
    $("#indication").textContent=r.etiquette();
    $(".choix").setAttribute("aria-label",r.consigne());
    $(".choix").replaceChildren(...r.choix().map((libelle,i)=>{
      const b=document.createElement("button");
      b.type="button";b.textContent=libelle;
      b.addEventListener("click",()=>dessiner(i));
      return b;
    }));
    dessiner(etat);
    $("#essai").hidden=false;
  }
  for(const a of tous("[data-page]")){
    const icone=cadre(refs[a.dataset.page].icone,48,48);
    for(const [nom,valeur] of Object.entries({fill:"none",stroke:"currentColor","stroke-linejoin":"round","stroke-width":"2.2","stroke-linecap":"round"}))
      icone.setAttribute(nom,valeur);
    a.querySelector(".index-art").append(icone);
  }
  $(".passer").addEventListener("click",e=>{
    e.preventDefault();
    $('.choix [aria-pressed="true"]').focus();
  });
  addEventListener("hashchange",rubrique);
  rubrique();
})();
