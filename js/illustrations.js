// Illustrations anatomiques style Liftoff (muscles principaux rouges, stabilisateurs bleus, touche violette)
const GRP_LABEL={pecs:'Pectoraux',dos:'Dos',bras:'Bras',epaules:'Épaules',jambes:'Jambes'};

// Illustrations anatomiques HD dans assets/exos/ (100% des exercices du programme)
const EX_ANAT={
  dips:'assets/exos/dips.png?v=20',
  dc:'assets/exos/dc.png?v=20',
  smith:'assets/exos/smith.png?v=20',
  pecfly:'assets/exos/pecfly.png?v=20',
  curl:'assets/exos/curl.png?v=20',
  mart:'assets/exos/mart.png?v=20',
  curlm:'assets/exos/curlm.png?v=20',
  curlu:'assets/exos/curlu.png?v=20',
  mu:'assets/exos/mu.png?v=20',
  trac:'assets/exos/trac.png?v=20',
  tracs:'assets/exos/tracs.png?v=20',
  th:'assets/exos/th.png?v=20',
  sk:'assets/exos/sk.png?v=20',
  ext:'assets/exos/ext.png?v=20',
  extu:'assets/exos/extu.png?v=20',
  sq:'assets/exos/sq.png?v=20',
  ohp:'assets/exos/ohp.png?v=20',
  pr:'assets/exos/pr.png?v=20',
  lat:'assets/exos/lat.png?v=20',
  front:'assets/exos/front.png?v=20',
  lc:'assets/exos/lc.png?v=20'
};

const EX_META={
  dips:{muscles:'Pectoraux inférieurs, triceps, deltoïdes antérieurs',cues:['Buste légèrement incliné vers l’avant','Épaules abaissées, coudes proches du corps','Descendre jusqu’à parallèle puis verrouiller en haut']},
  dc:{muscles:'Grand pectoral, deltoïdes antérieurs, triceps',cues:['Omoplates serrées et ancrées sur le banc','Trajectoire en léger arc vers le bas des pecs','Pieds stables au sol, contrôle excentrique 2s']},
  smith:{muscles:'Grand pectoral (faisceaux claviculaire & sternal), triceps',cues:['Banc centré sous les rails guidés de la Smith Machine','Décrocher la barre par rotation des poignets, épaules basses','Descendre en contrôle sur la poitrine sans rebond']},
  mu:{muscles:'Grand dorsal, pectoraux, triceps, gainage explosif',cues:['Tirage explosif en C légèrement en avant de la barre','Passer les épaules et poignets au-dessus de la barre (transition)','Verrouiller le dip bras tendus en haut avant de redescendre']},
  curl:{muscles:'Biceps brachial, brachial antérieur',cues:['Coudes fixes collés aux côtes','Poignets neutres sur la barre EZ','Contraction maximale en haut sans élan']},
  mart:{muscles:'Brachial antérieur, long supinateur, biceps',cues:['Prise neutre (pouces vers le haut)','Monter sans balancer les épaules','Contrôler la descente sur 2 secondes']},
  trac:{muscles:'Grand dorsal, grand rond, trapèzes, biceps',cues:['Prise pronation légèrement plus large que les épaules','Amorcer par l’abaissement des omoplates','Poitrine vers la barre, menton au-dessus']},
  tracs:{muscles:'Grand dorsal, biceps, rhomboïdes',cues:['Tirer les coudes vers les hanches','Sortir la cage thoracique en fin de mouvement','Gainage strict sans balancier des jambes']},
  th:{muscles:'Rhomboïdes, trapèzes moyens, grand dorsal',cues:['Buste droit, légère cambrure lombaire','Tirer vers le nombril en serrant les omoplates','Laisser étirer le dos sans arrondir les lombaires']},
  sk:{muscles:'Triceps (chef long), anconé',cues:['Coudes pointés vers le plafond et fixes','Amener la barre derrière le front en contrôle','Extension complète sans écarter les coudes']},
  ext:{muscles:'Triceps (chef latéral et médial)',cues:['Coudes verrouillés le long du buste','Écarter la corde en bas pour pic de contraction','Remonter en contrôle jusqu’à 90°']},
  sq:{muscles:'Quadriceps, fessiers, adducteurs, gainage',cues:['Barre calée sur les trapèzes, cage gainée','Genoux dans l’axe des pointes de pieds','Descendre sous la parallèle et pousser dans le sol']},
  ohp:{muscles:'Deltoïdes antérieurs/moyens, triceps, sangle abdo',cues:['Fessiers et abdominaux contractés à bloc','Passer la tête sous la barre dès le front dépassé','Verrouiller aligné au-dessus des chevilles']},
  pr:{muscles:'Quadriceps, grand fessier',cues:['Bas du dos plaqué contre le dossier','Amplitude complète sans décoller le bassin','Ne pas verrouiller brutalement les genoux']},
  lat:{muscles:'Deltoïdes latéraux (faisceau moyen)',cues:['Légère inclinaison du buste vers l’avant','Lever avec les coudes, pas avec les poignets','Arrêt à hauteur d’épaules, descente maîtrisée']},
  front:{muscles:'Deltoïde antérieur, faisceau claviculaire des pecs',cues:['Buste gainé sans basculer le bassin en arrière','Monter l’haltère jusqu’au niveau des yeux','Contrôler la descente sur 2 secondes sans relâcher']},
  pecfly:{muscles:'Grand pectoral (faisceau sternal), deltoïdes antérieurs',cues:['Dos et omoplates plaqués contre le dossier','Coudes légèrement fléchis à hauteur de poitrine','Serrer fort les pectoraux 1s mains jointes']},
  curlm:{muscles:'Biceps brachial (chef court), brachial antérieur',cues:['Triceps et aisselles bien calés sur le pupitre','Descendre en contrôle sans hyper-étendre les coudes','Remonter sans décoller les coudes du coussin']},
  curlu:{muscles:'Biceps brachial (chef long), avant-bras',cues:['Poulie basse avec le coude fixe légèrement en arrière','Tirer en supination complète sans bouger l’épaule','Contrôler toute la phase excentrique']},
  extu:{muscles:'Triceps brachial (chefs latéral et médial)',cues:['Coude verrouillé contre les côtes','Pousser la poignée jusqu’à l’extension complète','Maintenir 1s en bas avant de remonter à 90°']},
  lc:{muscles:'Ischio-jambiers, deltoïdes postérieurs, coiffe',cues:['Contrôler la phase négative sur le leg curl','Face pull : tirer vers le front, coudes hauts','Rotation externe marquée en fin de tirage']}
};

