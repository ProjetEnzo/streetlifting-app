// Page Entraînement : séances multi-jours, cycle 8 semaines, catalogue d'exercices 3D, chrono de repos et validation
let trainView=location.hash==='#cycle'?'cycle':'prog';
let day=DAYS[location.hash.slice(1)]?location.hash.slice(1):'lun';
let filterGrp='all';
let autoRest=true;
let timer={sec:0,total:0,running:false,label:'',iv:null};
let addMode='lib',libGrp='all',libQuery='';

function beep(){
  try{
    const ctx=new (window.AudioContext||window.webkitAudioContext)();
    [880,1174].forEach((freq,idx)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.type='sine';o.frequency.value=freq;
      g.gain.setValueAtTime(0.08,ctx.currentTime+idx*0.16);
      g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+idx*0.16+0.25);
      o.connect(g);g.connect(ctx.destination);
      o.start(ctx.currentTime+idx*0.16);o.stop(ctx.currentTime+idx*0.16+0.26);
    });
  }catch(e){}
}

function startRest(sec,label){
  clearInterval(timer.iv);
  timer={sec,total:sec,running:true,label:label||'Repos',iv:null};
  timer.iv=setInterval(()=>{
    if(!timer.running)return;
    timer.sec--;
    if(timer.sec<=0){
      clearInterval(timer.iv);timer.running=false;timer.sec=0;
      beep();toast('Repos terminé · Série suivante !');
    }
    updateTimerBar();
  },1000);
  updateTimerBar();
}

function startRestById(id){
  const ex=S.exos.find(x=>x.id===id);
  if(ex)startRest(parseRestSeconds(ex.rest),ex.name);
}

function toggleTimer(){timer.running=!timer.running;updateTimerBar()}
function adjTimer(d){timer.sec=Math.max(0,timer.sec+d);timer.total=Math.max(timer.total,timer.sec);updateTimerBar()}
function stopTimer(){clearInterval(timer.iv);timer={sec:0,total:0,running:false,label:'',iv:null};updateTimerBar()}

function updateTimerBar(){
  const el=$('#rest-bar');
  if(!el)return;
  if(!timer.total&&!timer.sec){el.innerHTML='';return}
  const mm=String(Math.floor(timer.sec/60)).padStart(2,'0');
  const ss=String(timer.sec%60).padStart(2,'0');
  el.innerHTML=`<div class="rest-bar">
    <div>
      <div class="mut-sm" style="color:#DDD6FE">⏱ Repos · ${esc(timer.label)}</div>
      <div class="rest-time">${mm}:${ss}</div>
    </div>
    <div class="row">
      <button class="btn o sm" onclick="adjTimer(-15)">-15s</button>
      <button class="btn o sm" onclick="adjTimer(15)">+15s</button>
      <button class="btn sm" onclick="toggleTimer()">${timer.running?'Pause':'Reprendre'}</button>
      <button class="btn d sm" onclick="stopTimer()" aria-label="Fermer le chrono">✕</button>
    </div>
  </div>`;
}

function stepVal(inputId,delta,min=0){
  const el=$(inputId);if(!el)return;
  const cur=parseFloat(el.value);
  const next=isNaN(cur)?Math.max(min,delta):Math.max(min,+(cur+delta).toFixed(2));
  el.value=next;
}

function addSet(id){
  const wEl=$('#w-'+id),rEl=$('#r-'+id);
  const w=wEl?parseFloat(wEl.value):0,r=parseInt(rEl.value,10);
  const ex=S.exos.find(x=>x.id===id);
  if(!ex||isNaN(r)||r<1||(ex.type!=='pdc'&&isNaN(w))){toast('Entre une charge et des reps valides');return}
  const prevBest=sessions(id).slice(0,-1).reduce((m,s)=>Math.max(m,s.est),0);
  const log=todayLog(id,1);
  log.sets.push({w:isNaN(w)?0:w,r});
  if(log.sets.length>=parseTargetSets(ex.sets))delete log.done;
  save();
  const curEst=ex.type==='pdc'?r:e1(w,r);
  if(autoRest)startRest(parseRestSeconds(ex.rest),ex.name);
  render();
  toast(curEst>prevBest&&prevBest>0?'Nouveau PR battu ! ★':'Série enregistrée');
}

