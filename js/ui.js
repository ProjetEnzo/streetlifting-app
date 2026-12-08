// Composants partagés : barre supérieure Apple iOS, navigation, résumé linéaire macros, réglages
// Bloque le zoom accidentel (pincement, double-tap) sur iOS / mobile pour une navigation fluide
(function lockMobileZoom(){
  if(window.__zoomLocked)return;
  window.__zoomLocked=true;
  ['gesturestart','gesturechange','gestureend'].forEach(ev=>
    document.addEventListener(ev,e=>e.preventDefault(),{passive:false})
  );
  document.addEventListener('touchmove',e=>{
    if(e.touches&&e.touches.length>1)e.preventDefault();
  },{passive:false});
  document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
})();

const NAV_ICONS={
  home:'<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  train:'<svg viewBox="0 0 24 24"><path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/></svg>',
  stats:'<svg viewBox="0 0 24 24"><path d="M4 19h16M7 15v-4M12 15V7M17 15v-7"/></svg>',
  nut:'<svg viewBox="0 0 24 24"><path d="M4.5 3v5a2.5 2.5 0 0 0 5 0V3"/><path d="M7 3v18"/><path d="M18.5 3v18"/><path d="M18.5 3C16 4.2 15 7 15 10.5c0 1 .7 1.5 1.6 1.5h1.9"/></svg>'
};

const IC={
  trash:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v2"/><path d="M19 6l-.8 13.2a2 2 0 0 1-2 1.8H7.8a2 2 0 0 1-2-1.8L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
  undo:'<svg class="ic" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
  edit:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  gear:'<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 0 1 0-4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  clock:'<svg class="ic" style="width:12.5px;height:12.5px" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/></svg>',
  plus:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  spark:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
  camera:'<svg class="ic" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  photo:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  barcode:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/></svg>',
  search:'<svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
  sync:'<svg class="ic" viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5"/></svg>',
  check:'<svg class="ic" style="width:13px;height:13px" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>'
};

function renderTopbar(){
  let bar=$('#topbar');
  if(!bar){
    bar=document.createElement('header');
    bar.id='topbar';bar.className='topbar';
    document.body.prepend(bar);
  }
  const days=workoutDays().length;
  bar.innerHTML=`<div class="topbar-in">
    <div class="brand">
      <div class="brand-mark"><img src="assets/icon-192.png?v=13" alt=""></div>
      <span>Streetlifting</span>
    </div>
    <div class="top-actions">
      <span class="top-meta"><strong>${days}</strong> séance${days>1?'s':''}</span>
      <button class="btn ghost icon-btn" onclick="openSettings()" title="Objectifs & réglages" aria-label="Objectifs et réglages">${IC.gear}</button>
    </div>
  </div>`;
}

function renderNav(active){
  renderTopbar();
  const T=[['index.html','home','Accueil'],['training.html','train','Entraînement'],['stats.html','stats','Stats'],['nutrition.html','nut','Nutrition']];
  $('#nav').innerHTML=T.map(t=>`<a class="${active===t[1]?'on':''}" href="${t[0]}">${NAV_ICONS[t[1]]}<span>${t[2]}</span></a>`).join('');
}

function icon(g){
  return exSceneSvg(g,g);
}

// Résumé linéaire Apple Health (remplace les 4 anneaux ronds)
function gauges(dateStr=today()){
  const tg=getTG(),t=tot(dateStr);
  const diff=Math.round(tg.k-t.k);
  const over=diff<0;
  const kPct=tg.k>0?Math.min(100,(t.k/tg.k)*100):0;

  const mac=(lab,v,goal,col)=>{
    const pct=goal>0?Math.min(100,(v/goal)*100):0;
    return `<div class="mac-col">
      <div class="mac-col-top"><span>${lab}</span><b>${Math.round(v)}<span style="color:var(--t3);font-weight:400">/${goal}g</span></b></div>
      <div class="bar" style="margin:6px 0 0"><i style="width:${pct.toFixed(1)}%;background:${col}"></i></div>
    </div>`;
  };

  return `<div class="mac-summary">
    <div>
      <div class="mac-cal-row">
        <div class="mac-cal-big">${Math.abs(diff)}<small>kcal ${over?'dépassées':'restantes'}</small></div>
        <div class="mut-sm"><b style="color:var(--t)">${Math.round(t.k)}</b> / ${tg.k} kcal</div>
      </div>
      <div class="bar" style="height:4px;margin:9px 0 0"><i style="width:${kPct.toFixed(1)}%;background:${over?'var(--err)':'var(--t)'}"></i></div>
    </div>
    <div class="mac-cols">
      ${mac('Protéines',t.p,tg.p,'#9B8AFB')}
      ${mac('Glucides',t.c,tg.c,'#64D2FF')}
      ${mac('Lipides',t.l,tg.l,'#FF9F0A')}
    </div>
  </div>`;
}