// Palette vectorielle anatomique Liftoff (pour les scènes vectorielles assorties)
function svgDefs(uid){
  return `<defs>
    <linearGradient id="m-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3E4350"/><stop offset="100%" stop-color="#1E2028"/>
    </linearGradient>
    <linearGradient id="sec-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4CC3F2"/><stop offset="100%" stop-color="#2294C7"/>
    </linearGradient>
    <linearGradient id="pri-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DC2626"/><stop offset="100%" stop-color="#991B1B"/>
    </linearGradient>
  </defs>`;
}

// Tête anatomique grise sans visage + coupe de cheveux sculptée gris cendré
function anatHead(cx,cy,r=8.2){
  return `<g>
    <path d="M${cx-r*.38} ${cy+r*.7} L${cx+r*.38} ${cy+r*.7} L${cx+r*.48} ${cy+r*1.32} L${cx-r*.48} ${cy+r*1.32} Z" fill="#B8BFBC"/>
    <ellipse cx="${cx}" cy="${cy+r*.08}" rx="${r*.84}" ry="${r}" fill="#C5CBC8"/>
    <path d="M${cx-r*.88} ${cy-r*.12} C${cx-r*.95} ${cy-r*.95} ${cx-r*.2} ${cy-r*1.25} ${cx+r*.55} ${cy-r*1.05} C${cx+r*.95} ${cy-r*.88} ${cx+r*.95} ${cy-r*.2} ${cx+r*.82} ${cy+r*.05} C${cx+r*.7} ${cy-r*.42} ${cx+r*.2} ${cy-r*.58} ${cx-r*.45} ${cy-r*.48} Z" fill="#969E9B"/>
  </g>`;
}

// Disque acier sombre avec liseré violet subtil (#8B5CF6)
function plate3D(cx,cy,rx,ry,uid,thick=3){
  return `<g>
    <ellipse cx="${cx+thick}" cy="${cy+1}" rx="${rx}" ry="${ry}" fill="#181A20" stroke="#2D313B" stroke-width="1"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#m-${uid})" stroke="#3F4452" stroke-width="1"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${(rx*.72).toFixed(1)}" ry="${(ry*.72).toFixed(1)}" fill="none" stroke="#8B5CF6" stroke-width=".9" opacity=".85"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${(rx*.3).toFixed(1)}" ry="${(ry*.3).toFixed(1)}" fill="#0D0E12" stroke="#8B5CF6" stroke-width=".8"/>
  </g>`;
}

