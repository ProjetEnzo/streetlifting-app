// Page Stats : KPIs globaux, fiche 3D exercice, courbes charge/volume, PRs et poids
let sel='dips',range='all',mode='load';

function render(){
  renderNav('stats');
  if(!S.exos.find(e=>e.id===sel))sel=(S.exos[0]||{}).id;
  const ex=S.exos.find(e=>e.id===sel);
  const ss=ex?sessions(ex.id):[];
  const bestW=ss.length?Math.max(...ss.map(s=>s.best)):0;
  const bestE=ss.length?Math.max(...ss.map(s=>s.est)):0;
  const firstE=ss.length?ss[0].est:0;
  const diffE=ss.length>1?bestE-firstE:0;
  const unit=ex&&ex.type==='pdc'?' reps':' kg';

  const daysCount=workoutDays().length;
  const tonnage=totalTonnage();
  const tonStr=tonnage>=1000?(tonnage/1000).toFixed(1)+' t':tonnage+' kg';
  const totalPRs=S.exos.reduce((n,e)=>n+sessions(e.id).filter(s=>s.pr).length,0);
  const {w}=wStats(),lw=w.length?w[w.length-1].kg:null,tw=getTargetW();
  const wVals=w.map(x=>x.kg);
  const wMin=wVals.length?Math.min(...wVals):null,wMax=wVals.length?Math.max(...wVals):null;

  const prs=recentPRs(6);

  const h=`
    <h1>Statistiques</h1>
    <div class="kpis">
      <div class="kpi"><div class="kl">Séances</div><div class="kv">${daysCount}</div><div class="ks">jours actifs</div></div>
      <div class="kpi"><div class="kl">Tonnage</div><div class="kv">${tonStr}</div><div class="ks">volume total</div></div>
      <div class="kpi"><div class="kl">Records PR</div><div class="kv">${totalPRs}</div><div class="ks">tous exercices</div></div>
      <div class="kpi"><div class="kl">Poids actuel</div><div class="kv">${lw!==null?lw+' kg':'—'}</div><div class="ks">cible ${tw} kg</div></div>
    </div>

    <div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <select id="sel" onchange="sel=this.value;render()" style="flex:1 1 220px">
          ${S.exos.map(e=>`<option value="${e.id}" ${e.id===sel?'selected':''}>${esc(e.name)}</option>`).join('')}
        </select>
      </div>

      ${ex?`<div class="row" style="gap:14px;align-items:center;margin-bottom:12px;flex-wrap:nowrap">
        ${exVisual(ex,{badge:GRP_LABEL[ex.grp]})}
        <div style="flex:1;min-width:0">
          <div class="row" style="gap:6px;margin-bottom:6px">
            <span class="tag">${ss.length} séance${ss.length>1?'s':''}</span>
            ${diffE>0?`<span class="tag ok">+${fmtNum(diffE)}${unit} 1RM</span>`:''}
          </div>
          <div class="mut-sm">Meilleure perf : <b style="color:var(--t)">${fmtNum(bestW)}${unit}</b></div>
          <div class="mut-sm">1RM estimé max : <b style="color:var(--n)">${fmtNum(bestE)}${unit}</b></div>
          <div class="mut-sm" style="margin-top:4px">${esc(ex.goal)}</div>
        </div>
      </div>`:''}

      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <div class="tabs" style="margin:0">
          <button class="${mode==='load'?'on':''}" onclick="mode='load';render()" style="padding:5px 11px;font-size:12px">Charge & 1RM</button>
          <button class="${mode==='vol'?'on':''}" onclick="mode='vol';render()" style="padding:5px 11px;font-size:12px">Volume</button>
        </div>
        <div class="tabs" style="margin:0">
          <button class="${range==='30d'?'on':''}" onclick="range='30d';render()" style="padding:5px 10px;font-size:12px">30j</button>
          <button class="${range==='90d'?'on':''}" onclick="range='90d';render()" style="padding:5px 10px;font-size:12px">90j</button>
          <button class="${range==='all'?'on':''}" onclick="range='all';render()" style="padding:5px 10px;font-size:12px">Tout</button>
        </div>
      </div>

      <div style="height:250px"><canvas id="c-ex"></canvas></div>
      <div class="mut-sm" style="margin-top:8px">1RM estimé (Epley) = charge × (1 + reps / 30). Les points roses marquent les records (PR).</div>
    </div>

    ${prs.length?`<h2>Derniers records personnels (PR)</h2>
    <div class="card">
      ${prs.map(p=>`<div class="list-row" style="cursor:pointer" onclick="sel='${p.ex.id}';render()">
        <div>
          <b>${esc(p.ex.name)}</b> <span class="pr">PR</span>
          <div class="mut-sm">${p.date}</div>
        </div>
        <div style="text-align:right">
          <b>${fmtNum(p.best)}${p.ex.type==='pdc'?' reps':' kg'}</b>
          <div class="mut-sm">1RM ${fmtNum(p.est)}${p.ex.type==='pdc'?' reps':' kg'}</div>
        </div>
      </div>`).join('')}
    </div>`:''}

    <h2>Poids hebdomadaire (cible ${tw} kg)</h2>
    <div class="card">
      ${w.length?`<div class="row mut-sm" style="gap:14px;margin-bottom:8px">
        <span>Min : <b>${wMin} kg</b></span>
        <span>Max : <b>${wMax} kg</b></span>
        <span>Écart cible : <b>${(lw-tw>=0?'+':'')+(lw-tw).toFixed(1)} kg</b></span>
      </div>`:''}
      <div style="height:240px"><canvas id="c-w"></canvas></div>
    </div>`;

  $('#app').innerHTML=h;
  bind3dTilts();
  if($('#c-w'))weightChart('c-w');
  if($('#c-ex')&&ex)exerciseChart('c-ex',ex.id,range,mode);
}
render();
