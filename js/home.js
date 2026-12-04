// Page Accueil : résumé séance, rangs Streetlifting, aperçu 3D, jauges et poids
const RANK_TIERS=[
  {name:'Fer',col:'#9CA3AF',glow:'rgba(156,163,175,.28)'},
  {name:'Bronze',col:'#D97706',glow:'rgba(217,119,6,.32)'},
  {name:'Argent',col:'#E2E8F0',glow:'rgba(226,232,240,.3)'},
  {name:'Or',col:'#FACC15',glow:'rgba(250,204,21,.35)'},
  {name:'Platine',col:'#22D3EE',glow:'rgba(34,211,238,.36)'},
  {name:'Diamant',col:'#60A5FA',glow:'rgba(96,165,250,.4)'},
  {name:'Maître',col:'#C084FC',glow:'rgba(192,132,252,.45)'},
  {name:'Titan',col:'#F472B6',glow:'rgba(244,114,182,.55)'}
];

const RANK_LIFTS=[
  {id:'dips',title:'Dips lestés',th:[0,10,25,40,55,70,85,100],lest:true},
  {id:'trac',title:'Tractions lestées',th:[0,10,20,30,40,52.5,65,75],lest:true},
  {id:'sq',title:'Squat barre',th:[0,60,85,110,130,150,175,200],lest:false}
];
const GLOBAL_TH=[0,80,130,180,225,272.5,325,375];

function best1RM(id){
  const ss=sessions(id);
  return ss.length?Math.max(...ss.map(s=>s.est)):0;
}

function rankState(val,th){
  let i=0;th.forEach((t,k)=>{if(val>=t)i=k});
  const nx=th[i+1];
  const pct=nx!==undefined?Math.min(100,Math.max(0,(val-th[i])/(nx-th[i])*100)):100;
  const div=nx===undefined?'':pct<34?' III':pct<67?' II':' I';
  return {i,tier:RANK_TIERS[i],div,nx,pct,need:nx!==undefined?Math.max(0,nx-val):0};
}

function rankCrestSvg(i,col){
  const inner=i>=7
    ? `<path d="M16 7l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z" fill="${col}"/>`
    : i>=5
    ? `<polygon points="16,7 23,15 16,24 9,15" fill="${col}" opacity=".9"/><polygon points="16,10 20,15 16,20 12,15" fill="#090912"/>`
    : i>=3
    ? `<path d="M10 19l6-10 6 10-6-3z" fill="${col}"/>`
    : `<path d="M11 17l5-6 5 6" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 3l10 4.5v7.5c0 6.5-4.3 11.7-10 14-5.7-2.3-10-7.5-10-14V7.5z" fill="rgba(10,10,18,.9)" stroke="${col}" stroke-width="1.8"/>
    ${inner}
  </svg>`;
}

