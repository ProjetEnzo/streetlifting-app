// Composants partagés : barre supérieure, navigation avec icônes, jauges, réglages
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
  nut:'<svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 1 7 7c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 7-7z"/><circle cx="12" cy="10" r="2.5"/></svg>'
};

const IC={
  trash:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v2"/><path d="M19 6l-.8 13.2a2 2 0 0 1-2 1.8H7.8a2 2 0 0 1-2-1.8L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
  undo:'<svg class="ic" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
  edit:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  gear:'<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 0 1 0-4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  clock:'<svg class="ic" style="width:12.5px;height:12.5px" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/></svg>',
  plus:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'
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
      <div class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/></svg></div>
      <span>STREET<b>LIFTING</b></span>
    </div>
    <div class="top-actions">
      <span class="pill-badge"><strong>${days}</strong> séance${days>1?'s':''}</span>
      <button class="btn o icon-btn" onclick="openSettings()" title="Objectifs & réglages" aria-label="Objectifs et réglages">${IC.gear}</button>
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

function gauge(lab,v,t,rest){
  const C=163.4,pct=t>0?Math.min(v/t,1):0,d=pct*C;
  const txt=rest?Math.max(0,Math.round(t-v)):Math.round(v);
  const col=v>t?'#F43F5E':pct>=0.9?'#10B981':'#A855F7';
  return `<div>
    <svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="26" fill="none" stroke="#1E1633" stroke-width="6"/>
      ${d>0?`<circle cx="32" cy="32" r="26" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${d.toFixed(1)} ${C}" transform="rotate(-90 32 32)"/>`:''}
      <text x="32" y="35" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="800">${txt}</text>
      <text x="32" y="45" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-weight="600">${Math.round((v/(t||1))*100)}%</text>
    </svg>
    <div style="font-weight:600;color:var(--t);margin-top:2px">${lab}</div>
    <div class="mut-sm">${rest?'/ '+t+' kcal':Math.round(v)+' / '+t+' g'}</div>
  </div>`;
}

function gauges(dateStr=today()){
  const tg=getTG(),t=tot(dateStr);
  const kcalM=(t.p*4)+(t.c*4)+(t.l*9);
  const pPct=kcalM?Math.round((t.p*4/kcalM)*100):0;
  const cPct=kcalM?Math.round((t.c*4/kcalM)*100):0;
  const lPct=kcalM?Math.max(0,100-pPct-cPct):0;
  return `<div class="gauges">${gauge('Kcal restantes',t.k,tg.k,1)}${gauge('Protéines',t.p,tg.p)}${gauge('Glucides',t.c,tg.c)}${gauge('Lipides',t.l,tg.l)}</div>
  <div class="macro-stack" title="Répartition des macros">
    <span style="width:${pPct}%;background:#A855F7"></span>
    <span style="width:${cPct}%;background:#38BDF8"></span>
    <span style="width:${lPct}%;background:#F59E0B"></span>
  </div>
  <div class="row mut-sm" style="justify-content:center;margin-top:6px;gap:12px">
    <span><b style="color:#A855F7">●</b> P ${pPct}%</span>
    <span><b style="color:#38BDF8">●</b> G ${cPct}%</span>
    <span><b style="color:#F59E0B">●</b> L ${lPct}%</span>
  </div>`;
}

function openSettings(){
  const tg=getTG(),tw=getTargetW();
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Objectifs personnels</h2>
      <button class="btn o sm" onclick="$('#dlg').close()">✕</button>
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
    <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(139,92,246,.2)">
      <div class="row" style="justify-content:space-between">
        <label style="margin:0">Clé API Gemini (Scan Repas IA)</label>
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;color:#C084FC;text-decoration:none">Obtenir une clé ↗</a>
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
