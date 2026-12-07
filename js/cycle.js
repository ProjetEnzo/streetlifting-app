// Programme structuré : Cycle Volume Streetlifting 8 Semaines (S1–S7 + S8 Deload)
const CYCLE_WEEKS=[
  {w:1,label:'S1',title:'Semaine 1',sets:3,reps:10,step:0,deload:false},
  {w:2,label:'S2',title:'Semaine 2',sets:3,reps:10,step:1,deload:false},
  {w:3,label:'S3',title:'Semaine 3',sets:3,reps:10,step:2,deload:false},
  {w:4,label:'S4',title:'Semaine 4',sets:3,reps:9,step:3,deload:false},
  {w:5,label:'S5',title:'Semaine 5',sets:3,reps:9,step:4,deload:false},
  {w:6,label:'S6',title:'Semaine 6',sets:3,reps:8,step:5,deload:false},
  {w:7,label:'S7',title:'Semaine 7',sets:3,reps:8,step:6,deload:false},
  {w:8,label:'Deload',title:'Semaine 8 · Deload',sets:2,reps:8,step:0,deload:true}
];

function getCycle(){
  if(!S.cycle)S.cycle={...DEF_CYCLE,done:{}};
  if(!S.cycle.done)S.cycle.done={};
  return S.cycle;
}

const fmtKg=v=>{
  const r=Math.round(v*100)/100;
  return Number.isInteger(r)?String(r):String(r).replace(/\.0+$/,'');
};
const roundPlate=v=>Math.round(v*2)/2; // arrondi au 0.5 kg le plus proche pour disques réels

function calcWeekPlan(wNum){
  const c=getCycle();
  const wk=CYCLE_WEEKS.find(x=>x.w===wNum)||CYCLE_WEEKS[0];
  const inc=(Number(c.inc)||5)/100;
  const base1=0.35+(wk.deload?0:wk.step*inc);
  const base2=Math.max(0.1,base1-inc);

  const rm={
    trac:Math.max(0,Number(c.trac)||0),
    dips:Math.max(0,Number(c.dips)||0),
    mu:Math.max(0,Number(c.mu)||0),
    sq:Math.max(0,Number(c.sq)||0)
  };

  const s1=[
    {key:'act',exId:'trac',name:'Pull Up (Activation)',sets:1,reps:3,pct:0.20,kg:+(rm.trac*0.20).toFixed(2),rest:'2 min',note:'Montée explosive contrôlée (échauffement spécifique)'},
    {key:'trac',exId:'trac',name:'Traction lestée',sets:wk.sets,reps:wk.reps,pct:base1,kg:+(rm.trac*base1).toFixed(2),rest:'3–4 min',note:'MONTER LE PLUS HAUT POSSIBLE !'},
    {key:'dips',exId:'dips',name:'Dips lesté',sets:wk.sets,reps:wk.reps,pct:base1,kg:+(rm.dips*base1).toFixed(2),rest:'3–4 min',note:'Amplitude complète contrôlée, verrouillage complet en haut'},
    {key:'sq',exId:'sq',name:'Squat lesté',sets:wk.sets,reps:wk.reps,pct:base1,kg:+(rm.sq*base1).toFixed(2),rest:'3–4 min',note:'Descente contrôlée sous la parallèle, gainage solide'}
  ];

  const s2=[
    {key:'tracp',exId:'trac',name:'Pull Up Pause',sets:wk.sets,reps:wk.reps,pct:base2,kg:+(rm.trac*base2).toFixed(2),rest:'3 min',note:'Pause ton menton sur la barre à chaque répétition'},
    {key:'dips',exId:'dips',name:'Dips lesté',sets:wk.sets,reps:wk.reps,pct:base2,kg:+(rm.dips*base2).toFixed(2),rest:'3 min',note:'Descente contrôlée, remontée explosive'},
    {key:'sq',exId:'sq',name:'Squat lesté',sets:wk.sets,reps:wk.reps,pct:base2,kg:+(rm.sq*base2).toFixed(2),rest:'3 min',note:'Contrôle de la trajectoire, poussée explosive'}
  ];

  if(rm.mu>0){
    s1.splice(1,0,{key:'mu',exId:'mu',name:'Muscle-up lesté',sets:wk.sets,reps:Math.min(5,wk.reps),pct:base1,kg:+(rm.mu*base1).toFixed(2),rest:'3–4 min',note:'Tirage explosif + transition propre au-dessus de la barre'});
    s2.unshift({key:'mu',exId:'mu',name:'Muscle-up lesté',sets:wk.sets,reps:Math.min(5,wk.reps),pct:base2,kg:+(rm.mu*base2).toFixed(2),rest:'3 min',note:'Contrôle technique & explosivité'});
  }

  const sumVol=arr=>arr.reduce((a,x)=>a+x.sets*x.reps,0);
  const sumTon=arr=>+(arr.reduce((a,x)=>a+x.sets*x.reps*x.kg,0)).toFixed(2);
  const vol1=sumVol(s1),ton1=sumTon(s1);
  const vol2=sumVol(s2),ton2=sumTon(s2);

  return {wk,base1,base2,s1,s2,vol1,ton1,vol2,ton2,tonWeek:+(ton1+ton2).toFixed(2)};
}