function openSettings(){
  const tg=getTG(),tw=getTargetW();
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px">Objectifs & réglages</h2>
      <button class="btn ghost sm" onclick="$('#dlg').close()">✕</button>
    </div>
    <label>Poids de corps cible (kg)</label>
    <input id="s-tw" type="number" step="0.5" value="${tw}">
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">
      <div><label>Calories / jour (kcal)</label><input id="s-k" type="number" value="${tg.k}"></div>
      <div><label>Protéines (g)</label><input id="s-p" type="number" value="${tg.p}"></div>
      <div><label>Glucides (g)</label><input id="s-c" type="number" value="${tg.c}"></div>
      <div><label>Lipides (g)</label><input id="s-l" type="number" value="${tg.l}"></div>
    </div>
    <label>Lien application EXO (iPhone)</label>
    <input id="s-exo" type="url" value="${esc(getExoUrl())}" placeholder="https://apps.apple.com/app/id6450993070">
    <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--bd)">
      <div class="row" style="justify-content:space-between">
        <label style="margin:0">Clé API Gemini (Scan Repas IA)</label>
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;color:var(--p);text-decoration:none">Obtenir une clé ↗</a>
      </div>
      <input id="s-gkey" type="password" value="${esc(getGeminiKey())}" placeholder="AIzaSy... (stockée uniquement sur cet appareil)" style="margin-top:4px">
      <label>Modèle d’analyse photo IA</label>
      <select id="s-gmod">
        <option value="gemini-4-hydrogen" ${getGeminiModel()==='gemini-4-hydrogen'?'selected':''}>Gemini 4 Hydrogen (Recommandé · Rapide & précis)</option>
        <option value="gemini-4-neon" ${getGeminiModel()==='gemini-4-neon'?'selected':''}>Gemini 4 Neon (Équilibré & détaillé)</option>
        <option value="gemini-4-carbon" ${getGeminiModel()==='gemini-4-carbon'?'selected':''}>Gemini 4 Carbon (Raisonnement maximal)</option>
        <option value="gemini-4-argon" ${getGeminiModel()==='gemini-4-argon'?'selected':''}>Gemini 4 Argon (Rapide avancé)</option>
        <option value="gemini-3.8-flash" ${getGeminiModel()==='gemini-3.8-flash'?'selected':''}>Gemini 3.8 Flash (Compatibilité)</option>
      </select>
    </div>
    <div class="row" style="margin-top:14px;justify-content:space-between">
      <button class="btn o sm" onclick="const k=Math.round((+$('#s-p').value||0)*4+(+$('#s-c').value||0)*4+(+$('#s-l').value||0)*9);$('#s-k').value=k">Recalculer kcal</button>
      <div class="row">
        <button class="btn o" onclick="$('#dlg').close()">Annuler</button>
        <button class="btn" onclick="saveSettings()">Enregistrer</button>
      </div>
    </div>`;
  $('#dlg').showModal();
}

function saveSettings(){
  const n=(id,fallback)=>Math.max(1,parseFloat($(id).value)||fallback);
  const exoVal=($('#s-exo')?.value||'').trim();
  const gmod=$('#s-gmod')?.value||DEF_GEMINI_MODEL;
  setGeminiKey($('#s-gkey')?.value||'');
  S.settings={
    targetW:n('#s-tw',70),
    tg:{k:Math.round(n('#s-k',2400)),p:Math.round(n('#s-p',150)),c:Math.round(n('#s-c',292)),l:Math.round(n('#s-l',70))},
    exoUrl:exoVal||DEF_EXO_URL,
    geminiModel:gmod
  };
  save();$('#dlg').close();
  if(typeof render==='function')render();
  toast('Objectifs mis à jour');
}
