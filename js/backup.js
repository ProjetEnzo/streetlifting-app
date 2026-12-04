// Sauvegarde / import JSON + réinitialisation sécurisée
function backup(){
  const foodDays=Object.keys(S.food||{}).length;
  $('#dlg').innerHTML=`
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <h2 style="margin:0;color:var(--t);font-size:17px;text-transform:none">Sauvegarde JSON</h2>
      <button class="btn o sm" onclick="$('#dlg').close()">✕</button>
    </div>
    <div class="row mut-sm" style="margin-bottom:8px;gap:10px">
      <span class="tag">${S.exos.length} exercices</span>
      <span class="tag">${S.logs.length} logs</span>
      <span class="tag">${S.weights.length} pesées</span>
      <span class="tag">${foodDays} j. nutrition</span>
    </div>
    <textarea id="js">${esc(JSON.stringify(S,null,2))}</textarea>
    <div class="row" style="margin-top:10px">
      <button class="btn sm" onclick="dl()">Exporter .json</button>
      <button class="btn o sm" onclick="cp()">Copier</button>
      <button class="btn o sm" onclick="imp($('#js').value)">Importer le texte</button>
    </div>
    <label>Ou choisir un fichier .json</label>
    <input type="file" accept=".json,application/json" onchange="fl(this)">
    <p id="bm" class="mut-sm"></p>
    <div class="row" style="justify-content:space-between;margin-top:12px">
      <button class="btn d sm" onclick="resetAll()">Réinitialiser</button>
      <button class="btn o sm" onclick="$('#dlg').close()">Fermer</button>
    </div>`;
  $('#dlg').showModal();
}

function dl(){
  try{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));
    a.download='streetlifting-'+today()+'.json';
    a.click();
    $('#bm').textContent='Export lancé. Si rien ne se télécharge, utilise « Copier ».';
  }catch(e){$('#bm').textContent='Téléchargement impossible : utilise « Copier ».';}
}

function cp(){
  try{
    navigator.clipboard.writeText($('#js').value).then(()=>{$('#bm').textContent='JSON copié dans le presse-papiers.';toast('Sauvegarde copiée');});
  }catch(e){$('#js').select();}
}

function fl(i){
  const f=i.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>imp(r.result);
  r.readAsText(f);
}

function imp(t){
  try{
    const o=JSON.parse(t);
    if(!o.exos||!o.logs)throw 0;
    if(!confirm('Remplacer toutes les données actuelles par cette sauvegarde ?'))return;
    S=Object.assign(def(),o);
    S.settings=Object.assign({targetW:70,tg:{...DEF_TG}},o.settings||{});
    save();$('#dlg').close();render();toast('Sauvegarde restaurée');
  }catch(e){$('#bm').textContent='Fichier ou JSON invalide.';}
}

function resetAll(){
  if(!confirm('Réinitialiser toutes les séances, pesées et repas ? Cette action est irréversible.'))return;
  S=def();save();$('#dlg').close();render();toast('Données réinitialisées');
}
