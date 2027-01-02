"use strict";
// Domain-specific view functions; all shared app state is provided explicitly by the private app coordinator.
(function(root){
 function create(deps){
// Scroll only the plot, once per data context. Hidden charts wait until
// their scroll area has a real width; later redraws preserve the user's scroll.
const periodScrolls=new WeakMap();
function showFirstDataPeriod(bars,index,key){
 const scroll=bars.closest('.annual-forecast-chart-scroll');if(!scroll)return;
 const signature=key+':'+index,old=periodScrolls.get(scroll);
 if(old?.signature===signature)return;
 old?.observer?.disconnect();
 const state={signature,observer:null,applied:false};periodScrolls.set(scroll,state);
 if(index<0){scroll.scrollLeft=0;return;}
 const position=()=>{
  if(periodScrolls.get(scroll)!==state||state.applied||!scroll.clientWidth)return;
  const target=bars.children[index],max=scroll.scrollWidth-scroll.clientWidth;
  if(!target||max<=1)return;
  const left=target.getBoundingClientRect().left-scroll.getBoundingClientRect().left-scroll.clientLeft+scroll.scrollLeft;
  scroll.scrollLeft=Math.max(0,Math.min(max,left));
  state.applied=true;state.observer?.disconnect();
 };
 if(typeof ResizeObserver==='function'){state.observer=new ResizeObserver(position);state.observer.observe(scroll);}
 requestAnimationFrame(position);
}
function monthAxisScales(values){return GraceInsights.monthAxisScales(values);}

function renderMonthlyChart(chart,months,values,list){
 const previousScroll=chart.querySelector('.annual-graph-scroll')?.scrollLeft??0;chart.replaceChildren();const scales=monthAxisScales(values),{distanceStep,countStep,distanceMax,countMax}=scales;
 const legend=deps.el('div','month-legend');
 const barKey=deps.el('span','month-legend-item'),lineKey=deps.el('span','month-legend-item');
 barKey.append(deps.el('span','month-legend-bar'),deps.el('span','','Sømil (venstre akse)'));
 lineKey.append(deps.el('span','month-legend-line'),deps.el('span','','Antal sejladser (højre akse)'));legend.append(barKey,lineKey);
 const grid=deps.el('div','month-chart-grid'),left=deps.el('div','month-axis month-axis-distance'),right=deps.el('div','month-axis month-axis-count'),plot=deps.el('div','month-plot'),labels=deps.el('div','month-labels'),numbers=deps.el('div','month-values');
 for(let i=0;i<=4;i++){
  const position=(i*25)+'%';
  for(const [axis,value] of [[left,i*distanceStep],[right,i*countStep]]){
   const tick=deps.el('span','month-tick',deps.fmt(value,0));tick.style.bottom=position;axis.append(tick);
  }
  const rule=deps.el('div','month-gridline');rule.style.bottom=position;plot.append(rule);
 }
 const cells=deps.el('div','month-plot-cells'),dots=deps.el('div','month-plot-dots');
 for(let i=0;i<months.length;i++){
  const m=values[i],cell=deps.el('button','month-plot-cell'),mark=deps.el('div','month-dot-cell');
  const tip=months[i]+': '+(m.distanceCount?deps.unit(m.distance,'sm',1):'Ingen registreret distance')+' · '+deps.sejladsCount(m.count);
  cell.title=mark.title=tip;cell.type='button';cell.dataset.activityMonth=i;cell.setAttribute('aria-label',tip);cell.setAttribute('aria-pressed',String(i===deps.annualActivityMonth));cell.onclick=()=>deps.selectAnnualActivityMonth(deps.annualActivityMonth===i?null:i,list);deps.annualChartPreview(cell,chart,months[i],[tip],list.filter(t=>Number(t.depart.slice(5,7))===i+1),t=>Number.isFinite(t.distance)?deps.unit(t.distance,'sm',1):'',plot);
  const number=deps.el('span','month-bar-value',m.count===0?'':m.distanceCount?deps.fmt(m.distance,0):'–');number.title=tip;numbers.append(number);
  if(m.distanceCount){const bar=deps.el('div','month-distance-bar');bar.style.height=(m.distance/distanceMax*100)+'%';cell.append(bar);}
  if(m.count>0){const dot=deps.el('span','month-count-dot');dot.style.bottom=(m.count/countMax*100)+'%';dot.title=tip;mark.append(dot);}
  cells.append(cell);dots.append(mark);labels.append(deps.el('span','month-label',months[i]));
 }
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class','month-count-line');svg.setAttribute('viewBox','0 0 1200 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 let segment=[];
 const flushSegment=()=>{if(segment.length>1){
  const line=document.createElementNS('http://www.w3.org/2000/svg','polyline');
  line.setAttribute('points',segment.join(' '));line.setAttribute('fill','none');line.setAttribute('stroke','currentColor');line.setAttribute('stroke-width','2.3');line.setAttribute('stroke-linejoin','round');line.setAttribute('stroke-linecap','round');line.setAttribute('vector-effect','non-scaling-stroke');svg.append(line);
 }segment=[];};
 for(let i=0;i<values.length;i++){const m=values[i];if(m.count>0)segment.push(((i+.5)*1200/months.length)+','+(100-m.count/countMax*100));else flushSegment();}
 flushSegment();
 plot.append(cells,svg,dots);
 const distanceTitle=deps.el('span','month-axis-title month-title-distance','Sømil'),countTitle=deps.el('span','month-axis-title month-title-count','Antal');distanceTitle.dataset.en='Nautical miles';countTitle.dataset.en='Count';grid.append(distanceTitle,countTitle,numbers,left,plot,right,labels);
 const scroll=deps.el('div','annual-graph-scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','Månedsdiagram');scroll.append(grid);
 const reset=deps.el('button','button compact annual-month-reset','Vis alle måneder');reset.type='button';reset.hidden=deps.annualActivityMonth===null;reset.onclick=()=>{const selected=chart.querySelector('[aria-pressed=true]');deps.selectAnnualActivityMonth(null,list);selected?.focus({preventScroll:true});};
 chart.append(scroll,legend,reset);scroll.scrollLeft=previousScroll;
 chart.setAttribute('aria-label',months.map((m,i)=>m+': '+(values[i].distanceCount?deps.unit(values[i].distance,'sm',1):'ingen registreret distance')+', '+deps.sejladsCount(values[i].count)).join('. '));
}

function mostUsedDeparture(list){
 const places=new Map(),registered=new Map();
 for(const trip of list){
  if(!trip.from)continue;
  const raw=GracePorts.norm(trip.from);
  if(!raw)continue;
  if(!registered.has(raw))registered.set(raw,GracePorts.resolve(trip.from));
  const place=registered.get(raw),key=place?'id:'+place.id:'name:'+raw;
  const group=places.get(key)??{name:place?.label??trip.from,count:0,latest:'',position:null,positionAt:''};
  group.count++;if(trip.depart>group.latest)group.latest=trip.depart;
  if(Number.isFinite(trip.harbourPosition?.lat)&&Number.isFinite(trip.harbourPosition?.lon)&&trip.depart>=group.positionAt){
   group.position=trip.harbourPosition;group.positionAt=trip.depart;
  }
  places.set(key,group);
 }
 return [...places.values()].sort((a,b)=>b.count-a.count||b.latest.localeCompare(a.latest)||a.name.localeCompare(b.name,'da-DK'))[0]??null;
}

function annualProjection(origin,width,height,distance){
 const lat0=origin.lat*deps.toRadians,sin0=Math.sin(lat0),cos0=Math.cos(lat0),scale=Math.min(width,height)*.4/Math.max(5,distance);
 return (lon,lat)=>{
  const phi=lat*deps.toRadians,dLambda=(lon-origin.lon)*deps.toRadians;
  const sin=Math.sin(phi),cos=Math.cos(phi);
  const x=cos*Math.sin(dLambda),y=cos0*sin-sin0*cos*Math.cos(dLambda);
  const chord=Math.hypot(x,y),dot=sin0*sin+cos0*cos*Math.cos(dLambda);
  const k=chord<1e-12?0:Math.atan2(chord,dot)*deps.nauticalEarthRadius*scale/chord;
  return [width/2+x*k,height/2-y*k];
 };
}

function queueAnnualRange(){
 if(deps.view==='stats'&&deps.annualRangeInput&&!deps.annualResizeFrame)deps.annualResizeFrame=requestAnimationFrame(()=>{
  deps.annualResizeFrame=0;if(deps.view==='stats')renderAnnualRange(...deps.annualRangeInput);
 });
}

function annualRangeTrips(list){
 let distance=0;
 return GraceLog.chronological(list).filter(trip=>Number.isFinite(trip.distance)&&trip.distance>0).map((trip,index)=>{
  const start=distance;
  distance+=trip.distance;
  return {trip,start,end:distance,number:index+1,color:deps.annualRangeColors[index%deps.annualRangeColors.length]};
 });
}

function renderAnnualRangePopup(hit,segment){
 const popup=deps.$('annual-range-popup');
 popup.hidden=!segment;
 if(!segment)return;
 const {trip,start,end,number,color}=segment;
 deps.$('annual-range-popup-title').textContent='Sejlads '+number+' · '+deps.tripDateWithCrew(trip);
 deps.$('annual-range-popup-route').textContent=deps.routeText(trip);
 deps.$('annual-range-popup-distance').textContent=deps.unit(trip.distance,'sm',2)+' sejlet';
 deps.$('annual-range-popup-span').textContent='På radiuslinjen: '+deps.fmt(start,2)+'–'+deps.unit(end,'sm',2);
 deps.$('annual-range-previous').disabled=number===1;
 deps.$('annual-range-next').disabled=number===hit.segments.length;
 popup.style.setProperty('--segment-color',color);
 const along=Math.min((start+end)/2*hit.scale,hit.line);
 const x=hit.cx+along*hit.dx,y=hit.cy+along*hit.dy;
 popup.style.left=Math.max(8,Math.min(x-16,hit.width-popup.offsetWidth-8))+'px';
 popup.style.top=Math.max(8,Math.min(y-popup.offsetHeight-16,hit.height-popup.offsetHeight-8))+'px';
}

function selectAnnualRangeTrip(id,toggle=false){
 deps.annualRangeSelected=toggle&&deps.annualRangeSelected===id?null:id;
 if(deps.annualRangeInput)renderAnnualRange(...deps.annualRangeInput);
}

function stepAnnualRangeTrip(step){
 const segments=deps.annualRangeHit?.segments;
 if(!segments?.length)return;
 const current=segments.findIndex(({trip})=>trip.id===deps.annualRangeSelected);
 const index=current<0?(step>0?0:segments.length-1):Math.max(0,Math.min(current+step,segments.length-1));
 selectAnnualRangeTrip(segments[index].trip.id);
}

function renderAnnualRange(list,totals){
 if(deps.view!=='stats')return;
 deps.annualRangeInput=[list,totals];
 const year=deps.$('stats-year').value;
 deps.$('annual-range-title').textContent=year==='all'?'Samlet distance i fugleflugtslinje':'Årets distance i fugleflugtslinje';
 if(year!==deps.annualRangeYear){deps.annualRangeYear=year;deps.annualRangeZoom=1;deps.annualRangeSelected=null;deps.annualRangeCrew='';}
 const crewSelect=deps.$('annual-range-crew'),crewOptions=new Map();
 for(const trip of list)if(trip.arrive)for(const name of deps.crewTokens(trip.crew||''))if(!crewOptions.has(GraceLog.nameKey(name)))crewOptions.set(GraceLog.nameKey(name),name);
 if(deps.annualRangeCrew&&!crewOptions.has(deps.annualRangeCrew)){deps.annualRangeCrew='';deps.annualRangeZoom=1;deps.annualRangeSelected=null;}
 crewSelect.replaceChildren(new Option('Alle besætningsmedlemmer',''),...[...crewOptions].sort((a,b)=>a[1].localeCompare(b[1],'da-DK')).map(([key,name])=>new Option(name,key)));
 crewSelect.value=deps.annualRangeCrew;
 if(deps.annualRangeCrew){list=list.filter(t=>t.arrive&&deps.crewTokens(t.crew||'').some(n=>GraceLog.nameKey(n)===deps.annualRangeCrew));totals=GraceLog.aggregate(list);}
 deps.annualRangeHit=null;
 const canvas=deps.$('annual-range-map'),summary=deps.$('annual-range-summary'),note=deps.$('annual-range-note');
 const harbour=mostUsedDeparture(list);
 const pos=harbour&&(harbour.position??deps.knownPosition(harbour.name));
 const mapAvailable=!!(pos&&totals.distanceCount);
 canvas.hidden=note.hidden=deps.$('annual-range-tools').hidden=!mapAvailable;
 const segments=mapAvailable?annualRangeTrips(list):[];
 const selectedSegment=segments.find(({trip})=>trip.id===deps.annualRangeSelected);
 if(!selectedSegment){deps.annualRangeSelected=null;renderAnnualRangePopup(null,null);}
 canvas.tabIndex=segments.length?0:-1;
 canvas.classList.toggle('is-segmented',segments.length>0);
 if(!totals.distanceCount){summary.textContent='Ingen registreret distance i det valgte tidsrum.';return;}
 if(!mapAvailable){summary.textContent=(harbour?.name??'Afgangshavnen')+' mangler en position til kortet.';return;}
 const distance=segments.at(-1)?.end??0,radius=Math.min(Math.PI*deps.nauticalEarthRadius,distance);
 const title=deps.fmt(distance,2)+' sm fra '+deps.routeDisplayName(harbour.name)+' · mest anvendte afgangshavn ('+deps.sejladsCount(harbour.count)+')';
 summary.replaceChildren(document.createTextNode(title),deps.el('span','annual-range-extra',' · ≈ '+deps.fmt(distance*1.852,0)+' km'));if(Number.isFinite(totals.speed))summary.append(deps.el('span','annual-range-average',deps.term('boatAverage')+' '+deps.unit(totals.speed,'kn',2)+' · '+deps.unit(totals.speed*1.852,'km/t',1)));
 canvas.setAttribute('aria-label','Sejlads på radiuslinjen. '+summary.textContent);
 canvas.setAttribute('aria-valuemax',String(segments.length));
 canvas.setAttribute('aria-valuenow',String(selectedSegment?.number??0));
 canvas.setAttribute('aria-valuetext',selectedSegment
  ?'Sejlads '+selectedSegment.number+' af '+segments.length+' · '+deps.routeText(selectedSegment.trip)+' · '+deps.unit(selectedSegment.trip.distance,'sm',2)
  :'Vælg en sejlads med piletasterne.');
 const ctx=canvas.getContext('2d');if(!ctx)return;
 deps.annualRangeMaxZoom=Math.min(8,Math.max(15,radius)/5);
 deps.annualRangeZoom=Math.min(deps.annualRangeZoom,deps.annualRangeMaxZoom);
 note.textContent='Tryk på et stykke af radiuslinjen for at se sejladsen. Du kan også vælge med piletasterne, når kortet har fokus. Cirklen viser den samlede distance for det valgte tidsrum som afstand i fugleflugtslinje. Kystlinje: Natural Earth.'+
  (deps.annualRangeZoom>1?' Du ser et udsnit omkring afgangshavnen.':deps.annualRangeZoom<1?' Kortet viser et større område omkring cirklen.':'')+
  (radius<distance?' Den registrerede distance er større end afstanden til Jordens modsatte side.':'');
 const w=canvas.clientWidth||1000,h=deps.annualRangeDialog.open?Math.max(1,canvas.clientHeight):Math.max(300,Math.round(w*.53));
 const cx=w/2,cy=h/2,density=Math.min(window.devicePixelRatio||1,2);
 canvas.width=Math.round(w*density);canvas.height=Math.round(h*density);
 ctx.setTransform(density,0,0,density,0,0);
 const extent=Math.max(5,Math.max(15,radius)/deps.annualRangeZoom);
 const scale=Math.min(w,h)*.4/extent;
 const project=annualProjection(pos,w,h,extent),pixels=radius*scale;
 const halfLat=extent*h/Math.min(w,h)/44,halfLon=halfLat*w/h/Math.cos(pos.lat*deps.toRadians);
 const local=pos.lat-halfLat>=53&&pos.lat+halfLat<=58.4&&pos.lon-halfLon>=6.7&&pos.lon+halfLon<=17.1;
 const regional=pos.lat-halfLat>=44&&pos.lat+halfLat<=68&&pos.lon-halfLon>=-14&&pos.lon+halfLon<=38;
 deps.$('annual-range-reset').disabled=deps.annualRangeZoom===1;
 deps.$('annual-range-out').disabled=deps.annualRangeZoom===deps.annualRangeMinZoom;
 deps.$('annual-range-in').disabled=deps.annualRangeZoom===deps.annualRangeMaxZoom;
 const land=local?DenmarkLand:regional?AnnualNorthEuropeLand:AnnualWorldLand;
 ctx.fillStyle='#dceef2';ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#f7f5ea';ctx.strokeStyle='#8fa5a1';ctx.lineWidth=.85;
 for(const polygon of land){
  ctx.beginPath();
  for(const ring of polygon){
   for(const [i,[lon,lat]] of ring.entries()){
    const [x,y]=project(lon,lat);
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   ctx.closePath();
  }
  ctx.fill('evenodd');ctx.stroke();
 }
 if(radius>0){
  ctx.beginPath();ctx.arc(cx,cy,pixels,0,Math.PI*2);ctx.fillStyle='#1b809b15';ctx.fill();
  ctx.strokeStyle='#176780';ctx.lineWidth=2;ctx.stroke();
 }
 const cities=[
  ['København',12.57,55.68],['Aarhus',10.21,56.15],['Odense',10.40,55.40],['Aalborg',9.92,57.05],
  ['Malmö',13.00,55.61],['Göteborg',11.97,57.70],['Kiel',10.14,54.32],['Lübeck',10.69,53.87],['Rostock',12.14,54.10],
  ['Oslo',10.75,59.91],['Stockholm',18.07,59.33],['Hamburg',9.99,53.55],['London',-.13,51.51],['Amsterdam',4.90,52.37],
  ['Roskilde',12.08,55.64],['Helsingør',12.61,56.03],['Køge',12.19,55.46],['Næstved',11.76,55.23],
  ['Kalundborg',11.08,55.68],['Korsør',11.14,55.33],['Nyborg',10.79,55.31],['Svendborg',10.61,55.06],
  ['Fredericia',9.75,55.57],['Vejle',9.54,55.71],['Ebeltoft',10.68,56.20],['Grenaa',10.88,56.41],
  ['Skagen',10.59,57.72],['Rønne',14.70,55.10],['Nykøbing F.',11.87,54.77],['Nakskov',11.14,54.83],
  ['Ystad',13.82,55.43],['Halmstad',12.86,56.67],['Trelleborg',13.16,55.38],['Karlskrona',15.59,56.16],['Flensborg',9.43,54.79]
 ];
 const harbourLabels=extent<=180?GracePorts.records.filter(place=>!place.deleted&&Number.isFinite(place.lon)&&Number.isFinite(place.lat))
  .map(place=>[place.name,place.lon,place.lat]):[];
 const occupied=[{x:cx-12,y:cy-13,width:Math.min(w-cx,130),height:36},{x:8,y:5,width:32,height:24}];
 if(radius>0){
  const angle=Math.PI/5,dx=Math.cos(angle),dy=Math.sin(angle);
  const line=Math.min(pixels,(w-cx-8)/dx,(h-cy-8)/dy);
  deps.annualRangeHit={width:w,height:h,cx,cy,dx,dy,line,scale,segments,badges:[]};
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+line*dx,cy+line*dy);
  ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.stroke();
  const drawnSegments=[];
  for(const segment of segments){
   const start=segment.start*scale,end=Math.min(line,segment.end*scale);
   if(start>=line)break;
   const selected=segment.trip.id===deps.annualRangeSelected;
   ctx.beginPath();ctx.moveTo(cx+start*dx,cy+start*dy);ctx.lineTo(cx+end*dx,cy+end*dy);
   ctx.strokeStyle=segment.color;ctx.lineWidth=selected?9:5;ctx.stroke();
   drawnSegments.push({...segment,start,end,selected});
  }
  ctx.font='700 11px system-ui';ctx.textAlign='center';
  for(const {trip,start,end,number,color,selected} of drawnSegments){
   if(end-start>=6&&end<line-1){
    const x=cx+end*dx,y=cy+end*dy;
    ctx.beginPath();ctx.moveTo(x-4*dy,y+4*dx);ctx.lineTo(x+4*dy,y-4*dx);
    ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();
   }
   if(end-start<(selected?12:29))continue;
   const middle=(start+end)/2,x=cx+middle*dx+12*dy,y=cy+middle*dy-12*dx;
   ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';ctx.fillText(String(number),x,y+4);
   deps.annualRangeHit.badges.push({id:trip.id,x,y});
   occupied.push({x:x-10,y:y-10,width:20,height:20});
  }
  if(pixels<=line){
   const tipX=cx+pixels*dx,tipY=cy+pixels*dy;
   ctx.font='600 12px system-ui';ctx.textAlign='left';
   const label=deps.fmt(radius,2)+' sm',km='≈ '+deps.fmt(radius*1.852,0)+' km';
   ctx.font='600 12px system-ui';const width=Math.max(ctx.measureText(label).width,ctx.measureText(km).width)+14;
   const x=Math.min(w-width-6,tipX+8),y=Math.min(h-40,tipY+9);
   ctx.beginPath();ctx.arc(tipX,tipY,3,0,Math.PI*2);ctx.fillStyle='#176780';ctx.fill();
   ctx.fillStyle='#fffffff2';ctx.fillRect(x,y,width,34);
   ctx.fillStyle='#123e50';ctx.fillText(label,x+7,y+14);ctx.font='10px system-ui';ctx.fillText(km,x+7,y+27);
   occupied.push({x,y,width,height:37});
  }
 }
 ctx.font='12px system-ui';ctx.textAlign='left';ctx.lineWidth=2.6;ctx.strokeStyle='#ffffffbd';ctx.fillStyle='#183f50';
 for(const [name,lon,lat] of [...cities,...harbourLabels]){
  const [x,y]=project(lon,lat),width=ctx.measureText(name).width+11,top=y-16;
  if(x<8||x+width>w-4||top<4||y>h-14||occupied.some(label=>x<label.x+label.width&&x+width>label.x&&top<label.y+label.height&&y>label.y))continue;
  occupied.push({x,y:top,width,height:17});ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill();
  ctx.strokeText(name,x+5,y-4);ctx.fillText(name,x+5,y-4);
 }
 ctx.beginPath();ctx.arc(cx,cy,6,0,Math.PI*2);ctx.fillStyle='#0a3547';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
 ctx.fillStyle='#0a3547';ctx.font='600 13px system-ui';ctx.strokeText(deps.routeDisplayName(harbour.name),cx+10,cy+4,w-cx-14);ctx.fillText(deps.routeDisplayName(harbour.name),cx+10,cy+4,w-cx-14);
 ctx.fillText('N ↑',12,20);
 const span=Math.max(.5,[5000,2000,1000,500,200,100,50,20,10,5,2,1,.5].find(sm=>sm*scale<=w*.21)??.5);
 ctx.fillStyle='#ffffffed';ctx.fillRect(8,h-31,span*scale+18,24);
 ctx.fillStyle='#154c60';ctx.fillRect(13,h-13,span*scale,3);ctx.font='11px system-ui';ctx.fillText(deps.fmt(span,1)+' sm',13,h-16);
 renderAnnualRangePopup(deps.annualRangeHit,selectedSegment);


}

function summarizeAnnualForecast(rows){
 const count=rows.reduce((total,row)=>total+row.count,0);
 const largest=rows.filter(row=>Number.isFinite(row.maxError)).reduce((best,row)=>!best||Math.abs(row.maxError)>Math.abs(best.maxError)+1e-9||Math.abs(Math.abs(row.maxError)-Math.abs(best.maxError))<1e-9&&row.maxAt<best.maxAt?row:best,null);
 return {count,mean:count?rows.reduce((total,row)=>total+row.mean*row.count,0)/count:null,bias:count?rows.reduce((total,row)=>total+row.bias*row.count,0)/count:null,maxError:largest?.maxError??null,maxAt:largest?.maxAt??null};
}

function renderWindSpeedPairs(list){
 const host=deps.$('speed-wind-content'),rows=GraceInsights.timedWindSpeedPairs(list,GraceLog.measurementRecords);
 host.replaceChildren();deps.$('speed-wind-insight').hidden=!rows.length;
 if(!rows.length)return;
 const maxX=Math.max(5,Math.ceil(rows.reduce((m,r)=>Math.max(m,r.wind),0)/5)*5),maxY=Math.max(5,Math.ceil(rows.reduce((m,r)=>Math.max(m,r.speed),0)/2)*2);
 const chart=deps.el('div','wind-speed-chart'),plot=deps.el('div','wind-speed-plot');
 for(let i=0;i<=4;i++){const tick=deps.el('span','wind-speed-y',deps.fmt(maxY*i/4,1));tick.style.bottom=(25*i)+'%';plot.append(tick);const line=deps.el('span','wind-speed-grid');line.style.bottom=(25*i)+'%';plot.append(line);}
 for(let i=0;i<=4;i++){const tick=deps.el('span','wind-speed-x',deps.fmt(maxX*i/4,1));tick.style.left=(25*i)+'%';plot.append(tick);}
 const info=deps.el('p','small',rows.length+' samtidige målinger. Vælg et punkt for tidspunkt og værdier.');info.setAttribute('role','status');
 for(const r of rows){
  const label=deps.dtformat(r.at)+' · '+deps.fmt(r.wind,2)+' m/s · '+deps.fmt(r.speed,2)+' kn'+(r.direction?' · vind fra '+r.direction:'');
  const point=deps.el('button','wind-speed-point');point.type='button';point.title=label;point.setAttribute('aria-label',label);
  point.style.left=(100*r.wind/maxX)+'%';point.style.bottom=(100*r.speed/maxY)+'%';point.addEventListener('click',()=>info.textContent=label);plot.append(point);
 }
 chart.append(deps.el('p','small','Bådfart (kn)'),plot,deps.el('p','small wind-speed-axis',GraceLog.windLabels.ownWind+' (m/s)'));host.append(chart,info);
}

function annualForecastQuality(list){
 const accuracy=list.filter(trip=>trip.arrive).map(trip=>({trip,accuracy:deps.forecastAccuracy(trip)}));
 return Object.fromEntries(['gust','wind'].map(metric=>{
  const trips=accuracy.map(row=>({trip:row.trip,...row.accuracy[metric]})).filter(row=>row.count);
  trips.sort((a,b)=>b.mean-a.mean||b.count-a.count||b.trip.depart.localeCompare(a.trip.depart));
  return [metric,{...summarizeAnnualForecast(trips),trips}];
 }));
}

function annualForecastPeriods(list,quality,year){
 const ids=year?Array.from({length:12},(_,i)=>String(i+1).padStart(2,'0')):[...new Set(list.map(trip=>trip.depart.slice(0,4)))].sort();
 const periodOf=trip=>year?trip.depart.slice(5,7):trip.depart.slice(0,4);
 return ids.map(id=>({
  id,caption:year?deps.seasonMonths[Number(id)-1].slice(0,3):id,label:year?deps.seasonMonths[Number(id)-1]+' '+year:id,
  gust:summarizeAnnualForecast(quality.gust.trips.filter(row=>periodOf(row.trip)===id)),
  wind:summarizeAnnualForecast(quality.wind.trips.filter(row=>periodOf(row.trip)===id))
 }));
}

function annualForecastTripHours(trip){
 return GraceLog.comparableForecast(trip).rows.map(r=>{
  const measure=(predicted,actual)=>Number.isFinite(r[predicted])&&Number.isFinite(r[actual])?{mean:Math.abs(r[predicted]-r[actual]),bias:r[predicted]-r[actual],maxError:r[predicted]-r[actual],count:1,predicted:r[predicted],actual:r[actual]}:{mean:null,bias:null,count:0};
  return {id:String(r.at),caption:deps.windBarClock(r.at),label:deps.windTimeRange(r.at-3600000,r.at),gust:measure('gust','measuredGust'),wind:measure('wind','measuredWind')};
 });
}

function annualForecastPeriodTrips(quality,year,periodId){
 const byId=new Map();
 for(const key of ['gust','wind'])for(const row of quality[key].trips){
  const id=year?row.trip.depart.slice(5,7):row.trip.depart.slice(0,4);
  if(id!==periodId)continue;
  const item=byId.get(row.trip.id)??{id:row.trip.id,trip:row.trip,gust:{count:0,mean:null,bias:null},wind:{count:0,mean:null,bias:null}};
  item[key]=row;byId.set(item.id,item);
 }
 return [...byId.values()].sort((a,b)=>a.trip.depart.localeCompare(b.trip.depart)).map(p=>({...p,caption:p.trip.depart.slice(8,10)+'.'+p.trip.depart.slice(5,7)+'.',label:deps.tripDateWithCrew(p.trip)+' · '+deps.routeText(p.trip)}));
}

function annualForecastModeValues(period,mode){
 const field=mode==='max-signed'?'maxError':mode==='signed'?'bias':'mean';
 if(mode==='gust-values'||mode==='wind-values'){
  const metric=period[mode==='gust-values'?'gust':'wind'];
  return metric.count?[metric.actual,metric.predicted]:[null,null];
 }
 return [period.gust,period.wind].map(m=>m.count&&Number.isFinite(m[field])?m[field]:null);
}

function annualForecastReferencePositions(values,min,max){
 const positions=values.map((value,i)=>({i,position:(value-min)/(max-min)*100})).filter(p=>Number.isFinite(p.position)).sort((a,b)=>a.position-b.position);
 for(const p of positions)p.label=Math.max(7,Math.min(93,p.position));
 if(positions.length===2&&positions[1].label-positions[0].label<17){
  const lower=Math.max(7,Math.min(76,(positions[0].label+positions[1].label-17)/2));
  positions[0].label=lower;positions[1].label=lower+17;
 }
 return positions.sort((a,b)=>a.i-b.i);
}

function renderAnnualForecastChart(list,quality,year,trip=null,periodId='',clearSelection=false){
 const chart=deps.$('annual-forecast-chart'),bars=deps.$('annual-forecast-chart-bars'),detail=deps.$('annual-forecast-chart-detail'),actions=deps.$('annual-forecast-chart-actions'),drill=deps.$('annual-forecast-drill');
 chart.hidden=!quality.gust.count&&!quality.wind.count;
 if(chart.hidden){deps.renderPeriodWindMetrics(deps.$('annual-wind-metrics'),list,quality,year);bars.replaceChildren();detail.textContent='';chart.dataset.tripId='';chart.dataset.periodId='';actions.hidden=true;drill.hidden=true;renderAnnualForecastRankings(list,quality,year);return;}
 const overview=annualForecastPeriods(list,quality,year),parent=overview.find(p=>p.id===periodId&&(p.gust.count||p.wind.count));
 const byPeriod=!!parent&&!trip;
 periodId=parent?.id??'';
 let errorMode=chart.dataset.errorMode??'absolute';
 if(!trip&&errorMode.endsWith('-values'))errorMode='absolute';
 if(!['absolute','signed','max-signed','gust-values','wind-values'].includes(errorMode))errorMode='absolute';
 const maxSigned=errorMode==='max-signed',signed=errorMode==='signed'||maxSigned,values=errorMode.endsWith('-values');
 chart.dataset.errorMode=errorMode;chart.dataset.tripId=trip?.id??'';chart.dataset.periodId=periodId;chart.dataset.forecastYear=year;
 if(!trip)delete chart.dataset.contextMetric;
 if(!values)chart.dataset.rankingErrorMode=errorMode;
 renderAnnualForecastRankings(list,quality,year);
 chart.toggleAttribute('data-drilldown',!!trip||byPeriod);
 chart.toggleAttribute('data-mode-signed',signed);
 chart.toggleAttribute('data-mode-values',values);
 actions.hidden=!trip&&!byPeriod;
 const analysis=deps.$('annual-forecast-analysis');analysis.hidden=!trip;
 const back=deps.$('annual-forecast-back');
 back.textContent=trip&&parent?'Tilbage til '+parent.label:'Tilbage til periodeoversigt';
 back.onclick=()=>{renderAnnualForecastChart(list,quality,year,null,trip&&parent?periodId:'');updateAnnualForecastSelection();};
 analysis.onclick=()=>{if(trip){deps.showAnalysis(trip,{context:true});}};
 for(const button of chart.querySelectorAll('[data-error-mode]')){
  button.hidden=!trip&&button.dataset.errorMode.endsWith('-values');
  if(button.dataset.errorMode==='max-signed')button.textContent=deps.term('maxDeviation')+' med fortegn';
  button.setAttribute('aria-pressed',String(button.dataset.errorMode===errorMode));
  button.onclick=()=>{chart.dataset.errorMode=button.dataset.errorMode;renderAnnualForecastChart(list,quality,year,trip,periodId);};
 }
 const metricType=values?(errorMode==='gust-values'?deps.term('gust'):deps.term('mean')):deps.term('deviation');
 const suffix=maxSigned?' · '+deps.term('maxDeviation')+' med fortegn':signed?' · '+deps.term('bias'):values?' · måling og prognose':' · '+deps.term('mae');
 deps.$('annual-forecast-chart-title').textContent=trip?metricType+' pr. time · '+deps.tripDateWithCrew(trip)+' · '+deps.routeText(trip):byPeriod?deps.term('deviation')+' pr. sejlads · '+parent.label+suffix:year?deps.term('deviation')+' pr. måned i '+year+suffix:deps.term('deviation')+' pr. år'+suffix;
 const interaction=trip?'Vælg en time for at se de bagvedliggende værdier.':byPeriod?'Vælg en sejlads i grafen, og vis fejlene time for time.':'Vælg en periode i grafen for at filtrere KPI-kortene og se dens sejladser. Tryk igen for at vise hele året eller perioden.';
 const explanation=values?'Søjlerne sammenligner målt og forventet vind i hver hel klokketime.':maxSigned?'Søjlerne viser den største forskel mellem vejrudsigt og måling i én hel klokketime i hver periode. Plus betyder, at prognosen var for høj. Minus betyder, at den var for lav. De stiplede linjer viser den største forskel i hele grafens tidsrum.':signed?'Søjlerne viser i gennemsnit, hvor meget DMI-vejrudsigten lå over (+) eller under (−) DMI-målingen. For høje og for lave prognoser kan udligne hinanden. De stiplede linjer viser gennemsnittet for hele grafens tidsrum.':'Søjlerne viser, hvor meget DMI-vejrudsigten i gennemsnit afveg fra DMI-målingen for vindstød og middelvind, uanset om prognosen var for høj eller lav. De stiplede linjer viser gennemsnittet for hele grafens tidsrum.';
 const periods=trip?annualForecastTripHours(trip):byPeriod?annualForecastPeriodTrips(quality,year,periodId):overview;
 const averages=trip?deps.forecastAccuracy(trip):byPeriod?parent:quality,field=maxSigned?'maxError':signed?'bias':'mean';
 const refMetrics=[averages.gust,averages.wind];
 const refs=values?[]:refMetrics.map(m=>m.count&&Number.isFinite(m[field])?m[field]:null);
 const barValues=periods.flatMap(p=>annualForecastModeValues(p,errorMode)).filter(Number.isFinite);
 const scaleMax=Math.max(1,Math.ceil(Math.max(0,...barValues.map(Math.abs),...refs.filter(Number.isFinite).map(Math.abs))));
 const min=signed?-scaleMax:0,max=scaleMax,range=max-min;
 const reference=deps.$('annual-forecast-reference'),legend=deps.$('annual-forecast-chart-legend');
 reference.replaceChildren();legend.replaceChildren();
 const signedUnit=v=>Number.isFinite(v)?(Math.abs(v)<.05?'0,0 m/s':(v>0?'+':'')+deps.unit1(v,'m/s')):'–';
 const numberText=v=>signed?signedUnit(v):deps.unit1(v,'m/s');
 const names=[deps.term('gust'),deps.term('mean')],colors=[deps.termColor('gust'),deps.termColor('mean')];
 if(values){
  legend.append(deps.el('span','',deps.term('measured')),deps.el('span','',deps.term('forecast')));
 }else{
  refMetrics.forEach((metric,i)=>{const label=deps.el('span','',names[i]+' · '+(metric.count?(maxSigned?'maks. ':'gns. ')+numberText(metric[field]):'ingen sammenlignelige timer'));label.dataset.metric=i===0?'gust':'wind';legend.append(label);});
  for(const p of annualForecastReferencePositions(refs.map(v=>v??NaN),min,max)){
   const line=deps.el('div','forecast-ref-line'),label=deps.el('span','forecast-ref-label',(maxSigned?'Maks. ':'Gns. ')+numberText(refs[p.i]));
   line.style.setProperty('--annual-error',p.position+'%');label.style.setProperty('--label-position',p.label+'%');
   line.style.setProperty('--reference-color',colors[p.i]);label.style.setProperty('--reference-color',colors[p.i]);
   reference.append(line,label);
  }
 }
 deps.$('annual-forecast-chart-scale').replaceChildren(...[max,(max+min)/2,min].map((n,i)=>deps.el('span','',deps.fmt(n,1)+(i===0?' m/s':''))));
 bars.style.setProperty('--period-count',Math.max(1,periods.length));
 bars.toggleAttribute('data-by-year',!year&&!trip&&!byPeriod);
 bars.toggleAttribute('data-by-hour',!!trip);
 bars.toggleAttribute('data-by-trip',byPeriod);
 bars.parentElement.style.minWidth=(Math.max(1,periods.length)*(trip?50:byPeriod?58:year?34:44)+(values?0:94))+'px';
 const withData=periods.filter(period=>period.gust.count||period.wind.count);
 const mode=trip?'trip:'+trip.id:byPeriod?'period:'+year+':'+periodId:'year:'+year;
 const sameMode=bars.dataset.forecastMode===mode,unselected=sameMode&&bars.dataset.selectedPeriod==='',keep=sameMode&&periods.find(p=>p.id===bars.dataset.selectedPeriod);
 const buttons=[];
 const picker=deps.stage3PeriodPicker('Vælg periode','Select period',[['','Hele perioden','Entire period'],...periods.map(p=>[p.id,p.label])],value=>select(periods.find(p=>String(p.id)===value)??null));
 chart.querySelector('.stage3-period-picker')?.remove();bars.closest('.annual-forecast-chart-shell').after(picker.control);
 function describe(name,{mean,bias,maxError,count,predicted,actual}){
  if(!count)return name+': ingen sammenlignelige timer';
  if(trip)return name+': prognose '+deps.unit1(predicted,'m/s')+' · målt '+deps.unit1(actual,'m/s')+' · '+deps.term('deviation')+' '+signedUnit(bias);
  if(maxSigned)return name+': '+deps.term('maxDeviation')+' med fortegn '+signedUnit(maxError)+' ('+deps.fmt(count,0)+(count===1?' time':' timer')+')';
  return name+': '+deps.term('mae')+' '+deps.unit1(mean,'m/s')+' · '+deps.term('bias')+' '+signedUnit(bias)+' ('+deps.fmt(count,0)+(count===1?' time':' timer')+')';
 }
 function select(period){
  picker.select.value=period?.id??'';drill.hidden=true;drill.onclick=null;
  const selectedPeriod=trip?null:byPeriod?parent:period;
  const scopedTrip=trip||(byPeriod?period?.trip:null);
  const scoped= scopedTrip?[scopedTrip]:selectedPeriod?list.filter(t=>(year?t.depart.slice(5,7):t.depart.slice(0,4))===selectedPeriod.id):list;
  const scopeLabel=scopedTrip?deps.tripDateWithCrew(scopedTrip)+' · '+deps.routeText(scopedTrip):selectedPeriod?.label??'';
  const metricHost=deps.$('annual-wind-metrics'),selectedHour=trip&&period?Number(period.id):null;
  const names=[...new Set(scoped.map(t=>t.windHistory?.stationName).filter(Boolean))],ports=[...new Set(scoped.map(t=>t.departureForecast?.port).filter(Boolean))];
  const scope=scopeLabel||(year?'Hele '+year:'Hele den valgte periode');
  deps.$('annual-forecast-chart-explanation').textContent=explanation+' Hver hel klokketime med begge data tæller lige meget. '+interaction+' Valgt datagrundlag: '+scope+' med '+deps.sejladsCount(scoped.filter(t=>t.arrive).length)+'. Målingerne kommer fra '+(names.join(', ')||'ingen registrerede målestationer')+', og DMI HARMONIE AROME-prognoserne fra '+(ports.map(deps.routeDisplayName).join(', ')||'ingen registrerede prognosesteder')+'. Lokale forskelle mellem havn og målestation kan påvirke sammenligningen.';
  if(Number.isFinite(selectedHour)){
   metricHost.replaceChildren();deps.renderAnalysisWindMetrics(metricHost,trip,GraceLog.comparableForecast(trip).rows,selectedHour,false);
  }else deps.renderPeriodWindMetrics(metricHost,scoped,scoped===list?quality:annualForecastQuality(scoped),year,scopeLabel);
  for(const group of metricHost.querySelectorAll('.analysis-wind-metric-group'))group.toggleAttribute('data-context-selected',!!chart.dataset.contextMetric&&group.querySelector('.analysis-kpis')?.dataset.metric===chart.dataset.contextMetric);
  if(!period){detail.textContent='';detail.hidden=true;bars.dataset.forecastMode=mode;bars.dataset.selectedPeriod='';for(const button of buttons)button.setAttribute('aria-pressed','false');return;}
  detail.hidden=false;bars.dataset.forecastMode=mode;bars.dataset.selectedPeriod=period.id;
  buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.value===period.id)));
  if(trip){
   const row=GraceInsights.hourlyErrors(GraceLog.comparableForecast(trip).rows).find(r=>String(r.at)===period.id);
   if(row)deps.renderHourlyErrorDetail(detail,trip,row,errorMode);else detail.textContent='Ingen sammenlignelige timer.';
  }else{
   detail.replaceChildren(deps.el('strong','',period.label[0].toUpperCase()+period.label.slice(1)));
   for(const [name,metric] of [[deps.term('gust'),period.gust],[deps.term('mean'),period.wind]])detail.append(deps.el('span','forecast-period-metric',describe(name,metric)));
  }
  if(!trip&&(period.gust.count||period.wind.count)){
   drill.hidden=false;drill.textContent=byPeriod?'Vis time for time':'Vis sejladser i '+period.label;
   drill.onclick=()=>{
    renderAnnualForecastChart(list,quality,year,byPeriod?period.trip:null,byPeriod?periodId:period.id);
    updateAnnualForecastSelection();
    deps.$('annual-forecast-chart-title').scrollIntoView({block:'nearest'});
   };
  }
 }
 for(const period of periods){
  const button=deps.el('button'),pair=deps.el('span','annual-forecast-chart-pair');
  button.type='button';button.value=period.id;
  const label=period.label+'. '+describe(deps.term('gust'),period.gust)+'. '+describe(deps.term('mean'),period.wind)+'.';
  button.setAttribute('aria-label',label);button.title=label;
  pair.setAttribute('aria-hidden','true');
  for(const v of annualForecastModeValues(period,errorMode)){
   const bar=deps.el('span'),valid=Number.isFinite(v);
   bar.toggleAttribute('data-value',valid);bar.toggleAttribute('data-zero',valid&&v===0);bar.toggleAttribute('data-negative',valid&&v<0);
   bar.style.setProperty('--error-height',valid?Math.abs(v)/range*100+'%':'0%');
   bar.style.setProperty('--bar-bottom',((valid?Math.min(0,v):0)-min)/range*100+'%');pair.append(bar);
  }
  button.append(pair,deps.el('span','annual-forecast-chart-period',period.caption));
  button.addEventListener('click',()=>select(bars.dataset.selectedPeriod===period.id?null:period));buttons.push(button);
  const previewTrips=trip?[trip]:byPeriod?(period.trip?[period.trip]:[]):list.filter(t=>(year?t.depart.slice(5,7):t.depart.slice(0,4))===period.id);
  deps.annualChartPreview(button,chart,period.label,[describe(deps.term('gust'),period.gust),describe(deps.term('mean'),period.wind)],previewTrips,()=>'',bars);
 }
 bars.replaceChildren(...buttons);select(clearSelection||unselected?null:keep||(trip?withData[0]||periods[0]:null));
 showFirstDataPeriod(bars,periods.findIndex(p=>annualForecastModeValues(p,errorMode).some(Number.isFinite)),mode+':'+errorMode);
}

