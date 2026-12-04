// Module Nutrition avancée : Scan Repas IA (Gemini Vision + indice) & Scan Code-Barres (Open Food Facts)
let aiState={imgBase64:'',imgPreview:'',hint:'',loading:false,err:'',result:null};
let bcScanner=null,bcStarting=false;

function ensureDlgCleanup(){
  const dlg=$('#dlg');
  if(!dlg||dlg.dataset.scanCleanup)return;
  dlg.dataset.scanCleanup='1';
  dlg.addEventListener('close',()=>{stopBarcodeCam()});
}

// Compression locale de la photo (max 1024px JPEG) pour rapidité sur iPhone / 4G
function compressImageFile(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error('Lecture image impossible'));
    reader.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(new Error('Format image non supporté'));
      img.onload=()=>{
        const maxSide=1024;
        let w=img.width,h=img.height;
        if(w>maxSide||h>maxSide){
          if(w>=h){h=Math.round(h*(maxSide/w));w=maxSide;}
          else{w=Math.round(w*(maxSide/h));h=maxSide;}
        }
        const cv=document.createElement('canvas');
        cv.width=w;cv.height=h;
        const ctx=cv.getContext('2d');
        ctx.drawImage(img,0,0,w,h);
        const dataUrl=cv.toDataURL('image/jpeg',0.82);
        resolve({dataUrl,base64:dataUrl.split(',')[1]});
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function onAiPhotoPicked(input){
  const f=input?.files?.[0];
  if(!f)return;
  aiState.hint=$('#ai-hint')?.value||aiState.hint;
  aiState.err='';aiState.result=null;
  try{
    const {dataUrl,base64}=await compressImageFile(f);
    aiState.imgPreview=dataUrl;
    aiState.imgBase64=base64;
    renderAiModal();
  }catch(e){
    aiState.err=e.message||'Erreur lors du chargement de la photo.';
    renderAiModal();
  }
}

function saveInlineGeminiKey(){
  const v=($('#ai-inline-key')?.value||'').trim();
  if(!v){toast('Colle ta clé API Gemini');return}
  setGeminiKey(v);
  toast('Clé Gemini enregistrée sur cet appareil ✓');
  renderAiModal();
}

function setAiModel(m){
  S.settings.geminiModel=m;
  save();
}

async function callGeminiVision(model,key,base64,hint){
  const prompt=`Tu es un nutritionniste du sport expert en Streetlifting. Analyse cette photo de repas et identifie chaque aliment visible (ainsi que les matières grasses ou sauces probables ou mentionnées).
${hint?`INDICE IMPORTANT DE L'UTILISATEUR (prioritaire sur l'estimation visuelle) : "${hint}"`:''}
Réponds UNIQUEMENT avec un objet JSON valide suivant exactement cette structure :
{
  "mealTitle": "Nom court du repas en français",
  "note": "Courte explication sur l'estimation des portions (1 phrase)",
  "items": [
    {
      "name": "Nom précis de l'aliment en français",
      "grams": 180,
      "kcal100": 165,
      "p100": 31.0,
      "c100": 0.0,
      "l100": 3.6
    }
  ]
}
Règles :
- "grams" = poids estimé mangé en grammes (nombre positif).
- "kcal100", "p100", "c100", "l100" = valeurs nutritionnelles POUR 100 GRAMMES de l'aliment tel que servi (cuit si cuit).
- Aucun texte hors du JSON.`;

  const url=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const res=await fetch(url,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      contents:[{parts:[{text:prompt},{inlineData:{mimeType:'image/jpeg',data:base64}}]}],
      generationConfig:{responseMimeType:'application/json',temperature:0.2}
    })
  });
  if(!res.ok){
    let msg='Erreur HTTP '+res.status;
    try{const j=await res.json();if(j?.error?.message)msg=j.error.message;}catch(e){}
    const err=new Error(msg);err.status=res.status;throw err;
  }
  const data=await res.json();
  const parts=data?.candidates?.[0]?.content?.parts||[];
  const txt=parts.filter(p=>!p.thought).map(p=>p.text||'').join('').trim();
  const clean=txt.replace(/^```json\s*/i,'').replace(/```\s*$/,'').trim();
  const jsonMatch=clean.match(/\{[\s\S]*\}/);
  return JSON.parse(jsonMatch?jsonMatch[0]:clean);
}

