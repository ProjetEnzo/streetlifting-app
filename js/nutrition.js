// Page Nutrition : recherche produit par marque sur internet, conversion au gramme, macros, favoris, pesée
let nutDate=today();
let searchResults=[],searchStatus='',selectedBase=null,searchBrand='',searchName='',searchGrams=100;

function advice(){
  const {w}=wStats(),tw=getTargetW();
  if(w.length<2)return`<div class="card mut">Enregistre au moins 2 pesées pour activer la recommandation calorique automatique (cible ${tw} kg).</div>`;
  const m=(w[w.length-1].kg+w[w.length-2].kg)/2;
  if(m<tw-0.7)return`<div class="card warn">Moyenne des 2 dernières pesées : <b>${m.toFixed(1)} kg</b> (cible ${tw} kg) · suggestion : <b>+150 kcal de glucides</b> par jour.</div>`;
  if(m>tw+0.7)return`<div class="card warn">Moyenne des 2 dernières pesées : <b>${m.toFixed(1)} kg</b> (cible ${tw} kg) · suggestion : <b>−150 kcal</b> par jour.</div>`;
  return`<div class="card ok">Poids stabilisé dans la zone cible (moyenne <b>${m.toFixed(1)} kg</b> pour ${tw} kg).</div>`;
}

function foodList(){
  const f=S.food[nutDate]||[];
  return f.map((x,i)=>{
    const meta=[x.brand,x.grams?x.grams+' g':''].filter(Boolean).join(' · ');
    return `<div class="list-row">
      <div style="min-width:0">
        <div style="font-weight:600;font-size:14px">${esc(x.n)}${meta?` <span class="mut-sm" style="font-weight:400">· ${esc(meta)}</span>`:''}</div>
        <div class="mut-sm">${Math.round(x.k)} kcal · P ${x.p}g · G ${x.c}g · L ${x.l}g</div>
      </div>
      <div class="row" style="gap:4px;flex-wrap:nowrap">
        <button class="btn ghost sq" onclick="pushFood({...S.food['${nutDate}'][${i}]})" title="Dupliquer" aria-label="Dupliquer">${IC.plus}</button>
        <button class="btn ghost sq" onclick="editFood(${i})" title="Modifier" aria-label="Modifier">${IC.edit}</button>
        <button class="btn ghost sq" style="color:var(--t3)" onclick="delFood(${i})" title="Supprimer" aria-label="Retirer">${IC.trash}</button>
      </div>
    </div>`;
  }).join('')||`<div class="mut-sm">Aucun aliment enregistré le ${fmtDate(nutDate)}.</div>`;
}

function pushFood(x){
  (S.food[nutDate]=S.food[nutDate]||[]).push({...x});
  save();render();toast('Ajouté au journal');
}

function delFood(i){
  (S.food[nutDate]||[]).splice(i,1);
  save();render();toast('Aliment retiré');
}

