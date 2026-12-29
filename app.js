const FEED_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson';
const COLORS = ['#55d6c2','#6c9cf4','#f3c969','#fb806c','#9c8cff'];
const groups = [
  {label:'< 2.0',min:-Infinity,max:2},
  {label:'2.0 – 3.9',min:2,max:4},
  {label:'4.0 – 4.9',min:4,max:5},
  {label:'5.0 – 5.9',min:5,max:6},
  {label:'≥ 6.0',min:6,max:Infinity}
];
let allEvents = [];
let charts = {};
let activeMinimum = 0;
let topEvents = [];
const fmt = new Intl.NumberFormat('id-ID');
const shortDate = new Intl.DateTimeFormat('id-ID',{day:'2-digit',month:'short',timeZone:'UTC'});

function eventRows(geojson) {
  return (geojson.features || []).map((feature) => {
    const p=feature.properties||{}, c=feature.geometry?.coordinates||[];
    return {id:feature.id,mag:Number(p.mag),place:p.place||'Lokasi tidak tersedia',time:Number(p.time),depth:Number(c[2]),url:p.url||`https://earthquake.usgs.gov/earthquakes/eventpage/${feature.id}`};
  }).filter(e=>Number.isFinite(e.time)&&Number.isFinite(e.mag));
}
function filtered(){return allEvents.filter(e=>e.mag>=activeMinimum)}
function setupChartDefaults(){Chart.defaults.color='#8d9caf';Chart.defaults.font.family="'DM Sans', sans-serif";Chart.defaults.font.size=10;Chart.defaults.plugins.legend.display=false;Chart.defaults.plugins.tooltip.backgroundColor='#0d1726';Chart.defaults.plugins.tooltip.borderColor='#30425a';Chart.defaults.plugins.tooltip.borderWidth=1;Chart.defaults.plugins.tooltip.padding=10;Chart.defaults.plugins.tooltip.titleColor='#eef4f6';Chart.defaults.plugins.tooltip.bodyColor='#b9c6d3';Chart.defaults.animation.duration=850;}
function makeCharts(){
  setupChartDefaults();
  charts.daily=new Chart(document.getElementById('dailyChart'),{type:'line',data:{labels:[],datasets:[{data:[],borderColor:'#55d6c2',backgroundColor:(ctx)=>{const {chart}=ctx;const {ctx:c,chartArea}=chart;if(!chartArea)return 'rgba(85,214,194,.08)';const g=c.createLinearGradient(0,chartArea.top,0,chartArea.bottom);g.addColorStop(0,'rgba(85,214,194,.22)');g.addColorStop(1,'rgba(85,214,194,0)');return g},fill:true,tension:.37,pointRadius:2.5,pointHoverRadius:5,pointBackgroundColor:'#a2fff0',borderWidth:2}]},options:{maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{tooltip:{callbacks:{title:(items)=>items[0]?.label||'',label:(ctx)=>` ${fmt.format(ctx.raw)} gempa`}}},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:12,maxRotation:0}},y:{beginAtZero:true,grid:{color:'rgba(141,156,175,.1)'},ticks:{precision:0}}}}});
  charts.magnitude=new Chart(document.getElementById('magnitudeChart'),{type:'doughnut',data:{labels:groups.map(g=>g.label),datasets:[{data:groups.map(()=>0),backgroundColor:COLORS,borderColor:'#172438',borderWidth:4,hoverOffset:5}]},options:{maintainAspectRatio:false,cutout:'76%',plugins:{tooltip:{callbacks:{label:(ctx)=>` ${ctx.label}: ${fmt.format(ctx.raw)} gempa`}}}}});
  charts.largest=new Chart(document.getElementById('largestChart'),{type:'bar',data:{labels:[],datasets:[{data:[],backgroundColor:['#fb806c','#f3a66c','#f3c969','#6c9cf4','#55d6c2'],borderRadius:4,borderSkipped:false,barThickness:20}]},options:{indexAxis:'y',maintainAspectRatio:false,onClick:(_,elements)=>{if(elements.length){const e=topEvents[elements[0].index];if(e)window.open(e.url,'_blank','noopener,noreferrer')}},plugins:{tooltip:{callbacks:{label:(ctx)=>` Magnitudo ${ctx.raw.toFixed(1)}`}}},scales:{x:{beginAtZero:true,min:0,grid:{color:'rgba(141,156,175,.1)'},ticks:{stepSize:1}},y:{grid:{display:false},ticks:{color:'#c1cbd5',font:{size:9}}}}}});
}
function render(){
  const events=filtered();
  const mags=events.map(e=>e.mag), validMags=mags.filter(Number.isFinite);
  document.getElementById('totalEvents').textContent=fmt.format(events.length);
  document.getElementById('donutTotal').textContent=fmt.format(events.length);
  document.getElementById('maxMagnitude').textContent=validMags.length?`M ${Math.max(...validMags).toFixed(1)}`:'—';
  document.getElementById('largestPlace').textContent=events.length?events.reduce((a,b)=>a.mag>b.mag?a:b).place:'tidak ada kejadian';
  document.getElementById('avgMagnitude').textContent=validMags.length?(validMags.reduce((a,b)=>a+b,0)/validMags.length).toFixed(2):'—';
  document.getElementById('strongEvents').textContent=fmt.format(events.filter(e=>e.mag>=4).length);
  const counts=groups.map(g=>events.filter(e=>e.mag>=g.min&&e.mag<g.max).length);
  charts.magnitude.data.datasets[0].data=counts;charts.magnitude.update();
  document.getElementById('magnitudeLegend').innerHTML=groups.map((g,i)=>`<div class="legend-item"><span class="legend-swatch" style="background:${COLORS[i]}"></span>${g.label}<span class="legend-count">${fmt.format(counts[i])}</span></div>`).join('');
  const daily=new Map();
  for(const e of events){const d=new Date(e.time);const key=d.toISOString().slice(0,10);daily.set(key,(daily.get(key)||0)+1)}
  const keys=[...daily.keys()].sort();charts.daily.data.labels=keys.map(k=>shortDate.format(new Date(`${k}T00:00:00Z`)));charts.daily.data.datasets[0].data=keys.map(k=>daily.get(k));charts.daily.update();
  const top=events.slice().sort((a,b)=>b.mag-a.mag).slice(0,5).reverse();topEvents=top;
  charts.largest.data.labels=top.map(e=>e.place.length>32?`${e.place.slice(0,29)}…`:e.place);charts.largest.data.datasets[0].data=top.map(e=>e.mag);charts.largest.update();
  const peak=keys.reduce((best,k)=>daily.get(k)>daily.get(best)?k:best,keys[0]);
  document.getElementById('insightText').textContent=events.length?`Dalam periode ini, feed mencatat ${fmt.format(events.length)} kejadian dengan magnitudo ≥ ${activeMinimum.toFixed(1)}. Puncak frekuensi harian terjadi pada ${peak?shortDate.format(new Date(`${peak}T00:00:00Z`)):'—'} dengan ${fmt.format(peak?daily.get(peak):0)} kejadian. Angka jumlah kejadian mencerminkan laporan dalam feed dan dapat berubah saat USGS memperbarui katalog.`:'Tidak ada kejadian pada ambang magnitudo ini untuk data yang tersedia.';
}
async function load(){
  try{const response=await fetch(FEED_URL,{cache:'no-store'});if(!response.ok)throw new Error(`HTTP ${response.status}`);const data=await response.json();allEvents=eventRows(data);if(allEvents.length<10)throw new Error('Dataset berisi kurang dari 10 kejadian');makeCharts();render();const newest=Math.max(...allEvents.map(e=>e.time));document.getElementById('updatedAt').textContent=`· feed diakses ${new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(new Date())} UTC`;document.getElementById('feedStatus').textContent=`${fmt.format(allEvents.length)} kejadian dimuat`;}
  catch(error){console.error('Gagal memuat feed USGS:',error);document.getElementById('feedStatus').textContent='Feed tidak tersedia';document.getElementById('updatedAt').textContent='data belum tersedia';document.getElementById('errorBox').hidden=false;}
}
document.getElementById('magnitudeFilter').addEventListener('change',(event)=>{activeMinimum=Number(event.target.value);if(allEvents.length)render()});
load();