function updateAnnualForecastSelection(){
 const id=deps.$('annual-forecast-chart').dataset.tripId;
 for(const button of deps.$('annual-forecast-details').querySelectorAll('button.annual-forecast-trip'))button.setAttribute('aria-pressed',String(button.dataset.tripId===id));
}

function showAnnualForecastForAnalysis(trip,mode,metric,at=null){
 const year=trip.depart.slice(0,4),month=trip.depart.slice(5,7),yearSelect=deps.$('stats-year');
 deps.refreshYears();
 if(![...yearSelect.options].some(option=>option.value===year))return;
 deps.chooseStatsYear(year);
 const chart=deps.$('annual-forecast-chart'),bars=deps.$('annual-forecast-chart-bars');
 chart.dataset.errorMode=mode;chart.dataset.tripId=trip.id;chart.dataset.periodId=month;chart.dataset.forecastYear=year;
 chart.dataset.contextMetric=metric;
 bars.dataset.forecastMode='trip:'+trip.id;bars.dataset.selectedPeriod=Number.isFinite(at)?String(at):'';
 deps.navigate('stats');
 if(!chart.hidden){chart.scrollIntoView({block:'start',behavior:'auto'});chart.querySelector('[data-error-mode="'+mode+'"]')?.focus({preventScroll:true});}
}