// Buste anatomique segmenté (pectoraux + abdos 6-pack + obliques + lignes de fascia)
function anatTorso(x,y,w,h,uid,redPecs=false,redBack=false){
  const pecFill=redPecs||redBack?`url(#pri-${uid})`:`url(#sec-${uid})`;
  const abFill=redBack?`url(#pri-${uid})`:`url(#sec-${uid})`;
  const mx=x+w/2;
  return `<g>
    <path d="M${x} ${y} L${x+w} ${y} L${x+w*.84} ${y+h} L${x+w*.16} ${y+h} Z" fill="#C2C8C5"/>
    <path d="M${x+1.2} ${y+1.5} L${mx-.8} ${y+1.5} L${mx-.8} ${y+h*.36} Q${x+w*.2} ${y+h*.4} ${x+1.5} ${y+h*.28} Z" fill="${pecFill}"/>
    <path d="M${mx+.8} ${y+1.5} L${x+w-1.2} ${y+1.5} L${x+w-1.5} ${y+h*.28} Q${x+w*.8} ${y+h*.4} ${mx+.8} ${y+h*.36} Z" fill="${pecFill}"/>
    ${redBack
      ? `<path d="M${x+2} ${y+h*.36} L${mx-.8} ${y+h*.4} L${mx-1.2} ${y+h*.86} L${x+w*.2} ${y+h*.76} Z" fill="${abFill}"/>
         <path d="M${mx+.8} ${y+h*.4} L${x+w-2} ${y+h*.36} L${x+w*.8} ${y+h*.76} L${mx+1.2} ${y+h*.86} Z" fill="${abFill}"/>`
      : `<rect x="${mx-w*.24}" y="${y+h*.4}" width="${w*.21}" height="${h*.16}" rx="1.6" fill="${abFill}"/>
         <rect x="${mx+w*.03}" y="${y+h*.4}" width="${w*.21}" height="${h*.16}" rx="1.6" fill="${abFill}"/>
         <rect x="${mx-w*.23}" y="${y+h*.59}" width="${w*.2}" height="${h*.15}" rx="1.6" fill="${abFill}"/>
         <rect x="${mx+w*.03}" y="${y+h*.59}" width="${w*.2}" height="${h*.15}" rx="1.6" fill="${abFill}"/>
         <path d="M${x+w*.18} ${y+h*.77} L${mx-.8} ${y+h*.77} L${mx-.8} ${y+h*.96} Z" fill="${abFill}"/>
         <path d="M${mx+.8} ${y+h*.77} L${x+w*.82} ${y+h*.77} L${mx+.8} ${y+h*.96} Z" fill="${abFill}"/>`
    }
  </g>`;
}

