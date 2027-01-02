"use strict";
// Domain-specific view functions; all shared app state is provided explicitly by the private app coordinator.
(function(root){
 function create(deps){
// Single visual vocabulary for the comparison plot, curve chooser and legend.
function comparisonSignature(key,spec=null,endpoint=false){
 const own=key==='ownMean'||key==='ownGust';
 const colorKey=own?'own':key==='peak'?'dmiPeak':key==='gust'||key==='forecastGust'?'gust':'mean';
 const dashed=!own&&!!(spec?.[3]??key.startsWith('forecast'));
 return {colorKey,color:spec?.[2]??deps.termColor(colorKey),dashed,
  line:endpoint||own?'none':colorKey==='gust'?'vertical':'horizontal',
  marker:endpoint?'diamond':dashed||key==='ownGust'?'open':'filled',
  dash:colorKey==='gust'?[4,3]:[7,5]};
}

function comparisonSymbol(key,spec=null,endpoint=false){
 const signature=comparisonSignature(key,spec,endpoint),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const set=(node,attrs)=>{for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));return node;};
 const add=(tag,attrs)=>{const n=set(document.createElementNS(svg.namespaceURI,tag),attrs);svg.append(n);return n;};
 set(svg,{viewBox:'0 0 30 24','aria-hidden':'true',focusable:'false',class:'wind-series-symbol','data-wind-signature':key,'data-line':signature.line,'data-marker':signature.marker,'data-dashed':signature.dashed});
 svg.style.color='var(--kpi-'+signature.colorKey+', '+signature.color+')';
 let cx=15,cy=12;
 if(signature.line!=='none'){
  const vertical=signature.line==='vertical';cx=vertical?15:24;cy=vertical?5:12;
  add('path',{d:vertical?'M15 22 V9':'M2 12 H20',stroke:'currentColor','stroke-width':2,fill:'none','stroke-dasharray':signature.dashed?(vertical?'4 3':'5 3'):'none'});
 }
 const fill=signature.marker==='filled'?'currentColor':'none';
 if(signature.marker==='diamond')add('path',{d:'M15 6 L21 12 L15 18 L9 12 Z',stroke:'currentColor','stroke-width':1.7,fill});
 else add('circle',{cx,cy,r:signature.line==='none'?4.5:3.5,stroke:'currentColor','stroke-width':1.5,fill});
 return svg;
}

function validWindBar(v){return Number.isFinite(v)&&v>=0;}

function windBarScale(values){
 const max=Math.max(0,...values.filter(validWindBar)),step=max<=30?5:max<=60?10:20;
 return Math.max(20,Math.ceil(max/step)*step);
}

function windBarClock(t){return deps.windBarClockFormat.format(new Date(t));}

function windBarShortPeriod(start,end,reference){
 if(!Number.isFinite(start)||!Number.isFinite(end))return '';
 const sameDay=Number.isFinite(reference)&&deps.windBarDayFormat.format(new Date(reference))===deps.windBarDayFormat.format(new Date(start))&&deps.windBarDayFormat.format(new Date(start))===deps.windBarDayFormat.format(new Date(end));
 return sameDay?windBarClock(start)+'–'+windBarClock(end):deps.windTimeRange(start,end);
}

function windBarStation(m){return m?.stationName?m.stationName +(Number.isFinite(m.distanceKm)?' · '+deps.fmt(m.distanceKm,1)+' km fra havnen':''):'';}

function rawWindBarDetail(w,m,kind,sharedStation){
 if(!m)return '';
 const endpoint=GraceLog.danishUtc(w.depart),at=kind==='peak'?endpoint:Date.parse(m.observedAt),observed=Date.parse(m.observedAt);
 const duration=kind==='mean'?10:60,period=windBarShortPeriod(at-duration*60000,at,endpoint);
 const details=[];
 if(kind==='mean'){
  const c=GraceLog.windClass(w.speed);
  if(c)details.push(c.label+' ('+c.force+' Bft)');
  if(w.direction!==null&&w.direction!==undefined)details.push(w.direction===0?deps.dmiDirectionText(w.direction):'Fra '+deps.dmiDirectionText(w.direction));
  if(period)details.push('Kl. '+period);
 }else if(kind==='peak'){
  if(period)details.push('Opslag '+period);
  if(Number.isInteger(m.sampleCount))details.push(m.sampleCount+'/6 målinger');
  if(Number.isFinite(observed)){
   const sameDay=Number.isFinite(endpoint)&&deps.windBarDayFormat.format(new Date(endpoint))===deps.windBarDayFormat.format(new Date(observed));
   details.push('Maks. målt '+(sameDay?'kl. '+windBarClock(observed):GraceDmi.localTime(observed)));
  }
 }else if(period)details.push('Kl. '+period);
 if(!sharedStation&&windBarStation(m))details.push(windBarStation(m));
 return details.join(' · ');
}

function windBarData(dep,arr,history,own,selected='',forecastRows=[]){
 const groups=[];
 const row=(label,value,kind,detail='',tooltip='')=>({label,value:validWindBar(value)?value:null,kind,detail,tooltip});
 for(const [role,w] of [['Afgang',dep],['Ankomst',arr]]){
  if(!w)continue;
  const measures=[validWindBar(w.speed)?w:null,validWindBar(w.peakWind?.value)?w.peakWind:null,validWindBar(w.gust?.value)?w.gust:null];
  const stations=[...new Set(measures.filter(Boolean).map(windBarStation).filter(Boolean))],sharedStation=stations.length===1;
  const rawRows=[
   row(GraceLog.dmiWindLabels.current,w.speed,'mean',rawWindBarDetail(w,measures[0],'mean',sharedStation),measures[0]?deps.dmiProvenance(w)+' · '+deps.dmiWindPeriod(w,'mean'):''),
   row(GraceLog.dmiWindLabels.peak,w.peakWind?.value,'peak',rawWindBarDetail(w,measures[1],'peak',sharedStation),measures[1]?deps.dmiProvenance(w.peakWind)+' · '+deps.dmiWindPeriod(w,'peak'):''),
   row(GraceLog.dmiWindLabels.gust,w.gust?.value,'gust',rawWindBarDetail(w,measures[2],'gust',sharedStation),measures[2]?deps.dmiProvenance(w.gust)+' · '+deps.dmiWindPeriod(w,'gust'):'')
  ];
  if(rawRows.some(r=>r.value!==null))groups.push({role,source:'DMI-målinger',title:role+' · DMI · Observationer',subtitle:[sharedStation?stations[0]:stations.length>1?'Flere målestationer (vist under målingerne)':'',deps.dtformat(w.depart)].filter(Boolean).join(' · '),rows:rawRows});
 }
 const p=history?.points.find(p=>p.from===selected)??null;
 const maxes=history?['mean','peak','gust'].map(key=>GraceLog.windHistoryMax(history,key)):[];
 if(history&&(p||maxes.some(validWindBar))){
  const historicalRow=(key,label)=>{const value=p?p[key]:GraceLog.windHistoryMax(history,key);return row(label,value,key,validWindBar(value)?(p?(GraceLog.isFullTripHour(Date.parse(p.to),GraceLog.fullTripHourBounds(history.depart,history.arrive))?'Data for valgt time':'Delvis time · ikke med i turens statistik'):'Højeste registrerede værdi i turens hele klokketimer'):'Ingen måling');};
  const distance=historySourceText(history,dep,arr);
  const title=history.stationName+' · '+(p?deps.windTimeRange(Date.parse(p.from),Date.parse(p.to)):'Hele sejladsen · højeste værdier');
  groups.push({short:p?'Valgt time':'Hele sejladsen (maks.)',source:'DMI-målinger',title:'Historik · DMI · Vindmålinger',subtitle:title+(distance?' · '+distance:''),rows:[
   historicalRow('mean',GraceLog.dmiWindLabels.hourly),
   historicalRow('peak',GraceLog.dmiWindLabels.peak),
   historicalRow('gust',GraceLog.dmiWindLabels.gust)
  ]});
 }
 const obs=[...(own&&(validWindBar(own.sample)||validWindBar(own.gust))?[own]:[]),...(own?.observations??[])];
 const speeds=obs.filter(o=>validWindBar(o.sample)&&o.sample<=200&&GraceLog.observationMs(o)<=100),gusts=obs.filter(o=>validWindBar(o.gust)&&o.gust<=150);
 const speed=speeds.reduce((best,o)=>!best||GraceLog.observationMs(o)>GraceLog.observationMs(best)?o:best,null),gust=gusts.reduce((best,o)=>!best||o.gust>best.gust?o:best,null);
 const ownMs=GraceLog.observationMs(speed),ownGust=gust?.gust??null;
 if(ownMs!==null||ownGust!==null){
  const rows=[],detail=o=>'Egen registrering'+(o?.at?' · Målt '+deps.dtformat(o.at):'');
  if(ownMs!==null)rows.push(row(speed?.origin==='legacy'?'Typisk vind (arkiv)':GraceLog.windLabels.ownWind,ownMs,'mean',(obs.length>1?'Seneste registrerede værdi · ':'')+detail(speed)));
  if(ownGust!==null)rows.push(row(GraceLog.windLabels.ownGust,ownGust,'gust',(obs.length>1?'Højeste registrerede værdi · ':'')+detail(gust)));
  groups.push({short:'Egne målinger',source:'Målt ombord',title:obs.length>1||speed?.origin==='legacy'||ownMs===null?GraceVessel.name+' · egne vindobservationer':GraceVessel.name+' · B&G TWS',subtitle:obs.length>1?obs.length+' observationer · seneste vindhastighed, højeste vindstød':ownMs!==null&&speed?.unit==='kn'?deps.unit(speed.sample,'kn',1):'',rows});
 }
 const forecast=selected?(p?forecastRows.filter(r=>r.at===Date.parse(p.to)):[]):forecastRows;
 const forecastMax=key=>{const values=forecast.map(r=>r[key]).filter(validWindBar);return values.length?Math.max(...values):null;};
 const windForecast=forecastMax('wind'),gustForecast=forecastMax('gust');
 if(windForecast!==null||gustForecast!==null){
  const count=forecast.filter(r=>validWindBar(r.wind)||validWindBar(r.gust)).length;
  const coverage=p?deps.windTimeRange(Date.parse(p.from),Date.parse(p.to)):count+' '+(count===1?'prognosetime':'prognosetimer')+' med vinddata i turens hele klokketimer. Maksimum for de tilgængelige timer.';
  groups.push({short:p?'Valgt time · vejrudsigt':'Sejladsens vejrudsigt (maks.)',source:deps.term('forecast'),forecast:true,title:'DMI-vejrudsigt · '+(p?'valgt time':'maksimum i tilgængelige prognosetimer'),subtitle:coverage,rows:[
   row(GraceLog.dmiWindLabels.forecastMean+(p?'':' · højeste i perioden'),windForecast,'mean',p?'Prognoseværdi ved periodens sluttidspunkt':'Højeste forventede vindhastighed i de gemte prognosetimer'),
   row(GraceLog.dmiWindLabels.forecastGust+(p?'':' · højeste i perioden'),gustForecast,'gust',p?'Forventet maksimum i den foregående time':'Højeste forventede vindstød i de gemte prognosetimer')
  ]});
 }
 const max=windBarScale([...groups.flatMap(g=>g.rows.map(r=>r.value)),...maxes]);
 return {groups,max};
}

function drawWindComparisonPlot(view){
 const {dep,arr,history,own,forecastRows}=view.data;
 const {groups,max}=windBarData(dep,arr,history,own,view.selected,forecastRows);
 const chosen=history?.points.find(p=>p.from===view.selected);
 view.selection.textContent=chosen?deps.windTimeRange(Date.parse(chosen.from),Date.parse(chosen.to))+(!GraceLog.isFullTripHour(Date.parse(chosen.to),GraceLog.fullTripHourBounds(history.depart,history.arrive))?' · Delvis time – kun kontekst, ikke med i statistikken.':''):'Hele sejladsen · Tryk på grafen for at vælge en time.';
 view.reset.hidden=!chosen;
 view.container.hidden=!groups.length;
 const plot=view.plot;plot.replaceChildren();
 if(view.scaleNote){view.scaleNote.hidden=!groups.length;view.scaleNote.textContent=groups.length?'Fælles skala · m/s':'';}
 if(view.title)view.title.textContent=groups.some(g=>g.forecast)?'Vindmålinger og vejrudsigt · samlet sammenligning':'Vindmålinger · samlet sammenligning';
 if(!groups.length)return;
 const types=[['mean',deps.term('mean')],['peak',deps.term('dmiPeak')],['gust',deps.term('gust')]];
 const legend=deps.el('div','wind-unified-legend');
 for(const [kind,label] of types){if(groups.some(g=>g.rows.some(r=>r.kind===kind)))legend.append(deps.el('span','wind-key '+kind,label));}
 const figure=deps.el('div','wind-unified-chart'),axis=deps.el('div','wind-unified-axis'),scroller=deps.el('div','wind-unified-scroll'),columns=deps.el('div','wind-unified-columns');
 figure.setAttribute('role','group');figure.setAttribute('aria-label','Søjlesammenligning med fælles y-akse i meter pr. sekund');
 for(let i=4;i>=0;i--)axis.append(deps.el('span','',deps.fmt(max*i/4,1).replace(/,0$/,'')+(i===4?' m/s':'')));
 const measuredGroups=groups.filter(g=>!g.forecast),forecastGroups=groups.filter(g=>g.forecast);
 columns.style.setProperty('--groups',String(Math.max(1,measuredGroups.length)));
 const detail=deps.el('p','small wind-unified-selected');detail.setAttribute('role','status');
 const buttons=[],readings=[];
 function choose(group,row,button){
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
  detail.textContent=(group.role??group.short??group.title)+' · '+group.source+' · '+row.label+': '+deps.unit1(row.value,'m/s')+(row.detail?' · '+row.detail:'')+(group.subtitle?' · '+group.subtitle:'');
 }
 for(const group of measuredGroups){
  const column=deps.el('div','wind-unified-column'),bars=deps.el('div','wind-unified-bars'),label=group.role??group.short??group.title;
  if(group.forecast)column.classList.add('wind-unified-forecast');
  for(const [kind] of types){
   const row=group.rows.find(r=>r.kind===kind);
   const slot=deps.el('div','wind-unified-slot');
   if(row&&row.value!==null){
    const button=deps.el('button','wind-unified-bar '+kind);button.type='button';button.style.setProperty('--height',Math.max(1,row.value/max*100)+'%');
    const desc=label+' · '+group.source+' · '+row.label+' · '+deps.unit1(row.value,'m/s')+(row.detail?' · '+row.detail:'');
    button.setAttribute('aria-label',desc);button.title=row.tooltip?desc+' · '+row.tooltip:desc;button.setAttribute('aria-pressed','false');
    button.append(deps.el('span','wind-unified-number',deps.fmt(row.value,1)));button.addEventListener('click',()=>choose(group,row,button));buttons.push(button);readings.push({group,row,button,desc});slot.append(button);
   }else if(row){slot.append(deps.el('span','wind-unified-no-value','–'));}
   bars.append(slot);
  }
  const caption=deps.el('div','wind-unified-caption');caption.append(deps.el('strong','wind-unified-label',label),deps.el('span','wind-unified-source',group.source));
  column.append(bars,caption);columns.append(column);
 }
 if(!measuredGroups.length){const empty=deps.el('div','wind-unified-column');empty.append(deps.el('div','wind-unified-bars'),deps.el('div','wind-unified-caption','Ingen målinger'));columns.append(empty);}
 const overlay=deps.el('div','wind-forecast-overlay');
 for(const group of forecastGroups)for(const row of group.rows){
  if(row.value===null)continue;
  const line=deps.el('button','wind-forecast-line '+row.kind);line.type='button';
  line.style.bottom=Math.max(0,Math.min(100,row.value/max*100))+'%';
  const label=group.short+' · '+row.label+' · '+deps.unit1(row.value,'m/s');
  line.title=label;line.setAttribute('aria-label',label);line.setAttribute('aria-pressed','false');
  line.addEventListener('click',()=>choose(group,row,line));buttons.push(line);overlay.append(line);
  const key=deps.el('button','wind-key forecast-reference '+row.kind,row.label+' · '+deps.unit1(row.value,'m/s'));key.type='button';key.title=label;
  key.addEventListener('click',()=>choose(group,row,key));key.setAttribute('aria-pressed','false');buttons.push(key);readings.push({group,row,button:key,desc:label});legend.append(key);
 }
 if(overlay.childElementCount)columns.append(overlay);
 scroller.append(columns);figure.append(axis,scroller);
 const info=deps.el('details','info-box wind-unified-info'),body=deps.el('div','wind-unified-info-body');info.append(deps.el('summary','','Målinger, tidspunkter og kilder'),body);
 const matrix=deps.el('table','wind-measurement-matrix'),thead=deps.el('thead'),header=deps.el('tr'),heading=deps.el('th','','Måling');heading.scope='col';header.append(heading);
 for(const group of groups){const th=deps.el('th');th.scope='col';th.append(deps.el('strong','',group.role??group.short??group.title),deps.el('span','small',group.source));if(group.subtitle)th.append(deps.el('span','small',group.subtitle));header.append(th);}
 thead.append(header);matrix.append(thead);const tbody=deps.el('tbody');
 for(const [kind,label] of types){
  if(!groups.some(g=>g.rows.some(r=>r.kind===kind)))continue;
  const tr=deps.el('tr'),th=GraceUX.weatherIcon(deps.el('th','',label),GraceUX.weatherIconKind(label));th.scope='row';tr.append(th);
  for(const group of groups){const r=group.rows.find(r=>r.kind===kind),td=deps.el('td');
   td.append(deps.el('strong','',r&&r.value!==null?deps.unit1(r.value,'m/s'):'–'));
   if(r){if(r.tooltip)td.title=r.tooltip;td.append(deps.el('span','small',r.label));if(r.detail)td.append(deps.el('span','small',r.detail));}
   tr.append(td);
  }tbody.append(tr);
 }
 matrix.append(tbody);const scroll=deps.el('div','wind-matrix-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label','Målinger, tidspunkter og kilder – tabel');scroll.append(matrix);body.append(scroll);
 const first=groups.flatMap(g=>g.rows).find(r=>r.value!==null);
 detail.textContent=first?(groups.some(g=>g.forecast)?'De stiplede vandrette linjer er sejladsens DMI-vejrudsigt. Søjlerne er målinger. Vælg en søjle eller linje for detaljer.':'Søjlerne viser målinger – ingen vejrudsigt i den valgte periode. Vælg en søjle for detaljer.'):'';
 const readingPicker=deps.stage3PeriodPicker('Vælg vindværdi','Select wind value',[['','Vælg måling eller vejrudsigt','Choose observation or forecast'],...readings.map((item,i)=>[i,item.desc])],value=>{
  if(value==='')return;const item=readings[Number(value)];if(item)choose(item.group,item.row,item.button);
 });
 readingPicker.control.classList.add('stage8-wind-picker');
 plot.append(legend,figure,readingPicker.control,detail,info);
}

function chooseWindComparisonPeriod(view,selected){
 view.selected=selected;drawWindComparisonPlot(view);syncWindCurveSelection(view);
}

function bindWindComparisonCanvas(view,canvas){
 if(!canvas||canvas.windComparisonBound===view)return;
 canvas.windComparisonBound=view;canvas.tabIndex=0;canvas.style.cursor='pointer';
 canvas.setAttribute('aria-label',(canvas.getAttribute('aria-label')||'Vindgraf').replace(/\.$/,'')+'. Tryk på grafen for at vælge time. Brug piletaster eller Escape for hele sejladsen.');
 canvas.addEventListener('click',event=>{
  const p=windGraphPointAt(canvas,view.data.history?.points??[],event.clientX,event.clientY);
  if(p)chooseWindComparisonPeriod(view,view.selected===p.from?'':p.from);
  else if(view.selected)chooseWindComparisonPeriod(view,'');
 });
 canvas.addEventListener('keydown',event=>{
  const points=view.data.history?.points??[];if(!points.length||!['ArrowLeft','ArrowRight','Escape'].includes(event.key))return;
  event.preventDefault();if(event.key==='Escape'){chooseWindComparisonPeriod(view,'');return;}
  const index=points.findIndex(p=>p.from===view.selected),next=index<0?(event.key==='ArrowRight'?0:points.length-1):Math.max(0,Math.min(points.length-1,index+(event.key==='ArrowRight'?1:-1)));
  chooseWindComparisonPeriod(view,points[next].from);
 });
}

function renderWindComparison(container,dep,arr,history,own,periodHost=null,historyCanvas=null,pairedEndpoints=false,forecastRows=[]){
 let view=container.windComparisonView;
 if(!view){
  const heading=deps.el('div','wind-comparison-heading'),plot=deps.el('div','wind-comparison-plot'),scaleNote=deps.el('span','wind-shared-scale');scaleNote.hidden=true;
  const title=deps.el('h4','','Vindmålinger · samlet sammenligning');heading.append(title,scaleNote);
  const time=deps.el('div','wind-graph-selection'),selection=deps.el('span','small'),reset=deps.el('button','button compact','Vis hele sejladsen');reset.type='button';
  time.append(selection,reset);
  container.append(heading,plot);
  view=container.windComparisonView={container,time,selection,reset,plot,scaleNote,title,data:null,historyKey:null,historyCanvas:null,periodHost,selected:''};
  reset.addEventListener('click',()=>chooseWindComparisonPeriod(view,''));
 }
 view.data={dep,arr,history,own,forecastRows};view.pairedEndpoints=pairedEndpoints;
 const key=history?JSON.stringify([history.stationId,history.depart,history.arrive,history.points.map(p=>p.from)]):'';
 if(view.historyKey!==key){
  view.historyKey=key;if(!history?.points.some(p=>p.from===view.selected))view.selected='';
 }
 view.historyCanvas=historyCanvas;
 if(periodHost){periodHost.hidden=true;if(historyCanvas)historyCanvas.after(view.time);}
 view.time.hidden=!history?.points.length||!historyCanvas;
 bindWindComparisonCanvas(view,historyCanvas);
 drawWindComparisonPlot(view);syncWindCurveSelection(view);
}

function renderFormWindComparison(){
 const draft=deps.formOwnWindEntry(),saved=deps.entries.find(e=>e.id===deps.editing);
 const candidate=saved?{...saved,depart:draft.depart,arrive:draft.arrive,from:deps.$('from').value,harbourPosition:deps.dmiPosition(deps.dmiStates.dep),windHistory:deps.historyState.reading}:null;
 const forecastRows=candidate&&candidate.depart&&candidate.arrive?GraceLog.comparableForecast(candidate).rows:[];
 renderWindComparison(deps.$('wind-comparison'),deps.dmiStates.dep.reading,deps.dmiStates.arr.reading,deps.historyState.reading,{sample:draft.ownWindSample,unit:draft.ownWindUnit,at:draft.ownWindAt,gust:draft.gust,origin:draft.ownWindOrigin,observations:draft.additionalWindObservations},deps.$('wind-period-controls'),deps.$('history-result').historyCanvas??null,false,forecastRows);
}

function windHistoryStations(){
 const choices=new Map();
 for(const state of Object.values(deps.dmiStates)){
  const role=state===deps.dmiStates.dep?'afgang':'ankomst',w=state.reading;
  const options=[...state.stations,...[w,w?.gust,w?.peakWind].filter(m=>m?.stationId).map(m=>({id:m.stationId,name:m.stationName,distanceKm:m.distanceKm}))];
  for(const s of options){
   const existing=choices.get(s.id)??{id:s.id,name:s.name,distances:{}};if(!deps.meaningfulStationName(existing.name)&&deps.meaningfulStationName(s.name))existing.name=s.name;if(Number.isFinite(s.lat)&&Number.isFinite(s.lon)){existing.lat=s.lat;existing.lon=s.lon;}
   if(Number.isFinite(s.distanceKm))existing.distances[role]=s.distanceKm;choices.set(s.id,existing);
  }
 }
 if(deps.historyState.reading&&!choices.has(deps.historyState.reading.stationId))choices.set(deps.historyState.reading.stationId,{id:deps.historyState.reading.stationId,name:deps.historyState.reading.stationName,distances:{}});
 if(deps.historyState.reading){
  const r=deps.historyState.reading,x=choices.get(r.stationId);
  // Only restore saved distance for a still-matching route.
  if(deps.historyState.key.startsWith(JSON.stringify([windHistoryRouteKey()]).slice(0,-1)+',')&&x){if(Number.isFinite(r.distanceDepartureKm)&&!Number.isFinite(x.distances.afgang))x.distances.afgang=r.distanceDepartureKm;if(Number.isFinite(r.distanceArrivalKm)&&!Number.isFinite(x.distances.ankomst))x.distances.ankomst=r.distanceArrivalKm;}
 }
 if(deps.historyState.choice&&!choices.has(deps.historyState.choice))choices.set(deps.historyState.choice,{id:deps.historyState.choice,name:'Station '+deps.historyState.choice,distances:{}});
 const ports=Object.values(deps.dmiStates).flatMap(state=>{const p=deps.dmiPosition(state);return p?[{...p,role:state===deps.dmiStates.dep?'afgang':'ankomst'}]:[];});
 for(const s of choices.values())s.name=deps.stationLabel(s,deps.mapStationCoordinate(s,ports));
 return choices;
}

function historyAutoStation(){
 const state=deps.dmiStates.dep,w=state.reading,choices=windHistoryStations();
 const id=state.stationChoice||w?.stationId||w?.gust?.stationId||w?.peakWind?.stationId||state.stations[0]?.id||deps.historyState.reading?.stationId||'';
 return id?choices.get(id)??{id,name:'Station '+id,distances:{}}:null;
}

function historyStation(){return deps.historyState.choice?windHistoryStations().get(deps.historyState.choice)??null:historyAutoStation();}

function windHistoryRouteKey(){return JSON.stringify([deps.$('depart').value,deps.$('arrive').value,deps.dmiPort(deps.dmiStates.dep),deps.dmiPort(deps.dmiStates.arr),deps.dmiPosition(deps.dmiStates.dep),deps.dmiPosition(deps.dmiStates.arr)]);}

function windHistoryKey(){return JSON.stringify([windHistoryRouteKey(),historyStation()?.id??'']);}

function stopWindHistory(){
 clearTimeout(deps.historyState.timer);deps.historyState.timer=null;
 deps.historyState.generation++;deps.historyState.controller?.abort();deps.historyState.controller=null;deps.$('history-fetch').disabled=false;deps.renderTripWeatherProgress();
}

function historyStatus(msg,kind=''){deps.$('history-status').textContent=msg;deps.$('history-status').dataset.kind=kind;deps.renderTripWeatherProgress();}

function drawWindValueLabels(c,w,series,x,y,L,R,plotBottom,chosen=null,labelTop=0,blocked=[],background='#fff'){
 const maxima=[],segments=[];
 for(const [key,,color,dashed] of series){
  let maxPoint=null,previous=null;
  const full=GraceLog.fullTripHourBounds(w.depart,w.arrive);
  for(const p of w.points){
   if(!Number.isFinite(p[key])){previous=null;continue;}
   const point={time:Date.parse(p.from),x:x(Date.parse(p.to)),y:y(p[key]),value:p[key]};
   if(chosen?p.from===chosen.from:(GraceLog.isFullTripHour(Date.parse(p.to),full)&&(!maxPoint||point.value>maxPoint.value)))maxPoint=point;
   if(GraceLog.isFullTripHour(Date.parse(p.to),full)){if(previous&&point.time-previous.time===3600000)segments.push([previous,point]);previous=point;}else previous=null;
  }
  if(maxPoint)maxima.push({...maxPoint,key,color,dashed});
 }
 if(!maxima.length)return;
 c.font='400 14px system-ui, sans-serif';c.textAlign='center';c.textBaseline='middle';
 const labelBounds=[],height=20,gap=8,edge=3,minX=L+edge,maxX=R-edge,minY=labelTop+edge,maxY=plotBottom-edge;
 const overlaps=(a,b,pad=3)=>a.left<b.right+pad&&a.right>b.left-pad&&a.top<b.bottom+pad&&a.bottom>b.top-pad;
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 // Apply the same collision-aware placement to selected-hour values or maxima.
 // Each available series keeps its own label, even when values coincide.
 for(const m of [...maxima].reverse()){
  const text=deps.fixed1(m.value),measured=typeof c.measureText==='function'?c.measureText(text).width:text.length*8.5;
  const width=Math.ceil(measured)+10;
  const preferred=m.key==='mean'?1:-1;
  let best=null,bestCost=Infinity;
  function candidate(cx,cy){
   const left=clamp(cx-width/2,minX,maxX-width),top=clamp(cy-height/2,minY,maxY-height);
   const box={left,top,right:left+width,bottom:top+height};
   if(labelBounds.some(b=>overlaps(box,b))||blocked.some(b=>overlaps(box,b,3)))return;
   if(maxima.some(p=>overlaps(box,{left:p.x-4,right:p.x+4,top:p.y-4,bottom:p.y+4},2)))return;
   const Cx=left+width/2,Cy=top+height/2,dx=Cx-m.x,dy=Cy-m.y;
   let cost=Math.hypot(dx,dy)+Math.abs(dx)*.25+(dy*preferred<0?5:0);
   // Strongly prefer positions clear of the curves. A white label remains
   // legible if close, intersecting traces make a clear position impossible.
   for(const [a,b] of segments){
    if(b.x<box.left||a.x>box.right)continue;
    const at=v=>a.y+(b.y-a.y)*(v-a.x)/(b.x-a.x);
    const y1=at(Math.max(a.x,box.left)),y2=at(Math.min(b.x,box.right));
    if(Math.max(y1,y2)>=box.top&&Math.min(y1,y2)<=box.bottom)cost+=45;
   }
   if(cost<bestCost){bestCost=cost;best={...box,cx:Cx,cy:Cy};}
  }
  for(const sign of [preferred,-preferred]){
   for(const extra of [0,18,36,60]){
    for(const offset of [0,width+gap,-width-gap,(width+gap)/2,-(width+gap)/2])candidate(m.x+offset,m.y+sign*(height/2+gap+extra));
   }
  }
  candidate(m.x-width/2-gap,m.y);candidate(m.x+width/2+gap,m.y);
  if(!best)for(let cy=minY+height/2;cy<=maxY-height/2;cy+=height+4)for(let cx=minX+width/2;cx<=maxX-width/2;cx+=width+4)candidate(cx,cy);
  if(!best)continue;
  labelBounds.push(best);
  // A small leader line makes shifted labels unambiguous.
  const ex=clamp(m.x,best.left,best.right),ey=clamp(m.y,best.top,best.bottom);
  c.strokeStyle=m.color;c.lineWidth=1.2;
  if(typeof c.setLineDash==='function')c.setLineDash(m.dashed?[3,3]:[]);
  c.beginPath();c.moveTo(m.x,m.y);c.lineTo(ex,ey);c.stroke();
  if(typeof c.setLineDash==='function')c.setLineDash([]);
  c.fillStyle=m.color;c.beginPath();c.arc(m.x,m.y,m.dashed?5.5:3.8,0,Math.PI*2);
  if(m.dashed){c.lineWidth=1.6;c.stroke();}else c.fill();
  c.fillStyle=background;c.fillRect(best.left,best.top,width,height);
  // Matching colors identify the variable; dashed borders identify forecast labels.
  if(m.dashed&&typeof c.strokeRect==='function'){
   c.lineWidth=1;if(typeof c.setLineDash==='function')c.setLineDash([3,3]);
   c.strokeRect(best.left+.5,best.top+.5,width-1,height-1);
   if(typeof c.setLineDash==='function')c.setLineDash([]);
  }
  c.fillStyle=m.color;c.fillText(text,best.cx,best.cy);
 }
}

function selectedGustComparison(point,series,full){
 if(!point||!GraceLog.isFullTripHour(Date.parse(point.to),full)||!series.some(s=>s[0]==='gust')||!series.some(s=>s[0]==='forecastGust'))return null;
 const en=deps.language==='en',locale=en?'en-GB':'da-DK',format=n=>n.toLocaleString(locale,{minimumFractionDigits:1,maximumFractionDigits:1});
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const period=clock.format(new Date(point.from))+'–'+clock.format(new Date(point.to));
 const label=(en?'Gusts':'Vindstød')+' · '+period;
 const measured=Number.isFinite(point.gust),forecast=Number.isFinite(point.forecastGust);
 const values=(en?'Observed ':'Målt ')+(measured?format(point.gust):'–')+(en?' · forecast ':' · udsigt ')+(forecast?format(point.forecastGust):'–')+' m/s';
 let message;
 if(!measured||!forecast)message=en?'Comparison data missing':'Måling eller udsigt mangler';
 else{
  // Report the observed direction rather than the algebraic sign of the forecast error.
  const delta=point.gust-point.forecastGust,amount=Math.abs(delta);
  const magnitude=amount<.05?(en?'Less than ':'Under ')+format(.1):format(amount);
  if(amount<1e-9)message=en?'Observed gust matched forecast':'Måling og udsigt var ens';
  else if(en)message=magnitude+' m/s '+(delta>0?'stronger':'weaker')+' than forecast';
  else message=magnitude+' m/s '+(delta>0?'kraftigere':'svagere')+' end ventet';
 }
 return {lines:[label,values,message],summary:label+'. '+values+'. '+message+'.'};
}

function drawSelectedGustComparison(c,info,W,selectedX,theme=null){
 const {lines}=info,height=59;
 c.font='400 13px system-ui, sans-serif';c.textAlign='center';c.textBaseline='middle';
 const getWidth=t=>typeof c.measureText==='function'?c.measureText(t).width:t.length*7.5;
 const width=Math.min(W-16,Math.ceil(Math.max(...lines.map(getWidth)))+18);
 const left=Math.max(8,Math.min(W-8-width,selectedX-width/2)),top=5,center=left+width/2;
 c.fillStyle=theme?.getPropertyValue('--bg').trim()||'#eaf3f7';c.fillRect(left,top,width,height);
 c.strokeStyle='#c9dde4';c.lineWidth=1;if(typeof c.strokeRect==='function')c.strokeRect(left,top,width,height);
 c.fillStyle=theme?.getPropertyValue('--ink').trim()||'#19475b';
 for(let i=0;i<lines.length;i++)c.fillText(lines[i],center,top+12+i*17,width-10);
}

function graphBounds(depart,arrive){
 const bounds=GraceLog.windHistoryBounds(depart,arrive);if(bounds)return bounds;
 const a=GraceLog.danishUtc(depart),b=GraceLog.danishUtc(arrive);
 if(a===null||b===null||b<a)return null;
 const start=Math.floor(a/3600000)*3600000,end=Math.max(start+3600000,Math.ceil(b/3600000)*3600000);
 return {start,end,count:(end-start)/3600000};
}

function graphEndpointReadings(dep,arr){
 const values=[];
 for(const [role,w] of [['Afgang',dep],['Ankomst',arr]]){
  if(!w)continue;
  const time=GraceLog.danishUtc(w.depart);if(!Number.isFinite(time))continue;
  for(const [kind,m,value,label] of [['mean',w,w.speed,GraceLog.dmiWindLabels.current],['peak',w.peakWind,w.peakWind?.value,deps.term('dmiPeak')],['gust',w.gust,w.gust?.value,GraceLog.dmiWindLabels.gust]]){
   if(!validWindBar(value))continue;
   values.push({role,time,kind,value,label,stationName:m?.stationName??'',stationId:m?.stationId??'',detail:[m?.stationName,deps.dmiWindPeriod(w,kind)].filter(Boolean).join(' · ')});
  }
 }
 return values;
}

function windGraphEndpointText(w,stationInHeading=false){
 const endpoints=w.endpointReadings??[];
 if(!endpoints.length)return '';
 const roles=['Afgang','Ankomst'].flatMap(role=>{
  const rows=endpoints.filter(p=>p.role===role);if(!rows.length)return [];
  return [{role,names:[...new Set(rows.map(p=>p.stationName||'Ukendt station'))].join(' / ')}];
 });
 const source=!stationInHeading&&w.stationName?'Målekurver: '+w.stationName+'. ':'';
 const places=roles.length===2&&roles[0].names===roles[1].names?'Afgang og ankomst – '+roles[0].names:roles.map(p=>p.role+' – '+p.names).join(' · ');
 return source+'◇ Ruderne: '+places+'. Det er særskilte målinger, ikke værdier på kurverne. Tryk på en rude for at se vindværdi og måleperiode.';
}

function windGraphContextText(w,series){
 if(!series.length)return '';
 const full=GraceLog.fullTripHourBounds(w.depart,w.arrive),reference=GraceLog.danishUtc(w.depart);
 const partial=w.points.some(p=>!GraceLog.isFullTripHour(Date.parse(p.to),full)&&series.some(([k])=>Number.isFinite(p[k])));
 const context=partial?' Lyse punkter og linjer viser timer, der ikke ligger helt inden for sejladsen, og som derfor ikke medregnes.':'';
 if(!full?.count)return 'Ingen hele klokketimer under sejladsen.'+context;
 const period=windBarShortPeriod(full.start,full.end,reference);
 return 'Statistik: '+full.count+(full.count===1?' hel klokketime':' hele klokketimer')+' ('+period+'). Timer med gyldige data indgår i statistikken. Ved sammenligning kræves både en måling og en prognose.'+context;
}

function windGraphPointAt(canvas,points,clientX,clientY){
 const rect=canvas.getBoundingClientRect(),plot=canvas.windPlot;
 if(!plot||!rect.width||!rect.height)return null;
 const x=(clientX-rect.left)*canvas.historyDrawnWidth/rect.width,y=(clientY-rect.top)*parseFloat(canvas.style.height)/rect.height;
 if(x<plot.left||x>plot.left+plot.width||y<plot.top||y>plot.top+plot.height)return null;
 const time=plot.start+(x-plot.left)/plot.width*(plot.end-plot.start);
 const nearest=points.reduce((best,p)=>!best||Math.abs(Date.parse(p.to)-time)<Math.abs(Date.parse(best.to)-time)?p:best,null);
 if(nearest&&Math.abs(Date.parse(nearest.to)-time)/(plot.end-plot.start)*plot.width<=8)return nearest;
 return points.find(p=>time>=Date.parse(p.from)&&time<Date.parse(p.to))??null;
}

function attachWindGraphNotes(canvas,host,noteHost=host,stationInHeading=false){
 const key=deps.el('p','wind-endpoint-key'),context=deps.el('p','wind-context-key'),readout=deps.el('p','wind-endpoint-detail small');
 readout.hidden=true;readout.setAttribute('role','status');
 canvas.endpointKey=key;canvas.contextKey=context;canvas.windEndpointReadout=readout;canvas.stationInHeading=stationInHeading;
 if(noteHost===host){const timing=deps.el('p','wind-context-key');canvas.timingKey=timing;noteHost.append(timing,context,key);}else noteHost.append(context,key);
 host.append(canvas,readout);
}

function refreshWindGraphNotes(canvas,w,series){
 if(canvas.endpointKey){const text=windGraphEndpointText(w,canvas.stationInHeading);canvas.endpointKey.textContent=text;canvas.endpointKey.hidden=!text;}
 if(canvas.contextKey){const text=windGraphContextText(w,series);canvas.contextKey.textContent=text;canvas.contextKey.hidden=!text;}
 if(canvas.timingKey){const text=deps.windGraphTimingText(w,series);canvas.timingKey.textContent=text;canvas.timingKey.hidden=!text;}
 if(canvas.windEndpointReadout)canvas.windEndpointReadout.hidden=true;
}

function drawGraphEndpoints(c,canvas,endpoints,x,y,L,R){
 canvas.endpointHitTargets=[];
 for(const role of ['Afgang','Ankomst']){
  const points=endpoints.filter(p=>p.role===role).sort((a,b)=>b.value-a.value);if(!points.length)continue;
  const X=x(points[0].time);if(X<L||X>R)continue;
  points.forEach((p,i)=>{
   const color=comparisonSignature(p.kind,deps.historySeries.find(([key])=>key===p.kind),true).color,Y=y(p.value);
   // Nested diamonds retain both colours when measurements have the same value.
   const equalAfter=points.slice(i+1).filter(q=>Math.abs(y(q.value)-Y)<.7).length;
   const r=5+equalAfter*2;
   c.beginPath();c.moveTo(X,Y-r);c.lineTo(X+r,Y);c.lineTo(X,Y+r);c.lineTo(X-r,Y);c.closePath();c.fillStyle=canvas.comparisonStyle?getComputedStyle(document.documentElement).getPropertyValue('--white').trim():'#fff';c.fill();c.strokeStyle=color;c.lineWidth=1.8;c.stroke();
   canvas.endpointHitTargets.push({...p,x:X,y:Y,r});
  });
 }
}

function drawWindHistory(canvas,w,selected='',series=deps.historySeries){
 if(typeof canvas.getContext!=='function')return;
 const c=canvas.getContext('2d');if(!c)return;
 refreshWindGraphNotes(canvas,w,series);
 const full=GraceLog.fullTripHourBounds(w.depart,w.arrive),W=Math.max(220,Math.round(canvas.clientWidth||680)),chosen=w.points.find(p=>p.from===selected),comparison=selectedGustComparison(chosen,series,full),annotationHeight=comparison?66:0;
 const own=w.ownObservations??[],endpoints=w.endpointReadings??[],max=Math.max(5,...endpoints.map(p=>p.value),...w.points.flatMap(p=>series.map(([k])=>p[k]).filter(Number.isFinite)),...own.flatMap(o=>[o.speed,o.gust].filter(Number.isFinite))),comparisonStyle=!!canvas.comparisonStyle,step=comparisonStyle?1:max<=5?1:max<=10?2:max<=25?5:max<=60?10:20,top=comparisonStyle?Math.floor(max)+1:Math.ceil(max/step)*step;
 // Reserve sufficient vertical plot space for every whole m/s tick.
 const H=Math.max(W<420?320:Math.max(330,Math.min(450,Math.round(W*.43)+20)),comparisonStyle?top*15+127:0)+annotationHeight;
 const dpr=Math.max(1,Math.min(3,Number(window.devicePixelRatio)||1));
 canvas.style.height=H+'px';canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 if(typeof c.setTransform==='function')c.setTransform(dpr,0,0,dpr,0,0);
 canvas.historyDrawnWidth=W;canvas.windSelection=selected;canvas.windAxisStep=step;canvas.windAxisTop=top;
 const L=W<420?Math.min(110,Math.floor(W*.43)):125,R=W<420?18:30,T=62+annotationHeight,B=65,plotW=W-L-R,plotH=H-T-B;
 const bounds=graphBounds(w.depart,w.arrive),start=bounds.start,end=bounds.end,count=bounds.count;
 // Equal time margins outside the actual trip, retaining every measured hour.
 const a=GraceLog.danishUtc(w.depart),b=GraceLog.danishUtc(w.arrive);
 const padding=Math.max(3600000,a-start,end-b,(b-a)*0.05),hour=3600000,plotStart=a-padding,plotEnd=b+padding;
 canvas.windPlot={left:L,top:T,width:plotW,height:plotH,start:plotStart,end:plotEnd};
 const x=t=>L+(t-plotStart)/(plotEnd-plotStart)*plotW,y=v=>T+plotH-v/top*plotH;
 const theme=comparisonStyle?getComputedStyle(document.documentElement):null,background=theme?.getPropertyValue('--white').trim()||'#fff',ink=theme?.getPropertyValue('--ink').trim()||'#294653',grid=theme?.getPropertyValue('--line').trim()||'#d9e3e7';
 c.fillStyle=background;c.fillRect(0,0,W,H);c.font='15px system-ui, sans-serif';c.lineWidth=1;c.textAlign='right';c.textBaseline='middle';
 if(chosen){c.fillStyle=theme?.getPropertyValue('--night-surface-e5f1f3').trim()||'#dcebf6';c.fillRect(x(Date.parse(chosen.from)),T,x(Date.parse(chosen.to))-x(Date.parse(chosen.from)),plotH);}
 c.fillStyle=theme?.getPropertyValue('--night-surface-f2f6f7').trim()||'#eef2f3';c.fillRect(L,T,x(a)-L,plotH);c.fillRect(x(b),T,W-R-x(b),plotH);
 let priorClass=null;
 for(let v=0;v<=top;v+=step){const Y=y(v),windClass=GraceLog.windClass(v).label;c.strokeStyle=grid;c.beginPath();c.moveTo(L,Y);c.lineTo(W-R,Y);c.stroke();c.fillStyle=ink;c.font='11px system-ui, sans-serif';c.fillText((!comparisonStyle||priorClass!==windClass?windClass+' · ':'')+v,L-7,Y,L-12);priorClass=windClass;}
 c.textAlign='left';c.font='12px system-ui, sans-serif';c.fillText('Beaufort · m/s',8,11+annotationHeight);
 const fmtTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const fmtDay=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',day:'2-digit',month:'2-digit'});
 const showDate=fmtDay.format(new Date(start))!==fmtDay.format(new Date(end));

 const tickHours=Math.max(1,Math.ceil((plotEnd-plotStart)/hour/Math.max(1,Math.floor(plotW/58)))),selectedTick=chosen?Date.parse(chosen.to):null;
 let tickTimes=[];for(let t=Math.ceil(plotStart/hour)*hour;t<=plotEnd;t+=tickHours*hour)tickTimes.push(t);
 const lastTick=Math.floor(plotEnd/hour)*hour;if(tickTimes.at(-1)!==lastTick&&x(lastTick)-x(tickTimes.at(-1))>=46)tickTimes.push(lastTick);
 if(selectedTick!==null)tickTimes=[...tickTimes.filter(t=>Math.abs(x(t)-x(selectedTick))>=42),selectedTick].sort((a,b)=>a-b);
 c.textAlign='center';
 for(const t of tickTimes){
  c.font=t===selectedTick?'600 13px system-ui, sans-serif':'12px system-ui, sans-serif';
  c.fillStyle=t===selectedTick?deps.termColor('mean'):ink;
  c.fillText(fmtTime.format(new Date(t)),x(t),H-B+19);
  if(showDate)c.fillText(fmtDay.format(new Date(t)),x(t),H-B+37);
 }
 if(comparisonStyle&&series.some(([k])=>k==='mean')&&series.some(([k])=>k==='forecastWind')){
  let prev=null;canvas.windShadedSegments=0;
  const shade=(a,b)=>{
   const da=a.f-a.m,db=b.f-b.m;
   if(da===0&&db===0)return;
   if(da*db<0){const f=da/(da-db),mid={t:a.t+(b.t-a.t)*f,m:a.m+(b.m-a.m)*f,f:a.m+(b.m-a.m)*f};shade(a,mid);shade(mid,b);return;}
   c.fillStyle=deps.termColor(da+db>0?'over':'under');c.globalAlpha=.16;c.beginPath();c.moveTo(x(a.t),y(a.m));c.lineTo(x(b.t),y(b.m));c.lineTo(x(b.t),y(b.f));c.lineTo(x(a.t),y(a.f));c.closePath();c.fill();c.globalAlpha=1;canvas.windShadedSegments++;
  };
  for(const p of w.points){const t=Date.parse(p.to);if(!GraceLog.isFullTripHour(t,full)||!Number.isFinite(p.mean)||!Number.isFinite(p.forecastWind)){prev=null;continue;}const item={t,m:p.mean,f:p.forecastWind};if(prev&&t-prev.t===3600000)shade(prev,item);prev=item;}
 }else canvas.windShadedSegments=0;
 canvas.windGustStems=0;
 const orderedSeries=comparisonStyle?[...series].sort((a,b)=>Number(!!a[3])-Number(!!b[3])):series;
 canvas.windDrawOrder=orderedSeries.map(s=>s[0]);
 for(const spec of orderedSeries){
  const [key,,color,dashed]=spec,signature=comparisonSignature(key,spec);
  const paired=comparisonStyle&&series.some(([k])=>k===({gust:'forecastGust',mean:'forecastWind',forecastGust:'gust',forecastWind:'mean'}[key]));
  // Forecast dashes retain their center coordinates. A thin contrasting outline
  // reveals dashes even when the underlying solid observation is identical.
  const strokeSeries=width=>{if(paired&&dashed){c.strokeStyle=background;c.lineWidth=width+1.6;c.stroke();c.strokeStyle=color;}c.lineWidth=width;c.stroke();};
  if(comparisonStyle&&signature.line==='vertical'){
   const base=key==='gust'?'mean':'forecastWind',hasBase=series.some(([k])=>k===base);
   c.strokeStyle=color;c.fillStyle=color;c.lineWidth=paired&&!dashed?3.5:1.8;
   for(const p of w.points){if(!Number.isFinite(p[key]))continue;const at=Date.parse(p.to),partial=!GraceLog.isFullTripHour(at,full),X=x(at),Y=y(p[key]);c.globalAlpha=partial?.48:1;
    if(hasBase&&Number.isFinite(p[base])){c.setLineDash(signature.dashed?signature.dash:[]);c.beginPath();c.moveTo(X,y(p[base]));c.lineTo(X,Y);strokeSeries(paired&&!dashed?3.5:1.5);canvas.windGustStems++;}
    c.setLineDash([]);c.beginPath();c.arc(X,Y,dashed?(paired?5.5:3.5):3,0,Math.PI*2);if(signature.marker==='open'){c.strokeStyle=color;c.lineWidth=1.5;c.stroke();}else c.fill();c.globalAlpha=1;
   }continue;
  }
  c.strokeStyle=color;c.fillStyle=color;c.lineWidth=dashed?1.5:paired?3.5:1.7;
  if(typeof c.setLineDash==='function')c.setLineDash(dashed?(comparisonStyle?signature.dash:[7,5]):[]);
  let previous=null;c.beginPath();
  for(const p of w.points){
   const t=Date.parse(p.from),v=p[key];if(!Number.isFinite(v)){previous=null;continue;}
   const X=x(t+3600000),Y=y(v);
   // Only join values for consecutive complete hours, never interpolate
   // across departure/arrival using a measurement that extends outside the trip.
   if(!GraceLog.isFullTripHour(Date.parse(p.to),full)){previous=null;continue;}
   if(previous!==null&&t-previous===3600000)c.lineTo(X,Y);else c.moveTo(X,Y);
   previous=t;
  }
  strokeSeries(dashed?1.5:paired?3.5:1.7);
  // Draw only genuine consecutive pairs at the trip edges in a paler style.
  // This is a visual connection, never a new measurement or statistic.
  c.globalAlpha=.5;c.lineWidth=dashed?1.35:1.45;c.beginPath();
  let contextPrevious=null;
  for(const p of w.points){
   const t=Date.parse(p.to),v=p[key],eligible=GraceLog.isFullTripHour(t,full);
   if(!Number.isFinite(v)){contextPrevious=null;continue;}
   if(contextPrevious&&t-contextPrevious.t===3600000&&(!eligible||!contextPrevious.eligible)){
    c.moveTo(x(contextPrevious.t),y(contextPrevious.v));c.lineTo(x(t),y(v));
   }
   contextPrevious={t,v,eligible};
  }
  strokeSeries(dashed?1.35:paired?2.8:1.45);c.globalAlpha=1;
  if(typeof c.setLineDash==='function')c.setLineDash([]);
  const mark=(p,r)=>{const X=x(Date.parse(p.to)),Y=y(p[key]),context=!GraceLog.isFullTripHour(Date.parse(p.to),full);c.globalAlpha=context ? .48 : 1;c.beginPath();c.arc(X,Y,paired&&dashed?Math.max(5,r+1):r,0,Math.PI*2);
   if((comparisonStyle?signature.marker==='open':dashed)||context){if(!paired||!dashed){c.fillStyle=background;c.fill();}c.strokeStyle=color;c.lineWidth=context?1.8:1.3;c.stroke();c.fillStyle=color;}else c.fill();
   c.globalAlpha=1;
  };
  const showAll=count<=Math.min(96,Math.floor(plotW/5));
  for(const p of w.points)if(Number.isFinite(p[key])&&(showAll||!GraceLog.isFullTripHour(Date.parse(p.to),full)))mark(p,GraceLog.isFullTripHour(Date.parse(p.to),full)?(dashed?2.7:2.9):3.6);
  if(chosen&&Number.isFinite(chosen[key]))mark(chosen,5);
 }
 if(chosen&&typeof c.strokeRect==='function'){c.strokeStyle='#6b9bbb';c.lineWidth=1.5;c.strokeRect(x(Date.parse(chosen.from)),T,x(Date.parse(chosen.to))-x(Date.parse(chosen.from)),plotH);}
 // Boundary captions have their own reserved space outside the plot.
 const boundaryLabels=[['Afgang',a],[w.active?'Nu':'Ankomst',b]].map(([label,t])=>{
  const X=x(t);c.strokeStyle='#4b626e';c.lineWidth=1.6;c.beginPath();c.moveTo(X,T);c.lineTo(X,H-B);c.stroke();
  const text=label+' '+fmtTime.format(new Date(t));c.font='600 12px system-ui, sans-serif';
  const width=c.measureText(text).width+8,center=Math.max(4+width/2,Math.min(W-4-width/2,X));
  return {text,width,center};
 });
 const [leftLabel,rightLabel]=boundaryLabels,overlap=leftLabel.center+leftLabel.width/2+8>rightLabel.center-rightLabel.width/2;
 boundaryLabels.forEach(({text,width,center},i)=>{
  const Y=T-(overlap&&i===0?32:12);
  c.fillStyle=background;c.fillRect(center-width/2,Y-8,width,16);
  c.fillStyle=ink;c.font='600 12px system-ui, sans-serif';c.textAlign='center';c.fillText(text,center,Y);
 });
 // Own observations are discrete, not hourly means; never connect the dots.
 canvas.ownWindHitTargets=[];
 for(const o of own){
  for(const [kind,v,r] of [['speed',o.speed,5],['gust',o.gust,7]]){
   if(!Number.isFinite(v))continue;
   const X=x(o.time),Y=y(v);c.beginPath();c.arc(X,Y,r,0,Math.PI*2);
   const signature=comparisonSignature(kind==='speed'?'ownMean':'ownGust');
   if(signature.marker==='filled'){c.fillStyle=signature.color;c.fill();c.strokeStyle=background;c.lineWidth=1.5;c.stroke();}
   else{c.strokeStyle=signature.color;c.lineWidth=1.7;c.stroke();}
   canvas.ownWindHitTargets.push({x:X,y:Y,observation:o,kind,value:v});
  }
 }
 const plotted=w.points.flatMap(p=>series.filter(([key])=>Number.isFinite(p[key])).map(([key])=>({x:x(Date.parse(p.to)),y:y(p[key])})));
 drawGraphEndpoints(c,canvas,endpoints,x,y,L,W-R);
 const blocks=canvas.endpointHitTargets.map(p=>({left:p.x-p.r-2,right:p.x+p.r+2,top:p.y-p.r-2,bottom:p.y+p.r+2}));
 for(const p of canvas.ownWindHitTargets)blocks.push({left:p.x-8,right:p.x+8,top:p.y-8,bottom:p.y+8});
 for(const p of plotted)blocks.push({left:p.x-3,right:p.x+3,top:p.y-3,bottom:p.y+3});
 drawWindValueLabels(c,w,comparisonStyle?(canvas.windLabelSeries??series):series,x,y,L,W-R,H-B,chosen??null,T,blocks,background);
 if(comparison)drawSelectedGustComparison(c,comparison,W,x(selectedTick),theme);
}

function mountWindCurve(canvas,w,series=deps.historySeries){
 canvas.windSelection='';canvas.windCurveData=w;canvas.windCurveSeries=series;
 drawWindHistory(canvas,w,'',series);
 if(typeof ResizeObserver==='function'){
  const observer=new ResizeObserver(()=>{const width=Math.round(canvas.clientWidth||0);if(width>0&&width!==canvas.historyDrawnWidth)drawWindHistory(canvas,canvas.windCurveData??w,canvas.windSelection,canvas.windCurveSeries??series);});
  observer.observe(canvas);canvas.windObserver=observer;
 }
 if(canvas.comparisonStyle&&typeof MutationObserver==='function'){const observer=new MutationObserver(()=>{if(!canvas.hidden&&canvas.clientWidth)drawWindHistory(canvas,canvas.windCurveData??w,canvas.windSelection,canvas.windCurveSeries??series);});observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-display']});canvas.windThemeObserver=observer;}
}

function disconnectWindCurve(container){if(container?.historyCanvas?.windObserver)container.historyCanvas.windObserver.disconnect();container?.historyCanvas?.windThemeObserver?.disconnect();}

function syncWindCurveSelection(view){
 const canvas=view.historyCanvas,w=view.data?.history,selected=view.selected;
 if(!canvas||!w||canvas.windSelection===selected)return;
 canvas.windSelection=selected;drawWindHistory(canvas,canvas.windCurveData??w,selected,canvas.windCurveSeries??deps.historySeries);
}

function historyDistance(w,role,reading){
 const saved=role==='afgang'?w.distanceDepartureKm:w.distanceArrivalKm;
 if(Number.isFinite(saved))return saved;
 const measurement=[reading,reading?.gust,reading?.peakWind].find(m=>m?.stationId===w.stationId&&Number.isFinite(m.distanceKm));
 return measurement?.distanceKm??null;
}

function historySourceText(w,dep,arr){
 const a=historyDistance(w,'afgang',dep),b=historyDistance(w,'ankomst',arr),parts=[];
 if(Number.isFinite(a)&&Number.isFinite(b)&&deps.fmt(a,1)===deps.fmt(b,1))return deps.fmt(a,1)+' km fra både afgangs- og ankomsthavnen';
 if(Number.isFinite(a))parts.push(deps.fmt(a,1)+' km fra afgangshavnen');
 if(Number.isFinite(b))parts.push(deps.fmt(b,1)+' km fra ankomsthavnen');
 return parts.length?parts.join(' · '):'Afstanden til havnene er ikke gemt for denne station.';
}

function historyGustComparisons(w,dep,arr){
 const lines=[];
 for(const [label,reading] of [['Afgang',dep],['Ankomst',arr]]){
  const g=reading?.gust;
  if(!g)continue;
  if(g.stationId!==w.stationId){
   lines.push(label+': vindstødet er fra en anden station ('+g.stationName+').');continue;
  }
  const point=w.points.find(p=>Date.parse(p.to)===Date.parse(g.observedAt)&&Number.isFinite(p.gust));
  if(!point){
   lines.push(label+': vindstødet dækker ikke en time med en tilsvarende grafværdi.');continue;
  }
  const delta=Math.round((point.gust-g.value)*10)/10;
  lines.push(label+' · '+deps.windTimeRange(Date.parse(point.from),Date.parse(point.to))+': DMI-observation '+deps.unit(g.value,'m/s',1)+' · historisk vindstød '+deps.unit(point.gust,'m/s',1)+'. '+(delta===0?'Samme værdi (på én decimal).':'Forskel '+(delta>0?'+':'')+deps.fmt(delta,1)+' m/s. Samme station, måletype og time. Forskellen kan fx skyldes en senere korrektion. Den præcise årsag fremgår ikke af data.'));
 }
 return lines;
}

function populateHistoryComparisons(box,w,dep,arr){
 box.replaceChildren();
 const differences=[];
 for(const [label,reading] of [['Afgang',dep],['Ankomst',arr]]){
  const g=reading?.gust;if(!g||g.stationId!==w.stationId)continue;
  const point=w.points.find(p=>Date.parse(p.to)===Date.parse(g.observedAt)&&Number.isFinite(p.gust));
  if(point&&Math.abs(point.gust-g.value)>=0.05)differences.push(label+': '+deps.unit(g.value,'m/s',1)+' (observation) / '+deps.unit(point.gust,'m/s',1)+' (klimadata), samme station og time.');
 }
 if(differences.length)box.append(deps.el('p','help',differences.join(' · ')+' Historiske data kan være korrigeret.'));
 box.hidden=!differences.length;
}

function refreshWindHistoryComparison(){
 if(!deps.historyState.reading)return;
 const canvas=deps.$('history-result').historyCanvas;if(canvas?.windCurveData){canvas.windCurveData={...canvas.windCurveData,endpointReadings:graphEndpointReadings(deps.dmiStates.dep.reading,deps.dmiStates.arr.reading)};if(canvas.endpointKey)canvas.endpointKey.hidden=!canvas.windCurveData.endpointReadings.length;drawWindHistory(canvas,canvas.windCurveData,canvas.windSelection,canvas.windCurveSeries??deps.historySeries);}
 const info=[...deps.$('history-extras').children].find(n=>n.className==='info-box');
 const box=info&&[...info.children].find(n=>n.className==='history-comparisons');
 if(box)populateHistoryComparisons(box,deps.historyState.reading,deps.dmiStates.dep.reading,deps.dmiStates.arr.reading);
}

function appendWindHistory(container,w,dep=null,arr=null,extras=container){
 const bounds=GraceLog.windHistoryBounds(w.depart,w.arrive);
 if(!bounds)return;
 container.append(deps.el('strong','history-source-title','Målestation: '+w.stationName));
 container.append(deps.el('p','history-source-line',historySourceText(w,dep,arr)+' · Samme station for alle tre kurver.'));
 container.append(deps.el('p','history-period','Sejlads: '+deps.dtformat(w.depart)+' – '+deps.dtformat(w.arrive)+' · Dansk tid'));
 const legend=deps.el('div','wind-edit-legend'),measured=deps.el('div','analysis-legend-group');
 for(const [,label,color] of deps.historySeries){const line=deps.el('div','analysis-legend-item'),swatch=deps.el('i','analysis-line-key');swatch.style.color=color;line.append(swatch,deps.el('span','',label));measured.append(line);}
 legend.append(measured);
 const ownLegend=deps.appendOwnWindLegend(legend);ownLegend.hidden=!w.ownObservations?.length;
 const canvas=deps.el('canvas');canvas.ownLegend=ownLegend;
 w={...w,endpointReadings:graphEndpointReadings(dep,arr)};
 canvas.setAttribute('aria-label','DMI · Vindmålinger, historiske timeværdier fra '+w.stationName+'. '+deps.historySeries.map(([key,label])=>{const v=GraceLog.windHistoryMax(w,key);return Number.isFinite(v)?label+': højeste værdi '+deps.fixed1(v)+' m/s':label+': ingen måling';}).join('. ')+'. Afgangs- og ankomstmålinger vises separat. Klik på grafen for at vælge en time.');container.append(legend);attachWindGraphNotes(canvas,container,container,!!w.stationName);container.historyCanvas=canvas;mountWindCurve(canvas,w);deps.attachOwnWindPointReadout(canvas);
 container.append(deps.el('p','history-caption','Grå felter viser tiden før afgang og efter ankomst. Tryk på grafen for at se måleperioden.'));
 deps.appendWindHistoryInfo(extras,w,dep,arr);
}
 return Object.freeze({comparisonSignature,comparisonSymbol,appendWindHistory,attachWindGraphNotes,disconnectWindCurve,drawWindHistory,graphBounds,graphEndpointReadings,historyAutoStation,historySourceText,historyStation,historyStatus,mountWindCurve,populateHistoryComparisons,refreshWindHistoryComparison,renderFormWindComparison,selectedGustComparison,stopWindHistory,windBarClock,windBarShortPeriod,windGraphContextText,windGraphPointAt,windHistoryKey,windHistoryRouteKey,windHistoryStations});
 }
 root.GraceWindCharts=Object.freeze({create});
})(typeof window!=='undefined'?window:globalThis);
