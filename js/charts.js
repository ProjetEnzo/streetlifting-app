// Graphiques Chart.js style Apple Health / Stocks (chargé sur Accueil et Stats)
function mkChart(id,cfg){
  const c=$('#'+id);
  if(!c||typeof Chart==='undefined')return;
  if(charts[id])charts[id].destroy();
  Chart.defaults.color='#8E8E93';
  Chart.defaults.borderColor='rgba(255,255,255,0.06)';
  Chart.defaults.font.family='-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",system-ui,sans-serif';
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
        {label:'Poids (kg)',data:vals,borderColor:'#F5F5F7',backgroundColor:'rgba(245,245,247,0.08)',pointBackgroundColor:'#F5F5F7',pointRadius:3,borderWidth:2,tension:.3},
        {label:'Moy. 4 sem.',data:ma,borderColor:'#8E8E93',borderDash:[4,4],pointRadius:0,borderWidth:1.5,tension:.3},
        {label:'Zone '+lo,data:f(lo),borderColor:'rgba(155,138,251,.18)',pointRadius:0,borderWidth:1},
        {label:'Zone '+hi,data:f(hi),borderColor:'rgba(155,138,251,.18)',pointRadius:0,borderWidth:1,fill:'-1',backgroundColor:'rgba(155,138,251,.05)'}
      ]
    },
    options:{
      maintainAspectRatio:false,
      interaction:{mode:'index',intersect:false},
      scales:{
        x:{grid:{display:false}},
        y:{suggestedMin:minY,suggestedMax:maxY}
      },
      plugins:{
        legend:{labels:{boxWidth:10,boxHeight:2,filter:i=>!i.text.startsWith('Zone')}},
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
          backgroundColor:'rgba(245,245,247,0.78)',
          hoverBackgroundColor:'#F5F5F7',
          borderWidth:0,
          borderRadius:4,
          maxBarThickness:28
        }]
      },
      options:{
        maintainAspectRatio:false,
        scales:{x:{grid:{display:false}}},
        plugins:{
          legend:{display:false},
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
          borderColor:'#F5F5F7',
          backgroundColor:'rgba(245,245,247,0.07)',
          pointBackgroundColor:ss.map(s=>s.pr?'#9B8AFB':'#F5F5F7'),
          pointBorderColor:ss.map(s=>s.pr?'#F5F5F7':'#F5F5F7'),
          pointRadius:ss.map(s=>s.pr?5.5:3),
          borderWidth:2,
          fill:true,
          tension:.28
        },
        {
          label:'1RM estimé',
          data:ss.map(s=>+s.est.toFixed(1)),
          borderColor:'#9B8AFB',
          borderDash:[4,4],
          backgroundColor:'#9B8AFB',
          pointRadius:ss.map(s=>s.pr?5:2.5),
          borderWidth:1.6,
          tension:.28
        }
      ]
    },
    options:{
      maintainAspectRatio:false,
      interaction:{mode:'index',intersect:false},
      scales:{x:{grid:{display:false}}},
      plugins:{
        legend:{labels:{boxWidth:10,boxHeight:2}},
        tooltip:{
          callbacks:{
            title:items=>ss[items[0].dataIndex]?.date||items[0].label,
            afterBody:items=>{
              const s=ss[items[0].dataIndex];
              if(!s)return'';
              const tag=s.pr?' · Record (PR)':'';
              return 'Séries : '+s.sets.map(x=>ex.type==='pdc'?x.r:x.w+'×'+x.r).join(', ')+tag;
            }
          }
        }
      }
    }
  });
}