function exSceneSvg(id,grp){
  const u=id+'_'+Math.random().toString(36).slice(2,6);
  const defs=svgDefs(u);
  const pri=`fill="url(#pri-${u})"`;
  const sec=`fill="url(#sec-${u})"`;
  const pStr=`stroke="url(#pri-${u})" stroke-linecap="round" stroke-linejoin="round"`;
  const sStr=`stroke="url(#sec-${u})" stroke-linecap="round" stroke-linejoin="round"`;
  const gStr=`stroke="#C5CBC8" stroke-linecap="round" stroke-linejoin="round"`;
  let scene='';

  switch(id){
    case 'smith':
      scene=`
      <!-- Cadre Smith Machine guidé + liseré violet -->
      <path d="M20 116 L24 18 L94 12 L98 106" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linejoin="round"/>
      <line x1="33" y1="112" x2="35" y2="19" stroke="#525866" stroke-width="2.2"/>
      <line x1="85" y1="105" x2="87" y2="14" stroke="#525866" stroke-width="2.2"/>
      <!-- Banc incliné avec passepoil violet -->
      <path d="M22 104 L36 86 L92 73 L98 81 L40 98 Z" fill="#23262F" stroke="#8B5CF6" stroke-width=".9"/>
      <path d="M38 97 L36 116 M86 83 L88 106" stroke="#2D313B" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Jambes cyan + genoux/pieds gris -->
      <path d="M24 104 L35 87 L48 85" ${sStr} stroke-width="6.5" fill="none"/>
      <circle cx="35" cy="87" r="3.2" fill="#C5CBC8"/>
      <ellipse cx="23" cy="106" rx="4.5" ry="2.5" fill="#C5CBC8"/>
      <!-- Buste & pectoraux/épaules/triceps rouges -->
      <path d="M45 84 L80 71 L84 79 L49 91 Z" ${sec}/>
      <ellipse cx="67" cy="75" rx="11" ry="5.5" transform="rotate(-18 67 75)" ${pri}/>
      <circle cx="88" cy="68" r="6.8" fill="#C5CBC8"/>
      <path d="M84 63 C87 60 92 61 93 65 Z" fill="#969E9B"/>
      <path d="M58 76 L56 62" ${pStr} stroke-width="5.2"/>
      <path d="M56 62 L55 49" ${sStr} stroke-width="4.4"/>
      <path d="M73 72 L73 58" ${pStr} stroke-width="5.2"/>
      <path d="M73 58 L73 45" ${sStr} stroke-width="4.4"/>
      <circle cx="55" cy="49" r="2.6" fill="#C5CBC8"/><circle cx="73" cy="45" r="2.6" fill="#C5CBC8"/>
      ${plate3D(92,41,6.2,13,u,2.8)}
      <line x1="25" y1="56" x2="94" y2="41" stroke="#9CA3AF" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="32" y="51" width="6" height="7" rx="1.5" fill="#8B5CF6"/>
      <rect x="83" y="40" width="6" height="7" rx="1.5" fill="#8B5CF6"/>
      ${plate3D(25,56,8.2,16,u,3.5)}`;
      break;

    case 'ec':
      scene=`
      <!-- Tours vis-à-vis + poulies violettes -->
      <path d="M14 116 L14 18 L25 22 L25 110" fill="none" stroke="url(#m-${u})" stroke-width="3.4"/>
      <path d="M95 110 L95 22 L106 18 L106 116" fill="none" stroke="url(#m-${u})" stroke-width="3.4"/>
      <circle cx="20" cy="28" r="3.5" fill="#23262F" stroke="#8B5CF6" stroke-width="1.2"/>
      <circle cx="100" cy="28" r="3.5" fill="#23262F" stroke="#8B5CF6" stroke-width="1.2"/>
      <line x1="20" y1="30" x2="43" y2="63" stroke="#6B7280" stroke-width="1.4"/>
      <line x1="100" y1="30" x2="77" y2="63" stroke="#6B7280" stroke-width="1.4"/>
      <!-- Jambes anatomiques -->
      <path d="M55 78 L49 98" ${sStr} stroke-width="6.8"/><path d="M49 99 L46 115" ${sStr} stroke-width="5.2"/>
      <path d="M65 78 L71 98" ${sStr} stroke-width="6.8"/><path d="M71 99 L74 115" ${sStr} stroke-width="5.2"/>
      <circle cx="49" cy="98" r="3.2" fill="#C5CBC8"/><circle cx="71" cy="98" r="3.2" fill="#C5CBC8"/>
      <ellipse cx="45" cy="117" rx="4.5" ry="2.2" fill="#C5CBC8"/><ellipse cx="75" cy="117" rx="4.5" ry="2.2" fill="#C5CBC8"/>
      ${anatTorso(48,39,24,39,u,true,false)}
      ${anatHead(60,26,7.6)}
      <!-- Épaules antérieures rouges + bras refermant les poignées violettes -->
      <circle cx="47" cy="43" r="4.5" ${pri}/><circle cx="73" cy="43" r="4.5" ${pri}/>
      <path d="M46 45 L38 56 L45 63" ${sStr} stroke-width="4.6" fill="none"/>
      <path d="M74 45 L82 56 L75 63" ${sStr} stroke-width="4.6" fill="none"/>
      <circle cx="45" cy="63" r="2.8" fill="#C5CBC8" stroke="#8B5CF6" stroke-width="1.2"/>
      <circle cx="75" cy="63" r="2.8" fill="#C5CBC8" stroke="#8B5CF6" stroke-width="1.2"/>`;
      break;

    case 'mart':
      scene=`
      <!-- Jambes cyan -->
      <path d="M54 79 L50 99" ${sStr} stroke-width="7"/><path d="M50 100 L48 117" ${sStr} stroke-width="5.4"/>
      <path d="M66 79 L70 99" ${sStr} stroke-width="7"/><path d="M70 100 L72 117" ${sStr} stroke-width="5.4"/>
      <circle cx="50" cy="99" r="3.3" fill="#C5CBC8"/><circle cx="70" cy="99" r="3.3" fill="#C5CBC8"/>
      <ellipse cx="47" cy="119" rx="4.8" ry="2.3" fill="#C5CBC8"/><ellipse cx="73" cy="119" rx="4.8" ry="2.3" fill="#C5CBC8"/>
      ${anatTorso(47,38,26,41,u,false,false)}
      ${anatHead(60,24,8)}
      <circle cx="46" cy="43" r="4.6" ${sec}/><circle cx="74" cy="43" r="4.6" ${sec}/>
      <!-- Biceps + Brachio-radial rouges + haltères prise marteau à bague violette -->
      <path d="M45 45 L43 63" ${pStr} stroke-width="5.6"/>
      <path d="M43 63 L36 53" ${pStr} stroke-width="4.8"/>
      <path d="M75 45 L76 63" ${pStr} stroke-width="5.6"/>
      <path d="M76 63 L81 73" ${pStr} stroke-width="4.8"/>
      <circle cx="35" cy="52" r="2.6" fill="#C5CBC8"/><circle cx="81" cy="74" r="2.6" fill="#C5CBC8"/>
      <!-- Haltères verticaux (prise neutre marteau) -->
      <rect x="31" y="42" width="8" height="5" rx="1.5" fill="#2A2E38" stroke="#8B5CF6" stroke-width=".9"/>
      <rect x="31" y="56" width="8" height="5" rx="1.5" fill="#2A2E38" stroke="#8B5CF6" stroke-width=".9"/>
      <rect x="77" y="65" width="8" height="5" rx="1.5" fill="#2A2E38" stroke="#8B5CF6" stroke-width=".9"/>
      <rect x="77" y="78" width="8" height="5" rx="1.5" fill="#2A2E38" stroke="#8B5CF6" stroke-width=".9"/>`;
      break;

    case 'curlm':
      scene=`
      <!-- Machine Curl Pupitre + passepoil violet -->
      <path d="M22 116 L32 76 L86 66 L94 112" fill="none" stroke="url(#m-${u})" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M46 56 L72 50 L64 74 L38 80 Z" fill="#23262F" stroke="#8B5CF6" stroke-width="1.1"/>
      <rect x="82" y="34" width="15" height="68" rx="2.5" fill="url(#m-${u})" stroke="#3E4350" stroke-width="1"/>
      <circle cx="76" cy="62" r="6" fill="#23262F" stroke="#8B5CF6" stroke-width="1.2"/>
      <!-- Jambes & buste -->
      <path d="M35 84 L28 115 M47 84 L43 115" ${sStr} stroke-width="6.5"/>
      <ellipse cx="27" cy="117" rx="4.5" ry="2.2" fill="#C5CBC8"/><ellipse cx="43" cy="117" rx="4.5" ry="2.2" fill="#C5CBC8"/>
      <path d="M30 46 L48 48 L47 84 L32 84 Z" ${sec}/>
      ${anatHead(39,33,7.6)}
      <!-- Biceps rouges calés sur le pupitre -->
      <path d="M44 50 L58 63" ${pStr} stroke-width="6"/>
      <path d="M58 63 L68 45" ${sStr} stroke-width="4.8"/>
      <circle cx="68" cy="44" r="2.8" fill="#C5CBC8"/>
      <line x1="63" y1="45" x2="77" y2="42" stroke="#9CA3AF" stroke-width="3" stroke-linecap="round"/>`;
      break;

    case 'mu':
      scene=`
      <!-- Portique Muscle-up haut -->
      <path d="M18 118 L22 52 L98 44 L102 112" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linecap="round"/>
      <line x1="16" y1="52" x2="102" y2="44" stroke="#9CA3AF" stroke-width="3.8" stroke-linecap="round"/>
      <!-- Jambes cyan + ceinture lestée à disque violet -->
      <path d="M54 54 L50 76" ${sStr} stroke-width="6.6"/><path d="M50 77 L48 94" ${sStr} stroke-width="5.2"/>
      <path d="M64 53 L61 75" ${sStr} stroke-width="6.6"/><path d="M61 76 L59 93" ${sStr} stroke-width="5.2"/>
      <circle cx="50" cy="76" r="3" fill="#C5CBC8"/><circle cx="61" cy="75" r="3" fill="#C5CBC8"/>
      <ellipse cx="47" cy="96" rx="4" ry="2.2" fill="#C5CBC8"/><ellipse cx="59" cy="95" rx="4" ry="2.2" fill="#C5CBC8"/>
      <path d="M50 53 L66 52" stroke="#262932" stroke-width="3.5"/>
      <path d="M57 54 L56 76" stroke="#8B5CF6" stroke-width="1.6"/>
      ${plate3D(56,83,6.5,9.5,u,2.5)}
      <!-- Buste au-dessus de la barre (pecs + dorsaux + triceps rouges) -->
      ${anatTorso(48,22,23,31,u,true,false)}
      ${anatHead(59.5,11.5,7)}
      <circle cx="47" cy="25" r="4.2" ${pri}/><circle cx="72" cy="25" r="4.2" ${pri}/>
      <path d="M46 27 L41 38" ${pStr} stroke-width="5.2"/><path d="M41 38 L44 49" ${sStr} stroke-width="4.4"/>
      <path d="M73 26 L78 37" ${pStr} stroke-width="5.2"/><path d="M78 37 L74 46" ${sStr} stroke-width="4.4"/>
      <circle cx="44" cy="49" r="2.6" fill="#C5CBC8"/><circle cx="74" cy="46" r="2.6" fill="#C5CBC8"/>`;
      break;

    case 'trac':
    case 'tracs':
      scene=`
      <!-- Portique Tractions lestées -->
      <path d="M18 118 L22 20 L98 14 L102 110" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linecap="round"/>
      <line x1="16" y1="20" x2="102" y2="14" stroke="#9CA3AF" stroke-width="3.8" stroke-linecap="round"/>
      <!-- Jambes cyan + ceinture de lest avec disque à liseré violet -->
      <path d="M55 78 L52 97" ${sStr} stroke-width="6.5"/><path d="M52 98 L50 113" ${sStr} stroke-width="5"/>
      <path d="M65 78 L68 97" ${sStr} stroke-width="6.5"/><path d="M68 98 L70 112" ${sStr} stroke-width="5"/>
      <circle cx="52" cy="97" r="3" fill="#C5CBC8"/><circle cx="68" cy="97" r="3" fill="#C5CBC8"/>
      <ellipse cx="49" cy="115" rx="4" ry="2.2" fill="#C5CBC8"/><ellipse cx="71" cy="114" rx="4" ry="2.2" fill="#C5CBC8"/>
      <!-- Dos / Grand dorsal & trapèzes rouges -->
      ${anatTorso(47,41,26,37,u,false,true)}
      <path d="M48 76 L72 76" stroke="#262932" stroke-width="3.8"/>
      <path d="M60 77 L60 95" stroke="#8B5CF6" stroke-width="1.7"/>
      ${plate3D(60,101,7,10,u,2.5)}
      ${anatHead(60,28.5,7.6)}
      <!-- Bras & Biceps rouges tirant vers la barre -->
      <path d="M46 44 L38 33" ${pStr} stroke-width="5.4"/><path d="M38 33 L40 19" ${sStr} stroke-width="4.4"/>
      <path d="M74 43 L82 31" ${pStr} stroke-width="5.4"/><path d="M82 31 L80 16" ${sStr} stroke-width="4.4"/>
      <circle cx="40" cy="19" r="2.8" fill="#C5CBC8"/><circle cx="80" cy="16" r="2.8" fill="#C5CBC8"/>`;
      break;

    case 'sk':
      scene=`
      <!-- Banc horizontal passepoil violet -->
      <path d="M18 104 L32 86 L96 72 L102 81 L38 99 Z" fill="#23262F" stroke="#8B5CF6" stroke-width=".9"/>
      <path d="M34 97 L32 116 M88 82 L90 106" stroke="#2D313B" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M21 103 L32 86 L46 84" ${sStr} stroke-width="6.4" fill="none"/>
      <circle cx="32" cy="86" r="3" fill="#C5CBC8"/><ellipse cx="20" cy="105" rx="4.2" ry="2.2" fill="#C5CBC8"/>
      <path d="M44 83 L80 71 L84 79 L48 90 Z" ${sec}/>
      <circle cx="89" cy="68" r="6.8" fill="#C5CBC8"/>
      <!-- Triceps rouges isolés + barre EZ à disques violets -->
      <path d="M72 72 L73 50" ${pStr} stroke-width="5.6"/>
      <path d="M73 50 L89 55" ${sStr} stroke-width="4.5"/>
      <circle cx="73" cy="50" r="2.6" fill="#C5CBC8"/>
      <line x1="77" y1="57" x2="99" y2="51" stroke="#9CA3AF" stroke-width="3" stroke-linecap="round"/>
      ${plate3D(98,51,5,10,u,2.4)}
      ${plate3D(78,57,5.5,11,u,2.4)}`;
      break;

    case 'ext':
    case 'extu':
      scene=`
      <!-- Colonne poulie haute + poulie violette -->
      <path d="M20 116 L20 16 L34 12 L34 108" fill="none" stroke="url(#m-${u})" stroke-width="3.6"/>
      <line x1="30" y1="16" x2="48" y2="20" stroke="#3E4350" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="48" cy="21" r="3.6" fill="#23262F" stroke="#8B5CF6" stroke-width="1.3"/>
      <line x1="48" y1="24" x2="49" y2="71" stroke="#6B7280" stroke-width="1.6"/>
      <!-- Athlète debout 3/4 -->
      <path d="M66 79 L62 99" ${sStr} stroke-width="6.8"/><path d="M62 100 L60 117" ${sStr} stroke-width="5.2"/>
      <path d="M76 79 L80 99" ${sStr} stroke-width="6.8"/><path d="M80 100 L82 116" ${sStr} stroke-width="5.2"/>
      <circle cx="62" cy="99" r="3.2" fill="#C5CBC8"/><circle cx="80" cy="99" r="3.2" fill="#C5CBC8"/>
      <ellipse cx="58" cy="118" rx="4.5" ry="2.2" fill="#C5CBC8"/><ellipse cx="83" cy="117" rx="4.5" ry="2.2" fill="#C5CBC8"/>
      ${anatTorso(59,39,21,40,u,false,false)}
      ${anatHead(69.5,26,7.6)}
      ${id==='extu'?`<path d="M79 44 L86 57 L78 67" ${sStr} stroke-width="4.4" fill="none"/>`:''}
      <!-- Triceps rouge verrouillé + corde/poignée à embout violet -->
      <path d="M62 44 L61 63" ${pStr} stroke-width="5.8"/>
      <path d="M61 63 L50 73" ${sStr} stroke-width="4.6"/>
      <circle cx="61" cy="63" r="2.5" fill="#C5CBC8"/>
      ${id==='ext'
        ? `<path d="M49 69 L45 77 M50 69 L55 77" stroke="#9CA3AF" stroke-width="2.4" stroke-linecap="round"/>
           <circle cx="45" cy="78" r="2.2" fill="#8B5CF6"/><circle cx="55" cy="78" r="2.2" fill="#8B5CF6"/>`
        : `<circle cx="49" cy="74" r="2.8" fill="#C5CBC8" stroke="#8B5CF6" stroke-width="1.3"/>`
      }`;
      break;

    case 'pr':
      scene=`
      <!-- Presse à cuisses 45° + dossier à liseré violet -->
      <path d="M18 110 L46 110 L96 36" stroke="url(#m-${u})" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M18 108 L30 78 L46 86" stroke="#23262F" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M19 107 L30 79" stroke="#8B5CF6" stroke-width="1.1"/>
      <path d="M68 26 L94 46" stroke="#6B7280" stroke-width="4.5" stroke-linecap="round"/>
      ${plate3D(85,32,7.5,14.5,u,3)}
      <!-- Athlète incliné : quadriceps & fessiers rouges -->
      ${anatHead(26,66,6.8)}
      <path d="M29 77 L41 96" ${sStr} stroke-width="7.5"/>
      <path d="M42 96 L62 72" ${pStr} stroke-width="7.6"/>
      <path d="M62 72 L76 41" ${sStr} stroke-width="5.5"/>
      <circle cx="62" cy="72" r="3.4" fill="#C5CBC8"/>
      <ellipse cx="77" cy="39" rx="5" ry="2.5" transform="rotate(-38 77 39)" fill="#C5CBC8"/>`;
      break;

    case 'lc':
      scene=`
      <!-- Banc Leg Curl allongé à passepoil violet -->
      <path d="M18 94 L56 78 L92 91 L95 99 L56 87 L21 102 Z" fill="#23262F" stroke="#8B5CF6" stroke-width=".9"/>
      <path d="M28 96 L28 116 M84 95 L84 116" stroke="#2D313B" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="34" cy="84" r="5.5" fill="#23262F" stroke="#8B5CF6" stroke-width="1.2"/>
      <!-- Athlète à plat ventre : ischio-jambiers rouges en flexion -->
      ${anatHead(89,72,6.8)}
      <path d="M83 81 L55 77" ${sStr} stroke-width="7.2"/>
      <path d="M55 77 L38 79" ${pStr} stroke-width="6.8"/>
      <path d="M37 79 L32 58" ${pStr} stroke-width="5.4"/>
      <circle cx="38" cy="79" r="3.2" fill="#C5CBC8"/>
      <ellipse cx="31" cy="56" rx="4.2" ry="2.3" fill="#C5CBC8"/>
      <circle cx="29" cy="63" r="3.5" fill="#262932" stroke="#8B5CF6" stroke-width="1"/>`;
      break;

    default: {
      const redPecs=grp==='pecs',redBack=grp==='dos';
      scene=`
      <path d="M54 79 L50 99" ${grp==='jambes'?pStr:sStr} stroke-width="7"/>
      <path d="M50 100 L48 117" ${sStr} stroke-width="5.4"/>
      <path d="M66 79 L70 99" ${grp==='jambes'?pStr:sStr} stroke-width="7"/>
      <path d="M70 100 L72 117" ${sStr} stroke-width="5.4"/>
      <circle cx="50" cy="99" r="3.2" fill="#C5CBC8"/><circle cx="70" cy="99" r="3.2" fill="#C5CBC8"/>
      <ellipse cx="47" cy="119" rx="4.6" ry="2.2" fill="#C5CBC8"/><ellipse cx="73" cy="119" rx="4.6" ry="2.2" fill="#C5CBC8"/>
      ${anatTorso(47,38,26,41,u,redPecs,redBack)}
      ${anatHead(60,24,8)}
      <circle cx="46" cy="43" r="4.8" ${grp==='epaules'||redPecs?pri:sec}/>
      <circle cx="74" cy="43" r="4.8" ${grp==='epaules'||redPecs?pri:sec}/>
      <path d="M45 45 L37 64" ${grp==='bras'?pStr:sStr} stroke-width="5.2"/>
      <path d="M75 45 L83 64" ${grp==='bras'?pStr:sStr} stroke-width="5.2"/>
      <circle cx="36" cy="65" r="2.8" fill="#C5CBC8"/><circle cx="84" cy="65" r="2.8" fill="#C5CBC8"/>`;
    }
  }

  return `<svg viewBox="0 0 120 132" aria-hidden="true">${defs}${scene}</svg>`;
}