// Découverte dynamique des modèles autorisés sur la clé API si un identifiant exact varie (ex: suffixe -preview)
async function discoverBestModel(key,excludeModel){
  try{
    const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
    if(!res.ok)return null;
    const data=await res.json();
    const names=(data.models||[])
      .filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent'))
      .map(m=>String(m.name||'').replace(/^models\//,''))
      .filter(n=>n&&n!==excludeModel&&!n.includes('tts')&&!n.includes('embedding')&&!n.includes('imagen'));
    const prefs=['hydrogen','neon','argon','carbon','3.8-flash','3.7-flash','3.6-flash','flash'];
    for(const p of prefs){
      const hit=names.find(n=>n.toLowerCase().includes(p));
      if(hit)return hit;
    }
    return names[0]||null;
  }catch(e){return null}
}

async function analyzeMealPhoto(){
  const key=getGeminiKey();
  if(!key){toast('Enregistre d’abord ta clé API Gemini');return}
  if(!aiState.imgBase64){toast('Prends ou choisis d’abord une photo du repas');return}
  aiState.hint=($('#ai-hint')?.value||'').trim();
  const chosenModel=$('#ai-mod')?.value||getGeminiModel();
  setAiModel(chosenModel);

  aiState.loading=true;aiState.err='';aiState.result=null;
  renderAiModal();

  try{
    let parsed;
    try{
      parsed=await callGeminiVision(chosenModel,key,aiState.imgBase64,aiState.hint);
    }catch(err){
      if(err.status===404||err.status===429||err.status===403||err.status===400){
        const alt=await discoverBestModel(key,chosenModel);
        if(alt){
          parsed=await callGeminiVision(alt,key,aiState.imgBase64,aiState.hint);
          toast('Analyse effectuée avec '+alt);
        }else throw err;
      }else throw err;
    }
    const items=(parsed.items||[]).map(it=>{
      const p100=Math.max(0,+(Number(it.p100)||0).toFixed(1));
      const c100=Math.max(0,+(Number(it.c100)||0).toFixed(1));
      const l100=Math.max(0,+(Number(it.l100)||0).toFixed(1));
      const kcal100=Number(it.kcal100)>0?Math.round(Number(it.kcal100)):Math.round(p100*4+c100*4+l100*9);
      const grams=Math.max(1,Math.round(Number(it.grams)||100));
      return {name:String(it.name||'Aliment').trim(),grams,kcal100,p100,c100,l100};
    }).filter(x=>x.name);

    if(!items.length)throw new Error('Aucun aliment reconnu sur cette image. Essaie une photo plus nette ou ajoute un indice.');
    aiState.result={mealTitle:parsed.mealTitle||'Repas scanné',note:parsed.note||'',items};
  }catch(e){
    aiState.err=e.message||'Analyse impossible. Vérifie ta clé API Gemini ou ta connexion.';
  }finally{
    aiState.loading=false;
    renderAiModal();
  }
}

function aiItemMacros(it){
  const r=(it.grams||0)/100;
  return {
    k:Math.round(it.kcal100*r),
    p:+(it.p100*r).toFixed(1),
    c:+(it.c100*r).toFixed(1),
    l:+(it.l100*r).toFixed(1)
  };
}

function updateAiItemGrams(idx,val){
  if(!aiState.result?.items?.[idx])return;
  const g=Math.max(0,parseFloat(val)||0);
  aiState.result.items[idx].grams=g;
  refreshAiTotalsDom();
}

function removeAiItem(idx){
  if(!aiState.result?.items)return;
  aiState.result.items.splice(idx,1);
  renderAiModal();
}

function refreshAiTotalsDom(){
  if(!aiState.result)return;
  let tk=0,tp=0,tc=0,tl=0;
  aiState.result.items.forEach((it,i)=>{
    const m=aiItemMacros(it);
    tk+=m.k;tp+=m.p;tc+=m.c;tl+=m.l;
    const rowSub=$('#ai-sub-'+i);
    if(rowSub)rowSub.textContent=`${m.k} kcal · P ${m.p}g · G ${m.c}g · L ${m.l}g`;
  });
  const totEl=$('#ai-tot-pill');
  if(totEl){
    totEl.innerHTML=`Total repas : <b>${Math.round(tk)} kcal</b> · P <b>${tp.toFixed(1)}g</b> · G <b>${tc.toFixed(1)}g</b> · L <b>${tl.toFixed(1)}g</b>`;
  }
}

function commitAiScan(grouped){
  const res=aiState.result;
  if(!res||!res.items.length)return;
  const title=($('#ai-title')?.value||'').trim()||res.mealTitle||'Repas IA';
  (S.food[nutDate]=S.food[nutDate]||[]);

  if(grouped){
    let tk=0,tp=0,tc=0,tl=0,tg=0;
    res.items.forEach(it=>{
      const m=aiItemMacros(it);
      tk+=m.k;tp+=m.p;tc+=m.c;tl+=m.l;tg+=(it.grams||0);
    });
    S.food[nutDate].push({
      n:title,
      brand:'Scan IA',
      grams:Math.round(tg),
      k:Math.round(tk),
      p:+tp.toFixed(1),
      c:+tc.toFixed(1),
      l:+tl.toFixed(1)
    });
  }else{
    res.items.forEach(it=>{
      if(!it.grams||it.grams<=0)return;
      const m=aiItemMacros(it);
      S.food[nutDate].push({
        n:it.name,
        brand:'Scan IA',
        grams:Math.round(it.grams),
        k:m.k,p:m.p,c:m.c,l:m.l,
        base100:{k:it.kcal100,p:it.p100,c:it.c100,l:it.l100}
      });
    });
  }
  save();
  $('#dlg').close();
  render();
  toast('Repas scanné ajouté au journal ✓');
}

function openAiScanModal(){
  ensureDlgCleanup();
  aiState={imgBase64:'',imgPreview:'',hint:'',loading:false,err:'',result:null};
  renderAiModal();
  $('#dlg').showModal();
}

function renderAiModal(){
  const hasKey=!!getGeminiKey();
  const mod=getGeminiModel();
  const res=aiState.result;

  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">✨ Scanner un repas par IA</h2>
      <button class="btn o sm" type="button" onclick="$('#dlg').close()">✕</button>
    </div>

    ${!hasKey?`
      <div class="card warn" style="padding:10px 12px;margin-bottom:10px">
        <div class="row" style="justify-content:space-between">
          <b style="font-size:13px">Configuration unique (clé Gemini)</b>
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:#FDE68A">Créer ma clé gratuite ↗</a>
        </div>
        <div class="mut-sm" style="margin:4px 0 6px">Stockée uniquement sur ton téléphone, jamais sur GitHub.</div>
        <div class="row">
          <input id="ai-inline-key" type="password" placeholder="Colle ta clé AIzaSy..." style="flex:1">
          <button class="btn sm" type="button" onclick="saveInlineGeminiKey()">Activer</button>
        </div>
      </div>`
    :`<div class="row mut-sm" style="justify-content:space-between;margin-bottom:8px">
        <span class="tag ok">Clé Gemini active ✓</span>
        <button class="btn o sm" type="button" style="padding:3px 8px;font-size:11px" onclick="$('#dlg').close();openSettings()">⚙ Clé / Modèle</button>
      </div>`}

    <div class="scan-drop">
      ${aiState.imgPreview?`<img src="${aiState.imgPreview}" class="scan-preview" alt="Aperçu repas">`:`<div class="mut-sm" style="margin-bottom:8px">Prends ton assiette en photo ou choisis une image</div>`}
      <div class="row" style="justify-content:center;gap:8px">
        <label class="btn sm" style="margin:0;color:#fff;cursor:pointer">
          📸 Appareil photo
          <input type="file" accept="image/*" capture="environment" style="display:none" onchange="onAiPhotoPicked(this)">
        </label>
        <label class="btn o sm" style="margin:0;color:var(--t);cursor:pointer">
          🖼 Photothèque
          <input type="file" accept="image/*" style="display:none" onchange="onAiPhotoPicked(this)">
        </label>
      </div>
    </div>

    <label>Indice optionnel (poids connus, cuisson, sauce…)</label>
    <input id="ai-hint" placeholder="Ex : 180g poulet cru, sans huile, 200g riz cuit" value="${esc(aiState.hint)}" oninput="aiState.hint=this.value">

    <div class="row" style="margin-top:10px;justify-content:space-between">
      <select id="ai-mod" onchange="setAiModel(this.value)" style="flex:1 1 170px;font-size:13px;padding:7px 9px">
        <option value="gemini-4-hydrogen" ${mod==='gemini-4-hydrogen'?'selected':''}>Gemini 4 Hydrogen (Défaut)</option>
        <option value="gemini-4-neon" ${mod==='gemini-4-neon'?'selected':''}>Gemini 4 Neon (Équilibré)</option>
        <option value="gemini-4-carbon" ${mod==='gemini-4-carbon'?'selected':''}>Gemini 4 Carbon (Max)</option>
        <option value="gemini-4-argon" ${mod==='gemini-4-argon'?'selected':''}>Gemini 4 Argon</option>
        <option value="gemini-3.8-flash" ${mod==='gemini-3.8-flash'?'selected':''}>Gemini 3.8 Flash</option>
      </select>
      <button class="btn" type="button" onclick="analyzeMealPhoto()" ${aiState.loading?'disabled':''}>${aiState.loading?'Analyse IA…':'Analyser ✨'}</button>
    </div>

    ${aiState.loading?`<div class="mut-sm" style="text-align:center;margin-top:10px;color:#DDD6FE"> Reconnaissance des aliments et calcul des macros en cours…</div>`:''}
    ${aiState.err?`<div class="card" style="border-color:rgba(244,63,94,.5);margin-top:10px;padding:9px 11px;color:#FDA4AF;font-size:12.5px">${esc(aiState.err)}</div>`:''}

    ${res?`
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(139,92,246,.22)">
        <label style="margin-top:0">Nom du repas détecté</label>
        <input id="ai-title" value="${esc(res.mealTitle)}">
        ${res.note?`<div class="mut-sm" style="margin-top:4px">${esc(res.note)}</div>`:''}
        <div class="lib-list" style="max-height:210px;margin-top:8px">
          ${res.items.map((it,i)=>{
            const m=aiItemMacros(it);
            return `<div class="lib-item">
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:13px">${esc(it.name)}</div>
                <div id="ai-sub-${i}" class="mut-sm">${m.k} kcal · P ${m.p}g · G ${m.c}g · L ${m.l}g</div>
              </div>
              <div class="row" style="gap:4px;flex-wrap:nowrap">
                <input type="number" step="5" value="${it.grams}" style="width:68px;padding:5px 6px;text-align:right" oninput="updateAiItemGrams(${i},this.value)" aria-label="Grammes">
                <span class="mut-sm">g</span>
                <button type="button" class="btn d sq" onclick="removeAiItem(${i})" aria-label="Retirer">${IC.trash}</button>
              </div>
            </div>`;
          }).join('')}
        </div>
        <div id="ai-tot-pill" class="conv-pill"></div>
        <div class="row" style="margin-top:10px;justify-content:flex-end;gap:6px">
          <button type="button" class="btn o sm" onclick="commitAiScan(false)">+ Détaillé (${res.items.length})</button>
          <button type="button" class="btn sm" onclick="commitAiScan(true)">+ Ajouter en 1 repas</button>
        </div>
      </div>`:''}`;

  if(res)refreshAiTotalsDom();
}

// =========================================================
// SCANNER DE CODE-BARRES (Caméra live + Photo + Manuel -> Open Food Facts)
// =========================================================
let zxingLoaded=null;
function loadHtml5Qrcode(){
  if(typeof Html5Qrcode!=='undefined')return Promise.resolve();
  if(zxingLoaded)return zxingLoaded;
  zxingLoaded=new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src='https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js';
    s.onload=()=>resolve();
    s.onerror=()=>{zxingLoaded=null;reject(new Error('Impossible de charger le lecteur code-barres.'));};
    document.head.appendChild(s);
  });
  return zxingLoaded;
}

async function stopBarcodeCam(){
  if(!bcScanner)return;
  const inst=bcScanner;bcScanner=null;
  try{
    if(inst.isScanning)await inst.stop();
    inst.clear();
  }catch(e){}
}

async function lookupBarcodeOFF(rawCode){
  const code=String(rawCode||'').replace(/\D/g,'');
  if(code.length<6){toast('Code-barres invalide');return}
  const st=$('#bc-status');
  if(st)st.textContent=`Recherche du produit (${code}) sur Open Food Facts…`;
  try{
    const res=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=code,product_name,product_name_fr,brands,nutriments,image_small_url,quantity`);
    if(!res.ok)throw new Error('HTTP '+res.status);
    const data=await res.json();
    if(!data||data.status===0||!data.product){
      if(st)st.textContent=`Aucun produit trouvé pour le code ${code}.`;
      toast('Produit introuvable sur Open Food Facts');
      return;
    }
    const norm=normalizeOFF([data.product],'');
    if(!norm.length){
      if(st)st.textContent=`Produit trouvé (${data.product.product_name||code}) mais sans macros renseignées.`;
      return;
    }
    await stopBarcodeCam();
    $('#dlg').close();
    searchResults=norm;
    searchStatus='ok';
    renderSearchArea();
    selectProduct(0);
    if(navigator.vibrate)navigator.vibrate(40);
  }catch(e){
    if(st)st.textContent='Erreur réseau lors de la recherche Open Food Facts.';
  }
}

