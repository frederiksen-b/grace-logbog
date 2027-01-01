
"use strict";
const GraceDmi=(()=>{
 const BASE='https://opendataapi.dmi.dk/v2/metObs/collections/';
 const defaultPosition={lat:55.723333,lon:11.76};
 const km=(a,b)=>{
   const rad=x=>x*Math.PI/180;
   const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2;
   return 6371*2*Math.asin(Math.sqrt(Math.min(1,h)));
 };
 // Prefer the station name returned for the observation date. When DMI's
 // station-name endpoint does not respond, use the app's offline catalogue
 // matched by ID and actual observation coordinates, not by proximity alone.
 function stationCatalogueName(id,position=null){
   const list=typeof portStationSnapshot==='undefined'?[]:(portStationSnapshot.metObs??[]).filter(s=>s.id===id&&s.name);
   if(position&&Number.isFinite(position.lat)&&Number.isFinite(position.lon))list.sort((a,b)=>km(position,a)-km(position,b)||Number(b.active)-Number(a.active));
   else list.sort((a,b)=>Number(b.active)-Number(a.active));
   return list[0]?.name||'DMI-station '+id;
 }
 function danishTime(s){return GraceLog.danishUtc(s);}
 function localTime(iso){return new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',dateStyle:'short',timeStyle:'short'}).format(new Date(iso)).replace(/(\d{2})\.(\d{2})$/,'$1:$2');}
 async function query(collection,params,signal){
   const url=BASE+collection+'/items?'+new URLSearchParams(params);
   const r=await fetch(url,{signal,credentials:'omit',cache:'no-store'});
   if(!r.ok){const error=Error('DMI-svar: '+r.status);error.status=r.status;throw error;}
   const j=await r.json();if(!Array.isArray(j.features))throw Error('DMI returnerede ikke målinger.');
   return j.features;
 }
 function candidates(features,pos,t,parameter='wind_speed',min=0,max=100,maxAge=3600000){
   const candidates=[];
   for(const f of features){
     const x=f.properties||{},c=f.geometry?.coordinates;
     if(x.parameterId!==parameter||!Array.isArray(c)||!c.slice(0,2).every(Number.isFinite)||!Number.isFinite(x.value)||x.value<min||x.value>max||typeof x.stationId!=='string')continue;
     const at=Date.parse(x.observed),d=km(pos,{lat:c[1],lon:c[0]});
     if(!Number.isFinite(at)||at>t||at<t-maxAge||d>40)continue;
     candidates.push({x,at,d,lat:c[1],lon:c[0]});
   }
   candidates.sort((a,b)=>a.d-b.d||b.at-a.at);
   return candidates;
 }
 function select(features,pos,t,parameter='wind_speed',min=0,max=100){return candidates(features,pos,t,parameter,min,max)[0]??null;}
 async function observe(pos,from,depart,signal,stationChoice='',previous=null){
   const t=danishTime(depart);if(t===null)throw Error('Kontrollér tidspunktet. Ved skift mellem sommer- og vintertid kan det være tvetydigt.');
   if(t>Date.now())throw Error('Tidspunktet ligger i fremtiden. DMI-målinger kan hentes bagefter.');
   const since=new Date(t-3600000).toISOString(),until=new Date(t).toISOString();
   const dy=40/111,dx=40/(111*Math.cos(pos.lat*Math.PI/180));
   const bbox=[pos.lon-dx,pos.lat-dy,pos.lon+dx,pos.lat+dy].map(v=>v.toFixed(5)).join(',');
   const specs=[['wind','wind_speed',0,100],['gust','wind_gust_always_past1h',0,150],['pressure','pressure_at_sea',800,1100],['temperature','temp_dry',-100,65],['weatherCode','weather',0,199],['cloudCover','cloud_cover',0,112]];
   // The caller supplies previous only for an unchanged lookup key and
   // fill-only operations. Explicit refreshes still request every parameter.
   const old=previous?.depart===depart&&GraceLog.nameKey(previous.from)===GraceLog.nameKey(from)&&(!stationChoice||stationChoice===(previous.stationId||previous.gust?.stationId||previous.peakWind?.stationId))?previous:null;
   const needed=specs.filter(([kind])=>!old||(kind==='wind'?(!Number.isFinite(old.speed)||!old.peakWind):kind==='weatherCode'||kind==='cloudCover'?!old.weatherChecked&&!old[kind]:!old[kind]));
   const results=await Promise.allSettled(needed.map(async ([kind,parameter,min,max])=>{
     const f=await query('observation',{bbox,datetime:since+'/'+until,parameterId:parameter,limit:'1000'},signal);
     return [kind,candidates(f,pos,t,parameter,min,max)];
   }));
   if(signal?.aborted)throw new DOMException('Afbrudt','AbortError');
   const series=Object.fromEntries(results.filter(r=>r.status==='fulfilled').map(r=>r.value));
   const chosen=Object.fromEntries(Object.entries(series).map(([k,v])=>[k,v[0]??null]));
   const stations=new Map();
   for(const c of [...(series.wind??[]),...(series.gust??[])])if(!stations.has(c.x.stationId))stations.set(c.x.stationId,c);
   const options=[...stations.values()].sort((a,b)=>a.d-b.d).slice(0,30);
   const windStationId=stationChoice||old?.stationId||old?.gust?.stationId||old?.peakWind?.stationId||chosen.wind?.x.stationId||chosen.gust?.x.stationId||'';
   chosen.wind=(series.wind??[]).find(c=>c.x.stationId===windStationId)??null;
   chosen.gust=(series.gust??[]).find(c=>c.x.stationId===windStationId)??null;
   // Strictly trailing hour: deduplicate 10-minute observations; no borrowing another station's wind.
   const byTime=new Map();
   for(const c of series.wind??[])if(c.x.stationId===windStationId&&c.at>t-3600000&&!byTime.has(c.at))byTime.set(c.at,c);
   const samples=[...byTime.values()].sort((a,b)=>b.x.value-a.x.value||b.at-a.at).slice(0,6);
   const peak=samples[0]??null;
   if(!old&&!Object.values(chosen).some(Boolean)){
     if(results.every(r=>r.status==='rejected'))throw Error('DMI kunne ikke nås. Prøv igen senere.');
     throw Error('Ingen DMI-målinger fundet inden for 40 km og de sidste 60 minutter.');
   }
   const stationNames=new Map();
   const getName=(x)=>{
     if(!stationNames.has(x.stationId))stationNames.set(x.stationId,query('station',{stationId:x.stationId,datetime:x.observed,limit:'100'},signal).then(f=>f.find(v=>v.properties?.stationId===x.stationId&&v.properties?.name)?.properties.name).catch(()=>null));
     return stationNames.get(x.stationId);
   };
   const toReading=async chosen=>{
     if(!chosen)return null;
     const x=chosen.x,name=await getName(x);
     return {value:x.value,distanceKm:Math.min(40,Math.round(chosen.d*10)/10),stationId:x.stationId,stationName:typeof name==='string'&&name.trim()?name.slice(0,120):stationCatalogueName(x.stationId,chosen),observedAt:x.observed};
   };
   const storedWind=Number.isFinite(old?.speed)&&old.stationId&&old.observedAt?{stationId:old.stationId,observed:old.observedAt}:null;
   const wind=storedWind??chosen.wind?.x;
   const needDirection=!!wind&&!(Number.isFinite(old?.direction)||old?.speed===0);
   const [w,gust,pressure,temperature,weatherCode,cloudCover,directions,peakReading,windStations]=await Promise.all([
     toReading(chosen.wind),toReading(chosen.gust),toReading(chosen.pressure),toReading(chosen.temperature),toReading(chosen.weatherCode),toReading(chosen.cloudCover),
     needDirection?query('observation',{stationId:wind.stationId,parameterId:'wind_dir',datetime:wind.observed,limit:'10'},signal).catch(()=>[]):[],
     toReading(peak),
     Promise.all(options.map(async c=>{const r=await toReading(c);return {id:r.stationId,name:r.stationName,distanceKm:r.distanceKm,lat:c.lat,lon:c.lon};}))
   ]);
   if(signal?.aborted)throw new DOMException('Afbrudt','AbortError');
   const direction=old?.direction??(wind?directions.find(f=>f.properties?.stationId===wind.stationId&&f.properties?.parameterId==='wind_dir'&&Date.parse(f.properties.observed)===Date.parse(wind.observed)&&Number.isFinite(f.properties.value)&&f.properties.value>=0&&f.properties.value<=360)?.properties.value??null:null);
   return {source:'DMI Open Data',from:from.trim(),depart,speed:old?.speed??w?.value??null,direction,distanceKm:storedWind?old.distanceKm:w?.distanceKm??null,stationId:storedWind?old.stationId:w?.stationId??null,stationName:storedWind?old.stationName:w?.stationName??null,observedAt:storedWind?old.observedAt:w?.observedAt??null,gust:old?.gust??gust,peakWind:old?.peakWind??(peakReading?{...peakReading,sampleCount:samples.length}:null),windStationId,windStations,pressure:old?.pressure??pressure,temperature:old?.temperature??temperature,weatherCode:old?.weatherCode??weatherCode,cloudCover:old?.cloudCover??cloudCover,weatherChecked:!!old?.weatherChecked||['weatherCode','cloudCover'].every(kind=>!!old?.[kind]||Object.hasOwn(series,kind))};
 }
 const currentStationNames=new Map();
 function currentMeanReason(result,mean){
   if(mean)return '';
   if(result?.status==='fulfilled')return 'Ingen gyldig DMI-måling · 10-min middelvind inden for 40 km i de seneste 60 minutter.';
   const status=result?.reason?.status;
   if(status===429)return 'DMI har begrænset antallet af opslag (HTTP 429). Prøv Opdatér igen senere.';
   if(Number.isInteger(status))return 'Opslaget efter DMI-måling · 10-min middelvind mislykkedes (HTTP '+status+'). Prøv Opdatér igen senere.';
   return 'Opslaget efter DMI-måling · 10-min middelvind mislykkedes. Kontrollér forbindelsen, og prøv Opdatér.';
 }
 async function observeCurrentWind(pos,signal,t=Date.now(),options={}){
   const dy=40/111,dx=40/(111*Math.cos(pos.lat*Math.PI/180));
   const bbox=[pos.lon-dx,pos.lat-dy,pos.lon+dx,pos.lat+dy].map(v=>v.toFixed(5)).join(',');
   // DMI's unconditionally reported gust parameter is the maximum 3-second
   // wind in the preceding hour. Allow publication delay, but retain its exact time.
   const specs=[['wind_speed',100,3600000],['wind_gust_always_past1h',150,7200000]];
   const results=await Promise.allSettled(specs.map(async ([parameter,max,age])=>{
    const f=await query('observation',{bbox,datetime:new Date(t-age).toISOString()+'/'+new Date(t).toISOString(),parameterId:parameter,limit:'1000'},signal);
    return candidates(f,pos,t,parameter,0,max,age)[0]??null;
   }));
   if(signal?.aborted)throw new DOMException('Afbrudt','AbortError');
   const [mean,gust]=results.map(r=>r.status==='fulfilled'?r.value:null);
   const meanReason=currentMeanReason(results[0],mean);
   if(!mean&&!gust){const error=Error(results.every(r=>r.status==='rejected')?'DMI kunne ikke nås.':'Ingen vindmåling inden for 40 km i den seneste måleperiode.');error.meanReason=meanReason;throw error;}
   const name=async c=>{
    const id=c.x.stationId,cached=currentStationNames.get(id);
    if(cached&&Math.abs(t-cached.at)<86400000)return cached.name;
    const catalogue=stationCatalogueName(id,c);
    if(catalogue!=='DMI-station '+id)return catalogue;
    const found=await query('station',{stationId:id,datetime:c.x.observed,limit:'100'},signal).catch(()=>[]);
    const station=found.find(f=>f.properties?.stationId===id&&f.properties?.name)?.properties.name;
    const label=typeof station==='string'&&station.trim()?station.slice(0,120):catalogue;
    if(station)currentStationNames.set(id,{name:label,at:t});
    return label;
   };
   const fetchedAt=new Date().toISOString();
   const toReading=async c=>c?{value:c.x.value,stationId:c.x.stationId,stationName:await name(c),distanceKm:Math.min(40,Math.round(c.d*10)/10),observedAt:c.x.observed,fetchedAt}:null;
   const [w,g,directions]=await Promise.all([toReading(mean),toReading(gust),mean&&options.direction!==false?query('observation',{stationId:mean.x.stationId,parameterId:'wind_dir',datetime:mean.x.observed,limit:'10'},signal).catch(()=>[]):[]]);
   if(signal?.aborted)throw new DOMException('Afbrudt','AbortError');
   const direction=mean?directions.find(f=>f.properties?.stationId===mean.x.stationId&&f.properties?.parameterId==='wind_dir'&&Date.parse(f.properties.observed)===mean.at&&Number.isFinite(f.properties.value)&&f.properties.value>=0&&f.properties.value<=360)?.properties.value??null:null;
   return {speed:w?.value??null,direction,stationId:w?.stationId??null,stationName:w?.stationName??null,distanceKm:w?.distanceKm??null,observedAt:w?.observedAt??null,fetchedAt:w?.fetchedAt??null,gust:g,meanReason};
 }
 // Retrieve only missing slots from an identified station, in bounded
 // day-sized requests (at most 145 ten-minute observations per request).
 async function observeWindSeries(group,parameter,signal){
   const {station,slots}=group,step=parameter==='wind_speed'?600000:3600000,max=parameter==='wind_speed'?100:150;
   if(!['wind_speed','wind_gust_always_past1h'].includes(parameter)||!station?.stationId||!slots?.length)return [];
   const wanted=new Set(slots),first=Math.min(...slots),last=Math.max(...slots),found=new Map();
   for(let from=first;from<=last;from+=86400000){
     const until=Math.min(last,from+86400000-step);
     if(!slots.some(t=>t>=from&&t<=until))continue;
     const features=await query('observation',{stationId:station.stationId,parameterId:parameter,datetime:new Date(from).toISOString()+'/'+new Date(until).toISOString(),limit:'1000'},signal);
     for(const f of features){
       const x=f.properties??{},at=Date.parse(x.observed);
       if(x.stationId!==station.stationId||x.parameterId!==parameter||!wanted.has(at)||at<from||at>until||!Number.isFinite(x.value)||x.value<0||x.value>max)continue;
       found.set(at,{value:x.value,stationId:station.stationId,stationName:station.stationName,distanceKm:station.distanceKm,observedAt:x.observed,fetchedAt:new Date().toISOString()});
     }
   }
   return [...found.values()].sort((a,b)=>Date.parse(a.observedAt)-Date.parse(b.observedAt));
 }
 // Compare two sea-level readings exactly three hours apart from one station.
 async function observePressureTendency(pos,signal,t=Date.now()){
   const dy=40/111,dx=40/(111*Math.cos(pos.lat*Math.PI/180));
   const bbox=[pos.lon-dx,pos.lat-dy,pos.lon+dx,pos.lat+dy].map(v=>v.toFixed(5)).join(',');
   const parameterId='pressure_at_sea';
   const f=await query('observation',{bbox,datetime:new Date(t-3600000).toISOString()+'/'+new Date(t).toISOString(),parameterId,limit:'1000'},signal);
   const reading=candidates(f.filter(f=>!Number.isFinite(f.properties?.qcResult)||f.properties.qcResult===0),pos,t,parameterId,800,1100)[0];
   if(!reading)return null;
   const prior=reading.at-10800000,stationId=reading.x.stationId;
   const past=await query('observation',{stationId,parameterId,datetime:new Date(prior).toISOString(),limit:'100'},signal);
   const match=candidates(past.filter(f=>f.properties?.stationId===stationId&&(!Number.isFinite(f.properties?.qcResult)||f.properties.qcResult===0)),pos,prior,parameterId,800,1100,0).find(c=>km(reading,c)<0.1);
   if(!match)return null;
   return {stationId,stationName:stationCatalogueName(stationId,reading),distanceKm:Math.round(reading.d*10)/10,from:{at:prior,pressure:match.x.value},to:{at:reading.at,pressure:reading.x.value}};
 }
 async function windHistory(station,depart,arrive,signal,previous=null,fillOnly=false){
   const bounds=GraceLog.windHistoryBounds(depart,arrive);
   if(!bounds)throw Error('Angiv en gyldig tur med ankomst efter afgang (maks. 31 døgn).');
   if(GraceLog.danishUtc(arrive)>Date.now())throw Error('Turen er endnu ikke afsluttet.');
   if(!station?.id||!/^[-a-zA-Z0-9_]{1,30}$/.test(station.id))throw Error('Vælg en DMI-målestation.');
   const specs=[['mean','mean_wind_speed'],['peak','max_wind_speed_10min'],['gust','max_wind_speed_3sec']];
   const prior=fillOnly&&previous?.stationId===station.id&&previous.depart===depart&&previous.arrive===arrive?previous:null;
   const priorRows=new Map((prior?.points??[]).map(p=>[Date.parse(p.from),p]));
   const requests=specs.flatMap(([key,parameterId])=>{
     if(!prior)return [{key,parameterId,start:bounds.start,end:bounds.end}];
     const gaps=[];
     for(let at=bounds.start;at<bounds.end;at+=3600000){
       if(Number.isFinite(priorRows.get(at)?.[key]))continue;
       if(gaps.at(-1)?.end===at)gaps.at(-1).end=at+3600000;
       else gaps.push({key,parameterId,start:at,end:at+3600000});
     }
     // Bound request count if the historic series has many disjoint gaps.
     if(gaps.length>8)return [{key,parameterId,start:gaps[0].start,end:gaps.at(-1).end}];
     return gaps;
   });
   if(prior&&!requests.length)return prior;
   const results=await Promise.allSettled(requests.map(async ({key,parameterId,start,end})=>{
     const datetime=new Date(start).toISOString()+'/'+new Date(end).toISOString();
     const url='https://opendataapi.dmi.dk/v2/climateData/collections/stationValue/items?'+new URLSearchParams({stationId:station.id,timeResolution:'hour',parameterId,datetime,limit:'20000'});
     const response=await fetch(url,{signal,credentials:'omit',cache:'no-store'});
     if(!response.ok)throw Error('DMI · Vindmålinger: '+response.status);
     const data=await response.json();if(!Array.isArray(data.features))throw Error('Ugyldigt svar fra DMI · Vindmålinger.');
     return {key,parameterId,features:data.features};
   }));
   if(signal?.aborted)throw new DOMException('Afbrudt','AbortError');
   if(results.every(r=>r.status==='rejected'))throw Error('DMI · Vindmålinger kunne ikke nås.');
   const rows=new Map(),latest=new Map();
   for(const result of results){
     if(result.status!=='fulfilled')continue;
     const {key,parameterId,features}=result.value;
     for(const f of features){
       const p=f.properties??{},a=Date.parse(p.from),b=Date.parse(p.to),value=p.value;
       if(p.stationId!==station.id||p.parameterId!==parameterId||p.timeResolution!=='hour'||!Number.isFinite(a)||!Number.isFinite(b)||b-a!==3600000||a%3600000||a<bounds.start||b>bounds.end||!Number.isFinite(value)||value<0||value>(key==='gust'?150:100))continue;
       // The newest revision wins; invalidated values are not restored from older revisions.
       const revision=Date.parse(p.created)||0,code=key+':'+a;
       if(latest.has(code)&&latest.get(code)>=revision)continue;latest.set(code,revision);
       if(!rows.has(a))rows.set(a,{from:new Date(a).toISOString(),to:new Date(b).toISOString(),mean:null,peak:null,gust:null,qc:{}});
       const row=rows.get(a);row[key]=p.validity===false?null:value;row.qc[key]=row[key]===null?null:['manual','none'].includes(p.qcStatus)?p.qcStatus:'unknown';
     }
   }
   if(![...rows.values()].some(p=>[p.mean,p.peak,p.gust].some(Number.isFinite))){
     if(prior)return prior;
     throw Error('Ingen historiske timeværdier fundet. Eventuelle gemte målinger er bevaret.');
   }
   if(previous?.stationId===station.id&&previous.depart===depart&&previous.arrive===arrive){
     for(const old of previous.points??[]){
       const a=Date.parse(old.from);if(a<bounds.start||a>=bounds.end)continue;
       if(!rows.has(a))rows.set(a,{from:old.from,to:old.to,mean:null,peak:null,gust:null,qc:{}});
       const row=rows.get(a);
       for(const [key] of specs)if(Number.isFinite(old[key])&&(fillOnly||!Number.isFinite(row[key]))){
         row[key]=old[key];row.qc[key]=old.qc?.[key]??'unknown';
       }
     }
   }
   const points=[...rows.values()].filter(p=>[p.mean,p.peak,p.gust].some(Number.isFinite));
   const data=points.length?GraceLog.cleanWindHistory({source:'DMI Climate Data',stationId:station.id,stationName:(station.name||('Ukendt DMI-station')).slice(0,120),depart,arrive,distanceDepartureKm:station.distances?.afgang,distanceArrivalKm:station.distances?.ankomst,points},depart,arrive):null;
   if(!data)throw Error('Ingen historiske timeværdier på den valgte station. Vælg evt. en anden station eller prøv senere.');
   return data;
 }
 function classifyWeather(w){
   if(!w)return null;
   const c=w.weatherCode?.value;
   if(Number.isInteger(c)){
     const inRange=(a,b)=>c>=a&&c<=b;
     let label=null;
     if(c===17||inRange(95,99)||inRange(190,196))label='Torden';
     else if(c===11||c===12||inRange(40,49)||inRange(130,135))label='Tåge';
     else if(inRange(80,82)||inRange(180,184))label='Byger';
     else if(inRange(50,65)||inRange(66,67)||inRange(91,92)||inRange(143,144)||inRange(150,158)||inRange(160,166))label='Regn';
     else if(inRange(68,79)||inRange(83,90)||inRange(93,94)||inRange(145,146)||inRange(167,168)||inRange(170,178)||inRange(185,187)||c===189)label='Sne / slud';
     if(label)return {label,measurement:w.weatherCode,basis:'DMI vejrkode '+c};
     // Codes 0–3 and 100–103 only describe sky changes/no significant weather;
     // codes 20–29 and 120–126 are historical, not current precipitation.
     if(![0,1,2,3,100,101,102,103].includes(c))return null;
   }
   const cloud=w.cloudCover?.value;
   if([0,10,25,40,50,60,75,90,100].includes(cloud)){
     return {label:cloud===0?'Sol / klart':cloud>=90?'Overskyet':cloud<=25?'Let skyet':'Delvist skyet',measurement:w.cloudCover,basis:'DMI skydække '+cloud+' %'};
   }
   return null;
 }
 return {defaultPosition,km,select,danishTime,localTime,observe,observeCurrentWind,observeWindSeries,observePressureTendency,windHistory,classifyWeather,stationCatalogueName};
})();

const GraceWave=(()=>{
 const source='Open-Meteo Marine · DWD EWAM',dmiSource='DMI WAM · danske farvande';
 const classify=h=>!Number.isFinite(h)?'':h<=0.1?'Roligt':h<=1.25?'Let sø':h<=2.5?'Moderat sø':'Grov sø';
 function parse(j,pos,port,date){
   const t=GraceDmi.danishTime(date);if(t===null)return null;
   const grid={lat:j.latitude,lon:j.longitude};if(!Number.isFinite(grid.lat)||!Number.isFinite(grid.lon)||j.hourly_units?.wave_height!=='m')return null;
   const dist=GraceDmi.km(pos,grid);if(dist>8)return null;
   const target=new Date(Math.floor(t/3600000)*3600000).toISOString().slice(0,16),i=j.hourly?.time?.indexOf(target)??-1;
   const h=j.hourly?.wave_height?.[i];if(!Number.isFinite(h)||h<0||h>40)return null;
   return {source,port,date,height:h,distanceKm:Math.round(dist*10)/10,validAt:target+':00Z',grid,requested:pos};
 }
 function parseDmi(j,pos,port,date){
   const t=GraceDmi.danishTime(date);if(t===null)return null;const target=Math.floor(t/3600000)*3600000;
   const points=(j?.features??[]).filter(f=>Date.parse(f.properties?.step)===target&&Number.isFinite(f.properties?.['significant-wave-height'])&&f.properties['significant-wave-height']>=0&&f.properties['significant-wave-height']<=40&&Array.isArray(f.geometry?.coordinates)&&f.geometry.coordinates.slice(0,2).every(Number.isFinite));
   const matches=points.map(f=>{const [lon,lat]=f.geometry.coordinates,grid={lat,lon};return {grid,distanceKm:GraceDmi.km(pos,grid),height:f.properties['significant-wave-height']};}).filter(x=>x.distanceKm<=2).sort((a,b)=>a.distanceKm-b.distanceKm);
   const m=matches[0];return m?{source:dmiSource,port,date,height:m.height,distanceKm:Math.round(m.distanceKm*10)/10,validAt:new Date(target).toISOString(),grid:m.grid,requested:pos}:null;
 }
 async function openMeteo(pos,port,date,signal){
   const t=GraceDmi.danishTime(date);if(t===null||t>Date.now())return null;
   const day=new Date(t).toISOString().slice(0,10);
   const url='https://marine-api.open-meteo.com/v1/marine?'+new URLSearchParams({latitude:pos.lat,longitude:pos.lon,hourly:'wave_height',start_date:day,end_date:day,timezone:'GMT',models:'dwd_ewam'});
   const response=await fetch(url,{signal,credentials:'omit',cache:'no-store'});if(!response.ok)throw Error('Bølgedata kunne ikke hentes ('+response.status+').');
   return parse(await response.json(),pos,port,date);
 }
 async function dmiModel(pos,port,date,signal){
   const t=GraceDmi.danishTime(date);if(t===null||t>Date.now()||Date.now()-t>7*86400000)return null;
   const hour=new Date(Math.floor(t/3600000)*3600000).toISOString().replace('.000Z','Z'),base='https://opendataapi.dmi.dk/v1/forecastedr/collections/wam_dw';
   const opts={signal,credentials:'omit',cache:'no-store'};
   // WAM model runs start every six hours. Leave three hours for publication.
   const run=new Date(Math.floor((Date.parse(hour)-3*3600000)/(6*3600000))*6*3600000).toISOString().replace(/:/g,'').replace('.000','');

   const q=new URLSearchParams({coords:'POINT('+pos.lon+' '+pos.lat+')',crs:'crs84','parameter-name':'significant-wave-height',datetime:hour,f:'GeoJSON'});
   const result=await fetch(base+'/instances/'+run+'/position?'+q,opts);if(result.status===429)throw Error('DMI har travlt. Prøv igen senere.');if(result.status>=500)throw Error('DMI er midlertidigt utilgængelig.');if(!result.ok)return null;return parseDmi(await result.json(),pos,port,date);
 }
 async function observe(pos,port,date,signal){
   const t=GraceDmi.danishTime(date);if(t===null||t>Date.now())return null;
   // DMI's fine Danish water grid is preferred; the coarser archived EWAM data are a fallback.
   const ctrl=new AbortController(),abort=()=>ctrl.abort();signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)ctrl.abort();
   const timer=setTimeout(()=>ctrl.abort(),18000);
   try{
     let dmi=null,dmiError=null;try{dmi=await dmiModel(pos,port,date,ctrl.signal);}catch(e){dmiError=e;}
     if(signal?.aborted)throw new DOMException('Afbrudt','AbortError');
     if(dmi)return dmi;
     const fallback=await openMeteo(pos,port,date,signal);if(!fallback&&dmiError)throw Error('DMI-bølgedata kunne ikke hentes, og alternativet har ingen data. Prøv igen senere.');return fallback;
   }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
 }
 return {classify,parse,parseDmi,observe};
})();
