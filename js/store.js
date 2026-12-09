// État, localStorage et calculs partagés (1RM, séances, totaux, poids, objectifs)
const $=s=>document.querySelector(s),LS='sl_tracker_v1',LS_GEMINI_KEY='sl_gemini_key';
const DEF_TG={k:2400,p:150,c:292,l:70},DEF_EXO_URL='https://apps.apple.com/app/id6450993070',DEF_GEMINI_MODEL='gemini-4-hydrogen';
const localISO=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>localISO();
function addDays(iso,delta){const [y,m,d]=iso.split('-').map(Number);const dt=new Date(y,m-1,d+delta);return localISO(dt)}
function fmtDate(iso){const [y,m,d]=iso.split('-');return `${d}/${m}`}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtNum=n=>Number.isInteger(n)?String(n):n.toFixed(1).replace(/\.0$/,'');

function exDays(ex){
  if(Array.isArray(ex.days))return ex.days;
  return ex.day?[ex.day]:[];
}
function exOnDay(ex,d){return exDays(ex).includes(d)}

const DEF_CYCLE={trac:35,dips:60,mu:0,sq:60,inc:5,week:1,tab:'s1',showCfg:false,done:{}};
function def(){return{exos:P.map(x=>({...x,days:[...x.days]})),deletedExos:[],logs:[],weights:[],food:{},favs:[],cycle:{...DEF_CYCLE,done:{}},settings:{targetW:70,tg:{...DEF_TG},exoUrl:DEF_EXO_URL,geminiModel:DEF_GEMINI_MODEL}}}
function load(){
  try{
    const j=localStorage.getItem(LS);
    if(j){
      const parsed=JSON.parse(j);
      const base=def();
      const s=Object.assign(base,parsed);
      s.deletedExos=Array.isArray(parsed.deletedExos)?parsed.deletedExos:[];
      s.exos=(s.exos||[]).filter(x=>x.id!=='ec');
      s.logs=(s.logs||[]).filter(l=>l.ex!=='ec');
      P.forEach(p=>{
        if(!s.exos.some(x=>x.id===p.id)&&!s.deletedExos.includes(p.id)){
          s.exos.push({...p,days:[...p.days]});
        }
      });
      s.exos.forEach(x=>{x.days=exDays(x);x.day=x.days[0]||''});
      s.cycle=Object.assign({...DEF_CYCLE,done:{}},parsed.cycle||{});
      s.cycle.done=Object.assign({},parsed.cycle?.done||{});
      s.settings=Object.assign({targetW:70,tg:{...DEF_TG},exoUrl:DEF_EXO_URL,geminiModel:DEF_GEMINI_MODEL},parsed.settings||{});
      s.settings.tg=Object.assign({...DEF_TG},s.settings.tg||{});
      if(!s.settings.exoUrl)s.settings.exoUrl=DEF_EXO_URL;
      if(!s.settings.geminiModel||s.settings.geminiModel.startsWith('gemini-2.5'))s.settings.geminiModel=DEF_GEMINI_MODEL;
      return s;
    }
  }catch(e){}
  return def();
}
let S=load(),charts={};
const getTG=()=>S.settings?.tg||DEF_TG;
const getTargetW=()=>Number(S.settings?.targetW)||70;
const getExoUrl=()=>S.settings?.exoUrl||DEF_EXO_URL;
const getGeminiModel=()=>S.settings?.geminiModel||DEF_GEMINI_MODEL;
function getGeminiKey(){try{return localStorage.getItem(LS_GEMINI_KEY)||''}catch(e){return ''}}
function setGeminiKey(v){try{const t=(v||'').trim();if(t)localStorage.setItem(LS_GEMINI_KEY,t);else localStorage.removeItem(LS_GEMINI_KEY)}catch(e){}}
const TG=new Proxy({},{get:(_,k)=>getTG()[k]});
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}

const e1=(w,r)=>r<=1?w:w*(1+r/30);
const val=(ex,s)=>ex.type==='pdc'?s.r:s.w;
const setVol=(ex,s)=>ex.type==='pdc'?s.r:(s.w*s.r);

function sessions(id){
  const ex=S.exos.find(x=>x.id===id);
  if(!ex)return[];
  const out=[];let prev=0;
  S.logs.filter(l=>l.ex===id&&l.sets.length).sort((a,b)=>a.date<b.date?-1:1).forEach(l=>{
    const best=Math.max(...l.sets.map(s=>val(ex,s)));
    const est=Math.max(...l.sets.map(s=>ex.type==='pdc'?s.r:e1(s.w,s.r)));
    const vol=l.sets.reduce((a,s)=>a+setVol(ex,s),0);
    out.push({date:l.date,best,est,vol,sets:l.sets,pr:est>prev});
    prev=Math.max(prev,est);
  });
  return out;
}

function todayLog(id,create,dateStr=today()){
  let l=S.logs.find(x=>x.ex===id&&x.date===dateStr);
  if(!l&&create){l={ex:id,date:dateStr,sets:[]};S.logs.push(l)}
  return l;
}

function tot(dateStr=today()){
  const f=S.food[dateStr]||[];
  return f.reduce((a,x)=>({k:a.k+x.k,p:a.p+x.p,c:a.c+x.c,l:a.l+x.l}),{k:0,p:0,c:0,l:0});
}

function wStats(){
  const w=[...S.weights].sort((a,b)=>a.date<b.date?-1:1);
  return{
    w,
    ma:w.map((_,i)=>{
      const s=w.slice(Math.max(0,i-3),i+1);
      return +(s.reduce((a,x)=>a+x.kg,0)/s.length).toFixed(2);
    })
  };
}

function workoutDays(){
  return [...new Set(S.logs.filter(l=>l.sets&&l.sets.length).map(l=>l.date))].sort();
}

function isExDone(ex,dateStr=today()){
  const l=todayLog(ex.id,false,dateStr);
  if(!l||!l.sets||!l.sets.length)return false;
  if(typeof l.done==='boolean')return l.done;
  return l.sets.length>=parseTargetSets(ex.sets);
}

function totalTonnage(){
  let sum=0;
  S.logs.forEach(l=>{
    const ex=S.exos.find(x=>x.id===l.ex);
    if(!ex||ex.type==='pdc'||!l.sets)return;
    l.sets.forEach(s=>{sum+=(s.w||0)*(s.r||0)});
  });
  return Math.round(sum);
}

function recentPRs(limit=6){
  const prs=[];
  S.exos.forEach(ex=>{
    sessions(ex.id).forEach(ss=>{
      if(ss.pr)prs.push({date:ss.date,ex,best:ss.best,est:ss.est});
    });
  });
  return prs.sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0).slice(0,limit);
}

function todayDayKey(){
  return ['dim','lun','mar','mer','jeu','ven','sam'][new Date().getDay()];
}

function parseTargetSets(str){
  const m=String(str||'').match(/(\d+)\s*[×x]/i);
  return m?parseInt(m[1],10):3;
}

function parseRestSeconds(str){
  const s=String(str||'').toLowerCase();
  const nums=s.match(/\d+/g);
  if(!nums)return 120;
  const val=parseInt(nums[nums.length-1],10);
  return s.includes('min')?val*60:val;
}

function toast(msg){
  let el=$('#toast');
  if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el)}
  el.textContent=msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>el.classList.remove('show'),2100);
}
