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
 function timedWindSpeedPairs(trips,measurements){
  const rows=[];
  for(const trip of trips)for(const m of measurements(trip)){
   if(!m.at||!Number.isFinite(m.sample)||!Number.isFinite(m.knots)||m.knots<0)continue;
   rows.push({tripId:trip.id,at:m.at,wind:m.sample*(m.unit==='kn'?1852/3600:1),speed:m.knots,direction:m.direction||null});
  }
  return rows;
 }
 root.GraceInsights={forecastRows,breakdown,timedWindSpeedPairs,compass};
})(globalThis);