function exThumbMarkup(ex){
  const key=ex.scene||ex.id;
  if(EX_ANAT[key])return `<img src="${EX_ANAT[key]}" alt="${esc(ex.name)}">`;
  return exSceneSvg(key,ex.grp);
}

function exVisual(ex,opts={}){
  const large=!!opts.large;
  const key=ex.scene||ex.id;
  const anatSrc=EX_ANAT[key];
  const clickAttr=opts.noModal?'':`onclick="openExModal('${ex.id}')" title="Voir la fiche anatomique & points clés"`;
  return `<div class="ex-stage anat${large?' lg':''}" ${clickAttr} data-tilt="1" data-anat="1">
    <div class="ex-card3d anat-card">
      ${anatSrc?`<img src="${anatSrc}" alt="${esc(ex.name)}" loading="lazy">`:`<div class="ex-layer-art">${exSceneSvg(key,ex.grp)}</div>`}
    </div>
  </div>`;
}

// Active une légère inclinaison interactive au survol / glissement dans la modale
function bind3dTilts(){
  document.querySelectorAll('[data-tilt="1"]').forEach(stage=>{
    if(stage.dataset.bound)return;
    stage.dataset.bound='1';
    const card=stage.querySelector('.ex-card3d');
    if(!card)return;
    const isLarge=stage.classList.contains('lg');
    const move=(cx,cy)=>{
      const r=stage.getBoundingClientRect();
      const x=((cx-r.left)/r.width-0.5)*2;
      const y=((cy-r.top)/r.height-0.5)*2;
      card.style.transform=`rotateY(${(x*13).toFixed(1)}deg) rotateX(${(-y*11).toFixed(1)}deg) scale(1.02)`;
    };
    stage.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'&&!isLarge)return;
      move(e.clientX,e.clientY);
    });
    stage.addEventListener('pointerleave',()=>{card.style.transform='none';});
    stage.addEventListener('pointerup',()=>{if(isLarge)card.style.transform='none';});
  });
}