function openRanksModal(){
  const tot3=best1RM('dips')+best1RM('trac')+best1RM('sq');
  const g=rankState(tot3,GLOBAL_TH);
  const rows=RANK_TIERS.map((t,k)=>{
    const cur=k===g.i;
    return `<div class="list-row" style="${cur?'background:rgba(139,92,246,.14);border-radius:10px;padding:8px 10px;':''}">
      <div class="row" style="gap:8px">
        <div style="width:26px;height:26px">${rankCrestSvg(k,t.col)}</div>
        <div>
          <b style="color:${t.col}">${t.name}${cur?' (Actuel)':''}</b>
          <div class="mut-sm">Total Big 3 : ${GLOBAL_TH[k]} kg+</div>
        </div>
      </div>
      <div class="mut-sm" style="text-align:right">
        Dips +${RANK_LIFTS[0].th[k]} · Trac +${RANK_LIFTS[1].th[k]} · Sq ${RANK_LIFTS[2].th[k]}
      </div>
    </div>`;
  }).join('');

  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Paliers Ranked Streetlifting</h2>
      <button class="btn o sm" onclick="$('#dlg').close()">✕</button>
    </div>
    <div class="mut-sm" style="margin-bottom:8px">Chaque palier comporte 3 divisions (<b>III → II → I</b>) jusqu’au rang maximal <b>Titan</b>.</div>
    ${rows}`;
  $('#dlg').showModal();
}

function ranks(){
  const {w}=wStats(),bw=w.length?w[w.length-1].kg:0;
  const tot3=best1RM('dips')+best1RM('trac')+best1RM('sq');
  const g=rankState(tot3,GLOBAL_TH);

  const globalCard=`<div class="card rank-global" style="margin-bottom:10px">
    <div class="row" style="gap:12px">
      <div class="rank-crest" style="width:52px;height:52px;border-color:${g.tier.col}66;box-shadow:0 0 18px ${g.tier.glow}">${rankCrestSvg(g.i,g.tier.col)}</div>
      <div>
        <div class="mut-sm" style="text-transform:uppercase;letter-spacing:.06em">Rang Global · Total Big 3</div>
        <div class="rank ${g.i>=6?'titan':''}" style="color:${g.tier.col}">${g.tier.name}${g.div}</div>
        <div class="rank-sub"><b>${fmtNum(tot3)} kg</b> cumulés · ${g.nx!==undefined?`encore <b>+${fmtNum(g.need)} kg</b> pour ${RANK_TIERS[g.i+1].name}`:'Sommet atteint ★'}</div>
      </div>
    </div>
    <div style="min-width:150px;flex:1 1 180px;max-width:260px">
      <div class="row" style="justify-content:space-between;font-size:12px">
        <span class="mut-sm">Progression palier</span>
        <b style="color:${g.tier.col}">${Math.round(g.pct)}%</b>
      </div>
      <div class="bar"><i style="width:${g.pct.toFixed(1)}%;background:linear-gradient(90deg,#6D28D9,${g.tier.col})"></i></div>
    </div>
  </div>`;

  const mk=(cfg)=>{
    const b=best1RM(cfg.id);
    const st=rankState(b,cfg.th);
    const ratio=bw>0&&b>0?(cfg.lest?((bw+b)/bw):(b/bw)).toFixed(2)+'× PDC':'';
    return `<div class="card ${st.i>=6?'hi':''}">
      <div class="rank-head">
        <span class="mut">${cfg.title}</span>
        <span class="rank-badge" style="color:${st.tier.col};border-color:${st.tier.col}55">${ratio||'1RM est.'}</span>
      </div>
      <div class="rank-main">
        <div class="rank-crest" style="border-color:${st.tier.col}55;box-shadow:0 0 14px ${st.tier.glow}">${rankCrestSvg(st.i,st.tier.col)}</div>
        <div>
          <div class="rank ${st.i>=6?'titan':''}" style="color:${st.tier.col}">${st.tier.name}${st.div}</div>
          <div class="rank-sub">${st.nx!==undefined?`Prochain : ${RANK_TIERS[st.i+1].name} (${cfg.lest?'+':''}${st.nx} kg)`:'Rang maximal atteint ★'}</div>
        </div>
      </div>
      <div class="row" style="justify-content:space-between">
        <b>${cfg.lest?'+':''}${fmtNum(b)} kg</b>
        <span class="mut-sm">${st.nx!==undefined?'−'+fmtNum(st.need)+' kg':Math.round(st.pct)+'%'}</span>
      </div>
      <div class="bar"><i style="width:${st.pct.toFixed(1)}%;background:linear-gradient(90deg,#6D28D9,${st.tier.col})"></i></div>
    </div>`;
  };
  return globalCard+`<div class="grid-3">${RANK_LIFTS.map(mk).join('')}</div>`;
}

function quickWeight(){
  const v=parseFloat($('#hw').value);
  if(isNaN(v)||v<=20||v>300)return;
  const d=today(),e=S.weights.find(x=>x.date===d);
  if(e)e.kg=v;else S.weights.push({date:d,kg:v});
  save();render();
  toast('Pesée enregistrée : '+v+' kg');
}

function editExoUrl(){
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Lien application EXO</h2>
      <button class="btn o sm" onclick="$('#dlg').close()">✕</button>
    </div>
    <div class="mut-sm">Par défaut, le lien ouvre la fiche App Store d’EXO sur iPhone (qui affiche « Ouvrir » si l’app est installée). Tu peux aussi coller un lien Raccourci iOS (ex. <code>shortcuts://run-shortcut?name=EXO</code>).</div>
    <label>URL / schéma</label>
    <input id="exo-u" type="url" value="${esc(getExoUrl())}">
    <div class="row" style="margin-top:14px;justify-content:space-between">
      <button class="btn o sm" onclick="$('#exo-u').value='${DEF_EXO_URL}'">Par défaut</button>
      <div class="row">
        <button class="btn o" onclick="$('#dlg').close()">Annuler</button>
        <button class="btn" onclick="S.settings.exoUrl=$('#exo-u').value.trim()||DEF_EXO_URL;save();$('#dlg').close();render();toast('Lien EXO mis à jour')">Enregistrer</button>
      </div>
    </div>`;
  $('#dlg').showModal();
}