function renderAnnualForecast(list,year){
 const quality=annualForecastQuality(list);
 const chart=deps.$('annual-forecast-chart'),selected=chart.dataset.forecastYear===year?list.find(t=>t.id===chart.dataset.tripId):null;
 const trip=selected&&[quality.gust,quality.wind].some(metric=>metric.trips.some(r=>r.trip.id===selected.id))?selected:null;
 renderAnnualForecastChart(list,quality,year,trip,chart.dataset.forecastYear===year?chart.dataset.periodId:'');
}

function renderAnnualForecastRankings(list,quality,year){
 const chart=deps.$('annual-forecast-chart'),host=deps.$('annual-forecast-details'),open=new Set([...host.querySelectorAll('details[open]')].map(e=>e.dataset.metric));
 const mode=chart.dataset.rankingErrorMode??'absolute',signed=mode==='signed'||mode==='max-signed';
 const metricLabel=mode==='max-signed'?deps.term('maxDeviation')+' med fortegn':mode==='signed'?deps.term('bias'):deps.term('mae');
 host.dataset.errorMode=mode;
 const scoreText=value=>signed&&Math.abs(value)<.05?'0,0 m/s':(signed&&value>0?'+':'')+deps.unit1(value,'m/s');
 host.replaceChildren(...['gust','wind'].map(key=>{
  const {count,trips}=quality[key],details=deps.el('details','forecast-ranking');
  const ranked=GraceLog.forecastRankingRows(trips,mode);
  details.dataset.metric=key;details.open=open.has(key);
  const title=deps.el('summary'),label=key==='gust'?deps.term('gust'):deps.term('mean');
  title.append(deps.el('strong','',metricLabel+' · '+label+' · '+(signed?'største afvigelse først':'højeste først')));details.append(title);
  const body=deps.el('div','forecast-ranking-body');
  const hours=deps.fmt(count,0)+' '+(count===1?'sammenlignet time':'sammenlignede timer');
  body.append(deps.el('p','small',count?hours+' fordelt på '+deps.sejladsCount(trips.length)+'.':'Ingen timer med både måling og vejrudsigt.'));
  if(count){
   const worst=deps.el('ol');
   for(const [index,row] of ranked.slice(0,5).entries()){
    const item=deps.el('li'),button=deps.el('button','button compact annual-forecast-trip');button.type='button';
    const date=deps.tripDateWithCrew(row.trip),route=deps.routeText(row.trip),score=scoreText(row.rankingValue),hourText=row.count+' '+(row.count===1?'time':'timer');
    const tripLabel=deps.el('span','forecast-trip-route'),values=deps.el('span','forecast-trip-score');
    tripLabel.append(deps.el('span','forecast-trip-date',date),deps.el('span','',route));
    values.append(deps.el('strong','',score),deps.el('small','',hourText));
    button.dataset.tripId=row.trip.id;
    button.setAttribute('aria-label',(index+1)+'. '+date+' · '+route+' · '+metricLabel+' '+score+' · '+hourText+' · Vis sejladsens prognosefejl i grafen');
    button.append(deps.el('span','forecast-rank',String(index+1)),tripLabel,values);
    button.addEventListener('click',()=>{
     const trip=deps.entries.find(e=>e.id===row.trip.id);
     if(!trip)return;
     renderAnnualForecastChart(list,quality,year,trip);updateAnnualForecastSelection();
     deps.$('annual-forecast-chart').scrollIntoView({block:'start'});
    });
    item.append(button);worst.append(item);
   }
   body.append(worst);
  }
  details.append(body);return details;
 }));
 updateAnnualForecastSelection();
}