function updateCycleParam(field,val){
  const c=getCycle();
  const n=parseFloat(val);
  c[field]=isNaN(n)?0:Math.max(0,n);
  save();
  render();
}

function syncCycleFromApp1RM(){
  const c=getCycle();
  const best=id=>{const ss=sessions(id);return ss.length?+(Math.max(...ss.map(s=>s.est))).toFixed(1):0;};
  const t=best('trac'),d=best('dips'),m=best('mu'),q=best('sq');
  if(!t&&!d&&!q){toast('Aucun 1RM trouvé dans tes séances enregistrées');return}
  if(t>0)c.trac=t;
  if(d>0)c.dips=d;
  if(m>0)c.mu=m;
  if(q>0)c.sq=q;
  save();render();
  toast('1RM synchronisés depuis tes records ✓');
}

function toggleCycleCfg(){
  const c=getCycle();
  c.showCfg=!c.showCfg;
  save();render();
}

function selectCycleWeek(w){
  const c=getCycle();
  c.week=w;
  if(c.tab==='table')c.tab='s1';
  save();render();
}

function selectCycleTab(t){
  const c=getCycle();
  c.tab=t;
  save();render();
}

// Valide un exercice du cycle ET enregistre automatiquement ses séries dans le journal du jour
function toggleCycleMove(wNum,sesKey,moveKey){
  const c=getCycle();
  const plan=calcWeekPlan(wNum);
  const list=sesKey==='s1'?plan.s1:plan.s2;
  const mv=list.find(x=>x.key===moveKey);
  if(!mv)return;

  const k=`${wNum}-${sesKey}-${moveKey}`;
  const wasDone=!!c.done[k];
  if(wasDone){
    delete c.done[k];
    save();render();
    toast('Validation retirée du cycle');
    return;
  }

  c.done[k]=today();
  const log=todayLog(mv.exId,1);
  const wRounded=roundPlate(mv.kg);
  for(let i=0;i<mv.sets;i++){
    log.sets.push({w:wRounded,r:mv.reps});
  }
  save();
  if(autoRest)startRest(parseRestSeconds(mv.rest),mv.name);
  render();
  toast(`${mv.sets}×${mv.reps} @ ${fmtKg(wRounded)} kg ajoutés à tes stats ✓`);
}

function validateWholeCycleSession(wNum,sesKey){
  const c=getCycle();
  const plan=calcWeekPlan(wNum);
  const list=sesKey==='s1'?plan.s1:plan.s2;
  let added=0;
  list.forEach(mv=>{
    const k=`${wNum}-${sesKey}-${mv.key}`;
    if(!c.done[k]){
      c.done[k]=today();
      const log=todayLog(mv.exId,1);
      const wRounded=roundPlate(mv.kg);
      for(let i=0;i<mv.sets;i++)log.sets.push({w:wRounded,r:mv.reps});
      added++;
    }
  });
  save();render();
  toast(added?`Séance validée et enregistrée dans tes stats ✓`:'Séance déjà validée ✓');
}

function resetCycleProgress(){
  if(!confirm('Réinitialiser uniquement les cases cochées du cycle 8 semaines ? (Tes statistiques globales sont conservées.)'))return;
  getCycle().done={};
  save();render();
  toast('Progression du cycle remise à zéro');
}