function toggleExDone(id){
  const ex=S.exos.find(x=>x.id===id);
  if(!ex)return;
  const l=todayLog(id);
  if(!l||!l.sets.length){toast('Ajoute au moins 1 série avant de valider');return}
  const next=!isExDone(ex);
  l.done=next;
  save();render();
  toast(next?`${ex.name} validé ✓`:'Validation retirée');
}

function undoSet(id){
  const l=todayLog(id);
  if(l&&l.sets.length){
    l.sets.pop();
    if(!l.sets.length)delete l.done;
    save();render();toast('Dernière série retirée');
  }
}

function openSetEdit(id,idx){
  const ex=S.exos.find(x=>x.id===id),l=todayLog(id);
  if(!ex||!l||!l.sets[idx])return;
  const s=l.sets[idx];
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Modifier la série #${idx+1}</h2>
      <button class="btn o sm" onclick="$('#dlg').close()">✕</button>
    </div>
    <div class="mut-sm">${esc(ex.name)}</div>
    ${ex.type==='pdc'?'':`<label>Charge (${ex.type==='lest'?'+ kg':'kg'})</label><input id="es-w" type="number" step="0.5" value="${s.w}">`}
    <label>Répétitions</label><input id="es-r" type="number" value="${s.r}">
    <div class="row" style="margin-top:14px;justify-content:space-between">
      <button class="btn d" onclick="delSetAt('${id}',${idx})">Supprimer</button>
      <div class="row">
        <button class="btn o" onclick="$('#dlg').close()">Annuler</button>
        <button class="btn" onclick="saveSetAt('${id}',${idx})">Enregistrer</button>
      </div>
    </div>`;
  $('#dlg').showModal();
}

function saveSetAt(id,idx){
  const ex=S.exos.find(x=>x.id===id),l=todayLog(id);
  if(!ex||!l||!l.sets[idx])return;
  const r=parseInt($('#es-r').value,10);
  const w=ex.type==='pdc'?0:parseFloat($('#es-w').value);
  if(isNaN(r)||r<1||(ex.type!=='pdc'&&isNaN(w)))return;
  l.sets[idx]={w,r};save();$('#dlg').close();render();toast('Série mise à jour');
}

function delSetAt(id,idx){
  const l=todayLog(id);if(!l)return;
  l.sets.splice(idx,1);
  if(!l.sets.length)delete l.done;
  save();$('#dlg').close();render();toast('Série supprimée');
}

// Retire l'exercice uniquement du jour courant (garde l'exercice et ses stats dans la bibliothèque)
function delEx(id){
  const ex=S.exos.find(x=>x.id===id);
  if(!ex)return;
  if(!confirm(`Retirer « ${ex.name} » du ${DAYS[day]} ?\n(La carte 3D et tes statistiques restent conservées dans tes exercices.)`))return;
  ex.days=exDays(ex).filter(d=>d!==day);
  ex.day=ex.days[0]||'';
  save();render();toast(`Retiré du ${DAYS[day]}`);
}

// Suppression définitive (depuis la modale d'édition)
function hardDelEx(id){
  if(!confirm('Supprimer définitivement cet exercice de tous les jours ainsi que tout son historique ?'))return;
  if(!Array.isArray(S.deletedExos))S.deletedExos=[];
  if(!S.deletedExos.includes(id))S.deletedExos.push(id);
  S.exos=S.exos.filter(x=>x.id!==id);
  S.logs=S.logs.filter(l=>l.ex!==id);
  save();$('#dlg').close();render();toast('Exercice supprimé définitivement');
}

function allCatalogExos(){
  const list=[...S.exos];
  P.forEach(p=>{
    if(!list.some(x=>x.id===p.id))list.push({...p,days:[]});
  });
  return list;
}

function toggleLibDay(id,targetDay){
  let ex=S.exos.find(x=>x.id===id);
  if(!ex){
    const preset=P.find(p=>p.id===id);
    if(!preset)return;
    ex={...preset,days:[targetDay],day:targetDay};
    S.exos.push(ex);
    if(Array.isArray(S.deletedExos))S.deletedExos=S.deletedExos.filter(x=>x!==id);
    save();render();renderLibItems();
    toast(`${ex.name} ajouté à ${DAYS[targetDay]}`);
    return;
  }
  const cur=exDays(ex);
  const exists=cur.includes(targetDay);
  ex.days=exists?cur.filter(d=>d!==targetDay):[...cur,targetDay];
  ex.day=ex.days[0]||'';
  save();render();renderLibItems();
  toast(exists?`Retiré de ${DAYS[targetDay]}`:`Ajouté à ${DAYS[targetDay]} ✓`);
}

function renderLibItems(){
  const box=$('#lib-results');if(!box)return;
  const q=(libQuery||'').trim().toLowerCase();
  const items=allCatalogExos().filter(ex=>{
    if(libGrp!=='all'&&ex.grp!==libGrp)return false;
    if(q&&!ex.name.toLowerCase().includes(q))return false;
    return true;
  });
  if(!items.length){
    box.innerHTML='<div class="mut-sm" style="padding:14px;text-align:center">Aucun exercice correspondant. Passe sur l’onglet « Créer un nouveau » !</div>';
    return;
  }
  box.innerHTML=items.map(ex=>{
    const ds=exDays(ex);
    const onCur=ds.includes(day);
    const daysLabel=ds.length?ds.map(d=>DAY_SHORT[d]||d).join(', '):'Non planifié';
    return `<div class="lib-item">
      <div class="lib-thumb">${exSceneSvg(ex.scene||ex.id,ex.grp)}</div>
      <div style="flex:1;min-width:0">
        <div style="font-weight:700;font-size:13.5px">${esc(ex.name)}</div>
        <div class="mut-sm">${esc(GRP_LABEL[ex.grp]||ex.grp)} · ${esc(ex.sets)}</div>
        <div class="mut-sm" style="font-size:11px;color:#C4B5FD">Jours : ${esc(daysLabel)}</div>
      </div>
      <button type="button" class="btn ${onCur?'ok':''} sm" onclick="toggleLibDay('${ex.id}','${day}')">${onCur?'✓ '+DAY_SHORT[day]:'+ '+DAY_SHORT[day]}</button>
    </div>`;
  }).join('');
}

function renderAddModalBody(){
  const body=$('#add-body');if(!body)return;
  document.querySelectorAll('[data-addmode]').forEach(b=>b.classList.toggle('on',b.dataset.addmode===addMode));

  if(addMode==='lib'){
    const grpBtns=['all',...Object.keys(GRP_LABEL)].map(g=>
      `<button type="button" class="${libGrp===g?'on':''}" onclick="libGrp='${g}';renderAddModalBody()" style="padding:4px 10px;font-size:11.5px">${g==='all'?'Tous':GRP_LABEL[g]}</button>`
    ).join('');
    body.innerHTML=`
      <div class="mut-sm" style="margin-bottom:8px">Choisis un exercice existant pour placer sa carte 3D sur <b>${DAYS[day]}</b> (conserve le même historique de stats et PR).</div>
      <input id="lib-q" placeholder="Rechercher un exercice (ex : Dips, Pec Fly, Curl…)" value="${esc(libQuery)}" oninput="libQuery=this.value;renderLibItems()">
      <div class="tabs" style="margin:8px 0 4px">${grpBtns}</div>
      <div id="lib-results" class="lib-list"></div>
      <div class="row" style="margin-top:12px;justify-content:flex-end">
        <button class="btn" type="button" onclick="$('#dlg').close()">Terminé</button>
      </div>`;
    renderLibItems();
    return;
  }

  body.innerHTML=exFormFields(null)+`
    <div class="row" style="margin-top:14px;justify-content:flex-end">
      <button class="btn o" type="button" onclick="$('#dlg').close()">Annuler</button>
      <button class="btn" type="button" onclick="saveEx('')">Créer & ajouter</button>
    </div>`;
}

function exFormFields(ex){
  const activeDays=ex?exDays(ex):[day];
  const sceneVal=ex?(ex.scene||(P.some(p=>p.id===ex.id)?ex.id:'')):'';
  return `
    <label>Nom de l’exercice</label>
    <input id="n-name" maxlength="60" value="${ex?esc(ex.name):''}" placeholder="Ex : Dips anneaux lestés">
    <label>Jours de la semaine (sélection multiple possible)</label>
    <div class="day-pills" id="n-days">
      ${Object.entries(DAYS).map(([k,v])=>`<button type="button" class="day-pill ${activeDays.includes(k)?'on':''}" data-day="${k}" onclick="this.classList.toggle('on')">${v}</button>`).join('')}
    </div>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">
      <div>
        <label>Groupe musculaire</label>
        <select id="n-grp">${Object.entries(GRP_LABEL).map(([k,v])=>`<option value="${k}" ${k===(ex?ex.grp:'pecs')?'selected':''}>${v}</option>`).join('')}</select>
      </div>
      <div>
        <label>Illustration 3D</label>
        <select id="n-scene">
          <option value="" ${!sceneVal?'selected':''}>Auto (selon groupe)</option>
          ${P.map(p=>`<option value="${p.id}" ${sceneVal===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
        </select>
      </div>
    </div>
    <label>Type de suivi</label>
    <select id="n-type">
      <option value="lest" ${ex?.type==='lest'?'selected':''}>Lesté + PDC (charge additionnelle)</option>
      <option value="libre" ${!ex||ex.type==='libre'?'selected':''}>Charge libre</option>
      <option value="pdc" ${ex?.type==='pdc'?'selected':''}>Poids du corps (reps)</option>
    </select>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">
      <div><label>Séries × Reps</label><input id="n-sets" value="${ex?esc(ex.sets):'3 × 8–12'}"></div>
      <div><label>Temps de repos</label><input id="n-rest" value="${ex?esc(ex.rest):'2 min'}"></div>
    </div>
    <label>Objectif / Note</label>
    <input id="n-goal" value="${ex?esc(ex.goal):'Force & hypertrophie'}">`;
}

function saveEx(editId){
  const n=$('#n-name')?.value.trim();
  if(!n){toast('Indique un nom d’exercice');return}
  const picked=[...document.querySelectorAll('#n-days .day-pill.on')].map(b=>b.dataset.day);
  const days=picked.length?picked:[day];
  const scene=$('#n-scene')?.value||'';
  const data={
    name:n,
    days,
    day:days[0]||'',
    type:$('#n-type').value,
    grp:$('#n-grp').value,
    sets:$('#n-sets').value.trim()||'3 × 8–12',
    rest:$('#n-rest').value.trim()||'2 min',
    goal:$('#n-goal').value.trim()||'Exercice personnalisé'
  };
  if(scene)data.scene=scene;

  if(editId){
    const ex=S.exos.find(x=>x.id===editId);
    if(ex){
      if(!scene&&!P.some(p=>p.id===ex.id))delete ex.scene;
      Object.assign(ex,data);
    }
    toast('Exercice mis à jour');
  }else{
    S.exos.push({id:'x'+Date.now(),...data});
    day=days[0]||day;
    toast('Nouvel exercice créé');
  }
  save();$('#dlg').close();render();
}

function openAdd(editId=null){
  const ex=editId?S.exos.find(x=>x.id===editId):null;
  if(ex){
    $('#dlg').innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:6px">
        <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Modifier l’exercice</h2>
        <button class="btn o sm" type="button" onclick="$('#dlg').close()">✕</button>
      </div>
      ${exFormFields(ex)}
      <div class="row" style="margin-top:14px;justify-content:space-between">
        <button class="btn d sm" type="button" onclick="hardDelEx('${ex.id}')">Supprimer partout</button>
        <div class="row">
          <button class="btn o" type="button" onclick="$('#dlg').close()">Annuler</button>
          <button class="btn" type="button" onclick="saveEx('${ex.id}')">Enregistrer</button>
        </div>
      </div>`;
    $('#dlg').showModal();
    return;
  }

  addMode='lib';libQuery='';libGrp='all';
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Ajouter sur ${DAYS[day]}</h2>
      <button class="btn o sm" type="button" onclick="$('#dlg').close()">✕</button>
    </div>
    <div class="tabs" style="margin-bottom:10px">
      <button type="button" class="on" data-addmode="lib" onclick="addMode='lib';renderAddModalBody()">Mes exercices & 3D</button>
      <button type="button" data-addmode="new" onclick="addMode='new';renderAddModalBody()">+ Créer un nouveau</button>
    </div>
    <div id="add-body"></div>`;
  $('#dlg').showModal();
  renderAddModalBody();
}

function exCard(ex){
  const ss=sessions(ex.id);
  const last=ss[ss.length-1];
  const prevBestEst=ss.filter(s=>s.date!==today()).reduce((m,s)=>Math.max(m,s.est),0);
  const l=todayLog(ex.id);
  const isPR=last&&last.date===today()&&last.pr;
  const targetN=parseTargetSets(ex.sets);
  const doneN=l?l.sets.length:0;
  const isDone=isExDone(ex);
  const unit=ex.type==='pdc'?' reps':' kg';
  const prefill=(S.logs.filter(x=>x.ex===ex.id&&x.sets.length).slice(-1)[0]||{sets:[{w:'',r:''}]}).sets.slice(-1)[0];
  const todayVol=l?l.sets.reduce((a,s)=>a+setVol(ex,s),0):0;
  const otherDays=exDays(ex).filter(d=>d!==day).map(d=>DAY_SHORT[d]||d);

  return `<div class="card ex ${isDone?'done-ex':''}">
    <div class="ex-top">
      ${exVisual(ex,{badge:GRP_LABEL[ex.grp]})}
      <div class="ex-info">
        <div class="ex-head-row">
          <div>
            <h3>${esc(ex.name)}${isPR?'<span class="pr">PR ★</span>':''}</h3>
            <div class="row" style="gap:6px;margin:5px 0 4px">
              <span class="tag ${isDone?'ok':''}">${isDone&&doneN<targetN?`Validé (${doneN}/${targetN}) ✓`:`${doneN}/${targetN} séries${isDone?' ✓':''}`}</span>
              <button class="btn o sm" style="padding:3px 8px;font-size:11px;gap:4px" onclick="startRestById('${ex.id}')" title="Lancer le minuteur de repos">${IC.clock}<span>${esc(ex.rest)}</span></button>
              ${otherDays.length?`<span class="mut-sm" style="font-size:11px">+ ${esc(otherDays.join(', '))}</span>`:''}
            </div>
          </div>
          <div class="ex-actions">
            <button class="btn ${isDone?'ok':'o'} sm" style="height:31px" onclick="toggleExDone('${ex.id}')" title="${isDone?'Retirer la validation':'Valider cet exercice'}">${isDone?'✓ Validé':'✓ Valider'}</button>
            <button class="btn o sq" onclick="openAdd('${ex.id}')" title="Modifier / changer les jours" aria-label="Modifier">${IC.edit}</button>
            <button class="btn d sq" onclick="delEx('${ex.id}')" title="Retirer de ${DAYS[day]}" aria-label="Retirer">${IC.trash}</button>
          </div>
        </div>
        <div class="mut-sm">${esc(ex.sets)} · ${esc(ex.goal)}</div>
        ${last?`<div class="mut-sm" style="margin-top:3px">Dernière (${fmtDate(last.date)}) : <b style="color:var(--t)">${fmtNum(last.best)}${unit}</b> · 1RM <b style="color:#C084FC">${fmtNum(last.est)}${unit}</b></div>`:''}
      </div>
    </div>

    <div class="ex-log">
      <div class="ex-controls">
        ${ex.type==='pdc'?'':`
          <div class="stepper">
            <button type="button" onclick="stepVal('#w-${ex.id}',-2.5,0)">−</button>
            <input id="w-${ex.id}" type="number" step="0.5" inputmode="decimal" placeholder="${ex.type==='lest'?'+ kg':'kg'}" value="${prefill.w}">
            <button type="button" onclick="stepVal('#w-${ex.id}',2.5,0)">+</button>
          </div>`}
        <div class="stepper">
          <button type="button" onclick="stepVal('#r-${ex.id}',-1,1)">−</button>
          <input id="r-${ex.id}" type="number" inputmode="numeric" placeholder="reps" value="${prefill.r}" onkeydown="if(event.key==='Enter')addSet('${ex.id}')">
          <button type="button" onclick="stepVal('#r-${ex.id}',1,1)">+</button>
        </div>
        <button class="btn sm add-set-btn" onclick="addSet('${ex.id}')">+ Série</button>
        ${doneN?`<button class="btn undo-btn" onclick="undoSet('${ex.id}')" title="Annuler la dernière série" aria-label="Annuler la dernière série">${IC.undo}</button>`:''}
      </div>
      ${doneN?`<div style="margin-top:8px">
        ${l.sets.map((s,idx)=>{
          const sEst=ex.type==='pdc'?s.r:e1(s.w,s.r);
          const hitPR=prevBestEst>0&&sEst>prevBestEst;
          return `<span class="chip ${hitPR?'pr-chip':''}" onclick="openSetEdit('${ex.id}',${idx})" title="Cliquer pour modifier ou supprimer">${ex.type==='pdc'?s.r+' reps':s.w+' × '+s.r}</span>`;
        }).join('')}
        <span class="mut-sm" style="margin-left:4px">${ex.type==='pdc'?todayVol+' reps':Math.round(todayVol)+' kg vol.'}</span>
      </div>`:''}
    </div>
  </div>`;
}

function switchDay(k){
  day=k;
  filterGrp='all';
  history.replaceState(null,'','#'+k);
  render();
}

function switchTrainView(v){
  trainView=v;
  history.replaceState(null,'',v==='cycle'?'#cycle':'#'+day);
  render();
}

function render(){
  renderNav('train');
  const cyc=typeof getCycle==='function'?getCycle():{week:1};
  const headerHtml=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h1 style="margin:0">Entraînement</h1>
      <div class="row" style="gap:8px">
        <button class="btn ${trainView==='cycle'?'':'o'} sm" onclick="switchTrainView('${trainView==='cycle'?'prog':'cycle'}')">
          ${trainView==='cycle'?'← Séances libres':`Cycle 8 Sem. (S${cyc.week})`}
        </button>
        <label class="mut-sm row" style="gap:5px;cursor:pointer">
          <input type="checkbox" ${autoRest?'checked':''} onchange="autoRest=this.checked" style="width:auto"> Chrono
        </label>
      </div>
    </div>
    <div id="rest-bar"></div>`;

  if(trainView==='cycle'&&typeof renderCycleView==='function'){
    $('#app').innerHTML=headerHtml+renderCycleView();
    updateTimerBar();
    bind3dTilts();
    return;
  }

  const allDayExos=S.exos.filter(e=>exOnDay(e,day));
  const shown=filterGrp==='all'?allDayExos:allDayExos.filter(e=>e.grp===filterGrp);
  const completed=allDayExos.filter(e=>isExDone(e)).length;
  const dayVol=allDayExos.reduce((sum,e)=>{
    const l=todayLog(e.id);
    if(!l||e.type==='pdc')return sum;
    return sum+l.sets.reduce((a,s)=>a+s.w*s.r,0);
  },0);

  const pct=allDayExos.length?Math.round((completed/allDayExos.length)*100):0;

  const tabsHtml=Object.entries(DAYS).map(([k,v])=>{
    const exs=S.exos.filter(e=>exOnDay(e,k));
    const done=exs.filter(e=>isExDone(e)).length;
    return `<button class="${day===k?'on':''}" onclick="switchDay('${k}')">${v}<span class="cnt">${done}/${exs.length}</span></button>`;
  }).join('');

  const grpPills=['all',...new Set(allDayExos.map(e=>e.grp))].map(g=>
    `<button class="${filterGrp===g?'on':''}" onclick="filterGrp='${g}';render()" style="padding:5px 11px;font-size:12px">${g==='all'?'Tous':GRP_LABEL[g]||g}</button>`
  ).join('');

  const h=headerHtml+`
    <div class="tabs">${tabsHtml}</div>
    <div class="card" style="padding:11px 14px">
      <div class="row" style="justify-content:space-between">
        <span class="mut-sm"><b>${DAYS[day]}</b> · ${completed}/${allDayExos.length} exercices complétés (${pct}%)</span>
        <span class="tag">${Math.round(dayVol)} kg soulevés aujourd’hui</span>
      </div>
      <div class="bar" style="margin-bottom:0"><i style="width:${pct}%"></i></div>
    </div>
    ${allDayExos.length>2?`<div class="tabs" style="margin-bottom:10px">${grpPills}</div>`:''}
    ${shown.map(exCard).join('')||`<div class="card mut">Aucun exercice programmé le ${DAYS[day]}. Clique ci-dessous pour ajouter tes exercices 3D !</div>`}
    <button class="btn" style="width:100%;margin-top:4px" onclick="openAdd()">+ Ajouter un exercice sur ${DAYS[day]}</button>`;

  $('#app').innerHTML=h;
  updateTimerBar();
  bind3dTilts();
}
render();