function seasonDistance(monthly){
 let distance=0,recorded=0,trips=0;
 const hasDistance=monthly.some(month=>month.distanceCount);
 return monthly.map(month=>{
  distance+=month.distance;recorded+=month.distanceCount;trips+=month.count;
  return hasDistance&&(recorded||!trips)?distance:null;
 });
}

function renderSeasonComparison(year,months,monthly){
 const previousYear=String(Number(year)-1);
 const previousTrips=GraceLog.filterTrips(deps.entries,{year:previousYear});
 const previousMonthly=months.map((_,i)=>GraceLog.aggregate(previousTrips.filter(trip=>Number(trip.depart.slice(5,7))===i+1)));
 const [currentYear,currentMonth]=deps.nowLocal().split('-').map(Number);
 const lastMonth=Number(year)===currentYear?currentMonth:12;
 const choices=deps.$('season-months');
 const index=Math.min(Number(choices.dataset.selectedMonth??lastMonth-1),lastMonth-1);
 if(!choices.children.length){
  choices.append(...months.map((label,i)=>{
   const button=deps.el('button','',label);
   button.type='button';button.dataset.month=i;button.setAttribute('aria-label',deps.seasonMonths[i]);
   return button;
  }));
 }
 for(const [i,button] of [...choices.children].entries()){
  button.disabled=i>=lastMonth;
  button.setAttribute('aria-pressed',String(i===index));
 }
 const series=[
  {year,values:seasonDistance(monthly).slice(0,lastMonth),className:'season-current'},
  {year:previousYear,values:seasonDistance(previousMonthly),className:'season-previous'}
 ];
 const totals=deps.$('season-totals');
 totals.replaceChildren(...series.map(({year,values,className})=>{
  const card=deps.el('div','season-value '+className);
  card.append(deps.el('span','season-key',year),deps.el('strong','',values[index]===null?'–':deps.unit(values[index],'sm',1)));
  if(values[index]===null)card.title='Ingen registreret distance i perioden';
  return card;
 }));
 const [current,previous]=series.map(item=>item.values[index]);
 const difference=current===null||previous===null?null:Math.round((current-previous)*10)/10;
 deps.$('season-difference').textContent=difference===null?'':difference===0?'Samme registrerede distance i de to år.':
  year+' har '+deps.unit(Math.abs(difference),'sm',1)+(difference>0?' mere':' mindre')+' end '+previousYear+'.';
 deps.$('season-period').textContent='Fra januar til og med '+deps.seasonMonths[index]+
  (Number(year)===currentYear&&index===currentMonth-1?' (indeværende måned er i gang).':'.');
 const graph=deps.$('season-graph'),plot=deps.$('season-plot'),axis=deps.$('season-axis');
 const reset=deps.$('season-reset');reset.hidden=index===lastMonth-1;reset.onclick=()=>{choices.children[lastMonth-1]?.click();choices.children[lastMonth-1]?.focus({preventScroll:true});};
 graph.hidden=series.every(({values})=>values.every(value=>value===null));
 const scale=monthAxisScales(series.flatMap(({values})=>values.map(distance=>({distance:distance??0,count:0}))));
 const makeSvg=(tag,attributes)=>{
  const element=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attributes))element.setAttribute(key,value);
  return element;
 };
 const svg=makeSvg('svg',{viewBox:'0 0 1200 100',preserveAspectRatio:'none','aria-hidden':'true'});
 plot.replaceChildren();axis.replaceChildren();
 for(let i=0;i<=4;i++){
  const label=deps.el('span','month-tick',deps.fmt(i*scale.distanceStep,0));label.style.bottom=(i*25)+'%';axis.append(label);
  const rule=deps.el('span','month-gridline');rule.style.bottom=(i*25)+'%';plot.append(rule);
 }
 const pointX=i=>(i+.5)*100;
 const pointY=value=>100-value/scale.distanceMax*100;
 svg.append(makeSvg('line',{x1:pointX(index),x2:pointX(index),y1:0,y2:100,class:'season-marker'}));
 for(const {values,className} of [...series].reverse()){
  let segment=[];
  for(const [i,value] of values.entries()){
   if(value===null){segment=[];continue;}
   if(!segment.length)svg.append(makeSvg('polyline',{class:className}));
   segment.push(pointX(i)+','+pointY(value));
   svg.lastElementChild.setAttribute('points',segment.join(' '));
  }
  if(values[index]===null)continue;
  const dot=deps.el('span','season-dot '+className);
  dot.style.left=(pointX(index)/12)+'%';dot.style.top=pointY(values[index])+'%';
  plot.append(dot);
 }
 plot.prepend(svg);
}

