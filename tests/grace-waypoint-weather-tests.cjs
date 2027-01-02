'use strict';
// Actual waypoint button, DMI adapter and persisted data cleaning; all I/O synthetic.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8'),src=read('grace-app.js');
const cut=(a,b)=>{const start=src.indexOf(a),end=src.indexOf(b,start+1);assert.ok(start>=0&&end>start);return src.slice(start,end);};
const actual=['function completeDmi(w)','function completeDmiEndpoint(w)','function savedWindStation(w)'].map(s=>src.slice(src.indexOf(s),src.indexOf('\n',src.indexOf(s)))).join('\n')+'\n'+cut('function appendTimedPoints(','let refuelEditing=');
const at='2026-07-12T10:00',observed='2026-07-12T08:00:00Z',from='Synthetic waypoint',pos={lat:55,lon:11};
const reading=(value,stationId='wind-a',observedAt=observed)=>({value,stationId,stationName:stationId,distanceKm:0,observedAt});
const wind={source:'DMI Open Data',from,depart:at,speed:5.5,direction:240,stationId:'wind-a',stationName:'wind-a',distanceKm:0,observedAt:observed};
const feature=(parameterId,value,stationId='wind-a',time=observed)=>({geometry:{coordinates:[11,55]},properties:{parameterId,value,stationId,observed:time}});
async function scenario(opts={}){
 const nodes=[],writes=[],messages=[],queries=[];let controller;const el=(tag,cls,label)=>{const n={tag,cls,label,append(){},addEventListener:(event,fn)=>n[event]=fn};nodes.push(n);return n;};
 const c=vm.createContext({el,bilingualElement:(tag,cls,da,en)=>el(tag,cls,opts.en?en:da),routeDisplayName:x=>x,dtformat:x=>x,portCoordinatesText:()=>'',gpsAccuracyText:()=>'',unit:v=>String(v),URLSearchParams,URL,DOMException,GracePreferences:{get:()=>({language:opts.en?'en':'da'})},
  fetch:async url=>{const u=new URL(url),q=u.searchParams,k=q.get('parameterId');if(u.pathname.includes('/station/'))return {ok:true,json:async()=>({features:[{properties:{stationId:q.get('stationId'),name:q.get('stationId')}}]})};queries.push(k);if(opts.abort)controller.abort();if(opts.concurrent)c.entries=[{...c.entries[0],notes:'Changed concurrently'}];if(opts.fail||opts.failedKeys?.includes(k))throw Error('Synthetic network error');return {ok:true,json:async()=>({features:opts.features?.[k]??[]})};},
  knownPosition:()=>pos,AbortController:class extends AbortController{constructor(){super();controller=this;}},setTimeout,clearTimeout,toast:(t,bad)=>messages.push({t,bad}),persist:async()=>{writes.push(JSON.parse(JSON.stringify(c.entries)));return true;},renderAll(){},appendGpsAccuracyInfo(){}});
 const other={id:'other',name:'Untimed place',at:'',position:{lat:54,lon:10}};
 const p={id:'p1',name:from,at,position:pos,weather:opts.old===undefined?wind:opts.old};
 c.seed={id:'synthetic-trip',from:'Testhavn',to:'Testmål',depart:'2026-07-12T09:00',arrive:'2026-07-12T11:00',routePoints:[p,other],notes:'Synthetic note',createdAt:'2026-07-12T09:00:00Z',updatedAt:'2026-07-12T11:00:00Z'};
 vm.runInContext(read('grace-core.js')+'\n'+read('grace-dmi.js')+'\n'+actual+'\nvar entries=[GraceLog.clean(seed,{imported:true})];appendTimedPoints({append(){}},entries[0]);',c);
 const before=JSON.parse(JSON.stringify(c.entries));const button=nodes.find(x=>x.tag==='button');assert.ok(button?.click);await button.click();assert.equal(button.disabled,false);
 const after=JSON.parse(JSON.stringify(c.entries));const reloaded=vm.runInContext('GraceLog.clean(entries[0],{imported:true})',c);assert.deepEqual(JSON.parse(JSON.stringify(reloaded.routePoints)),after[0].routePoints);
 assert.deepEqual(after[0].routePoints[1],before[0].routePoints[1]);return {before:before[0],after:after[0],weather:after[0].routePoints[0].weather,writes,queries,messages};
}
(async()=>{
 let r=await scenario({features:{pressure_at_sea:[feature('pressure_at_sea',1012,'pressure-b')]}});
 assert.equal(r.writes.length,1);assert.equal(r.weather.speed,5.5);assert.equal(r.weather.direction,240);assert.equal(r.weather.stationId,'wind-a');assert.equal(r.weather.observedAt,observed);assert.equal(r.weather.pressure.value,1012);assert.equal(r.weather.pressure.stationId,'pressure-b');assert.equal(r.after.notes,r.before.notes);assert.equal(r.messages[0].t,'1 sted med nye DMI-målinger.');
 console.log('PASS waypoint pressure-only response preserves wind, direction and original provenance; new pressure keeps independent source');
 r=await scenario({old:{...wind,speed:null,direction:null,pressure:reading(1012,'pressure-b')},features:{wind_speed:[feature('wind_speed',0)],wind_dir:[feature('wind_dir',0)]}});
 assert.equal(r.weather.speed,0);assert.equal(r.weather.direction,0);assert.equal(r.weather.pressure.value,1012);assert.ok(!r.queries.includes('pressure_at_sea'));assert.equal(r.writes.length,1);
 console.log('PASS waypoint wind-only response fills zero wind and direction without refetching pressure');
 r=await scenario({old:{...wind,weatherChecked:true},features:{wind_speed:[feature('wind_speed',12,'wind-b')],wind_gust_always_past1h:[feature('wind_gust_always_past1h',17,'wind-b')]}});assert.equal(r.weather.speed,5.5);assert.equal(r.weather.gust,null);assert.equal(r.weather.peakWind,null);assert.equal(r.writes.length,0);assert.equal(r.after.updatedAt,r.before.updatedAt);
 r=await scenario({old:{...wind,direction:null,weatherChecked:true},features:{wind_dir:[feature('wind_dir',12,'wind-b'),feature('wind_dir',10,'wind-a','2026-07-12T07:50:00Z'),feature('wind_dir',0)]}});assert.equal(r.weather.direction,0);assert.equal(r.weather.speed,5.5);
 console.log('PASS waypoint station lock and exact observed timestamp prevent mixing incompatible wind and direction');
 // Actual editor serialization drops old weather when any saved waypoint lookup key changes.
 const original={id:'p1',name:from,at,position:pos,weather:wind};
 const row={waypoint:{id:'p1',at:{value:at},previous:original,capture:{value:()=>({name:from,position:pos})}}};
 const editor=vm.createContext({$:()=>({children:[row]}),GraceLog:{nameKey:s=>String(s).toLowerCase()},portCoordinatesText:()=>''});
 vm.runInContext(cut('function readWaypointRows(){',"$('waypoint-add').addEventListener"),editor);
 assert.equal(editor.readWaypointRows()[0].weather,wind);
 for(const changed of [{name:'Different waypoint',position:pos},{name:from,position:{lat:55.01,lon:11}}]){row.waypoint.capture.value=()=>changed;assert.equal(editor.readWaypointRows()[0].weather,null);}
 row.waypoint.capture.value=()=>({name:from,position:pos});row.waypoint.at.value='2026-07-12T10:01';assert.equal(editor.readWaypointRows()[0].weather,null);
 console.log('PASS actual waypoint editor never reuses prior weather after name, position or time change');

 r=await scenario({old:{...wind,weatherChecked:true},fail:true,en:true});assert.equal(r.writes.length,0);assert.deepEqual(r.before,r.after);assert.match(r.messages[0].t,/No new DMI observations/);
 r=await scenario({old:null,fail:true});assert.equal(r.writes.length,0);assert.deepEqual(r.before,r.after);assert.equal(r.messages[0].bad,true);
 r=await scenario({abort:true});assert.deepEqual(r.before,r.after);assert.equal(r.writes.length,0);assert.match(r.messages[0].t,/afbrudt/);
 r=await scenario({concurrent:true,features:{pressure_at_sea:[feature('pressure_at_sea',1012)]}});assert.equal(r.writes.length,0);assert.equal(r.after.notes,'Changed concurrently');assert.equal(r.weather.pressure,null);
 console.log('PASS failed, cancelled and concurrently changed waypoint lookups preserve stored data without unnecessary writes');
 r=await scenario({old:{...wind,gust:reading(8),peakWind:{...reading(6),sampleCount:3},pressure:reading(1012),temperature:reading(10),weatherChecked:true}});assert.equal(r.queries.length,0);assert.equal(r.writes.length,0);assert.deepEqual(r.before,r.after);
 console.log('PASS completed waypoint lookup skips network and persistence; canonical weather round-trips');
})().catch(err=>{console.error(err);process.exitCode=1;});