async function openBarcodeModal(){
  ensureDlgCleanup();
  await stopBarcodeCam();
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">📷 Scanner un code-barres</h2>
      <button class="btn o sm" type="button" onclick="$('#dlg').close()">✕</button>
    </div>
    <div id="bc-reader" class="bc-box"></div>
    <div id="bc-status" class="mut-sm" style="text-align:center;margin:8px 0">Initialisation de la caméra…</div>
    <div class="row" style="justify-content:center;margin-bottom:10px">
      <label class="btn o sm" style="margin:0;color:var(--t);cursor:pointer">
        📸 Scanner depuis une photo
        <input type="file" accept="image/*" capture="environment" style="display:none" onchange="scanBarcodePhoto(this)">
      </label>
    </div>
    <div class="row" style="padding-top:8px;border-top:1px solid rgba(139,92,246,.18)">
      <input id="bc-manual" type="text" inputmode="numeric" placeholder="Ou saisir le code (ex : 3033490004743)" style="flex:1" onkeydown="if(event.key==='Enter')lookupBarcodeOFF(this.value)">
      <button class="btn sm" type="button" onclick="lookupBarcodeOFF($('#bc-manual').value)">Chercher</button>
    </div>`;
  $('#dlg').showModal();

  try{
    await loadHtml5Qrcode();
    if(!$('#dlg').open)return;
    bcScanner=new Html5Qrcode('bc-reader');
    const fmts=typeof Html5QrcodeSupportedFormats!=='undefined'
      ? [Html5QrcodeSupportedFormats.EAN_13,Html5QrcodeSupportedFormats.EAN_8,Html5QrcodeSupportedFormats.UPC_A,Html5QrcodeSupportedFormats.UPC_E,Html5QrcodeSupportedFormats.CODE_128]
      : undefined;
    await bcScanner.start(
      {facingMode:'environment'},
      {fps:10,qrbox:{width:240,height:105},formatsToSupport:fmts},
      decoded=>{lookupBarcodeOFF(decoded)},
      ()=>{}
    );
    const st=$('#bc-status');
    if(st)st.textContent='Place le code-barres dans le cadre…';
  }catch(e){
    const st=$('#bc-status');
    if(st)st.textContent='Caméra en direct indisponible ici : utilise « Scanner depuis une photo » ou tape le code ci-dessous.';
  }
}

async function scanBarcodePhoto(input){
  const f=input?.files?.[0];
  if(!f)return;
  const st=$('#bc-status');
  if(st)st.textContent='Lecture du code-barres sur la photo…';
  try{
    await loadHtml5Qrcode();
    await stopBarcodeCam();
    const tmp=new Html5Qrcode('bc-reader');
    const decoded=await tmp.scanFile(f,true);
    tmp.clear();
    await lookupBarcodeOFF(decoded);
  }catch(e){
    if(st)st.textContent='Aucun code-barres lisible détecté sur la photo. Essaie de plus près ou tape les chiffres.';
  }
}
