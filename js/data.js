// Données : jours et programme préchargé
const DAYS={lun:'Lundi',mar:'Mardi',mer:'Mercredi',jeu:'Jeudi',ven:'Vendredi',sam:'Samedi',dim:'Dimanche',libre:'Libre'};
const DAY_SHORT={lun:'Lun',mar:'Mar',mer:'Mer',jeu:'Jeu',ven:'Ven',sam:'Sam',dim:'Dim',libre:'Libre'};
const P=[
['dips','Dips lestés','lun','lest','pecs','4 × 3–5','3–4 min','Force maximale & surcharge progressive'],
['dc','Développé couché barre ou haltères','lun','libre','pecs','3 × 6–8','2–3 min','Force de poussée horizontale & volume pecs'],
['smith','Smith Pec (développé guidé)','lun','libre','pecs','3 × 8–10','2–3 min','Surcharge ciblée des pectoraux sur cadre guidé'],
['ec','Écartés poulie vis-à-vis ou dips PDC','lun','libre','pecs','3 × 10–12','90 s','Congestion & étirement pectoral'],
['pecfly','Pec Fly (machine butterfly)','lun','libre','pecs','3 × 10–12','90 s','Isolation pectorale & contraction interne'],
['curl','Curl barre EZ (lourd)','lun','libre','bras','4 × 8–10','2 min','Hypertrophie globale du biceps'],
['mart','Curl marteau haltères','lun','libre','bras','3 × 10–12','90 s','Brachial & avant-bras (renfort grip)'],
['curlm','Curl à la machine (pupitre)','lun','libre','bras','3 × 10–12','90 s','Isolation stricte du biceps sans élan'],
['curlu','Poulie biceps unilatérale','lun','libre','bras','3 × 12–15','60–90 s','Étirement chef long & symétrie biceps'],
['mu','Muscle-up (PDC ou lesté)','mar','lest','dos','4 × 2–5','3–4 min','Explosivité tirage + transition Streetlifting'],
['trac','Tractions pronation lestées','mar','lest','dos','4 × 3–5','3–4 min','Force de tirage vertical & largeur'],
['tracs','Tractions supination lestées ou rowing barre','mar','libre','dos','3 × 6–8','2–3 min','Épaisseur du dos & transfert'],
['th','Tirage horizontal poulie (prise serrée)','mar','libre','dos','3 × 10–12','90 s','Fixateurs d’omoplates & contrôle'],
['sk','Barre au front (skullcrushers)','mar','libre','bras','4 × 8–10','2 min','Chef long (verrouillage des dips)'],
['ext','Extensions triceps poulie haute (corde)','mar','libre','bras','3 × 10–12','90 s','Finition & santé des coudes'],
['extu','Poulie triceps unilatérale','mar','libre','bras','3 × 12–15','60–90 s','Finition triceps unilatérale & contrôle'],
['sq','Squat barre libre','mer','libre','jambes','4 × 4–6','3–4 min','Force bas du corps (3e mouvement)'],
['ohp','Développé militaire barre (OHP)','mer','libre','epaules','4 × 6–8','2–3 min','Force verticale d’épaule & gainage'],
['pr','Presse à cuisses ou fentes bulgares','mer','libre','jambes','3 × 8–10','2 min','Volume quadriceps & unilatéral'],
['lat','Élévations latérales haltères/poulie','mer','libre','epaules','4 × 12–15','60–90 s','Largeur d’épaule'],
['front','Élévations frontales épaules','mer','libre','epaules','3 × 12–15','60–90 s','Faisceau antérieur de l’épaule'],
['lc','Leg curl + face pull (superset)','mer','libre','jambes','3 × 12–15','90 s','Ischios & coiffe des rotateurs']
].map(a=>({id:a[0],name:a[1],day:a[2],days:[a[2]],type:a[3],grp:a[4],sets:a[5],rest:a[6],goal:a[7]}));
