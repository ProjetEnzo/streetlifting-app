// Illustrations 3D en perspective isométrique + fiches techniques & interaction 3D
const GRP_LABEL={pecs:'Pectoraux',dos:'Dos',bras:'Bras',epaules:'Épaules',jambes:'Jambes'};

const EX_META={
  dips:{muscles:'Pectoraux inférieurs, triceps, deltoïdes antérieurs',cues:['Buste légèrement incliné vers l’avant','Épaules abaissées, coudes proches du corps','Descendre jusqu’à parallèle puis verrouiller en haut']},
  dc:{muscles:'Grand pectoral, deltoïdes antérieurs, triceps',cues:['Omoplates serrées et ancrées sur le banc','Trajectoire en léger arc vers le bas des pecs','Pieds stables au sol, contrôle excentrique 2s']},
  smith:{muscles:'Grand pectoral (faisceaux claviculaire & sternal), triceps',cues:['Banc centré sous les rails guidés de la Smith Machine','Décrocher la barre par rotation des poignets, épaules basses','Descendre en contrôle sur la poitrine sans rebond']},
  mu:{muscles:'Grand dorsal, pectoraux, triceps, gainage explosif',cues:['Tirage explosif en C légèrement en avant de la barre','Passer les épaules et poignets au-dessus de la barre (transition)','Verrouiller le dip bras tendus en haut avant de redescendre']},
  ec:{muscles:'Faisceaux sternaux et claviculaires des pectoraux',cues:['Coudes légèrement fléchis et verrouillés','Ouvrir jusqu’à sentir l’étirement pectoral','Converger les mains devant le sternum']},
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

function svgDefs(uid){
  return `<defs>
    <linearGradient id="m-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#64748B"/><stop offset="50%" stop-color="#334155"/><stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="b-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <linearGradient id="skin-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="mus-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E879F9"/><stop offset="55%" stop-color="#A855F7"/><stop offset="100%" stop-color="#6D28D9"/>
    </linearGradient>
    <radialGradient id="aura-${uid}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#A855F7" stop-opacity=".55"/><stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
    </radialGradient>
    <filter id="glow-${uid}" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="2.6" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;
}

// Disque de fonte dessiné en perspective 3/4 (ellipse inclinée + épaisseur 3D)
function plate3D(cx,cy,rx,ry,uid,thick=4){
  return `<g>
    <ellipse cx="${cx+thick}" cy="${cy+1}" rx="${rx}" ry="${ry}" fill="#1E1633" stroke="#4C1D95" stroke-width="1"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#m-${uid})" stroke="#A855F7" stroke-width="1.2"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx*.38}" ry="${ry*.38}" fill="#090912" stroke="#64748B" stroke-width=".8"/>
  </g>`;
}

function exSceneSvg(id,grp){
  const u=id+'_'+Math.random().toString(36).slice(2,6);
  const defs=svgDefs(u);
  const mus=`fill="url(#mus-${u})" filter="url(#glow-${u})"`;
  const mStroke=`stroke="url(#mus-${u})" filter="url(#glow-${u})" stroke-linecap="round"`;
  const arrow=(d)=>`<path d="${d}" fill="none" stroke="#C084FC" stroke-width="1.6" stroke-dasharray="3 2" stroke-linecap="round"/>`;
  let scene='';

  switch(id){
    case 'dips':
      scene=`
      <ellipse cx="62" cy="122" rx="40" ry="11" fill="url(#aura-${u})"/>
      <!-- Barres parallèles en perspective 3/4 -->
      <path d="M16 116 L28 62 L94 48 L106 96" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 65 L96 50" stroke="url(#m-${u})" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 76 L88 60" stroke="url(#m-${u})" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Ceinture + disque lesté en perspective -->
      <path d="M62 72 L64 98" stroke="#A855F7" stroke-width="2.2"/>
      ${plate3D(64,104,9,12,u,3)}
      <!-- Athlète incliné en perspective -->
      <path d="M46 68 L38 96 L44 114" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M64 68 L58 95 L64 112" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M48 34 L68 38 L64 72 L46 70 Z" fill="url(#b-${u})" stroke="#64748B" stroke-width=".8"/>
      <circle cx="64" cy="24" r="8" fill="url(#skin-${u})"/>
      <!-- Bras + triceps / pecs illuminés -->
      <path d="M67 42 L78 58 L70 66" stroke="#94A3B8" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M49 39 L40 58 L46 70" stroke="#CBD5E1" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M51 42 C59 42 65 46 63 54 C56 54 50 50 51 42 Z" ${mus}/>
      <path d="M48 41 L41 56" stroke-width="4.5" ${mStroke}/>
      ${arrow('M34 40 L34 62')}`;
      break;

    case 'dc':
      scene=`
      <ellipse cx="62" cy="120" rx="44" ry="12" fill="url(#aura-${u})"/>
      <!-- Banc incliné en perspective -->
      <path d="M22 106 L34 86 L96 72 L102 82 L40 100 Z" fill="url(#b-${u})" stroke="#475569" stroke-width="1"/>
      <path d="M36 98 L34 118 M88 82 L90 108" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <!-- Chandelles rack -->
      <path d="M84 36 L84 96 M102 32 L102 90" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Athlète allongé en perspective -->
      <path d="M24 102 L34 86 L46 84" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M44 84 L82 70 L86 78 L48 91 Z" fill="url(#b-${u})"/>
      <circle cx="91" cy="68" r="7.5" fill="url(#skin-${u})"/>
      <!-- Pecs illuminés -->
      <ellipse cx="68" cy="74" rx="10" ry="5.5" transform="rotate(-18 68 74)" ${mus}/>
      <!-- Bras & barre avec disques en perspective -->
      <path d="M64 73 L64 46 M75 69 L78 43" stroke="#CBD5E1" stroke-width="4.8" stroke-linecap="round"/>
      ${plate3D(95,38,7,14,u,3)}
      <line x1="36" y1="53" x2="96" y2="38" stroke="#E2E8F0" stroke-width="3.2" stroke-linecap="round"/>
      ${plate3D(34,53,9,17,u,4)}
      ${arrow('M58 43 L58 28')}`;
      break;

    case 'ec':
      scene=`
      <ellipse cx="60" cy="122" rx="44" ry="11" fill="url(#aura-${u})"/>
      <!-- Tours de poulies en perspective (gauche plus proche, droite plus loin) -->
      <path d="M16 116 L16 20 L28 24 L28 110" fill="none" stroke="url(#m-${u})" stroke-width="3.5"/>
      <path d="M92 106 L92 24 L102 20 L102 102" fill="none" stroke="url(#m-${u})" stroke-width="3"/>
      <!-- Câbles diagonaux en perspective -->
      <line x1="22" y1="36" x2="44" y2="62" stroke="#A855F7" stroke-width="1.5" stroke-dasharray="2 1.5"/>
      <line x1="97" y1="34" x2="75" y2="60" stroke="#A855F7" stroke-width="1.5"/>
      <!-- Athlète fente avant -->
      <path d="M56 76 L46 114 M64 76 L76 110" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round"/>
      <path d="M50 40 L70 40 L66 78 L54 78 Z" fill="url(#b-${u})" stroke="#64748B" stroke-width=".8"/>
      <circle cx="60" cy="28" r="8" fill="url(#skin-${u})"/>
      <path d="M52 46 L39 58 L45 63 M68 46 L81 56 L75 61" stroke="#CBD5E1" stroke-width="4.8" stroke-linecap="round" fill="none"/>
      <path d="M53 45 C58 45 62 45 67 45 C67 55 61 57 60 57 C59 57 53 55 53 45 Z" ${mus}/>
      ${arrow('M40 66 Q60 72 78 64')}`;
      break;

    case 'curl':
    case 'mart':
      scene=`
      <ellipse cx="60" cy="124" rx="34" ry="10" fill="url(#aura-${u})"/>
      <!-- Athlète 3/4 -->
      <path d="M53 76 L48 118 M67 76 L72 118" stroke="url(#b-${u})" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M47 38 L72 40 L67 78 L51 78 Z" fill="url(#b-${u})" stroke="#64748B" stroke-width=".8"/>
      <circle cx="60" cy="25" r="8.5" fill="url(#skin-${u})"/>
      <!-- Bras + Biceps illuminés -->
      <path d="M48 43 L44 65 L34 55" stroke="#CBD5E1" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M71 44 L73 64 L61 52" stroke="#94A3B8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <ellipse cx="45" cy="55" rx="4.8" ry="8" transform="rotate(14 45 55)" ${mus}/>
      <ellipse cx="72" cy="54" rx="4.2" ry="7.5" transform="rotate(-10 72 54)" ${mus}/>
      ${id==='curl'
        ? `${plate3D(78,51,5,10,u,2)}<path d="M29 56 L46 53 L54 55 L75 51" stroke="#E2E8F0" stroke-width="3" fill="none" stroke-linecap="round"/>${plate3D(26,57,6,12,u,3)}`
        : `${plate3D(33,55,5,8,u,3)}${plate3D(61,51,5,8,u,3)}`
      }
      ${arrow('M24 68 Q20 50 32 40')}`;
      break;

    case 'trac':
    case 'tracs':
      scene=`
      <ellipse cx="60" cy="124" rx="38" ry="10" fill="url(#aura-${u})"/>
      <!-- Portique tractions en perspective 3/4 -->
      <path d="M20 116 L24 22 L96 14 L100 104" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linecap="round"/>
      <line x1="20" y1="22" x2="100" y2="14" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
      <!-- Bras tendus vers la barre -->
      <path d="M40 20 L48 44 M80 16 L70 43" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
      <!-- Dos / Grand dorsal illuminé -->
      <path d="M46 42 L72 41 L64 76 L53 76 Z" fill="url(#b-${u})"/>
      <path d="M45 43 L60 44 L73 42 L65 68 L53 68 Z" ${mus}/>
      <circle cx="59" cy="30" r="8" fill="url(#skin-${u})"/>
      <!-- Jambes + disque lesté -->
      <path d="M54 76 L50 112 M63 76 L67 110" stroke="url(#b-${u})" stroke-width="6.8" stroke-linecap="round"/>
      ${id==='trac'?`<path d="M59 75 L59 94" stroke="#A855F7" stroke-width="2"/>${plate3D(59,99,7,10,u,2.5)}`:''}
      ${arrow('M88 52 L88 28')}`;
      break;

    case 'th':
      scene=`
      <ellipse cx="62" cy="120" rx="44" ry="11" fill="url(#aura-${u})"/>
      <!-- Banc poulie basse en perspective -->
      <path d="M18 112 L18 30 L30 26 L30 106" fill="none" stroke="url(#m-${u})" stroke-width="3.5"/>
      <path d="M36 96 L94 82 L100 90 L42 104 Z" fill="url(#b-${u})" stroke="#475569" stroke-width="1"/>
      <line x1="24" y1="68" x2="64" y2="62" stroke="#A855F7" stroke-width="2"/>
      <!-- Athlète assis tirant vers lui -->
      <path d="M68 88 L42 96 L32 82" stroke="url(#b-${u})" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M72 48 L84 86 L70 88 L60 52 Z" fill="url(#b-${u})"/>
      <path d="M64 52 L77 52 L76 74 L65 74 Z" ${mus}/>
      <circle cx="67" cy="36" r="8" fill="url(#skin-${u})"/>
      <path d="M66 54 L54 64 L64 62" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${arrow('M50 54 L70 50')}`;
      break;

    case 'sk':
      scene=`
      <ellipse cx="62" cy="120" rx="44" ry="11" fill="url(#aura-${u})"/>
      <!-- Banc horizontal en perspective -->
      <path d="M20 104 L32 86 L96 72 L102 82 L38 100 Z" fill="url(#b-${u})" stroke="#475569" stroke-width="1"/>
      <path d="M34 98 L32 116 M88 82 L90 106" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <!-- Athlète allongé -->
      <path d="M22 102 L32 86 L46 84" stroke="url(#b-${u})" stroke-width="6.8" stroke-linecap="round" fill="none"/>
      <path d="M44 83 L80 71 L84 79 L48 90 Z" fill="url(#b-${u})"/>
      <circle cx="89" cy="69" r="7.5" fill="url(#skin-${u})"/>
      <!-- Bras verticaux + avant-bras fléchis vers le front -->
      <path d="M72 72 L73 48 L90 54" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M72 70 L73 50" stroke-width="5" ${mStroke}/>
      <line x1="78" y1="57" x2="98" y2="51" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round"/>
      ${plate3D(98,51,5,10,u,2.5)}
      ${plate3D(78,57,5.5,11,u,2.5)}
      ${arrow('M94 42 Q82 32 70 40')}`;
      break;

    case 'ext':
      scene=`
      <ellipse cx="62" cy="122" rx="38" ry="10" fill="url(#aura-${u})"/>
      <!-- Colonne poulie haute en perspective -->
      <path d="M24 116 L24 18 L38 14 L38 108" fill="none" stroke="url(#m-${u})" stroke-width="3.8"/>
      <line x1="34" y1="18" x2="54" y2="24" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="54" y1="24" x2="54" y2="66" stroke="#A855F7" stroke-width="2"/>
      <!-- Athlète -->
      <path d="M68 78 L64 118 M76 78 L84 116" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round"/>
      <path d="M60 40 L80 42 L76 80 L64 80 Z" fill="url(#b-${u})"/>
      <circle cx="70" cy="27" r="8" fill="url(#skin-${u})"/>
      <path d="M64 45 L62 64 L51 74" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M63 45 L62 63" stroke-width="5" ${mStroke}/>
      <path d="M51 66 L48 76 M55 66 L58 76" stroke="#E2E8F0" stroke-width="2.6" stroke-linecap="round"/>
      ${arrow('M42 64 L42 84')}`;
      break;

    case 'sq':
      scene=`
      <ellipse cx="60" cy="124" rx="42" ry="11" fill="url(#aura-${u})"/>
      <!-- Rack à squat en perspective -->
      <path d="M22 114 L22 22 L34 18 L34 106 M88 106 L88 18 L98 22 L98 112" fill="none" stroke="#334155" stroke-width="3"/>
      <!-- Squat profond -->
      <path d="M48 76 L34 94 L42 118 M70 76 L82 94 L76 118" stroke="url(#b-${u})" stroke-width="7.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M48 76 L36 94 M70 76 L80 94" stroke-width="6.2" ${mStroke}/>
      <path d="M49 42 L68 42 L72 78 L47 78 Z" fill="url(#b-${u})"/>
      <circle cx="59" cy="28" r="8" fill="url(#skin-${u})"/>
      <!-- Barre sur trapèzes avec disques en perspective -->
      <line x1="22" y1="48" x2="96" y2="38" stroke="#E2E8F0" stroke-width="3.5" stroke-linecap="round"/>
      ${plate3D(94,38,7,15,u,3)}
      ${plate3D(22,48,9,19,u,4)}
      ${arrow('M59 18 L59 6')}`;
      break;

    case 'ohp':
      scene=`
      <ellipse cx="60" cy="124" rx="36" ry="10" fill="url(#aura-${u})"/>
      <path d="M54 80 L50 118 M66 80 L70 118" stroke="url(#b-${u})" stroke-width="7.2" stroke-linecap="round"/>
      <path d="M48 42 L72 42 L68 82 L52 82 Z" fill="url(#b-${u})"/>
      <circle cx="60" cy="30" r="8" fill="url(#skin-${u})"/>
      <!-- Épaules illuminées -->
      <circle cx="48" cy="44" r="6" ${mus}/>
      <circle cx="72" cy="44" r="6" ${mus}/>
      <!-- Bras verrouillés en haut -->
      <path d="M47 42 L43 20 M73 42 L77 20" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
      <line x1="22" y1="24" x2="98" y2="16" stroke="#E2E8F0" stroke-width="3.2" stroke-linecap="round"/>
      ${plate3D(96,16,6,13,u,3)}
      ${plate3D(22,24,8,16,u,3.5)}
      ${arrow('M60 14 L60 4')}`;
      break;

    case 'pr':
      scene=`
      <ellipse cx="62" cy="122" rx="44" ry="11" fill="url(#aura-${u})"/>
      <!-- Presse à cuisses 45° en perspective -->
      <path d="M22 108 L44 108 L92 38" stroke="url(#m-${u})" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M22 108 L34 78 L46 84" stroke="#475569" stroke-width="6" stroke-linecap="round" fill="none"/>
      <!-- Chariot + disques -->
      <path d="M68 26 L94 46" stroke="#E2E8F0" stroke-width="4.5" stroke-linecap="round"/>
      ${plate3D(86,32,7,14,u,3)}
      <!-- Athlète & quadriceps illuminés -->
      <circle cx="28" cy="68" r="7" fill="url(#skin-${u})"/>
      <path d="M36 96 L62 72 L76 38" stroke="url(#b-${u})" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M40 94 L62 72" stroke-width="6.5" ${mStroke}/>
      ${arrow('M62 28 L76 16')}`;
      break;

    case 'lat':
      scene=`
      <ellipse cx="60" cy="124" rx="38" ry="10" fill="url(#aura-${u})"/>
      <path d="M54 80 L49 118 M66 80 L71 118" stroke="url(#b-${u})" stroke-width="7.2" stroke-linecap="round"/>
      <path d="M49 42 L71 42 L67 82 L53 82 Z" fill="url(#b-${u})"/>
      <circle cx="60" cy="28" r="8" fill="url(#skin-${u})"/>
      <!-- Épaules latérales illuminées -->
      <circle cx="47" cy="44" r="6.2" ${mus}/>
      <circle cx="73" cy="44" r="6.2" ${mus}/>
      <!-- Bras écartés en perspective -->
      <path d="M46 44 L22 48 M74 44 L98 40" stroke="#CBD5E1" stroke-width="4.8" stroke-linecap="round"/>
      ${plate3D(20,49,5,9,u,2.5)}
      ${plate3D(98,40,4.5,8,u,2)}
      ${arrow('M22 68 Q16 54 20 40')}
      ${arrow('M98 60 Q104 46 100 32')}`;
      break;

    case 'lc':
      scene=`
      <ellipse cx="60" cy="122" rx="42" ry="11" fill="url(#aura-${u})"/>
      <!-- Banc leg curl en perspective -->
      <path d="M20 94 L56 78 L88 92 L92 104 L56 90 L22 104 Z" fill="url(#b-${u})"/>
      <path d="M28 96 L28 116 M82 96 L82 116" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="88" cy="74" r="7" fill="url(#skin-${u})"/>
      <path d="M82 82 L54 78 L34 62" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M52 76 L35 63" stroke-width="5.5" ${mStroke}/>
      ${plate3D(28,84,7,13,u,3)}
      ${arrow('M24 72 Q22 58 34 52')}`;
      break;

    case 'pecfly':
      scene=`
      <ellipse cx="60" cy="122" rx="42" ry="11" fill="url(#aura-${u})"/>
      <!-- Machine Pec Fly / Butterfly en perspective 3/4 -->
      <path d="M44 114 L44 16 L78 12 L78 108" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linejoin="round"/>
      <rect x="52" y="34" width="18" height="44" rx="4" fill="#1E293B" stroke="#475569" stroke-width="1"/>
      <!-- Bras articulés du butterfly -->
      <path d="M44 20 L28 34 L38 62" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M78 16 L94 30 L82 58" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Assise & jambes -->
      <path d="M46 82 L76 78 L82 86 L50 90 Z" fill="url(#b-${u})"/>
      <path d="M52 86 L44 116 M70 84 L78 114" stroke="url(#b-${u})" stroke-width="6.8" stroke-linecap="round"/>
      <!-- Buste & Pectoraux illuminés -->
      <path d="M49 42 L72 40 L69 80 L52 80 Z" fill="url(#b-${u})"/>
      <circle cx="60" cy="28" r="8" fill="url(#skin-${u})"/>
      <path d="M51 45 C57 44 64 44 70 45 C70 57 62 59 60.5 59 C59 59 51 57 51 45 Z" ${mus}/>
      <!-- Bras refermant les poignées -->
      <path d="M50 47 L38 56 L53 60 M71 46 L82 54 L67 59" stroke="#CBD5E1" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${arrow('M34 66 Q60 74 86 64')}`;
      break;

    case 'curlm':
      scene=`
      <ellipse cx="62" cy="122" rx="42" ry="11" fill="url(#aura-${u})"/>
      <!-- Machine Curl Pupitre en perspective 3/4 -->
      <path d="M24 114 L34 74 L84 64 L92 108" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <!-- Coussin pupitre incliné -->
      <path d="M46 56 L72 50 L64 74 L38 80 Z" fill="#1E293B" stroke="#A855F7" stroke-width="1.2"/>
      <!-- Came + pile de poids machine -->
      <rect x="82" y="34" width="16" height="68" rx="3" fill="url(#m-${u})" stroke="#475569" stroke-width="1"/>
      ${plate3D(76,62,6,11,u,2.5)}
      <!-- Athlète assis au pupitre -->
      <path d="M36 86 L28 116 M48 84 L44 116" stroke="url(#b-${u})" stroke-width="6.8" stroke-linecap="round"/>
      <path d="M30 46 L48 48 L48 84 L32 84 Z" fill="url(#b-${u})"/>
      <circle cx="40" cy="33" r="8" fill="url(#skin-${u})"/>
      <!-- Bras calés sur le pupitre + biceps illuminés -->
      <path d="M45 50 L58 64 L68 44" stroke="#CBD5E1" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <ellipse cx="52" cy="57" rx="6.5" ry="4.5" transform="rotate(38 52 57)" ${mus}/>
      <line x1="63" y1="45" x2="77" y2="42" stroke="#E2E8F0" stroke-width="3.2" stroke-linecap="round"/>
      ${arrow('M76 58 Q78 42 64 34')}`;
      break;

    case 'curlu':
      scene=`
      <ellipse cx="62" cy="122" rx="38" ry="10" fill="url(#aura-${u})"/>
      <!-- Colonne poulie basse en perspective -->
      <path d="M18 114 L18 20 L32 16 L32 106" fill="none" stroke="url(#m-${u})" stroke-width="3.6"/>
      <circle cx="28" cy="102" r="4.5" fill="#1E1633" stroke="#A855F7" stroke-width="1.5"/>
      <!-- Câble tendu du bas vers la main -->
      <line x1="28" y1="100" x2="52" y2="56" stroke="#A855F7" stroke-width="2"/>
      <!-- Athlète debout unilatéral -->
      <path d="M64 78 L58 118 M76 78 L84 116" stroke="url(#b-${u})" stroke-width="7.2" stroke-linecap="round"/>
      <path d="M58 40 L80 42 L76 80 L62 80 Z" fill="url(#b-${u})"/>
      <circle cx="69" cy="27" r="8" fill="url(#skin-${u})"/>
      <!-- Bras libre sur la hanche -->
      <path d="M79 45 L86 58 L77 68" stroke="#64748B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Bras actif en curl unilatéral + biceps illuminé -->
      <path d="M60 44 L58 66 L50 54" stroke="#CBD5E1" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <ellipse cx="58" cy="55" rx="4.8" ry="8" transform="rotate(8 58 55)" ${mus}/>
      <circle cx="50" cy="54" r="3" fill="#E2E8F0"/>
      ${arrow('M42 70 Q38 54 48 44')}`;
      break;

    case 'extu':
      scene=`
      <ellipse cx="62" cy="122" rx="38" ry="10" fill="url(#aura-${u})"/>
      <!-- Colonne poulie haute en perspective -->
      <path d="M20 116 L20 18 L34 14 L34 108" fill="none" stroke="url(#m-${u})" stroke-width="3.8"/>
      <circle cx="32" cy="20" r="4.5" fill="#1E1633" stroke="#A855F7" stroke-width="1.5"/>
      <!-- Câble diagonal unilatéral -->
      <line x1="32" y1="22" x2="50" y2="74" stroke="#A855F7" stroke-width="2"/>
      <!-- Athlète debout 3/4 -->
      <path d="M66 78 L62 118 M76 78 L84 116" stroke="url(#b-${u})" stroke-width="7" stroke-linecap="round"/>
      <path d="M58 40 L80 42 L76 80 L62 80 Z" fill="url(#b-${u})"/>
      <circle cx="69" cy="27" r="8" fill="url(#skin-${u})"/>
      <!-- Bras passif stabilisateur -->
      <path d="M79 45 L86 58 L77 68" stroke="#64748B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Bras actif extension triceps unilatérale + triceps illuminé -->
      <path d="M61 45 L60 64 L50 75" stroke="#CBD5E1" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M61 45 L60 64" stroke-width="5.4" ${mStroke}/>
      <circle cx="50" cy="75" r="3" fill="#E2E8F0"/>
      ${arrow('M42 60 L42 82')}`;
      break;

    case 'front':
      scene=`
      <ellipse cx="60" cy="124" rx="38" ry="10" fill="url(#aura-${u})"/>
      <!-- Athlète debout 3/4 élévation frontale -->
      <path d="M54 80 L49 118 M67 80 L73 118" stroke="url(#b-${u})" stroke-width="7.2" stroke-linecap="round"/>
      <path d="M49 42 L71 42 L68 82 L53 82 Z" fill="url(#b-${u})"/>
      <circle cx="60" cy="28" r="8" fill="url(#skin-${u})"/>
      <!-- Bras arrière le long du corps avec haltère -->
      <path d="M70 45 L74 72" stroke="#64748B" stroke-width="4.8" stroke-linecap="round"/>
      ${plate3D(75,75,4,7,u,2)}
      <!-- Bras avant tendu à hauteur d’épaule + deltoïde antérieur illuminé -->
      <path d="M52 44 L26 42" stroke="#CBD5E1" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="52" cy="44" r="6.5" ${mus}/>
      <circle cx="69" cy="44" r="5" ${mus} opacity=".7"/>
      ${plate3D(23,42,5.5,10,u,3)}
      ${arrow('M24 68 Q16 52 22 32')}`;
      break;

    case 'smith':
      scene=`
      <ellipse cx="60" cy="122" rx="46" ry="11" fill="url(#aura-${u})"/>
      <!-- Cadre Smith Machine en perspective 3/4 + rails chromés guidés -->
      <path d="M22 114 L26 20 L92 12 L96 102" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linejoin="round"/>
      <line x1="34" y1="112" x2="36" y2="20" stroke="#94A3B8" stroke-width="2.4" stroke-dasharray="1 0"/>
      <line x1="84" y1="104" x2="86" y2="14" stroke="#94A3B8" stroke-width="2.2"/>
      <!-- Crochets de sécurité sur les rails -->
      <path d="M36 36h4M36 52h4M36 68h4M86 30h4M86 46h4M86 62h4" stroke="#64748B" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Banc incliné / couché sous le cadre -->
      <path d="M22 104 L36 86 L92 74 L98 82 L40 98 Z" fill="url(#b-${u})" stroke="#475569" stroke-width="1"/>
      <path d="M38 97 L36 116 M86 84 L88 106" stroke="#334155" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Athlète + Pectoraux illuminés -->
      <path d="M44 84 L78 72 L82 80 L48 91 Z" fill="url(#b-${u})"/>
      <circle cx="86" cy="70" r="7" fill="url(#skin-${u})"/>
      <ellipse cx="64" cy="76" rx="10.5" ry="5.5" transform="rotate(-17 64 76)" ${mus}/>
      <!-- Bras poussant la barre guidée sur les rails -->
      <path d="M56 76 L54 50 M71 72 L72 46" stroke="#CBD5E1" stroke-width="4.8" stroke-linecap="round"/>
      ${plate3D(92,41,6.5,13,u,3)}
      <line x1="26" y1="56" x2="94" y2="41" stroke="#E2E8F0" stroke-width="3.4" stroke-linecap="round"/>
      <!-- Coulisseaux sur les rails -->
      <rect x="33" y="51" width="6" height="8" rx="1.5" fill="#A855F7"/>
      <rect x="82" y="40" width="6" height="8" rx="1.5" fill="#A855F7"/>
      ${plate3D(26,56,8.5,16,u,3.8)}
      ${arrow('M58 42 L58 24')}`;
      break;

    case 'mu':
      scene=`
      <ellipse cx="60" cy="124" rx="40" ry="10" fill="url(#aura-${u})"/>
      <!-- Portique haut Muscle-up en perspective 3/4 -->
      <path d="M20 118 L24 52 L96 42 L100 108" fill="none" stroke="url(#m-${u})" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="18" y1="52" x2="100" y2="42" stroke="#E2E8F0" stroke-width="4.2" stroke-linecap="round"/>
      <!-- Jambes gainées sous la barre + disque optionnel -->
      <path d="M54 52 L48 92 M64 51 L60 90" stroke="url(#b-${u})" stroke-width="6.8" stroke-linecap="round"/>
      <path d="M56 54 L55 76" stroke="#A855F7" stroke-width="1.8"/>
      ${plate3D(55,82,6.5,9.5,u,2.5)}
      <!-- Athlète AU-DESSUS de la barre (verrouillage / transition Muscle-up) -->
      <path d="M48 22 L70 22 L66 52 L51 52 Z" fill="url(#b-${u})" stroke="#64748B" stroke-width=".8"/>
      <!-- Dorsaux + Pecs illuminés -->
      <path d="M49 24 L69 24 L65 44 L52 44 Z" ${mus}/>
      <circle cx="59" cy="12" r="7.5" fill="url(#skin-${u})"/>
      <!-- Bras en appui verrouillé sur la barre + triceps illuminés -->
      <path d="M48 25 L41 38 L44 49 M70 24 L77 36 L74 45" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M48 26 L42 38 M70 25 L76 36" stroke-width="4.2" ${mStroke}/>
      <!-- Trajectoire explosive en S du Muscle-up -->
      ${arrow('M86 88 C96 68 92 46 82 22')}`;
      break;

    default: {
      // Fallback 3D par groupe musculaire pour les exercices ajoutés par l'utilisateur
      const hl={
        pecs:`<ellipse cx="60" cy="50" rx="13" ry="7" ${mus}/>`,
        dos:`<path d="M47 42 L73 42 L66 68 L54 68 Z" ${mus}/>`,
        bras:`<path d="M47 44 L34 62 M73 44 L86 60" stroke-width="6" ${mStroke}/>`,
        epaules:`<circle cx="46" cy="43" r="6.5" ${mus}/><circle cx="74" cy="43" r="6.5" ${mus}/>`,
        jambes:`<path d="M54 80 L48 114 M66 80 L74 114" stroke-width="7" ${mStroke}/>`
      };
      scene=`
      <ellipse cx="60" cy="122" rx="38" ry="10" fill="url(#aura-${u})"/>
      <path d="M54 80 L48 116 M66 80 L74 116" stroke="url(#b-${u})" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M47 40 L73 40 L68 82 L52 82 Z" fill="url(#b-${u})" stroke="#64748B" stroke-width=".8"/>
      <circle cx="60" cy="27" r="8.5" fill="url(#skin-${u})"/>
      <path d="M47 44 L34 62 M73 44 L86 60" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
      ${hl[grp]||hl.pecs}`;
    }
  }

  return `<svg viewBox="0 0 120 132" aria-hidden="true">${defs}${scene}</svg>`;
}

function exVisual(ex,opts={}){
  const large=!!opts.large;
  const tag=opts.badge||GRP_LABEL[ex.grp]||'Force';
  const clickAttr=opts.noModal?'':`onclick="openExModal('${ex.id}')" title="Voir la fiche 3D & points clés"`;
  return `<div class="ex-stage${large?' lg':''}" ${clickAttr} data-tilt="1">
    <div class="ex-card3d">
      <div class="ex-layer-grid"></div>
      <div class="ex-glare"></div>
      <div class="ex-layer-art">${exSceneSvg(ex.scene||ex.id,ex.grp)}</div>
      <div class="ex-layer-hud">
        <span class="ex-badge-3d">${esc(tag)}</span>
        ${large?'':`<span class="ex-zoom-hint">3D ↗</span>`}
      </div>
    </div>
  </div>`;
}

// Active l'inclinaison 3D interactive au survol / toucher sur toutes les cartes d'exercices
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
      card.style.transform=`rotateY(${(-10+x*18).toFixed(1)}deg) rotateX(${(6-y*16).toFixed(1)}deg) scale(1.03)`;
    };
    stage.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'&&!isLarge)return;
      move(e.clientX,e.clientY);
    });
    stage.addEventListener('pointerleave',()=>{card.style.transform='rotateY(-11deg) rotateX(6deg)';});
    stage.addEventListener('pointerup',()=>{if(isLarge)card.style.transform='rotateY(-11deg) rotateX(6deg)';});
  });
}

// Modale interactive 3D + points techniques + calcul de chauffe
function openExModal(id){
  const ex=S.exos.find(x=>x.id===id);
  if(!ex)return;
  const meta=EX_META[ex.scene||id]||{muscles:GRP_LABEL[ex.grp]||'Groupe musculaire ciblé',cues:['Amplitude complète et contrôle excentrique','Gainage strict tout au long de la série','Surcharge progressive régulière']};
  const ss=sessions(id);
  const bestEst=ss.length?Math.max(...ss.map(s=>s.est)):0;
  const bestW=ss.length?Math.max(...ss.map(s=>s.best)):0;
  const unit=ex.type==='pdc'?'reps':'kg';
  const warmups=ex.type!=='pdc'&&bestEst>0
    ? [0.5,0.7,0.85,0.95].map(p=>`<span class="chip">${Math.round(p*100)}% : ${(bestEst*p).toFixed(1).replace('.0','')} kg</span>`).join('')
    : '<span class="mut-sm">Enregistre au moins une série pour générer la montée en charge.</span>';

  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;align-items:flex-start;margin-bottom:10px">
      <div>
        <div class="tag">${esc(GRP_LABEL[ex.grp]||'Exercice')} · ${ex.type==='lest'?'Lesté':ex.type==='pdc'?'Poids du corps':'Charge libre'}</div>
        <h2 style="margin:6px 0 2px;color:var(--t);font-size:18px;text-transform:none;letter-spacing:0">${esc(ex.name)}</h2>
        <div class="mut-sm">${esc(ex.sets)} · repos ${esc(ex.rest)}</div>
      </div>
      <button class="btn o sm" onclick="$('#dlg').close()">✕</button>
    </div>
    ${exVisual(ex,{large:true,noModal:true,badge:'APERÇU 3D'})}
    <div class="mut-sm" style="text-align:center;margin:8px 0 12px">Déplace le curseur / doigt sur l’image pour explorer la perspective 3D</div>
    <div class="card" style="padding:10px 12px;margin-bottom:10px">
      <div class="mut-sm"><b>Muscles ciblés :</b> ${esc(meta.muscles)}</div>
      <div class="mut-sm" style="margin-top:4px"><b>Objectif :</b> ${esc(ex.goal)}</div>
      ${bestEst>0?`<div class="mut-sm" style="margin-top:4px;color:#DDD6FE"><b>Record actuel :</b> ${bestW.toFixed(1).replace('.0','')} ${unit} (1RM est. ${bestEst.toFixed(1).replace('.0','')} ${unit})</div>`:''}
    </div>
    <div style="margin-bottom:10px">
      <div class="mut-sm" style="font-weight:700;margin-bottom:4px">Points clés d’exécution</div>
      <ul style="margin:0;padding-left:18px;color:var(--t2);font-size:13px">${meta.cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
    </div>
    <div>
      <div class="mut-sm" style="font-weight:700;margin-bottom:4px">Gamme d’échauffement (base 1RM)</div>
      <div>${warmups}</div>
    </div>`;
  $('#dlg').showModal();
  bind3dTilts();
}
