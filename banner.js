(() => {
  const $=id=>document.getElementById(id);
  const date=d=>new Date(d+'T12:00').toLocaleDateString('nb-NO',{day:'numeric',month:'short',year:'numeric'});
  const api = new URL('https://c--56bc9b4a-8a23-43fa-8edb-5598555706cb-prod.lovable.cloud/functions/v1/gogstad-public');
  document.querySelector('header.mast').insertAdjacentHTML('beforeend',`<div aria-label="Markedssentiment på Oslo Børs" id="market">
  <div class="sentiment">
    <div class="market-label">Markedssentiment</div>
    <strong id="regime"></strong>
    <div id="direction"><svg width="21" height="18" viewBox="0 0 20 17" fill="none" aria-hidden="true"><path id="direction-path" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="trend"></span></div>
    <time id="market-date"></time>
  </div>
  <div class="timing">
    <div class="timing-title"><span class="market-label" id="timing-day">Markedstiming</span><span><b id="timing-score"></b> / 100</span></div>
    <div class="timing-plot">
      <div id="timing-scale"></div>
      <div id="timing-lines">
        <svg width="100%" height="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="timing-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
          <path id="timing-grid" stroke="#2a4858" fill="none" vector-effect="non-scaling-stroke"/>
          <path id="timing-guide" stroke="#61828e" stroke-dasharray="3 4" fill="none" vector-effect="non-scaling-stroke"/>
          <path id="timing-area" fill="url(#timing-fill)"/>
          <path id="timing-curve" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>
        <span id="timing-end"></span><span id="timing-focus" hidden><i></i></span>
        <input type="range" id="timing-slider" min="0" aria-label="Markedstimingsscore de siste tolv månedene. Bruk piltastene for å se daglige verdier.">
      </div>
    </div>
    <div id="timing-months" aria-hidden="true"></div>
  </div>
  <div class="exposure">
    <div class="market-label" id="exposure-label">Modellens aksjeandel</div>
    <div class="meter">
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" fill="none" stroke-width="6">
        <circle cx="50" cy="50" r="45" stroke="#2b4759"/>
        <circle id="allocation-arc" cx="50" cy="50" r="45" stroke="var(--accent)" pathLength="100" transform="rotate(-90 50 50)" stroke-linecap="round"/>
      </svg>
      <div><strong><span id="allocation"></span><small> %</small></strong><span>i aksjer</span></div>
    </div>
    <span id="pending" hidden></span>
  </div>
</div>
<div id="market-warning" role="status" hidden></div>`);
  api.search = '?view=market';
  const saved = {"asOf":"2026-12-28","stale":true,"regime":"RISK ON","trend":"IMPROVING","exposure":90,"signal":90,"series":[["2025-12-29",74.13],["2025-12-30",75.59],["2026-01-02",75.01],["2026-01-05",73.07],["2026-01-06",74.79],["2026-01-07",70.75],["2026-01-08",71.7],["2026-01-09",72.68],["2026-01-12",71.48],["2026-01-13",70.82],["2026-01-14",71.3],["2026-01-15",70.8],["2026-01-16",71.79],["2026-01-19",64.83],["2026-01-20",63.09],["2026-01-21",65.49],["2026-01-22",66.43],["2026-01-23",67],["2026-01-26",65.18],["2026-01-27",66.1],["2026-01-28",64.06],["2026-01-29",61.63],["2026-01-30",62.74],["2026-02-02",64.11],["2026-02-03",66.72],["2026-02-04",67.68],["2026-02-05",70.34],["2026-02-06",71.92],["2026-02-09",73.88],["2026-02-10",74.64],["2026-02-11",73.27],["2026-02-12",75.54],["2026-02-13",71.39],["2026-02-16",75.95],["2026-02-17",72.98],["2026-02-18",78.75],["2026-02-19",78.32],["2026-02-20",81.2],["2026-02-23",78.62],["2026-02-24",80.49],["2026-02-25",78.31],["2026-02-26",76.95],["2026-02-27",78.39],["2026-03-02",79.1],["2026-03-03",74.05],["2026-03-04",76.98],["2026-03-05",75.13],["2026-03-06",71.23],["2026-03-09",73.19],["2026-03-10",74.31],["2026-03-11",74.1],["2026-03-12",74.73],["2026-03-13",77.22],["2026-03-16",78.63],["2026-03-17",79.97],["2026-03-18",79.6],["2026-03-19",76.77],["2026-03-20",71.74],["2026-03-23",69.71],["2026-03-24",68.51],["2026-03-25",71.19],["2026-03-26",72.53],["2026-03-27",67.73],["2026-03-30",71.25],["2026-03-31",78.03],["2026-04-01",79.64],["2026-04-07",81.21],["2026-04-08",82.04],["2026-04-09",83.63],["2026-04-10",81.91],["2026-04-13",78.76],["2026-04-14",77.51],["2026-04-15",70.27],["2026-04-16",66],["2026-04-17",57.45],["2026-04-20",56.56],["2026-04-21",56.38],["2026-04-22",55.78],["2026-04-23",55.63],["2026-04-24",55],["2026-04-27",54.87],["2026-04-28",56.31],["2026-04-29",58.3],["2026-04-30",60.96],["2026-05-04",61.93],["2026-05-05",60.38],["2026-05-06",57.81],["2026-05-07",55.04],["2026-05-08",51.53],["2026-05-11",52.11],["2026-05-12",52.36],["2026-05-13",51.8],["2026-05-15",55.21],["2026-05-18",60.71],["2026-05-19",64.44],["2026-05-20",64.72],["2026-05-21",65.9],["2026-05-22",65.67],["2026-05-26",66.31],["2026-05-27",60.86],["2026-05-28",59.62],["2026-05-29",57.25],["2026-06-01",55.81],["2026-06-02",52.92],["2026-06-03",52.26],["2026-06-04",51.32],["2026-06-05",53.07],["2026-06-08",53.83],["2026-06-09",55.01],["2026-06-10",54.52],["2026-06-11",57.49],["2026-06-12",60.16],["2026-06-15",56.05],["2026-06-16",53.73],["2026-06-17",54.43],["2026-06-18",51.68],["2026-06-19",53.66],["2026-06-22",55.19],["2026-06-23",53.74],["2026-06-24",54.98],["2026-06-25",54.51],["2026-06-26",51.51],["2026-06-29",52.1],["2026-06-30",53.51],["2026-07-01",53.17],["2026-07-02",59.87],["2026-07-03",60.47],["2026-07-06",58.78],["2026-07-07",59.77],["2026-07-08",61.08],["2026-07-09",56.44],["2026-07-10",55.84],["2026-07-13",60.42],["2026-07-14",63.03],["2026-07-15",62.64],["2026-07-16",59.63],["2026-07-17",58.52],["2026-07-20",56.56],["2026-07-21",59.52],["2026-07-22",63.27],["2026-07-23",66.17],["2026-07-24",65.83],["2026-07-27",65],["2026-07-28",63.58],["2026-07-29",63.53],["2026-07-30",65.52],["2026-07-31",68.34],["2026-08-03",70.15],["2026-08-04",66.16],["2026-08-05",63.17],["2026-08-06",65],["2026-08-07",64.91],["2026-08-10",64.51],["2026-08-11",67.14],["2026-08-12",68.21],["2026-08-13",69.76],["2026-08-14",71.72],["2026-08-17",73.14],["2026-08-18",72.15],["2026-08-19",69.67],["2026-08-20",69.61],["2026-08-21",70.89],["2026-08-24",70.31],["2026-08-25",71.71],["2026-08-26",73.26],["2026-08-27",70.52],["2026-08-28",71.04],["2026-08-31",71.7],["2026-09-01",69.88],["2026-09-02",68.59],["2026-09-03",68.42],["2026-09-04",68.1],["2026-09-07",65.78],["2026-09-08",69.3],["2026-09-09",69.03],["2026-09-10",66.33],["2026-09-11",66.57],["2026-09-14",64.1],["2026-09-15",64.57],["2026-09-16",66.55],["2026-09-17",72.25],["2026-09-18",66.85],["2026-09-21",65.69],["2026-09-22",64.31],["2026-09-23",64.69],["2026-09-24",60.65],["2026-09-25",60.39],["2026-09-28",61.88],["2026-09-29",59.13],["2026-09-30",59.15],["2026-10-01",55.77],["2026-10-02",55.36],["2026-10-05",55.01],["2026-10-06",53.86],["2026-10-07",52.32],["2026-10-08",53.03],["2026-10-09",55.13],["2026-10-12",55.63],["2026-10-13",59.45],["2026-10-14",62.65],["2026-10-15",60.38],["2026-10-16",62.54],["2026-10-19",63.97],["2026-10-20",62.24],["2026-10-21",67.91],["2026-10-22",62.13],["2026-10-23",61.64],["2026-10-26",67.26],["2026-10-27",68.38],["2026-10-28",67.85],["2026-10-29",73.25],["2026-10-30",72.26],["2026-11-02",66.07],["2026-11-03",63.7],["2026-11-04",64.38],["2026-11-05",60.28],["2026-11-06",54.19],["2026-11-09",61.11],["2026-11-10",60.51],["2026-11-11",63.46],["2026-11-12",64.83],["2026-11-13",66.8],["2026-11-16",63.67],["2026-11-17",61.64],["2026-11-18",53.91],["2026-11-19",57.6],["2026-11-20",48.83],["2026-11-23",51.53],["2026-11-24",50.21],["2026-11-25",48.2],["2026-11-26",51.09],["2026-11-27",56.88],["2026-11-30",58.75],["2026-12-01",64.13],["2026-12-02",67.42],["2026-12-03",68.64],["2026-12-04",69.55],["2026-12-07",71.82],["2026-12-08",72.48],["2026-12-09",75.09],["2026-12-10",71.75],["2026-12-11",61.83],["2026-12-14",51.71],["2026-12-15",56.24],["2026-12-16",55.33],["2026-12-17",59.23],["2026-12-18",65.66],["2026-12-21",67.05],["2026-12-22",71.02],["2026-12-23",70.64],["2026-12-28",71.3]]};
  const directions = {
    IMPROVING:['Improving','M1 14 7 8l3.3 3.3L18 3.6m-6 0h6v6','#6fe3b5'],
    STABLE:['Stable','M1 8.5H18m-5-5 5 5-5 5','#c6dbe3'],
    DETERIORATING:['Deteriorating','M1 3 7 9l3.3-3.3L18 13.4m-6 0h6v-6','#ffae97']
  };
  const day = new Intl.DateTimeFormat('nb-NO',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const month = new Intl.DateTimeFormat('nb-NO',{month:'short',timeZone:'UTC'});
  const number = new Intl.NumberFormat('nb-NO',{minimumFractionDigits:1,maximumFractionDigits:1});
  const pct = n => Number.isFinite(n) && n>=0 && n<=100;
  const valid = d => d && ['STRONG RISK ON','RISK ON','NEUTRAL','DEFENSIVE','RISK OFF'].includes(d.regime)
    && Object.hasOwn(directions,d.trend) && pct(d.signal) && pct(d.exposure)
    && Array.isArray(d.series) && d.series.length>1 && d.series.length<=370
    && d.series.at(-1)[0]===d.asOf && d.series.every(([date,v],i,a)=>
      /^\d{4}-\d\d-\d\d$/.test(date) && Number.isFinite(Date.parse(date)) && pct(v) && (!i||date>a[i-1][0]));
  const slider=$('timing-slider'), focus=$('timing-focus'), lines=$('timing-lines');
  const key='gogstad-market-v1';
  let current=saved, positions=[], heights=[], busy=false, checked=0;
  try {
    const cached=JSON.parse(localStorage.getItem(key));
    if(valid(cached) && cached.asOf>saved.asOf && Date.parse(cached.asOf)<=Date.now())current=cached;
  } catch {}
  function inspect(index,active=true){
    const [dateStr,score]=current.series[index];
    const stamp=date(dateStr,true);
    slider.value=String(index);
    slider.setAttribute('aria-valuetext',stamp+', '+number.format(score)+' av 100');
    focus.hidden=!active;
    focus.style.left=positions[index]*100+'%';
    focus.firstElementChild.style.top=heights[index]+'%';
    $('timing-day').textContent=active?stamp:'Markedstiming';
    $('timing-score').textContent=number.format(score);
  }
  function reset(){inspect(current.series.length-1,false)}
  function draw(d){
    const rows=d.series, first=Date.parse(rows[0][0]), end=Date.parse(d.asOf);
    const values=rows.map(r=>r[1]);
    const low=Math.max(0,Math.min(41,Math.floor(Math.min(...values)-4)));
    const high=Math.min(100,Math.max(87,Math.ceil(Math.max(...values)+3)));
    const y=v=>100*(high-v)/(high-low);
    positions=rows.map(r=>(Date.parse(r[0])-first)/(end-first));
    heights=values.map(y);
    const scale=$('timing-scale');
    scale.replaceChildren();
    let grid='';
    const marks=low===41 && high===87?[50,65,80]:[0.16,0.5,0.84].map(p=>Math.round((low+p*(high-low))/5)*5);
    marks.forEach((v,i)=>{
      const label=document.createElement('span');
      label.textContent=v;
      label.style.top=y(v)+'%';
      scale.append(label);
      const path='M0 '+y(v)+'H1000';
      if(i===1)$('timing-guide').setAttribute('d',path);
      else grid+=path;
    });
    $('timing-grid').setAttribute('d',grid);
    const curve=positions.map((p,i)=>(i?'L':'M')+(1000*p).toFixed(2)+' '+heights[i].toFixed(2)).join('');
    $('timing-curve').setAttribute('d',curve);
    $('timing-area').setAttribute('d',curve+'V100H0Z');
    $('timing-end').style.top=heights.at(-1)+'%';
    $('timing-months').replaceChildren(...[0,1,2,3,4].map(i=>{
      const stamp=new Date(first+(end-first)*i/4);
      const el=document.createElement('span');
      el.textContent=month.format(stamp)+(i===0||i===4?' '+String(stamp.getUTCFullYear()).slice(-2):'');
      return el;
    }));
    slider.max=String(rows.length-1);
    const [label,path,color]=directions[d.trend];
    $('market').style.setProperty('--accent',d.regime==='RISK OFF'||d.regime==='DEFENSIVE'?'#ffbb91':d.regime==='NEUTRAL'?'#cfdeea':'#6fe3b5');
    $('regime').textContent=d.regime;
    $('regime').classList.toggle('long',d.regime.length>8);
    $('trend').textContent=label;
    $('direction').style.color=color;
    $('direction-path').setAttribute('d',path);
    $('market-date').dateTime=d.asOf;
    $('market-date').textContent=day.format(end);
    $('allocation').textContent=d.exposure;
    $('allocation-arc').setAttribute('stroke-dasharray',d.exposure+' '+(100-d.exposure));
    $('allocation-arc').style.visibility=d.exposure?'visible':'hidden';
    const up=d.signal>d.exposure;
    $('pending').textContent=d.signal===d.exposure?'':(up?'↗ Foreløpig signal ':'↘ Foreløpig signal ')+d.signal+' %';
    $('pending').style.color=up?'#6fe3b5':'#ffb097';
    reset();
  }
  function status(message){
    $('market-warning').textContent=message;
    $('market-warning').hidden=!message;
    $('exposure-label').textContent=message?'Sist bekreftede aksjeandel':'Modellens aksjeandel';
    $('pending').hidden=!!message||current.exposure===current.signal;
  }
  function pointAt(e){
    const box=lines.getBoundingClientRect();
    const f=Math.min(1,Math.max(0,(e.clientX-box.left)/box.width));
    let i=positions.findIndex(p=>p>=f);
    if(i<0)i=positions.length-1;
    if(i>0&&f-positions[i-1]<positions[i]-f)i--;
    inspect(i);
  }
  slider.addEventListener('input',()=>inspect(slider.valueAsNumber));
  slider.addEventListener('pointermove',pointAt);
  slider.addEventListener('pointerdown',pointAt);
  slider.addEventListener('pointerleave',reset);
  slider.addEventListener('pointercancel',reset);
  slider.addEventListener('blur',reset);
  slider.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
  async function refresh(){
    if(busy||document.hidden||Date.now()-checked<60000)return;
    busy=true;
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(api,{signal:controller.signal,cache:'no-store',credentials:'omit'});
      if(!response.ok)throw Error();
      const d=await response.json();
      if(!valid(d)||d.asOf<current.asOf||Date.parse(d.asOf)>Date.now())throw Error();
      current=d;
      draw(current);
      status(d.stale?'Ny måling er ennå ikke klar. Viser siste bekreftede tall.':'');
      try{localStorage.setItem(key,JSON.stringify(d))}catch{}
      checked=Date.now();
    }catch{
      status('Kunne ikke oppdatere markedstallene. Viser siste lagrede måling.');
    }finally{busy=false;clearTimeout(timer)}
  }
  draw(current);
  status('Henter siste måling …');
  refresh();
  setInterval(refresh,15*60*1000);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('online',refresh);
})();