function editFood(i){
  const item=(S.food[nutDate]||[])[i];if(!item)return;
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px">Modifier l’aliment</h2>
      <button class="btn ghost sm" onclick="$('#dlg').close()">✕</button>
    </div>
    <label>Nom</label><input id="ef-n" value="${esc(item.n)}">
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">
      <div><label>Marque</label><input id="ef-b" value="${esc(item.brand||'')}"></div>
      <div><label>Grammes (g)</label><input id="ef-g" type="number" value="${item.grams||''}" ${item.base100?`oninput="recalcEditModal(${i})"`:''}></div>
      <div><label>Calories (kcal)</label><input id="ef-k" type="number" value="${item.k}"></div>
      <div><label>Protéines (g)</label><input id="ef-p" type="number" step="0.1" value="${item.p}"></div>
      <div><label>Glucides (g)</label><input id="ef-c" type="number" step="0.1" value="${item.c}"></div>
      <div><label>Lipides (g)</label><input id="ef-l" type="number" step="0.1" value="${item.l}"></div>
    </div>
    <div class="row" style="margin-top:14px;justify-content:flex-end">
      <button class="btn o" onclick="$('#dlg').close()">Annuler</button>
      <button class="btn" onclick="saveFoodEdit(${i})">Enregistrer</button>
    </div>`;
  $('#dlg').showModal();
}

function recalcEditModal(i){
  const item=(S.food[nutDate]||[])[i];
  const g=parseFloat($('#ef-g').value);
  if(!item||!item.base100||isNaN(g)||g<=0)return;
  const r=g/100;
  $('#ef-k').value=Math.round(item.base100.k*r);
  $('#ef-p').value=+(item.base100.p*r).toFixed(1);
  $('#ef-c').value=+(item.base100.c*r).toFixed(1);
  $('#ef-l').value=+(item.base100.l*r).toFixed(1);
}

function saveFoodEdit(i){
  const item=(S.food[nutDate]||[])[i];if(!item)return;
  const g=id=>parseFloat($(id).value)||0;
  item.n=$('#ef-n').value.trim()||'Repas';
  item.brand=($('#ef-b').value||'').trim();
  const gr=parseFloat($('#ef-g').value);
  if(!isNaN(gr)&&gr>0)item.grams=gr;else delete item.grams;
  item.p=g('#ef-p');item.c=g('#ef-c');item.l=g('#ef-l');
  item.k=g('#ef-k')||Math.round(item.p*4+item.c*4+item.l*9);
  save();$('#dlg').close();render();toast('Aliment modifié');
}

function updateAutoKcal(){
  const g=id=>parseFloat($(id)?.value)||0;
  const k=Math.round(g('#f-p')*4+g('#f-c')*4+g('#f-l')*9);
  const el=$('#f-k');
  if(el)el.placeholder=k>0?`${k} kcal`:'kcal';
}

function applyGramConversion(){
  const gEl=$('#f-grams');
  const g=parseFloat(gEl?.value);
  searchGrams=isNaN(g)||g<=0?100:g;
  if(!selectedBase)return;
  const r=searchGrams/100;
  $('#f-k').value=Math.round(selectedBase.k*r);
  $('#f-p').value=+(selectedBase.p*r).toFixed(1);
  $('#f-c').value=+(selectedBase.c*r).toFixed(1);
  $('#f-l').value=+(selectedBase.l*r).toFixed(1);
  const pill=$('#conv-pill');
  if(pill){
    pill.innerHTML=`Portion <b>${searchGrams} g</b> → <b>${$('#f-k').value} kcal</b> · P ${$('#f-p').value}g · G ${$('#f-c').value}g · L ${$('#f-l').value}g <span class="mut-sm">(base 100g : ${Math.round(selectedBase.k)} kcal)</span>`;
  }
}

function selectProduct(idx){
  const item=searchResults[idx];if(!item)return;
  selectedBase={k:item.k,p:item.p,c:item.c,l:item.l,name:item.name,brand:item.brand};
  searchName=item.name;
  if(item.brand)searchBrand=item.brand;
  if($('#f-n'))$('#f-n').value=item.name;
  if($('#f-brand')&&item.brand)$('#f-brand').value=item.brand;
  document.querySelectorAll('.food-res').forEach((el,i)=>el.classList.toggle('sel',i===idx));
  applyGramConversion();
  let pill=$('#conv-pill');
  if(!pill&&$('#search-area')){
    const d=document.createElement('div');d.id='conv-pill';d.className='conv-pill';
    $('#search-area').appendChild(d);
    applyGramConversion();
  }
  toast('Sélectionné : '+item.name);
}

async function queryOFF(terms){
  const url=`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(terms)}&search_simple=1&action=process&json=1&page_size=12&lc=fr&fields=code,product_name,product_name_fr,brands,nutriments,image_small_url,quantity`;
  const res=await fetch(url);
  if(!res.ok)throw new Error('HTTP '+res.status);
  const data=await res.json();
  return data.products||[];
}

function normalizeOFF(products,brandFilter){
  const bf=(brandFilter||'').trim().toLowerCase();
  const mapped=products.map(p=>{
    const n=p.nutriments||{};
    const pr=+(Number(n.proteins_100g)||0).toFixed(1);
    const ca=+(Number(n.carbohydrates_100g)||0).toFixed(1);
    const fa=+(Number(n.fat_100g)||0).toFixed(1);
    const rawK=Number(n['energy-kcal_100g']);
    const kj=Number(n.energy_100g);
    const kcal=rawK>0?Math.round(rawK):(kj>0?Math.round(kj/4.184):Math.round(pr*4+ca*4+fa*9));
    const name=(p.product_name_fr||p.product_name||'').trim();
    const brand=(p.brands||'').split(',')[0].trim();
    return {name,brand,qty:p.quantity||'',img:p.image_small_url||'',k:kcal,p:pr,c:ca,l:fa,hasMacros:(kcal>0||pr>0||ca>0||fa>0)};
  }).filter(x=>x.name&&x.hasMacros);

  if(bf){
    mapped.sort((a,b)=>{
      const am=a.brand.toLowerCase().includes(bf)?1:0;
      const bm=b.brand.toLowerCase().includes(bf)?1:0;
      return bm-am;
    });
  }
  return mapped.slice(0,6);
}

async function searchFoodOnline(){
  searchName=($('#f-n')?.value||'').trim();
  searchBrand=($('#f-brand')?.value||'').trim();
  const gVal=parseFloat($('#f-grams')?.value);
  if(!isNaN(gVal)&&gVal>0)searchGrams=gVal;

  if(!searchName&&!searchBrand){toast('Indique le nom de l’aliment ou la marque');return}
  searchStatus='loading';searchResults=[];renderSearchArea();

  try{
    const q=[searchName,searchBrand].filter(Boolean).join(' ');
    let prods=await queryOFF(q);
    if(!prods.length&&searchName&&searchBrand){
      prods=await queryOFF(searchName);
    }
    searchResults=normalizeOFF(prods,searchBrand);
    searchStatus=searchResults.length?'ok':'empty';
    renderSearchArea();
    if(searchResults.length===1)selectProduct(0);
  }catch(e){
    searchStatus='err';
    renderSearchArea();
  }
}

function renderSearchArea(){
  const box=$('#search-area');if(!box)return;
  let html='';
  if(searchStatus==='loading'){
    html='<div class="mut-sm" style="margin-top:8px">Recherche Open Food Facts…</div>';
  }else if(searchStatus==='err'){
    html='<div class="mut-sm" style="margin-top:8px;color:var(--err)">Connexion à Open Food Facts indisponible. Saisis les macros ci-dessous.</div>';
  }else if(searchStatus==='empty'){
    html='<div class="mut-sm" style="margin-top:8px">Aucun produit correspondant. Essaie un terme plus simple ou saisis manuellement.</div>';
  }else if(searchResults.length){
    html=`<div class="food-results">${searchResults.map((r,i)=>`
      <div class="food-res ${selectedBase&&selectedBase.name===r.name&&selectedBase.brand===r.brand?'sel':''}" onclick="selectProduct(${i})">
        ${r.img?`<img src="${esc(r.img)}" alt="">`:''}
        <div style="flex:1;min-width:0">
          <div style="font-weight:600;font-size:13px">${esc(r.name)}${r.brand?` <span class="mut-sm" style="font-weight:400">· ${esc(r.brand)}</span>`:''}</div>
          <div class="mut-sm">100 g : <b style="color:var(--t)">${r.k} kcal</b> · P ${r.p}g · G ${r.c}g · L ${r.l}g</div>
        </div>
        <span class="btn o sm">Choisir</span>
      </div>`).join('')}</div>`;
  }
  if(selectedBase){
    const r=searchGrams/100;
    html+=`<div id="conv-pill" class="conv-pill">Portion <b>${searchGrams} g</b> → <b>${Math.round(selectedBase.k*r)} kcal</b> · P ${+(selectedBase.p*r).toFixed(1)}g · G ${+(selectedBase.c*r).toFixed(1)}g · L ${+(selectedBase.l*r).toFixed(1)}g <span class="mut-sm">(base 100g : ${Math.round(selectedBase.k)} kcal)</span></div>`;
  }
  box.innerHTML=html;
}

function addFood(){
  const g=id=>parseFloat($(id).value)||0;
  const n=($('#f-n').value||'').trim()||'Repas';
  const brand=($('#f-brand')?.value||'').trim();
  const gramsVal=parseFloat($('#f-grams')?.value);
  const grams=(!isNaN(gramsVal)&&gramsVal>0)?gramsVal:undefined;
  const x={n,p:g('#f-p'),c:g('#f-c'),l:g('#f-l'),k:0};
  if(brand)x.brand=brand;
  if(grams)x.grams=grams;
  if(selectedBase)x.base100={k:selectedBase.k,p:selectedBase.p,c:selectedBase.c,l:selectedBase.l};
  x.k=g('#f-k')||Math.round(x.p*4+x.c*4+x.l*9);
  if(x.k===0&&x.p===0&&x.c===0&&x.l===0){toast('Indique une valeur ou recherche un produit');return}
  if($('#f-fav').checked)S.favs.push({...x});
  selectedBase=null;searchResults=[];searchStatus='';searchName='';searchBrand='';searchGrams=100;
  pushFood(x);
}

function addW(){
  const v=parseFloat($('#wk').value);
  if(isNaN(v)||v<20||v>300){toast('Poids invalide');return}
  const d=nutDate,e=S.weights.find(x=>x.date===d);
  if(e)e.kg=v;else S.weights.push({date:d,kg:v});
  save();render();toast('Pesée enregistrée : '+v+' kg');
}

function delW(date){
  S.weights=S.weights.filter(x=>x.date!==date);
  save();render();toast('Pesée supprimée');
}

function delFav(i){S.favs.splice(i,1);save();render();toast('Favori retiré')}

function render(){
  renderNav('nut');
  const {w}=wStats(),lw=w.length?w[w.length-1].kg:'';
  const isToday=nutDate===today();
  const recentW=[...w].reverse().slice(0,5);

  const h=`
    <div class="row" style="justify-content:space-between;margin-bottom:12px">
      <h1 style="margin:0">Nutrition</h1>
      <div class="row" style="gap:6px">
        <div class="date-nav">
          <button type="button" onclick="nutDate=addDays(nutDate,-1);render()" aria-label="Jour précédent">‹</button>
          <span>${isToday?'Aujourd’hui':fmtDate(nutDate)}</span>
          <button type="button" onclick="nutDate=addDays(nutDate,1);render()" ${isToday?'disabled':''} aria-label="Jour suivant">›</button>
        </div>
        ${!isToday?`<button class="btn o sm" onclick="nutDate=today();render()">Auj.</button>`:''}
      </div>
    </div>

    <div class="card">
      ${gauges(nutDate)}
      <div class="row" style="justify-content:flex-end;margin-top:10px">
        <button class="link-btn" onclick="openSettings()">Modifier les objectifs ›</button>
      </div>
    </div>

    ${advice()}

    <h2><span>Ajouter un repas</span></h2>
    <div class="card">
      <div class="scan-bar">
        <button class="btn" type="button" onclick="openAiScanModal()">${IC.spark}<span>Photo IA</span></button>
        <button class="btn o" type="button" onclick="openBarcodeModal()">${IC.barcode}<span>Code-barres</span></button>
      </div>
      <div class="nut-search-grid">
        <input id="f-n" placeholder="Aliment (ex : Skyr, Poulet)" value="${esc(searchName)}" onkeydown="if(event.key==='Enter')searchFoodOnline()">
        <input id="f-brand" placeholder="Marque (ex : Danone)" value="${esc(searchBrand)}" onkeydown="if(event.key==='Enter')searchFoodOnline()">
        <input id="f-grams" type="number" step="1" inputmode="decimal" placeholder="g" value="${searchGrams}" oninput="applyGramConversion()">
        <button class="btn o" type="button" onclick="searchFoodOnline()">${IC.search}<span>Chercher</span></button>
      </div>
      <div id="search-area"></div>
      <div class="nut-macro-grid">
        <input id="f-k" type="number" inputmode="numeric" placeholder="kcal">
        <input id="f-p" type="number" step="0.1" inputmode="decimal" placeholder="P (g)" oninput="updateAutoKcal()">
        <input id="f-c" type="number" step="0.1" inputmode="decimal" placeholder="G (g)" oninput="updateAutoKcal()">
        <input id="f-l" type="number" step="0.1" inputmode="decimal" placeholder="L (g)" oninput="updateAutoKcal()">
      </div>
      <div class="row" style="margin-top:10px;justify-content:space-between">
        <label class="mut-sm row" style="gap:6px;cursor:pointer"><input id="f-fav" type="checkbox" style="width:auto"> Enregistrer en favori</label>
        <button class="btn" onclick="addFood()">Ajouter</button>
      </div>
    </div>

    ${S.favs.length?`<h2><span>Favoris</span><span class="mut-sm">${S.favs.length}</span></h2>
    <div class="card">
      <div>${S.favs.map((f,i)=>`<span class="chip"><span onclick="pushFood({...S.favs[${i}]})">${esc(f.n)}${f.brand?' · '+esc(f.brand):''} · ${Math.round(f.k)} kcal</span><span class="del" onclick="delFav(${i})" aria-label="Retirer le favori">×</span></span>`).join('')}</div>
    </div>`:''}

    <h2><span>Journal · ${isToday?'Aujourd’hui':fmtDate(nutDate)}</span><span class="mut-sm">${(S.food[nutDate]||[]).length} entrée(s)</span></h2>
    <div class="card">
      ${foodList()}
    </div>

    <h2><span>Pesée</span><span class="mut-sm">À jeun</span></h2>
    <div class="card">
      <div class="row">
        <input id="wk" type="number" step="0.1" inputmode="decimal" placeholder="kg" value="${lw}" style="width:96px">
        <button class="btn o" onclick="addW()">Enregistrer</button>
      </div>
      ${recentW.length?`<div style="margin-top:10px">
        ${recentW.map(x=>`<span class="chip">${fmtDate(x.date)} · <b>${x.kg} kg</b> <span class="del" onclick="delW('${x.date}')" title="Supprimer">×</span></span>`).join('')}
      </div>`:''}
    </div>

    <div class="row" style="justify-content:space-between;margin-top:14px">
      <button class="btn o sm" onclick="backup()">Sauvegarde JSON</button>
      <button class="btn o sm" onclick="openSettings()">${IC.gear}<span>Objectifs</span></button>
    </div>`;

  $('#app').innerHTML=h;
  renderSearchArea();
}
render();