// Modale interactive anatomique + points techniques + calcul de chauffe
function openExModal(id){
  const ex=S.exos.find(x=>x.id===id);
  if(!ex)return;
  const key=ex.scene||id;
  const meta=EX_META[key]||{muscles:GRP_LABEL[ex.grp]||'Groupe musculaire ciblé',cues:['Amplitude complète et contrôle excentrique','Gainage strict tout au long de la série','Surcharge progressive régulière']};
  const ss=sessions(id);
  const bestEst=ss.length?Math.max(...ss.map(s=>s.est)):0;
  const bestW=ss.length?Math.max(...ss.map(s=>s.best)):0;
  const unit=ex.type==='pdc'?'reps':'kg';
  const warmups=ex.type!=='pdc'&&bestEst>0
    ? [0.5,0.7,0.85,0.95].map(p=>`<span class="chip">${Math.round(p*100)}% · ${(bestEst*p).toFixed(1).replace('.0','')} kg</span>`).join('')
    : '<span class="mut-sm">Enregistre au moins une série pour générer la montée en charge.</span>';

  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;align-items:flex-start;margin-bottom:10px">
      <div>
        <div class="eyebrow">${esc(GRP_LABEL[ex.grp]||'Exercice')} · ${ex.type==='lest'?'Lesté':ex.type==='pdc'?'Poids du corps':'Charge libre'}</div>
        <h2 style="margin:2px 0;color:var(--t);font-size:18px">${esc(ex.name)}</h2>
        <div class="mut-sm">${esc(ex.sets)} · repos ${esc(ex.rest)}</div>
      </div>
      <button class="btn ghost sm" onclick="$('#dlg').close()">✕</button>
    </div>
    ${exVisual(ex,{large:true,noModal:true})}
    <div class="row mut-sm" style="justify-content:center;gap:14px;margin:9px 0 12px">
      <span class="row" style="gap:5px"><span class="m-dot pri"></span>Principaux</span>
      <span class="row" style="gap:5px"><span class="m-dot sec"></span>Stabilisateurs</span>
    </div>
    <div class="card" style="padding:11px 13px;margin-bottom:10px;background:var(--card-2)">
      <div class="mut-sm"><b style="color:var(--t)">Muscles ciblés :</b> ${esc(meta.muscles)}</div>
      <div class="mut-sm" style="margin-top:4px"><b style="color:var(--t)">Objectif :</b> ${esc(ex.goal)}</div>
      ${bestEst>0?`<div class="mut-sm" style="margin-top:4px"><b style="color:var(--t)">Record actuel :</b> ${bestW.toFixed(1).replace('.0','')} ${unit} · 1RM est. ${bestEst.toFixed(1).replace('.0','')} ${unit}</div>`:''}
    </div>
    <div style="margin-bottom:10px">
      <div class="mut-sm" style="font-weight:600;color:var(--t2);margin-bottom:4px">Points clés d’exécution</div>
      <ul style="margin:0;padding-left:18px;color:var(--t2);font-size:13px">${meta.cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
    </div>
    <div>
      <div class="mut-sm" style="font-weight:600;color:var(--t2);margin-bottom:5px">Gamme d’échauffement (base 1RM)</div>
      <div>${warmups}</div>
    </div>`;
  $('#dlg').showModal();
  bind3dTilts();
}