function renderCycleMoveCard(wNum,sesKey,mv){
  const c=getCycle();
  const k=`${wNum}-${sesKey}-${mv.key}`;
  const doneDate=c.done[k];
  const isDone=!!doneDate;
  const exObj=S.exos.find(x=>x.id===mv.exId)||{id:mv.exId,grp:mv.exId==='dips'?'pecs':mv.exId==='sq'?'jambes':'dos',name:mv.name};
  const pctTxt=Math.round(mv.pct*100)+'%';
  const wExact=fmtKg(mv.kg);
  const wDisc=fmtKg(roundPlate(mv.kg));

  return `<div class="card ex ${isDone?'done-ex':''}">
    <div class="ex-top">
      ${exVisual(exObj,{badge:pctTxt+' 1RM'})}
      <div class="ex-info">
        <div class="ex-head-row">
          <div>
            <h3>${esc(mv.name)}</h3>
            <div class="row" style="gap:6px;margin:5px 0 4px">
              <span class="tag ${isDone?'ok':''}">${mv.sets} × ${mv.reps} reps</span>
              <span class="tag" style="background:rgba(168,85,247,.18);border-color:rgba(168,85,247,.42);color:#F3E8FF"><b>${wExact} kg</b>${wDisc!==wExact?` (disques ${wDisc})`:''}</span>
              <button class="btn o sm" style="padding:3px 8px;font-size:11px;gap:4px" onclick="startRest(${parseRestSeconds(mv.rest)},'${esc(mv.name)}')">${IC.clock}<span>${esc(mv.rest)}</span></button>
            </div>
          </div>
          <div class="ex-actions">
            <button class="btn ${isDone?'ok':'o'} sm" style="height:32px" onclick="toggleCycleMove(${wNum},'${sesKey}','${mv.key}')">${isDone?'✓ Validé':'✓ Valider & logger'}</button>
          </div>
        </div>
        <div class="cyc-note">${esc(mv.note)}</div>
      </div>
    </div>
  </div>`;
}

function renderCycleTable(){
  const rows=CYCLE_WEEKS.map(wk=>{
    const p=calcWeekPlan(wk.w);
    const tr=p.s1.find(x=>x.key==='trac'),dp=p.s1.find(x=>x.key==='dips'),sq=p.s1.find(x=>x.key==='sq');
    return `<tr>
      <td><b>${esc(wk.label)}</b></td>
      <td>${wk.sets}×${wk.reps}</td>
      <td>${Math.round(p.base1*100)}%</td>
      <td><b>+${fmtKg(tr.kg)}</b></td>
      <td><b>+${fmtKg(dp.kg)}</b></td>
      <td><b>${fmtKg(sq.kg)}</b></td>
      <td class="mut-sm">${fmtKg(p.tonWeek)}</td>
    </tr>`;
  }).join('');

  return `<div class="card">
    <div style="font-weight:700;margin-bottom:8px">Synthèse Progression Séance 1 (S1 → Deload)</div>
    <div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
      <table class="cyc-tbl">
        <thead>
          <tr><th>Sem.</th><th>Format</th><th>%</th><th>Trac</th><th>Dips</th><th>Squat</th><th>Tonnage</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="mut-sm" style="margin-top:8px">La Séance 2 applique automatiquement −${fmtKg(getCycle().inc)}% par rapport à la Séance 1 (avec Pull Up Pause).</div>
  </div>`;
}