function render(){
  renderNav('home');
  const dKey=todayDayKey();
  const dayExos=S.exos.filter(e=>exOnDay(e,dKey));
  const doneCount=dayExos.filter(e=>isExDone(e)).length;
  const dips1=best1RM('dips'),trac1=best1RM('trac'),sq1=best1RM('sq');
  const totalSL=dips1+trac1+sq1;
  const tonnage=totalTonnage();
  const tonStr=tonnage>=1000?(tonnage/1000).toFixed(1)+' t':tonnage+' kg';
  const {w}=wStats(),lw=w.length?w[w.length-1].kg:null,tw=getTargetW();
  const t=tot(),tg=getTG();

  const spotlight=dayExos.slice(0,4).map(ex=>`
    <div class="persp-mini" onclick="openExModal('${ex.id}')" style="cursor:pointer">
      ${exVisual(ex,{noModal:true,badge:DAYS[dKey]})}
      <div style="font-size:12.5px;font-weight:700;line-height:1.25">${esc(ex.name)}</div>
      <div class="mut-sm">${esc(ex.sets)}</div>
    </div>`).join('');

  const h=`
    <div class="hero">
      <div class="hero-top">
        <div>
          <span class="tag">Programme du jour · ${DAYS[dKey]}</span>
          <div class="hero-title">${dayExos.length?`${doneCount} / ${dayExos.length} exercices commencés`:'Journée libre / récupération'}</div>
          <div class="hero-sub">${dayExos.length?'Clique sur un exercice en 3D pour voir ses points clés ou lance ta séance.':'Ajoute une séance libre ou consulte tes progrès.'}</div>
        </div>
        <a class="btn" href="training.html#${dKey}">Lancer la séance →</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><b>${fmtNum(totalSL)} kg</b><span>Total Big 3 est.</span></div>
        <div class="hero-stat"><b>${tonStr}</b><span>Volume cumulé</span></div>
        <div class="hero-stat"><b>${lw!==null?lw+' kg':'—'}</b><span>Poids (cible ${tw} kg)</span></div>
        <div class="hero-stat"><b>${Math.max(0,Math.round(tg.k-t.k))} kcal</b><span>Reste aujourd’hui</span></div>
      </div>
    </div>

    <h2>Rangs Streetlifting <span class="row" style="gap:10px"><button class="btn o sm" onclick="openRanksModal()" style="padding:3px 9px;font-size:11px;text-transform:none;letter-spacing:0">Paliers</button><a class="mut-sm" href="stats.html" style="text-decoration:none;text-transform:none;letter-spacing:0">Courbes →</a></span></h2>
    ${ranks()}

    ${dayExos.length?`<h2>Aperçu 3D · ${DAYS[dKey]} <a class="mut-sm" href="training.html#${dKey}" style="text-decoration:none">Tout ouvrir →</a></h2>
    <div class="persp-strip">${spotlight}</div>`:''}

    <h2>Nutrition du jour <a class="mut-sm" href="nutrition.html" style="text-decoration:none">+ Journal →</a></h2>
    <div class="card">
      ${gauges()}
      <div class="mut" style="margin-top:8px;text-align:center"><b>${Math.round(t.k)}</b> / ${tg.k} kcal consommées</div>
    </div>

    <h2>Poids de corps (cible ${tw} kg)</h2>
    <div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <span class="mut-sm">${lw!==null?`Dernière pesée : <b>${lw} kg</b> (${w[w.length-1].date})`:'Aucune pesée enregistrée'}</span>
        <div class="row">
          <input id="hw" type="number" step="0.1" inputmode="decimal" placeholder="kg" value="${lw??''}" style="width:82px;padding:6px 8px">
          <button class="btn sm" onclick="quickWeight()">Peser</button>
        </div>
      </div>
      <div style="height:230px"><canvas id="c-w"></canvas></div>
    </div>

    <h2>Application externe</h2>
    <div class="card hi">
      <div class="row" style="justify-content:space-between">
        <div>
          <div style="font-weight:800;font-size:15px">Ouvrir l’application EXO</div>
          <div class="mut-sm">Lance EXO sur iPhone (App Store → « Ouvrir », ou lien Raccourci iOS personnalisé).</div>
        </div>
        <div class="row" style="gap:6px">
          <button class="btn o sq" style="width:38px;height:38px;border-radius:11px" onclick="editExoUrl()" title="Configurer le lien EXO" aria-label="Configurer le lien EXO">${IC.edit}</button>
          <a class="btn" href="${esc(getExoUrl())}" target="_blank" rel="noopener noreferrer">Ouvrir EXO ↗</a>
        </div>
      </div>
    </div>`;

  $('#app').innerHTML=h;
  bind3dTilts();
  if($('#c-w'))weightChart('c-w');
}
render();
