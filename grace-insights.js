'use strict';
(function(root){
 function compass(deg){if(!Number.isFinite(deg))return 'unknown';return ['N','NØ','Ø','SØ','S','SV','V','NV'][Math.round((deg%360)/45)%8];}
 function forecastRows(trips,comparable){
  const out=[];
  for(const trip of trips){
   const f=trip.departureForecast;if(!f)continue;
   for(const r of comparable(trip).rows){
    const age=Number.isFinite(f.runAt)&&f.kind==='archive'?(r.at-f.runAt)/3600000:null;
    const sinceCapture=Number.isFinite(f.capturedAt)&&f.kind!=='archive'?(r.at-f.capturedAt)/3600000:null;
    const horizon=age??sinceCapture;
    const band=horizon===null||horizon<0?'unknown':horizon<=6?'0–6':horizon<=12?'6–12':horizon<=24?'12–24':'>24';
    const wind=r.measuredWind,force=Number.isFinite(wind)?wind<3?'0–3':wind<6?'3–6':wind<10?'6–10':'≥10':'unknown';
    out.push({tripId:trip.id,at:r.at,station:trip.windHistory?.stationName||'unknown',source:f.kind==='archive'?'archive':'live',band,force,direction:compass(r.direction),gust:Number.isFinite(r.gust)&&Number.isFinite(r.measuredGust)?r.gust-r.measuredGust:null,wind:Number.isFinite(r.wind)&&Number.isFinite(r.measuredWind)?r.wind-r.measuredWind:null});
   }
  }
  return out;
 }
 function breakdown(rows,group,metric){
  const groups=new Map();
  for(const row of rows){
   const key=row[group]||'unknown';let g=groups.get(key);
   if(!g){g={key,count:0,available:0,absolute:0,signed:0};groups.set(key,g);}
   g.available++;
   const v=row[metric];if(Number.isFinite(v)){g.count++;g.absolute+=Math.abs(v);g.signed+=v;}
  }
  return [...groups.values()].map(g=>({...g,mae:g.count?g.absolute/g.count:null,bias:g.count?g.signed/g.count:null}));
 }
 // Meaningful filter combinations only; the "unknown" bucket is not evidence for a grouping.
 function forecastChoices(rows,selection={}){
  const groups=['station','band','direction','force','source'],metrics=['gust','wind'],sources=['','archive','live'];
  const known=(r,g)=>r[g]&&r[g]!=='unknown',paired=(r,m)=>Number.isFinite(r[m]);
  const validGroups=groups.filter(g=>rows.some(r=>known(r,g)&&metrics.some(m=>paired(r,m))));
  const group=validGroups.includes(selection.group)?selection.group:validGroups[0]??selection.group??'station';
  const validMetrics=metrics.filter(m=>rows.some(r=>known(r,group)&&paired(r,m)));
  const metric=validMetrics.includes(selection.metric)?selection.metric:validMetrics[0]??selection.metric??'gust';
  const validSources=sources.filter(src=>(group!=='band'||src!=='')&&rows.some(r=>known(r,group)&&paired(r,metric)&&(!src||r.source===src)));
  const source=validSources.includes(selection.source)?selection.source:validSources[0]??'';
  return {group,metric,source,validGroups,validMetrics,validSources};
 }
 function forecastAssessment(rows,group,metric){
  const paired=rows.filter(r=>Number.isFinite(r[metric]));
  const total=errorSummary(paired,metric),trips=new Set(paired.map(r=>r.tripId)).size;
  const grouped=breakdown(paired,group,metric).filter(g=>g.key!=='unknown');
  const comparable=grouped.map(g=>({...g,trips:new Set(paired.filter(r=>r[group]===g.key).map(r=>r.tripId)).size})).filter(g=>g.count>=5&&g.trips>=2).sort((a,b)=>b.mae-a.mae);
  return {...total,trips,groups:grouped.length,highest:comparable.length>=2?comparable[0]:null,lowest:comparable.length>=2?comparable.at(-1):null,smallSample:total.count<20||trips<3};
 }
 function timedWindSpeedPairs(trips,measurements){
  const rows=[];
  for(const trip of trips)for(const m of measurements(trip)){
   if(!m.at||!Number.isFinite(m.sample)||!Number.isFinite(m.knots)||m.knots<0)continue;
   rows.push({tripId:trip.id,at:m.at,wind:m.sample*(m.unit==='kn'?1852/3600:1),speed:m.knots,direction:m.direction||null});
  }
  return rows;
 }
 function hourlyErrors(rows){
  const value=(expected,measured)=>Number.isFinite(expected)&&Number.isFinite(measured)?expected-measured:null;
  return rows.map(r=>({at:r.at,wind:value(r.wind,r.measuredWind),gust:value(r.gust,r.measuredGust),predictedWind:r.wind,measuredWind:r.measuredWind,predictedGust:r.gust,measuredGust:r.measuredGust}));
 }
 function errorSummary(rows,key){
  const valid=rows.filter(r=>Number.isFinite(r[key])),count=valid.length;
  return {count,mae:count?valid.reduce((sum,r)=>sum+Math.abs(r[key]),0)/count:null,bias:count?valid.reduce((sum,r)=>sum+r[key],0)/count:null,over:valid.filter(r=>r[key]>1e-9).length,under:valid.filter(r=>r[key]<-1e-9).length,equal:valid.filter(r=>Math.abs(r[key])<=1e-9).length,max:valid.reduce((best,r)=>!best||Math.abs(r[key])>Math.abs(best[key])?r:best,null)};
 }
 // Pure voyage statistics: the caller supplies the existing GraceLog readings.
 function fastestLoggedSpeed(list,topBoatSpeed){return list.reduce((top,trip)=>{
  const speed=topBoatSpeed(trip);
  return Number.isFinite(speed)&&(top===null||speed>top)?speed:top;
 },null);}
 function tripAverageSpeed(e){return Number.isFinite(e?.distance)&&e.underway>0?e.distance/e.underway:null;}
 function dieselThroughput(trips,standalone,year){
  const fills=trips.filter(e=>e.fuelAdded>0&&(e.fuelFillTiming==='before'||e.arrive)).map(e=>({
   at:e.fuelFillTiming==='before'?e.depart:e.arrive,litres:e.fuelAdded,trip:e
  })).concat(standalone);
  const capacities=trips.filter(e=>e.fuelCapacity>0).map(e=>({at:e.depart,capacity:e.fuelCapacity})).concat(standalone)
   .filter(e=>!year||e.at.slice(0,4)<=year).sort((a,b)=>a.at.localeCompare(b.at));
  const inPeriod=fills.filter(e=>!year||e.at.slice(0,4)===year).sort((a,b)=>b.at.localeCompare(a.at));
  return {litres:inPeriod.reduce((total,row)=>total+row.litres,0),fills:inPeriod,capacity:capacities.at(-1)?.capacity??null};
 }
 function monthAxisScales(values){
  const maxDistance=Math.max(0,...values.map(v=>v.distance)),maxCount=Math.max(0,...values.map(v=>v.count));
  // Four common grid intervals; whole-number counts on the independent right axis.
  const target=Math.max(1,maxDistance/4),power=10**Math.floor(Math.log10(target));
  const distanceStep=Math.max(1,Math.ceil([1,1.5,2,2.5,3,5,10].find(n=>n*power>=target)*power)),countStep=Math.max(1,Math.ceil(maxCount/4));
  return {distanceStep,countStep,distanceMax:distanceStep*4,countMax:countStep*4};
 }
 function annualSpeedRows(list,topBoatSpeed){
  return list.map(trip=>({trip,speed:topBoatSpeed(trip)})).filter(row=>Number.isFinite(row.speed)).sort((a,b)=>b.speed-a.speed||b.trip.depart.localeCompare(a.trip.depart));
 }
 function annualSpeedWind(rows,windHistoryMax){
  const paired=rows.map(({trip})=>({trip,value:windHistoryMax(trip.windHistory,'peak')})).filter(r=>Number.isFinite(r.value));
  return {value:paired.length?Math.max(...paired.map(r=>r.value)):null,count:paired.length,stations:[...new Set(paired.map(r=>r.trip.windHistory?.stationName||'Ukendt målestation'))]};
 }
 function annualSpeedMean(rows){return rows.length?rows.reduce((sum,row)=>sum+row.speed,0)/rows.length:null;}
 root.GraceInsights={forecastRows,breakdown,forecastChoices,forecastAssessment,timedWindSpeedPairs,compass,hourlyErrors,errorSummary,fastestLoggedSpeed,tripAverageSpeed,dieselThroughput,monthAxisScales,annualSpeedRows,annualSpeedWind,annualSpeedMean};
})(globalThis);
