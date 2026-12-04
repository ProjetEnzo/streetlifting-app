// Graphiques Chart.js (chargé uniquement sur Accueil et Stats)
function mkChart(id,cfg){
  const c=$('#'+id);
  if(!c||typeof Chart==='undefined')return;
  if(charts[id])charts[id].destroy();
  Chart.defaults.color='#94A3B8';
  Chart.defaults.borderColor='rgba(139,92,246,0.14)';
  charts[id]=new Chart(c,cfg);
}

function weightChart(id){
  const {w,ma}=wStats(),L=w.map(x=>fmtDate(x.date));
  const tw=getTargetW(),lo=+(tw-0.5).toFixed(1),hi=+(tw+0.5).toFixed(1);
  const f=v=>L.map(()=>v);
  const vals=w.map(x=>x.kg);
  const minY=vals.length?Math.min(tw-1.5,...vals)-0.5:tw-1.5;
  const maxY=vals.length?Math.max(tw+1.5,...vals)+0.5:tw+1.5;
  mkChart(id,{
    type:'line',
    data:{
      labels:L,
      datasets:[
        {label:'Poids (kg)',data:vals,borderColor:'#8B5CF6',backgroundColor:'rgba(139,92,246,0.22)',pointBackgroundColor:'#C084FC',pointRadius:4,tension:.32},
        {label:'Moy. 4 sem.',data:ma,borderColor:'#F8FAFC',borderDash:[6,4],pointRadius:0,tension:.32},
        {label:'Zone '+lo,data:f(lo),borderColor:'rgba(168,85,247,.32)',pointRadius:0,borderWidth:1},
        {label:'Zone '+hi,data:f(hi),borderColor:'rgba(168,85,247,.32)',pointRadius:0,borderWidth:1,fill:'-1',backgroundColor:'rgba(168,85,247,.09)'}
      ]
    },
    options:{
      maintainAspectRatio:false,
      interaction:{mode:'index',intersect:false},
      scales:{y:{suggestedMin:minY,suggestedMax:maxY}},
      plugins:{
        legend:{labels:{filter:i=>!i.text.startsWith('Zone')}},
        tooltip:{callbacks:{title:items=>w[items[0].dataIndex]?.date||items[0].label}}
      }
    }
  });
}

function exerciseChart(id,exId,range='all',mode='load'){
  const ex=S.exos.find(x=>x.id===exId);
  let ss=sessions(exId);
  if(range==='30d'||range==='90d'){
    const days=range==='30d'?30:90;
    const cutoff=addDays(today(),-days);
    ss=ss.filter(s=>s.date>=cutoff);
  }
  const L=ss.map(s=>fmtDate(s.date));
  if(mode==='vol'){
    mkChart(id,{
      type:'bar',
      data:{
        labels:L,
        datasets:[{
          label:ex&&ex.type==='pdc'?'Total reps':'Tonnage séance (kg)',
          data:ss.map(s=>Math.round(s.vol)),
          backgroundColor:'rgba(139,92,246,0.55)',
          borderColor:'#A855F7',
          borderWidth:1,
          borderRadius:6
        }]
      },
      options:{
        maintainAspectRatio:false,
        plugins:{
          tooltip:{
            callbacks:{
              title:items=>ss[items[0].dataIndex]?.date||items[0].label,
              afterBody:items=>{
                const s=ss[items[0].dataIndex];
                if(!s)return'';
                return 'Séries : '+s.sets.map(x=>ex.type==='pdc'?x.r+' reps':x.w+'×'+x.r).join(', ');
              }
            }
          }
        }
      }
    });
    return;
  }

  mkChart(id,{
    type:'line',
    data:{
      labels:L,
      datasets:[
        {
          label:ex&&ex.type==='pdc'?'Max reps':'Meilleure charge (kg)',
          data:ss.map(s=>s.best),
          borderColor:'#8B5CF6',
          backgroundColor:'rgba(139,92,246,0.16)',
          pointBackgroundColor:ss.map(s=>s.pr?'#F472B6':'#8B5CF6'),
          pointRadius:ss.map(s=>s.pr?7:3.5),
          fill:true,
          tension:.28
        },
        {
          label:'1RM estimé',
          data:ss.map(s=>+s.est.toFixed(1)),
          borderColor:'#F8FAFC',
          borderDash:[6,4],
          backgroundColor:'#A855F7',
          pointRadius:ss.map(s=>s.pr?7:3),
          tension:.28
        }
      ]
    },
    options:{
      maintainAspectRatio:false,
      interaction:{mode:'index',intersect:false},
      plugins:{
        tooltip:{
          callbacks:{
            title:items=>ss[items[0].dataIndex]?.date||items[0].label,
            afterBody:items=>{
              const s=ss[items[0].dataIndex];
              if(!s)return'';
              const tag=s.pr?' ★ RECORD PERSONNEL':'';
              return 'Séries : '+s.sets.map(x=>ex.type==='pdc'?x.r:x.w+'×'+x.r).join(', ')+tag;
            }
          }
        }
      }
    }
  });
}