function renderCycleView(){
  const c=getCycle();
  const plan=calcWeekPlan(c.week);
  const sesKey=c.tab==='s2'?'s2':'s1';
  const curList=sesKey==='s1'?plan.s1:plan.s2;
  const allCurDone=curList.every(mv=>!!c.done[`${c.week}-${sesKey}-${mv.key}`]);

  const weekTabs=CYCLE_WEEKS.map(wk=>{
    const p=calcWeekPlan(wk.w);
    const s1ok=p.s1.every(m=>c.done[`${wk.w}-s1-${m.key}`]);
    const s2ok=p.s2.every(m=>c.done[`${wk.w}-s2-${m.key}`]);
    const mark=s1ok&&s2ok?' ✓':(s1ok||s2ok?' •':'');
    return `<button class="${c.week===wk.w?'on':''}" onclick="selectCycleWeek(${wk.w})">${esc(wk.label)}${mark}</button>`;
  }).join('');

  return `
    <div class="card hi" style="padding:14px">
      <div class="row" style="justify-content:space-between;align-items:flex-start">
        <div>
          <span class="tag">Cycle Volume · 8 à 10 reps · +${fmtKg(c.inc)}%/sem</span>
          <h3 style="margin-top:6px;font-size:16.5px">Objectif +5 kg (Traction · Dips · Squat)</h3>
          <div class="mut-sm">1RM : Trac <b>+${fmtKg(c.trac)} kg</b> · Dips <b>+${fmtKg(c.dips)} kg</b> · Squat <b>${fmtKg(c.sq)} kg</b>${c.mu>0?` · MU <b>+${fmtKg(c.mu)} kg</b>`:''}</div>
        </div>
        <button class="btn o sm" onclick="toggleCycleCfg()">${c.showCfg?'Fermer 1RM':'Réglages 1RM'}</button>
      </div>

      ${c.showCfg?`
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.08)">
          <div class="cyc-inputs">
            <div><label class="mut-sm">1RM Traction (kg)</label><input type="number" step="0.5" inputmode="decimal" value="${c.trac}" onchange="updateCycleParam('trac',this.value)"></div>
            <div><label class="mut-sm">1RM Dips (kg)</label><input type="number" step="0.5" inputmode="decimal" value="${c.dips}" onchange="updateCycleParam('dips',this.value)"></div>
            <div><label class="mut-sm">1RM Squat (kg)</label><input type="number" step="0.5" inputmode="decimal" value="${c.sq}" onchange="updateCycleParam('sq',this.value)"></div>
            <div><label class="mut-sm">1RM MU lesté (kg)</label><input type="number" step="0.5" inputmode="decimal" value="${c.mu}" onchange="updateCycleParam('mu',this.value)"></div>
            <div><label class="mut-sm">Incrément / sem (%)</label><input type="number" step="0.5" inputmode="decimal" value="${c.inc}" onchange="updateCycleParam('inc',this.value)"></div>
          </div>
          <div class="row" style="margin-top:10px;justify-content:space-between">
            <button class="btn o sm" onclick="syncCycleFromApp1RM()">⚡ Importer mes 1RM de l’app</button>
            <button class="btn d sm" onclick="resetCycleProgress()">Réinitialiser coches</button>
          </div>
        </div>`:''}
    </div>

    <div class="tabs">${weekTabs}</div>

    <div class="tabs" style="margin-bottom:12px;display:grid;grid-template-columns:1fr 1fr 1fr">
      <button class="${c.tab==='s1'?'on':''}" style="justify-content:center;padding:7px 6px;font-size:12px" onclick="selectCycleTab('s1')">Séance 1 (${Math.round(plan.base1*100)}%)</button>
      <button class="${c.tab==='s2'?'on':''}" style="justify-content:center;padding:7px 6px;font-size:12px" onclick="selectCycleTab('s2')">Séance 2 (${Math.round(plan.base2*100)}%)</button>
      <button class="${c.tab==='table'?'on':''}" style="justify-content:center;padding:7px 6px;font-size:12px" onclick="selectCycleTab('table')">Synthèse</button>
    </div>

    ${c.tab==='table'?renderCycleTable():`
      <div class="card" style="padding:10px 13px;border-color:rgba(168,85,247,.25)">
        <div class="row" style="justify-content:space-between">
          <span class="mut-sm" style="color:#DDD6FE"><b>${esc(plan.wk.title)} · ${sesKey==='s1'?'Séance 1':'Séance 2'}</b> — Échauffement général + montée de gamme progressive avant les séries.</span>
        </div>
      </div>

      ${curList.map(mv=>renderCycleMoveCard(c.week,sesKey,mv)).join('')}

      <button class="btn ${allCurDone?'ok':''}" style="width:100%;margin-bottom:12px" onclick="validateWholeCycleSession(${c.week},'${sesKey}')">
        ${allCurDone?'✓ Séance complète validée':'✓ Valider toute la '+(sesKey==='s1'?'Séance 1':'Séance 2')+' & enregistrer les séries'}
      </button>

      <div class="card">
        <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">Récapitulatif Volume & Tonnage — ${esc(plan.wk.title)}</div>
        <div class="kpis" style="margin-bottom:0">
          <div class="kpi"><div class="kl">Séance 1</div><div class="kv">${fmtKg(plan.ton1)} kg</div><div class="ks">${plan.vol1} répétitions</div></div>
          <div class="kpi"><div class="kl">Séance 2</div><div class="kv">${fmtKg(plan.ton2)} kg</div><div class="ks">${plan.vol2} répétitions</div></div>
          <div class="kpi" style="grid-column:span 2"><div class="kl">Tonnage hebdomadaire total</div><div class="kv" style="color:#C084FC">${fmtKg(plan.tonWeek)} kg</div><div class="ks">${plan.vol1+plan.vol2} reps cumulées sur la semaine</div></div>
        </div>
      </div>
    `}`;
}