function annualSpeedRows(list){return GraceInsights.annualSpeedRows(list,GraceLog.topBoatSpeed);}

function annualSpeedWind(rows){return GraceInsights.annualSpeedWind(rows,GraceLog.windHistoryMax);}

function annualSpeedMean(rows){return GraceInsights.annualSpeedMean(rows);}

function renderAnnualSpeed(list,year){
 const rows=annualSpeedRows(list),top=rows[0]?.speed??null,speedText=n=>n===null?'–':deps.fmt(n,2),aggregate=GraceLog.aggregate(list);
 const metrics=deps.$('annual-speed-metrics'),content=deps.$('annual-speed-content');
 metrics.replaceChildren(deps.stat(deps.term('boatMax'),speedText(top),top===null?'':'kn',rows.length?deps.tripDateWithCrew(rows[0].trip):'Ingen målinger'),
  deps.stat('Sejladser med fartmålinger',rows.length+' / '+list.length,'',list.length?deps.fmt(rows.length/list.length*100,0)+' % af sejladserne':'Ingen sejladser'));
 const coverageCard=metrics.lastElementChild,coverage=deps.el('details','speed-coverage'),coverageSummary=deps.el('summary','','Vis datagrundlag');coverageSummary.dataset.en='Show data coverage';coverage.append(coverageSummary);
 coverage.append(deps.el('p','small','Kun sejladser med en registreret højeste fart indgår her. Distance og tid alene giver gennemsnitsfart, ikke en højeste fart.'));
 for(const [caption,trips,missing] of [['Med fartmåling',rows.map(r=>r.trip),false],['Uden fartmåling',list.filter(t=>!Number.isFinite(GraceLog.topBoatSpeed(t))),true]]){const group=deps.el('div','speed-coverage-group');group.append(deps.el('strong','',caption+' · '+trips.length));if(trips.length)for(const trip of trips)group.append(deps.annualTripLink(trip,missing?'Ikke registreret':deps.unit(GraceLog.topBoatSpeed(trip),'kn',2)));else group.append(deps.el('p','small','Ingen sejladser'));coverage.append(group);}coverageCard.append(coverage);
 content.hidden=!rows.length&&aggregate.speed===null;deps.$('annual-speed-empty').hidden=!content.hidden;
 if(content.hidden)return;
 const months=['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];
 const keys=year?months.map((_,i)=>String(i+1).padStart(2,'0')):[...new Set(list.map(t=>t.depart.slice(0,4)))].sort();
 const periods=keys.map((key,i)=>{
  const trips=rows.filter(row=>year?row.trip.depart.slice(5,7)===key:row.trip.depart.slice(0,4)===key);
  const allRows=list.filter(t=>year?t.depart.slice(5,7)===key:t.depart.slice(0,4)===key),avg=GraceLog.aggregate(allRows);
  return {key,caption:year?months[i]:key,rows:trips,allRows,max:trips[0]?.speed??null,mean:annualSpeedMean(trips),wind:annualSpeedWind(trips),avg:avg.speed,avgCount:avg.speedCount};
 });
 const bars=deps.$('annual-speed-bars'),detail=deps.$('annual-speed-detail'),reset=deps.$('annual-speed-reset'),ranking=deps.$('annual-speed-ranking');
 deps.$('annual-speed-chart-title').textContent=year?deps.term('boatMax')+' pr. måned i '+year:deps.term('boatMax')+' pr. år';
 deps.$('annual-speed-hull-label').textContent=deps.term('hullSpeed')+' '+deps.unit(deps.boatHullSpeed,'kn',1).replace(/\s+kn$/,'\u00a0kn');
 const max=Math.max(8,Math.ceil(Math.max(top??0,deps.boatHullSpeed,...periods.map(p=>p.avg??0))/4)*4);
 deps.$('annual-speed-scale').replaceChildren(...[max,max*.75,max*.5,max*.25,0].map((n,i)=>deps.el('span','',deps.fmt(n,0)+(i===0?' kn':''))));
 const windMax=Math.max(4,Math.ceil(Math.max(0,...periods.map(p=>p.wind.value??0))/4)*4),hasWind=periods.some(p=>p.wind.count);
 const windScale=deps.$('annual-speed-wind-scale');windScale.hidden=!hasWind;windScale.replaceChildren(...[windMax,windMax*.75,windMax*.5,windMax*.25,0].map((n,i)=>deps.el('span','',deps.fmt(n,0)+(i===0?' m/s':''))));
 const windLine=deps.$('annual-speed-wind-line');windLine.replaceChildren();windLine.hidden=!hasWind;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 1000 100');svg.setAttribute('preserveAspectRatio','none');
 let segment=[];const flush=()=>{if(segment.length>1){const line=document.createElementNS(svg.namespaceURI,'polyline');line.setAttribute('points',segment.join(' '));svg.append(line);}segment=[];};
 for(const [i,p] of periods.entries()){if(p.wind.value===null){flush();continue;}const x=(i+.5)/periods.length*1000,y=100-p.wind.value/windMax*100;segment.push(x+','+y);const dot=deps.el('span','annual-speed-wind-dot');dot.dataset.periodIndex=String(i);dot.style.left=x/10+'%';dot.style.top=y+'%';windLine.append(dot);}flush();windLine.prepend(svg);
 const avgLine=deps.$('annual-speed-average-line');avgLine.replaceChildren();const avgSvg=document.createElementNS(svg.namespaceURI,'svg');avgSvg.setAttribute('viewBox','0 0 1000 100');avgSvg.setAttribute('preserveAspectRatio','none');
 let avgSegment=[];const flushAvg=()=>{if(avgSegment.length>1){const line=document.createElementNS(svg.namespaceURI,'polyline');line.setAttribute('points',avgSegment.join(' '));avgSvg.append(line);}avgSegment=[];};for(const [i,p] of periods.entries()){if(!Number.isFinite(p.avg)){flushAvg();continue;}const x=(i+.5)/periods.length*1000,y=100-p.avg/max*100;avgSegment.push(x+','+y);const dot=deps.el('span','annual-speed-average-dot');dot.dataset.periodIndex=String(i);dot.style.left=x/10+'%';dot.style.top=y+'%';avgLine.append(dot);}flushAvg();avgLine.prepend(avgSvg);avgLine.hidden=!periods.some(p=>Number.isFinite(p.avg));deps.$('annual-speed-average-key').hidden=avgLine.hidden;
 deps.$('annual-speed-wind-key').hidden=!hasWind;deps.$('annual-speed-wind-key').textContent=GraceLog.dmiWindLabels.peak+' · højeste (højre akse)';
 const hullReference=deps.$('annual-speed-reference');
 hullReference.style.setProperty('--speed-hull-ratio',String(deps.boatHullSpeed/max));
 hullReference.toggleAttribute('data-label-below',deps.boatHullSpeed/max>=.5);
 bars.style.setProperty('--period-count',String(periods.length));
 const plot=bars.closest('.annual-speed-plot');plot.style.setProperty('--period-count',String(periods.length));plot.style.setProperty('--speed-period-min',year?'32px':'42px');
 bars.toggleAttribute('data-by-year',!year);
 const buttons=[];let selectedOnce=false,selectedPeriod=null;
 const picker=deps.stage3PeriodPicker('Vælg periode','Select period',[['','Hele perioden','Entire period'],...periods.map(p=>[p.key,p.caption])],value=>selectPeriod(periods.find(p=>p.key===value)??null));
 content.querySelector('.stage3-period-picker')?.remove();bars.closest('.annual-forecast-chart-shell').after(picker.control);
 function selectPeriod(period=null){
  selectedPeriod=period;picker.select.value=period?.key??'';
  const subset=period?period.rows:rows;
  for(const [i,button] of buttons.entries())button.setAttribute('aria-pressed',String(period===periods[i]));
  reset.hidden=true;
  detail.textContent=(period?period.caption+(year?' '+year:''):'Hele perioden')+' · '+(subset.length?deps.term('boatMax')+' '+deps.unit(subset[0].speed,'kn',2)+' · '+deps.term('boatMeanMax')+' '+deps.unit(annualSpeedMean(subset),'kn',2)+' · '+deps.sejladsCount(subset.length)+' med fartmålinger.':'Ingen registrerede fartmålinger.');
  const avg=period?period.avg:aggregate.speed,count=period?period.avgCount:aggregate.speedCount;detail.append(deps.el('span','annual-speed-average-detail',deps.term('boatAverage')+': '+(Number.isFinite(avg)?deps.unit(avg,'kn',2)+' · '+deps.unit(avg*1.852,'km/t',1)+' · '+deps.sejladsCount(count)+' med distance og tid':'Mangler distance eller tid undervejs')));
  const wind=annualSpeedWind(subset);if(wind.count)detail.append(deps.el('span','annual-speed-wind-detail',GraceLog.dmiWindLabels.peak+' · højeste i perioden: '+deps.unit1(wind.value,'m/s')+' · '+wind.count+' af '+subset.length+' sejladser · '+wind.stations.join(', ')));else detail.append(deps.el('span','annual-speed-wind-detail','Ingen sammenlignelige DMI-målinger for sejladserne med fartmåling.'));
  const panel=deps.el('details','forecast-ranking');panel.open=selectedOnce&&ranking.querySelector('details')?.open===true;selectedOnce=true;
  const summary=deps.el('summary');summary.append(deps.el('strong','',deps.term('boatMax')+' · sejladser'+(period?' · '+period.caption:'')));panel.append(summary);
  const body=deps.el('div','forecast-ranking-body');
  if(subset.length){
   const list=deps.el('ol');
   for(const [i,row] of subset.slice(0,5).entries()){
    const item=deps.el('li'),button=deps.el('button','button compact annual-forecast-trip');button.type='button';
    const route=deps.el('span','forecast-trip-route'),score=deps.el('span','forecast-trip-score');
    route.append(deps.el('span','forecast-trip-date',deps.tripDateWithCrew(row.trip)),deps.el('span','',deps.routeText(row.trip)));
    score.append(deps.el('strong','',deps.unit(row.speed,'kn',2)));
    button.setAttribute('aria-label',deps.tripDateWithCrew(row.trip)+' · '+deps.routeText(row.trip)+' · Højeste registrerede fart '+deps.unit(row.speed,'kn',2)+' · Vis detaljer');
    button.append(deps.el('span','forecast-rank',String(i+1)),route,score);
    button.addEventListener('click',()=>deps.showTrip(row.trip));item.append(button);list.append(item);
   }
   body.append(list);
  }else body.append(deps.el('p','small','Ingen fartmålinger i perioden.'));
  panel.append(body);ranking.replaceChildren(panel);
 }
 for(const period of periods){
  const button=deps.el('button'),pair=deps.el('span','annual-forecast-chart-pair');button.type='button';
  for(const value of [period.max,period.mean]){
   const bar=deps.el('span');bar.style.setProperty('--error-height',value===null?'0%':value/max*100+'%');
   if(value!==null)bar.dataset.value=String(value);if(value===0)bar.dataset.zero='';
   bar.setAttribute('aria-hidden','true');pair.append(bar);
  }
  pair.style.backgroundSize='100% 25%';
  button.append(pair,deps.el('span','annual-forecast-chart-period',period.caption));
  button.setAttribute('aria-label',period.caption+' · '+(period.max===null?'Ingen målinger':'Højeste '+deps.unit(period.max,'kn',2)+', gennemsnitlig højeste fart '+deps.unit(period.mean,'kn',2))+(period.wind.count?' · DMI-måling '+deps.unit1(period.wind.value,'m/s'):' · Ingen DMI-måling'));
  if(Number.isFinite(period.avg))button.setAttribute('aria-label',button.getAttribute('aria-label')+' · '+deps.term('boatAverage')+' '+deps.unit(period.avg,'kn',2));
  button.addEventListener('click',()=>selectPeriod(selectedPeriod===period?null:period));buttons.push(button);
  deps.annualChartPreview(button,deps.$('annual-speed-content'),period.caption,[deps.term('boatMax')+': '+(Number.isFinite(period.max)?deps.unit(period.max,'kn',2):'–'),deps.term('boatAverage')+': '+(Number.isFinite(period.avg)?deps.unit(period.avg,'kn',2)+' · '+deps.fmt(period.avg*1.852,1)+' km/t':'–'),period.wind.count?GraceLog.dmiWindLabels.peak+': '+deps.unit1(period.wind.value,'m/s'):''],period.allRows,t=>Number.isFinite(GraceLog.topBoatSpeed(t))?deps.unit(GraceLog.topBoatSpeed(t),'kn',2):'',bars);
 }
 bars.replaceChildren(...buttons);reset.onclick=()=>selectPeriod();selectPeriod();
 showFirstDataPeriod(bars,periods.findIndex(p=>[p.max,p.mean,p.avg,p.wind.value].some(Number.isFinite)),'speed:'+year);
}

function annualSummarySideBySide(){const [a,b]=deps.annualSummaryPanels.map(p=>p.getBoundingClientRect());return a.width>0&&b.width>0&&Math.abs(a.top-b.top)<4&&Math.abs(a.left-b.left)>10;}

function renderStats(){
 const selected=deps.$('stats-year').value,y=selected==='all'?'':selected;
 const list=GraceLog.filterTrips(deps.entries,{year:y}),a=GraceLog.aggregate(list);
 deps.showStats(deps.$('year-stats'),a,list,y);
 if(deps.annualActivityYear!==y){deps.annualActivityYear=y;deps.annualActivityMonth=null;deps.annualActivityDay=null;}
 deps.renderSailingWeekdays(list);
 deps.$('season-comparison').hidden=selected==='all';
 deps.$('annual-month-title').textContent=selected==='all'?'Sejlede sømil og antal sejladser pr. kalendermåned på tværs af årene':'Sejlede sømil og antal sejladser pr. måned';
 if(deps.view==='stats'){renderAnnualForecast(list,y);renderAnnualSpeed(list,y);deps.renderHistoricWindComparison([],deps.$('annual-wind-history'),list);renderWindSpeedPairs(list);}
 const months=['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];const values=months.map((_,i)=>GraceLog.aggregate(list.filter(e=>Number(e.depart.slice(5,7))===i+1)));
 renderMonthlyChart(deps.$('month-chart'),months,values,list);
 if(deps.view==='stats'&&y)renderSeasonComparison(y,months,values);
 renderAnnualRange(list,a);
 deps.$('chart-note').textContent=a.distanceCount?a.distanceCount+' af '+deps.sejladsCount(a.count)+' med distance':'Ingen registreret distance';
 const topSpeed=deps.fastestLoggedSpeed(list);
 const meter=list.filter(e=>e.meterEnd!==null).sort((a,b)=>(b.arrive||b.depart).localeCompare(a.arrive||a.depart))[0];
 deps.tableItems(deps.$('engine-summary'),[[deps.term('engine'),a.engineHoursCount?deps.unit(a.engineHours,'t'):'–'],['Senest registrerede motortæller',meter?deps.unit(meter.meterEnd,'t'):'–'],[deps.term('fuelUsed'),a.fuelUsedCount?deps.unit1(a.fuelUsed,'l'):'–'],['Diesel tanket på sejladser',a.fuelAddedCount?deps.unit(a.fuelAdded,'l'):'–'],['Selvstændige optankninger',deps.unit(deps.refuels.filter(r=>!y||r.at.slice(0,4)===y).reduce((n,r)=>n+r.litres,0),'l')],['Forbrug pr. motortime',a.fuelRate!==null?deps.unit(a.fuelRate,'l/t',2):'–']]);
 deps.$('annual-fuel-basis').textContent=a.fuelRateCount?'Samlet dieselforbrug divideret med samlet motortid for '+deps.sejladsCount(a.fuelRateCount)+' med begge oplysninger. Dieselforbruget kan være beregnet ud fra motortid og forbrugsrate.':'Ingen sejladser med både registreret dieselforbrug og positiv motortid.';
 deps.tableItems(deps.$('sailing-summary'),[[deps.term('voyageCount'),String(a.count)],[deps.term('distance'),a.distanceCount?deps.unit(a.distance,'sm',0):'–'],[deps.term('underway'),a.underwayCount?deps.formatHours(a.underway):'–'],[deps.term('boatAverage')+' ('+deps.sejladsCount(a.speedCount)+')',a.speed!==null?deps.unit(a.speed,'kn',2):'–'],[deps.term('boatMax')+' ('+deps.term('hullSpeed').toLowerCase()+' '+deps.unit(deps.boatHullSpeed,'kn',1)+')',topSpeed===null?'–':deps.unit(topSpeed,'kn',2)],['Sejladser med tekniske observationer',String(list.filter(e=>e.maintenance).length)]]);
}
 return Object.freeze({annualSummarySideBySide,queueAnnualRange,renderAnnualRange,renderStats,selectAnnualRangeTrip,showAnnualForecastForAnalysis,stepAnnualRangeTrip});
 }
 root.GraceAnnualView=Object.freeze({create});
})(typeof window!=='undefined'?window:globalThis);
