
"use strict";
(()=>{
 // A planning scenario, not navigation: interpolate the existing route vertices
 // along their shortest longitude span, distributing the existing leg duration by distance.
 const DAY=86400000, WIND_YEARS=[2021,2022,2023,2024,2025], SAMPLE_SM=350;
 const wrapLon=value=>((value+180)%360+360)%360-180;
 const rad=Math.PI/180;
 function distanceSm(a,b){
  const v=Math.sin((b[1]-a[1])*rad/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin(wrapLon(b[0]-a[0])*rad/2)**2;
  return 2*6371.0088/1.852*Math.asin(Math.min(1,Math.sqrt(Math.max(0,v))));
 }
 function measure(points){const distances=[0];for(let i=1;i<points.length;i++)distances.push(distances.at(-1)+distanceSm(points[i-1],points[i]));return {points,distances,total:distances.at(-1)};}
 function pointAt(path,f){
  const d=path.total*Math.max(0,Math.min(1,f));let i=1;
  while(i<path.distances.length-1&&path.distances[i]<d)i++;
  const a=path.points[i-1],b=path.points[i],span=path.distances[i]-path.distances[i-1],t=span?(d-path.distances[i-1])/span:0;
  return [wrapLon(a[0]+wrapLon(b[0]-a[0])*t),a[1]+(b[1]-a[1])*t];
 }
 const pointKey=p=>p.map(x=>Math.round(x*100)/100).join(',');
 function makeTrack(plan,shown,places){
  const segments=[],visits=[];
  shown.legs.forEach((leg,i)=>{
   const raw=plan.legs[i],path=measure(leg.points),start=+leg.depart,end=+leg.end;
   if(i&&start>+shown.legs[i-1].end)segments.push({start:+shown.legs[i-1].end,end:start,stop:true,position:leg.points[0],name:places[raw[1][0]][0],leg:i,risk:null});
   const samples=Math.max(1,Math.ceil(path.total/SAMPLE_SM));
   for(let j=0;j<samples;j++)segments.push({start:start+(end-start)*j/samples,end:start+(end-start)*(j+1)/samples,path,leg:i,legStart:start,legEnd:end,position:pointAt(path,(j+.5)/samples),name:raw[0],risk:leg.risk});
   raw[1].forEach((key,j)=>{
    if(Array.isArray(key))return;
    const time=start+(end-start)*(path.total?path.distances[j]/path.total:0);
    const kind=j===0?'departure':j===raw[1].length-1?'arrival':'passage';
    visits.push({key,name:places[key][0],position:places[key].slice(1),time,kind,leg:i});
   });
  });
  const first=+shown.legs[0].depart,last=+shown.legs.at(-1).end;
  return {first,last,segments,visits};
 }
 function trackAt(track,time){
  time=Math.max(track.first,Math.min(track.last,time));
  const segment=track.segments.find(s=>time>=s.start&&time<s.end)??track.segments.at(-1);
  const position=segment.stop?segment.position:pointAt(segment.path,(time-segment.legStart)/(segment.legEnd-segment.legStart));
  return {...segment,time,ship:position,month:new Date(time).getUTCMonth()+1,done:time===track.last};
 }
 function windKey(position,month){return pointKey(position)+'|'+month;}
 function windRequests(track){
  const result=new Map();
  for(const s of track.segments){
   const date=new Date(s.start);let month=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),1));
   for(;+month<=s.end;month=new Date(Date.UTC(month.getUTCFullYear(),month.getUTCMonth()+1,1))){
    const m=month.getUTCMonth()+1,key=windKey(s.position,m);
    if(!result.has(key))result.set(key,{key,position:s.position,month:m});
   }
  }
  return [...result.values()];
 }
 function comparisonWindRequests(tracks){return [...new Map(tracks.flatMap(windRequests).map(r=>[r.key,r])).values()];}
 function monthMax(data,year,month){
  const times=data?.daily?.time,values=data?.daily?.wind_speed_10m_max;
  if(data?.daily_units?.wind_speed_10m_max!=='m/s'||!Array.isArray(times)||!Array.isArray(values)||times.length!==values.length)return null;
  const prefix=year+'-'+String(month).padStart(2,'0')+'-',days=new Date(Date.UTC(year,month,0)).getUTCDate();
  const valid=new Map();for(let i=0;i<times.length;i++){const day=Number(String(times[i]).slice(8));if(String(times[i]).startsWith(prefix)&&Number.isInteger(day)&&day>=1&&day<=days&&Number.isFinite(values[i])&&values[i]>=0&&values[i]<=120)valid.set(day,values[i]);}
  return valid.size>=Math.ceil(days*.9)?Math.max(...valid.values()):null;
 }
 function windStats(maxima){
  if(maxima.length!==WIND_YEARS.length||maxima.some(v=>!Number.isFinite(v)))return null;
  const sorted=[...maxima].sort((a,b)=>a-b);return {median:sorted[Math.floor(sorted.length/2)],max:sorted.at(-1),years:sorted.length};
 }
 const windUrl=(requests,year,month)=>{
  const prefix=year+'-'+String(month).padStart(2,'0')+'-',last=new Date(Date.UTC(year,month,0)).getUTCDate();
  return 'https://archive-api.open-meteo.com/v1/archive?'+new URLSearchParams({latitude:requests.map(r=>r.position[1].toFixed(2)).join(','),longitude:requests.map(r=>r.position[0].toFixed(2)).join(','),start_date:prefix+'01',end_date:prefix+last,daily:'wind_speed_10m_max',models:'era5',timezone:'GMT',wind_speed_unit:'ms',cell_selection:'sea',elevation:requests.map(()=> 'nan').join(',')});
 };
 const WIND_RECHECK_MS=7*24*60*60*1000;
 function validateWindCache(value){
  const result=new Map();if(!value||typeof value!=='object'||Array.isArray(value))return result;
  const stamp=v=>Number.isSafeInteger(v)&&v>0?v:null;
  for(const [key,v] of Object.entries(value).slice(-2000))if(/^-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?\|(?:[1-9]|1[0-2])$/.test(key)&&v?.years===5&&Number.isFinite(v.median)&&Number.isFinite(v.max)&&v.median>=0&&v.max>=v.median&&v.max<=120)result.set(key,{median:v.median,max:v.max,years:v.years,checkedAt:stamp(v.checkedAt),changedAt:stamp(v.changedAt)});
  return result;
 }
 function windCacheUpdate(previous,next,now){
  if(!next)return previous??null; // Failed/incomplete fetch never displaces a valid copy.
  const changed=!previous||previous.median!==next.median||previous.max!==next.max||previous.years!==next.years;
  return {...next,checkedAt:now,changedAt:changed?now:previous.changedAt??null};
 }
 function windCacheDue(value,now){return !value||!value.checkedAt||value.checkedAt>now||now-value.checkedAt>=WIND_RECHECK_MS;}
 function routeWindCacheStatus(cache,requests,now){
  const values=requests.map(r=>cache.get(r.key));
  return {count:values.filter(Boolean).length,total:requests.length,due:values.filter(v=>windCacheDue(v,now)).length,stale:values.filter(v=>v&&windCacheDue(v,now)).length,changedAt:Math.max(0,...values.map(v=>v?.changedAt??0))||null,checkedAt:Math.max(0,...values.map(v=>v?.checkedAt??0))||null};
 }
 // Use the same leg maxima as the map bubbles, ignoring time at anchor.
 function routeLegWind(track,cache){
  const groups=new Map();
  for(const segment of track.segments){
   if(segment.stop)continue;
   const group=groups.get(segment.leg)||{keys:new Map(),name:segment.name};
   for(const r of windRequests({segments:[segment]}))group.keys.set(r.key,r);
   groups.set(segment.leg,group);
  }
  return [...groups].map(([leg,g])=>{
   const values=[...g.keys.keys()].map(k=>cache.get(k)).filter(Boolean);
   return {leg,name:g.name,count:values.length,total:g.keys.size,max:values.length?Math.max(...values.map(v=>v.max)):null,typical:values.length?Math.max(...values.map(v=>v.median)):null};
  });
 }
 // Crop unused polar space around the active itinerary, not around labels or guessed
 // geography. Full overview remains available when the seasonal map is enabled.
 function routeMapFrame(width,ys){
  const w=Math.max(1,width),s=Math.max(.01,(w-10)/960),ox=(w-960*s)/2;
  const valid=ys.filter(Number.isFinite),min=valid.length?Math.min(...valid):0,max=valid.length?Math.max(...valid):460;
  const full=Math.ceil(460*s+56),h=valid.length?Math.min(full,Math.max(200,Math.ceil((max-min)*s+112))):full;
  return {w,s,ox,h,oy:(h-(min+max)*s)/2};
 }
 globalThis.GraceRouteSimulation={distanceSm,measure,pointAt,makeTrack,trackAt,windKey,windRequests,comparisonWindRequests,monthMax,windStats,windUrl,validateWindCache,windCacheUpdate,windCacheDue,routeWindCacheStatus,routeLegWind,routeMapFrame};
 let refresh=null;
 function initialize(){
      const root=document.getElementById('grace-world-seasons');
      if(!root)return;
      const months=['Januar','Februar','Marts','April','Maj','Juni','Juli','August','September','Oktober','November','December'];
      const short=['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];
      const status={G:'Gunstig periode',Y:'Overgang eller krævende forhold',R:'Periode, man helst bør undgå'};
      const symbol={G:'+',Y:'~',R:'−'};
      const rows=[
        ['Europa','Danmark og Østersøen','RRRYGGGGGYRR',[16,57],'Kulde, korte dage og vinterlavtryk.'],
        ['Europa','Nordsøen og Kanalen','RRRYGGGGYRRR',[2,53],'Storme og stærke tidevandsstrømme.'],
        ['Europa','Biscayen','RRRYGGGGYRRR',[-6,46],'Atlantiske lavtryk og dønninger.'],
        ['Europa','Portugal og Vestspanien ↓','RRY YGGGGGYRR'.replaceAll(' ',''),[-10,39],'Sydgående sejlads med nordenvind om sommeren.'],
        ['Europa','Vestlige Middelhav','RRYYGGGGGYRR',[6,38],'Mistral, tramontana og efterårs-/vinterlavtryk.'],
        ['Europa','Grækenland og Ægæerhavet','RRYYGGYYGYRR',[25,38],'Meltemi kan være kraftig i juli og august.'],
        ['Nord- og Mellemamerika','Caribien','GGGGYRRRRRRG',[-66,17],'Atlantisk orkansæson juni–november.'],
        ['Nord- og Mellemamerika','USA – nordøstkyst','RRRYYGGYYYRR',[-69,43],'Vintervejr, tåge og tropiske storme om sommeren/efteråret.'],
        ['Nord- og Mellemamerika','Mexico – Stillehavskyst','GGGGYRRRRRRG',[-108,21],'Orkaner i østlige Stillehav fra midt i maj til november.'],
        ['Sydamerika','Brasilien ↓','GGGGYRRRYYYY',[-37,-12],'Sydgående sejlads. Sæsonvind og fronter varierer med breddegrad.'],
        ['Sydamerika','Patagonien og Kap Horn','YYYRRRRRRRRY',[-70,-53],'Hårdt vejr året rundt – selv i den sydlige sommer.'],
        ['Afrika','Kap Verde','GGGGYYYRRYYG',[-25,16],'Stærk passatvind og tropiske vejrsystemer.'],
        ['Afrika','Sydafrika og Kap det Gode Håb','YYYRRRRRYYYY',[20,-35],'Agulhasstrøm og koldfronter. Krævende hele året.'],
        ['Asien','Thailand – vestkysten','GGGGRRRRRRGG',[97,8],'Sydvestmonsun maj–oktober.'],
        ['Asien','Sydlige Indonesien','RRRYGGGGGYYR',[118,-9],'Monsun og regionale vejrvariationer.'],
        ['Asien','Maldiverne','GGGYRRRRRRYG',[73,3],'Sydvestmonsun og urolige overgangsperioder.'],
        ['Asien','Filippinerne / vestlige Nordstillehav','YYYYYYRRRRRY',[125,16],'Tyfoner er mulige året rundt, især fra juli til november.'],
        ['Oceanien','Fransk Polynesien, Fiji og Tonga','RRRRYGGGGYRR',[-151,-17],'Cyklonsæson og stærk sydøstpassat.'],
        ['Oceanien','Nordlige Australien','RRRRYGGGGYRR',[137,-13],'Officiel cyklonsæson november–april.'],
        ['Oceanien','New Zealand','GGGYYRRRYYYG',[174,-41],'Sydlig vinter og kraftige fronter. Storme mulige hele året.'],
        ['Oceanien','Hawaii','YYYYGRRRRRRY',[-157.8583,21.3069],'Konservativt valg: maj før orkansæsonen juni–november. Store nordlige dønninger kan forekomme vinter og forår. Også maj kræver vejrvindue.']
      ];
      // Projected from WGS84 positions with d3-geo Natural Earth 1.
      const projected=[[512.91,78.95,0],[484.23,89.67,1],[466.79,108.96,2],[457.23,128.72,3],[493.72,131.57,4],[537.15,131.57,5],[320,191.61,6],[325.74,117.39,7],[220.09,180.19,8],[389.69,274.13,9],[332.05,390.33,10],[419.3,194.47,11],[526.26,339.87,12],[717.65,217.25,13],[768.87,265.59,14],[659.31,231.47,15],[783.5,194.47,16],[113.95,288.39,17],[814.01,276.98,18],[872.66,356.95,19],[910.79,291.24,17],[58.02,296.95,17],[100.35,179.31,20]];
      let month=-1, selected=0, filter="G";
      const picker=root.querySelector('#gs-month'), head=root.querySelector('#gs-head'), body=root.querySelector('#gs-body'), svg=root.querySelector('#gs-map'), layer=root.querySelector('#gs-markers'), geo=root.querySelector('#gs-geometry'), wrap=root.querySelector('#gs-map-wrap');
      const NS='http://www.w3.org/2000/svg';
      const el=(name,attrs={})=>{const x=document.createElementNS(NS,name); for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);return x;};
      // The dates are month-level scenarios based on published itineraries, not sailing directions.
      const plannerPlaces={
        kristiansand:['Kristiansand',8,58.14],skagen:['Skagen',10.6,57.72],channel:['Den Engelske Kanal',-2,49.5],
        coruna:['A Coruña',-8.4,43.37],lisbon:['Lissabon',-9.17,38.69],canaries:['Lanzarote',-13.53,28.96],
        capeVerde:['Kap Verde',-25,16.9],azores:['Azorerne',-28.64,38.53],saintLucia:['Saint Lucia',-60.95,14.07],
        grenada:['Grenada',-61.75,12.05],santaMarta:['Santa Marta',-74.21,11.25],colon:['Colón',-79.9,9.37],
        balboa:['Balboa',-79.57,8.94],galapagos:['Galápagos',-90.31,-.75],marquesas:['Marquesas',-139,-9.8],
        tuamotu:['Tuamotu',-147.6,-15.1],tahiti:['Tahiti',-149.57,-17.53],boraBora:['Bora Bora',-151.76,-16.49],
        niue:['Niue',-169.92,-19.05],tonga:['Tonga',-173.98,-18.68],fiji:['Fiji',177.18,-17.78],
        vanuatu:['Vanuatu',168.31,-17.75],mackay:['Mackay',149.24,-21.12],torres:['Torresstrædet',142.4,-10.65],
        darwin:['Darwin',130.84,-12.43],lombok:['Lombok',116.07,-8.4],christmas:['Christmas Island',105.71,-10.42],
        cocos:['Cocos (Keeling)',96.89,-12.12],mauritius:['Mauritius',57.5,-20.15],reunion:['Réunion',55.29,-20.94],
        richards:['Richards Bay',32.08,-28.82],agulhas:['Kap Agulhas',20,-35.05],capeTown:['Cape Town',18.43,-33.9],
        walvis:['Walvis Bay',14.48,-22.94],helena:['Saint Helena',-5.73,-15.93],recife:['Recife',-34.87,-8.06],
        noronha:['Fernando de Noronha',-32.41,-3.84],uruguay:['Punta del Este',-54.95,-34.96],
        magellan:['Magellanstrædet',-70.97,-53.16],chile:['Chiles stillehavskyst',-75,-43.1],
        rapaNui:['Rapa Nui',-109.44,-27.14],gambier:['Gambierøerne',-134.97,-23.11]
      };
      const plannerSeasons={
        north:rows[1][2],biscay:rows[2][2],iberia:rows[3][2],
        atlantic:'GGGYYRRRRRYG',caribbean:rows[6][2],panama:'GGGYYRRRRYYG',
        eastPacific:'YGGGYRRRRRRY',southernPassage:'YYYYYYYYYYYY',polynesia:'RRRYYGGGGYRR',southPacific:rows[17][2],
        australia:rows[18][2],indonesia:rows[14][2],indian:'RRRRYYGGGGYR',
        reunionCape:'RRRRYYYYGGYY',cape:rows[12][2],southAtlantic:'GGGYYYYYYYGG',
        northReturn:'RRRYYGGGYYRR',patagonia:rows[10][2],brazilSouth:rows[9][2]
      };
      // Each leg contains departure month offset, day, approximate sailing days, and season zone.
      const tropicalLegs=[
        ['Saint Lucia → Panama', ['saintLucia','santaMarta','colon'],0,11,15,'caribbean'],
        ['Panama → Galápagos',['colon','balboa','galapagos'],1,10,9,'panama'],
        ['Galápagos → Marquesas',['galapagos','marquesas'],2,5,21,'eastPacific'],
        ['Marquesas → Tahiti og Bora Bora',['marquesas','tuamotu','tahiti','boraBora'],3,5,14,'polynesia'],
        ['Bora Bora → Tonga',['boraBora','niue','tonga'],4,13,16,'southPacific'],
        ['Tonga → Fiji',['tonga','fiji'],5,9,5,'southPacific'],
        ['Fiji → Vanuatu → Mackay',['fiji','vanuatu','mackay'],6,5,19,'southPacific'],
        ['Mackay → Darwin',['mackay','torres','darwin'],7,6,24,'australia'],
        ['Darwin → Lombok → Cocos',['darwin','lombok','christmas','cocos'],8,9,23,'indonesia'],
        ['Cocos → Mauritius → Réunion',['cocos','mauritius','reunion'],9,6,23,'indian'],
        ['Réunion → Richards Bay',['reunion',[41,-27],'richards'],10,5,11,'reunionCape'],
        ['Richards Bay → Cape Town',['richards',[28.5,-34],'agulhas','capeTown'],10,30,18,'cape'],
        ['Cape Town → Saint Helena',['capeTown','walvis','helena'],12,10,19,'southAtlantic'],
        ['Saint Helena → Recife',['helena','recife'],12,30,16,'southAtlantic'],
        ['Recife → Caribien',['recife','noronha','grenada','saintLucia'],14,4,22,'caribbean']
      ];
      const northernEurope=[
        ['Skagen → Den Engelske Kanal',['skagen','kristiansand',[3.4,56.2],[2,51.25],[.7,50.35],'channel'],0,10,10,'north'],
        ['Kanalen → A Coruña',['channel',[-5,49.2],'coruna'],1,8,6,'biscay'],
        ['A Coruña → Lanzarote',['coruna','lisbon','canaries'],2,5,12,'iberia'],
        ['Lanzarote → Saint Lucia',['canaries','saintLucia'],4,24,22,'atlantic']
      ];
      const cornellLegs=[
        ...northernEurope,
        ['Saint Lucia → Panama',['saintLucia','santaMarta','colon'],7,2,12,'caribbean'],
        ['Panama → Marquesas direkte',['colon','balboa',[-83,5],[-95,2],'marquesas'],8,9,32,'eastPacific'],
        ...tropicalLegs.slice(3,8).map(([label,points,offset,day,days,zone],i)=>[label,points,offset+6,i===0?14:day,days,zone]),
        ['Darwin → Lombok → Cocos',['darwin','lombok','christmas','cocos'],13,31,20,'indonesia'],
        ['Cocos → Mauritius → Réunion',['cocos','mauritius','reunion'],14,21,23,'indian'],
        ['Réunion → Sydafrika',['reunion',[41,-27],'richards'],15,15,12,'reunionCape'],
        ['Richards Bay → Cape Town',['richards',[28.5,-34],'agulhas','capeTown'],16,16,22,'cape'],
        ['Cape Town → Saint Helena',['capeTown','helena'],18,10,17,'southAtlantic'],
        ['Saint Helena → Kap Verde',['helena','capeVerde'],20,5,25,'southAtlantic'],
        ['Kap Verde → Azorerne',['capeVerde','azores'],22,4,15,'northReturn'],
        ['Azorerne → Skagen',['azores','channel',[.7,50.35],[2,51.25],[3.4,56.2],'kristiansand','skagen'],23,9,24,'northReturn']
      ];
      const odysseyLegs=[
        ['Lanzarote → det nordøstlige Brasilien',['canaries','capeVerde','recife'],0,28,26,'atlantic'],
        ['Recife → Uruguay',['recife',[-38,-19],[-45,-25],'uruguay'],2,5,24,'brazilSouth'],
        ['Uruguay → Magellanstrædet',['uruguay',[-59,-43],[-66,-52],'magellan'],3,8,19,'patagonia'],
        ['Magellanstrædet → Chiles stillehavskyst',['magellan',[-74,-53],[-76,-49],'chile'],3,27,25,'patagonia'],
        ['Chiles kyst → Rapa Nui',['chile','rapaNui'],5,10,23,'southernPassage'],
        ['Rapa Nui → Tahiti',['rapaNui','gambier','tahiti','boraBora'],6,13,23,'polynesia'],
        ...tropicalLegs.slice(4,8).map(([label,points,offset,day,days,zone])=>[label,points,offset+3,day,days,zone]),
        ...tropicalLegs.slice(8,13).map(([label,points,offset,day,days,zone])=>[label,points,offset+15,day,days,zone]),
        ['Saint Helena → Kap Verde',['helena','capeVerde'],30,10,25,'southAtlantic'],
        ['Kap Verde → Lanzarote',['capeVerde','canaries'],35,5,15,'northReturn']
      ];
      const plans=[
        {name:'15 måneder · World ARC via Galápagos',start:0,startReason:'Januar følger World ARC’s startmåned fra Saint Lucia.',finish:15,legs:tropicalLegs,source:'World ARC · 2025–26',url:'https://worldcruising.com/storage/05-world-arc/warc-2025/documents/ilGOWNFlXQbcuP6JPZGR37oGZ2dpqSweMUEEPeZL.pdf',note:'Fra Saint Lucia tilbage til Saint Lucia. Arrangøren angiver ca. 26.000 sm.'},
        {name:'24 måneder · Cornell via Panama og direkte til Marquesas',start:6,startReason:'Juli er et eksempel på Cornells anbefaling om sommerafgang fra Nordeuropa.',finish:24,legs:cornellLegs,source:'Jimmy Cornell · toårsplan',url:'https://www.sailingtoday.co.uk/sailing-charter/charter-tips/dreaming-of-sailing-around-the-world-check-out-jimmy-cornells-planning-tips/',note:'Fra Skagen og hjem via Sydafrika og Azorerne. Eksempel tilpasset Cornells nord­europæiske toårsplan.'},
        {name:'27 måneder · World ARC med et år i Australien',start:0,startReason:'Januar følger World ARC’s startmåned fra Saint Lucia.',finish:27,legs:tropicalLegs.map(([label,points,offset,day,days,zone],i)=>[label,points,offset+(i>=8?12:0),day,days,zone]),source:'World Cruising Club · ophold i Australien',url:'https://worldcruising.com/events/world-arc',note:'Samme rute som 15-månedersplanen, med et ekstra år inden fortsættelsen fra Darwin.'},
        {name:'36 måneder · World Odyssey via Magellanstrædet',start:10,startReason:'November er valgt som eksempel for appens rute via Magellanstrædet.',finish:36,legs:odysseyLegs,source:'Grand Large Services · World Odyssey',url:'https://grandlargeservices.com/en/evenements/rallyes-grand-large-yachting/',note:'Egen skitse inspireret af den sydlige treårsrute, med Lanzarote som start og mål. Magellanstrædet og Patagonien er krævende hele året.'}
      ];
      function planMonth(value){
        const [year,number]=value.split('-').map(Number);
        return new Date(Date.UTC(year,number-1,1));
      }
      function shiftPlanMonth(date,offset,day=1){
        return new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+offset,day));
      }
      function seasonForLeg(start,leg,earliest=null){
        const [,points,offset,day,duration,zone]=leg;
        const month=shiftPlanMonth(start,offset),lastDay=new Date(Date.UTC(month.getUTCFullYear(),month.getUTCMonth()+1,0)).getUTCDate();
        const planned=shiftPlanMonth(month,0,Math.min(day,lastDay));
        const depart=earliest&&earliest>planned?earliest:planned,end=new Date(depart.getTime()+duration*86400000);
        const rules=plannerSeasons[zone];let risk='G';
        for(let cursor=shiftPlanMonth(depart,0);cursor<=end;cursor=shiftPlanMonth(cursor,1)){
          const flag=rules[cursor.getUTCMonth()];
          if(flag==='R')risk='R';else if(flag==='Y'&&risk==='G')risk='Y';
        }
        return {depart,end,risk,points:points.map(point=>Array.isArray(point)?point:plannerPlaces[point].slice(1))};
      }
      function routeProjection(lon,lat){
        const l=lon*Math.PI/180,p=lat*Math.PI/180,p2=p*p,p4=p2*p2;
        return [480+161.7*l*(.8707-.131979*p2+p4*(-.013791+p4*(.003971*p2-.001529*p4))),
          240-161.7*p*(1.007226+p2*(.015085+p4*(-.044475+.028874*p2-.005916*p4)))];
      }
      function projectRoute(points){
        const paths=[[routeProjection(...points[0])]];
        for(let i=1;i<points.length;i++){
          const [a,y]=points[i-1],[b,z]=points[i],span=b-a;
          if(Math.abs(span)>180){
            const edge=span>0?-180:180,unwrapped=b+360*Math.sign(edge);
            const seam=y+(z-y)*(edge-a)/(unwrapped-a);
            paths.at(-1).push(routeProjection(edge,seam));
            paths.push([routeProjection(-edge,seam)]);
          }
          paths.at(-1).push(routeProjection(b,z));
        }
        return paths;
      }
      function mapRoutePath(paths){
        return paths.map(points=>points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+','+y.toFixed(2)).join('')).join('');
      }
      function routeDirection(paths){
        let arrow=null,longest=0;
        for(const points of paths){
          for(let i=1;i<points.length;i++){
            const [x,y]=points[i-1],[tx,ty]=points[i],dx=tx-x,dy=ty-y;
            const length=Math.hypot(dx,dy);
            if(length<=longest)continue;
            longest=length;
            arrow={x:x+dx/2,y:y+dy/2,angle:Math.atan2(dy,dx)*180/Math.PI};
          }
        }
        return arrow;
      }
      function routeDistance(points){
        const rad=Math.PI/180;
        return points.slice(1).reduce((sum,[lon,lat],i)=>{
          const [a,b]=points[i];
          const v=Math.sin((lat-b)*rad/2)**2+Math.cos(lat*rad)*Math.cos(b*rad)*Math.sin((lon-a)*rad/2)**2;
          return sum+2*(6371.0088/1.852)*Math.asin(Math.min(1,Math.sqrt(v)));
        },0);
      }
      function evaluatePlan(plan,start){
        let end=null,green=0,red=0;
        const legs=plan.legs.map(leg=>{
          const result=seasonForLeg(start,leg,end);
          end=result.end;green+=Number(result.risk==='G');red+=Number(result.risk==='R');
          return result;
        });
        return {start,legs,green,red,goal:new Date(Math.max(end.getTime(),shiftPlanMonth(start,plan.finish).getTime()))};
      }
      function bestPlanDeparture(plan,firstMonth){
        return Array.from({length:12},(_,i)=>evaluatePlan(plan,shiftPlanMonth(firstMonth,i)))
          .sort((a,b)=>b.green-a.green||a.red-b.red||a.start-b.start)[0];
      }
      const planner=root.querySelector('#gs-plan'),dateA=root.querySelector('#gs-start-a'),dateB=root.querySelector('#gs-start-b');
      const routeLayer=root.querySelector('#gs-routes'),showRoute=root.querySelector('#gs-show-route');
      const mapA=root.querySelector('#gs-map-a'),mapB=root.querySelector('#gs-map-b'),bestButton=root.querySelector('#gs-best-start');
      const summaryA=root.querySelector('#gs-plan-summary-a'),summaryB=root.querySelector('#gs-plan-summary-b'),planDistance=root.querySelector('#gs-plan-distance');
      const planRows=root.querySelector('#gs-plan-rows'),planSource=root.querySelector('#gs-plan-source'),selectedLegCaption=root.querySelector('#gs-selected-leg');
      const dateLabel=new Intl.DateTimeFormat('da-DK',{month:'short',year:'numeric',timeZone:'UTC'});
      const fmtNumber=new Intl.NumberFormat('da-DK');
      const monthValue=date=>date.toISOString().slice(0,7);
      const currentPlan=()=>plans[Number(planner.value)];
      // Display groups only: the original sailing seasons, route order, dates
      // and calculation of the A/B scenarios are deliberately unchanged.
      const areaReset=root.querySelector('#gs-plan-area-reset');
      const areaNames={
        europe:['Europa','Europe'],atlantic:['Nordatlanten','North Atlantic'],
        caribbean:['Caribien og Mellemamerika','Caribbean and Central America'],
        southAmerica:['Sydamerika','South America'],pacific:['Stillehavet og Oceanien','Pacific and Oceania'],
        asia:['Asien og Det Indiske Ocean','Asia and Indian Ocean'],
        africa:['Afrika og Det Indiske Ocean','Africa and Indian Ocean'],
        southAtlantic:['Sydatlanten','South Atlantic']
      };
      const zoneAreas={north:'europe',biscay:'europe',iberia:'europe',atlantic:'atlantic',northReturn:'atlantic',
        caribbean:'caribbean',panama:'caribbean',brazilSouth:'southAmerica',patagonia:'southAmerica',
        southernPassage:'southAmerica',eastPacific:'pacific',polynesia:'pacific',southPacific:'pacific',australia:'pacific',
        indonesia:'asia',indian:'asia',reunionCape:'africa',cape:'africa',southAtlantic:'southAtlantic'};
      const areaFor=leg=>zoneAreas[leg[5]];
      // Approximate ocean planning regions, not official hydrographic boundaries.
      const areaBounds={
        europe:[[[-30,36],[15,36],[30,65],[-30,66]]],
        atlantic:[[[-60,12],[-12,12],[-10,36],[-30,66],[-60,55]]],
        caribbean:[[[-100,5],[-60,5],[-55,20],[-80,30],[-100,27]]],
        southAmerica:[[[-85,-65],[-35,-65],[-35,-10],[-60,-5],[-85,5]]],
        pacific:[[[-180,-55],[-85,-55],[-85,5],[-100,27],[-180,32]],[[160,-55],[180,-55],[180,32],[130,32],[130,-10]]],
        asia:[[[45,-28],[130,-28],[130,-10],[160,-10],[160,32],[45,32]]],
        africa:[[[12,-50],[92,-50],[92,-28],[45,-28],[45,0],[12,0]]],
        southAtlantic:[[[-35,-55],[12,-55],[12,5],[-60,5],[-60,-10],[-35,-10]]]
      };
      const areaLayer=el('g',{id:'gs-plan-regions'});geo.insertBefore(areaLayer,geo.querySelector('.land'));
      for(const [key,polys] of Object.entries(areaBounds)){
        const d=polys.map(poly=>{const points=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],n=Math.max(1,Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))/4));for(let j=0;j<n;j++)points.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);}return points.map((p,i)=>(i?'L':'M')+routeProjection(...p).join(',')).join('')+'Z';}).join('');
        const shape=el('path',{d,class:'plan-region-area','data-plan-region':key,role:'button',tabindex:'0','aria-label':areaNames[key][0],'aria-pressed':'false'});
        const title=el('title');title.textContent=areaNames[key][0]+' · vejledende';shape.append(title);
        shape.addEventListener('click',()=>selectArea(key));
        shape.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();selectArea(key);}});
        areaLayer.append(shape);
      }
      let selectedArea='',frameReady=false,linkedRows=new Set();
      const areaRows={europe:[0,1,2,3,4,5],atlantic:[3,7,11],caribbean:[6],southAmerica:[9,10],pacific:[8,17,18,19,20],asia:[13,14,15,16],africa:[12],southAtlantic:[9,11]};
      const zoneRows={north:[1],biscay:[2],iberia:[3],caribbean:[6],southPacific:[17],australia:[18],indonesia:[14],cape:[12],patagonia:[10],brazilSouth:[9],polynesia:[17],eastPacific:[8],northReturn:[11,3],atlantic:[11,7]};
      function linkSeason(area,leg){
        const zone=leg===undefined?null:currentPlan().legs[leg]?.[5];
        linkedRows=new Set((zone&&zoneRows[zone])||areaRows[area]||[]);
        if(linkedRows.size){filter='A';selected=[...linkedRows][0];}
        const info=root.querySelector('#gs-linked-area');if(info){info.hidden=!linkedRows.size;info.textContent=linkedRows.size?'Relaterede sejladsområder · '+areaNames[area][0]:'';info.dataset.en=linkedRows.size?'Related sailing regions · '+areaNames[area][1]:'';}
        if(frameReady)update();
      }
      function selectSeasonRow(i){
        selected=i;linkedRows.clear();const info=root.querySelector('#gs-linked-area');if(info)info.hidden=true;
        const available=currentPlan().legs.map(areaFor),area=Object.keys(areaRows).find(k=>areaRows[k].includes(i)&&available.includes(k));
        if(area){selectedArea=area;markedLeg=-1;showRoute.checked=true;updatePlanner();}
        showAreas.checked=true;layer.style.display='';update();
      }
      function selectArea(key){
        selectedArea=key;markedLeg=-1;showRoute.checked=true;updatePlanner();linkSeason(key);
      }
      areaReset.addEventListener('click',()=>selectArea(''));
      const validPlanMonth=date=>Number.isFinite(date.getTime())&&date.getUTCFullYear()>=2000;
      let markedLeg=-1,mapChoice='A';
      plans.forEach((plan,i)=>planner.append(new Option(plan.name,String(i))));
      function setPlanDates(){
        const plan=currentPlan(),now=new Date();
        const a=new Date(Date.UTC(now.getFullYear()+Number(plan.start<now.getMonth()),plan.start,1));
        const startPort=plannerPlaces[plan.legs[0][1][0]][0];
        dateA.value=monthValue(a);
        dateB.value=monthValue(bestPlanDeparture(plan,a).start);
        const fullMonth=new Intl.DateTimeFormat('da-DK',{month:'long',year:'numeric',timeZone:'UTC'}).format(a);
        root.querySelector('#gs-date-a-rule').textContent='A starter med et forslag om afgang fra '+startPort+' i '+fullMonth+'. '+plan.startReason+' Du kan selv ændre A.';
      }
      function appendSummary(host,choice,plan,result){
        const title=document.createElement('strong');
        title.textContent=result.green+' af '+plan.legs.length+' grønne etaper';
        host.replaceChildren(title,document.createTextNode(' · mål ca. '+dateLabel.format(result.goal)));
      }
      // The route timeline shares the calculated dates used by the comparison table.
      // Wind history is an optional, bounded, cached lookup of public route coordinates only.
      function createPlayback(){
        const make=(tag,cls,da,en)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(da!==undefined)n.textContent=da;if(en)n.dataset.en=en;return n;};
        const lang=()=>window.GracePreferences?.get().language==='en',t=(da,en)=>lang()?en:da;
        const set=(n,da,en)=>{n.textContent=t(da,en);if(en)n.dataset.en=en;};
        const button=(id,da,en)=>{const b=make('button','button compact',da,en);b.type='button';b.id=id;return b;};
        const panel=make('section','world-playback');panel.id='gs-playback';panel.hidden=true;
        const head=make('div','world-playback-head'),heading=make('h3','','Afspil ruten','Play the route');
        const date=make('strong','world-playback-date');date.id='gs-play-date';head.append(heading,date);
        const tools=make('div','world-playback-tools'),play=button('gs-play','▶ Afspil','▶ Play'),reset=button('gs-restart','↺ Fra start','↺ Restart');
        const speedLabel=make('label','world-playback-speed field'),speed=document.createElement('select');speed.id='gs-play-speed';speedLabel.htmlFor=speed.id;speedLabel.append(make('span','','Tempo','Speed'));
        for(const [v,da,en] of [[10,'10 dage/sek.','10 days/sec'],[25,'25 dage/sek.','25 days/sec'],[60,'60 dage/sek.','60 days/sec']]){const opt=make('option','',da,en);opt.value=v;speed.append(opt);}
        speed.value='25';speedLabel.append(speed);const clear=button('gs-clear-wind','Fjern alle bobler','Clear all bubbles');clear.disabled=true;tools.append(play,reset,speedLabel,clear);
        const slider=document.createElement('input');slider.type='range';slider.id='gs-play-time';slider.min='0';slider.step='.01';slider.value='0';slider.setAttribute('aria-label','Simuleret rejsedato / Simulated voyage date');
        const fetchButton=button('gs-load-wind','Hent vindstatistik','Load wind statistics');
        const typical=el('text',{id:'gs-wind-typical',x:0,y:-16,'text-anchor':'middle',class:'world-wind-label'}),max=el('text',{id:'gs-wind-max',x:0,y:-2,'text-anchor':'middle',class:'world-wind-label'});
        const windStatus=make('p','small');windStatus.id='gs-wind-status';windStatus.setAttribute('role','status');
        const help=make('details','info-box small world-wind-help'),hs=make('summary','','Om vindstatistikken','About wind statistics');
        const explanation=make('p',''),description=make('span','','ERA5 (2021–2025) via Open-Meteo: daglige maksimumværdier af modelleret vindhastighed 10 m over havet. Typisk månedsmaksimum er medianen af fem års månedlige maksimum. Højeste er den største værdi i de fem tilsvarende måneder. Data er punktprøver langs ruten. De viser ikke en prognose, et sikkert maksimum eller vindstød. Lokale forhold, cykloner og ekstreme værdier kan afvige. Brug aktuelle officielle vejrudsigter til sejlads.','ERA5 (2021–2025) via Open-Meteo: daily maxima of modelled 10 m wind speed. Typical monthly maximum is the median of five annual monthly maxima. Highest is the greatest value across those five months. These are samples along the route. They do not show a forecast, a safe limit or a gust estimate. Local conditions, cyclones and extremes can differ. Use current official forecasts for sailing.');
        const source=document.createElement('a');source.href='https://open-meteo.com/en/docs/historical-weather-api?models=era5';source.target='_blank';source.rel='noopener noreferrer';source.textContent='ERA5 · Open-Meteo (CC BY 4.0)';explanation.append(description,document.createTextNode(' '),source);help.append(hs,explanation);
        tools.append(fetchButton,help);
        const windLegend=make('p','small','Historisk vind · m/s: grøn under 8 · gul 8–under 14 · rød 14+ · grå ingen tal. Farverne er ikke sikre sejladsgrænser.','Historical wind · m/s: green below 8 · amber 8–below 14 · red 14+ · grey no data. Colours are not safe sailing limits.');GraceUX.weatherIcon(windLegend,'wind');help.append(windLegend);
        const placesDetails=make('details','world-playback-destinations'),placesSummary=make('summary','','Alle rutens steder og datoer','All route places and dates'),placesList=make('div','world-destination-list');placesList.id='gs-route-dates';placesDetails.append(placesSummary,placesList);
        const note=make('p','small','Planlagte mellempunkter er skøn. Kortet er ikke et søkort. Havområderne er vejledende.','Intermediate dates are estimates. This is not a nautical chart. Sea regions are approximate.');help.append(note);
        const selection=make('p','world-wind-selection');selection.id='gs-passed-detail';selection.hidden=true;selection.setAttribute('role','status');
        const mapLegend=make('p','world-wind-map-legend','Bobler: 5-årsmaks. (m/s) · * ufuldstændige data. Ring: grøn/gul/rød sæsonegnethed, kernens farve: vindstyrke.','Bubbles: 5-year max (m/s) · * incomplete data. Ring: green/amber/red season suitability, centre colour: wind speed.');mapLegend.id='gs-bubble-legend';const mapUpdated=make('p','world-wind-map-legend small');mapUpdated.id='gs-wind-map-updated';mapUpdated.setAttribute('role','status');const extremes=make('p','world-wind-map-legend small');extremes.id='gs-route-extremes';extremes.hidden=true;wrap.append(mapLegend,extremes,mapUpdated,selection);
        panel.append(head,tools,slider,windStatus,placesDetails);wrap.after(panel);
        const overlay=el('g',{id:'gs-destination-labels'}),ship=el('g',{id:'gs-play-ship','aria-hidden':'true','pointer-events':'none'});
        const halo=el('circle',{r:9,class:'world-ship-halo'}),boat=el('path',{d:'M0 -9 L5 5 L0 3 L-5 5 Z',class:'world-ship-icon'});ship.append(halo,boat);
        const passedLayer=el('g',{id:'gs-passed-wind','aria-label':'Historisk vind på gennemsejlede etaper'});
        const windBubble=el('g',{id:'gs-ship-wind','pointer-events':'none'});
        windBubble.append(el('rect',{x:-64,y:-32,width:128,height:38,rx:5,class:'world-wind-bubble'}),typical,max);
        svg.append(overlay,passedLayer,ship,windBubble);
        const cacheKey='grace-route-era5-2021-2025-v1';
        let cache=new Map();try{cache=validateWindCache(JSON.parse(localStorage.getItem(cacheKey)||'{}'));}catch{}
        let comparisonTracks=[],comparisonRequests=[],comparisonSignature='',track=null,identity='',choice='A',time=0,frame=0,lastFrame=0,playing=false,geometry=null,bubblePositions=new Map(),requests=[],controller=null,pendingPlay=false,attemptedIdentity='',message='',lastText='',visitGroups=[],furthest=0,clearBefore=0,selectedBubble=null;
        const dateFull=d=>new Intl.DateTimeFormat(lang()?'en-GB':'da-DK',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(d);
        const dateShort=d=>new Intl.DateTimeFormat(lang()?'en-GB':'da-DK',{day:'numeric',month:'numeric',year:'2-digit',timeZone:'UTC'}).format(d);
        const windNumber=v=>Number.isFinite(v)?v.toLocaleString(lang()?'en-GB':'da-DK',{maximumFractionDigits:1,minimumFractionDigits:1})+' m/s':'—';
        const visitKind=k=>({arrival:t('Ankomst','Arrival'),departure:t('Afgang','Departure'),passage:t('Passage (skøn)','Passage (est.)')})[k];
        function stop(){pendingPlay=false;playing=false;cancelAnimationFrame(frame);frame=0;lastFrame=0;windStatus.setAttribute('aria-live','polite');set(play,'▶ Afspil','▶ Play');}
        function persistCache(){try{localStorage.setItem(cacheKey,JSON.stringify(Object.fromEntries([...cache].slice(-2000))));}catch{}}
        function refreshComparisonWind(){
          if(comparisonTracks.length!==2)return;
          const rows=[...planRows.querySelectorAll('tr[data-leg]')];
          const summaries=comparisonTracks.map(tr=>new Map(routeLegWind(tr,cache).map(v=>[v.leg,v])));
          for(const row of rows){
            const cells=row.querySelectorAll('.plan-season');
            cells.forEach((cell,j)=>{
              const output=cell.querySelector('.plan-leg-wind'),v=summaries[j].get(Number(row.dataset.leg));
              if(!output||!v)return;
              const copy=v.count?t('5-årsmaks. ','5-year max ')+windNumber(v.max)+(v.count<v.total?t(' · delvis ',' · partial ')+v.count+'/'+v.total:''):t('Vinddata ikke hentet','Wind data not loaded');
              if(output.textContent!==copy)output.textContent=copy;
              output.title=v.count+'/'+v.total+t(' historiske ruteprøver',' historical route samples');
            });
          }
        }
        function updateWeather(state){
          const value=cache.get(windKey(state.position,state.month));
          typical.textContent=t('Typisk: ','Typical: ')+windNumber(value?.median);max.textContent=t('5-årsmaks.: ','5-year max: ')+windNumber(value?.max);
          updatePassedWind();refreshComparisonWind();
          const legs=routeLegWind(track,cache),known=legs.filter(l=>l.count),complete=legs.filter(l=>l.count===l.total);
          const peak=k=>known.reduce((best,l)=>!best||l[k]>best[k]?l:best,null),typicalPeak=peak('typical'),historicalPeak=peak('max');
          extremes.hidden=panel.hidden||!known.length;
          const range=known.length?t('Plan ','Plan ')+choice+t(' · Typisk maksimum op til ',' · Typical maximum up to ')+windNumber(typicalPeak.typical)+(typicalPeak.leg===historicalPeak.leg?'':' ('+typicalPeak.name+')')+t(' · Historisk 5-årsmaks. ',' · Historical 5-year max ')+windNumber(historicalPeak.max)+' ('+historicalPeak.name+')'+t(' · fuld dækning: ',' · full coverage: ')+complete.length+'/'+legs.length+t(' etaper.',' legs.'):'';
          if(extremes.textContent!==range)extremes.textContent=range;
          const {count,changedAt,checkedAt}=routeWindCacheStatus(cache,requests,Date.now());
          const comparison=routeWindCacheStatus(cache,comparisonRequests,Date.now());
          const formatStamp=at=>new Intl.DateTimeFormat(lang()?'en-GB':'da-DK',{dateStyle:'short',timeStyle:'short'}).format(at).replace(/(\d{2})\.(\d{2})$/,'$1:$2');
          const updated=changedAt?formatStamp(changedAt):t('Ikke registreret','Not recorded');
          const stampText=count?t('Senest ændrede vinddata: ','Wind data last changed: ')+updated:t('Ingen gemte vinddata','No cached wind data');
          if(mapUpdated.textContent!==stampText)mapUpdated.textContent=stampText;
          mapUpdated.title=checkedAt?t('Senest kontrolleret: ','Last checked: ')+formatStamp(checkedAt):'';
          let detail=message;
          if(controller&&comparison.count<comparisonRequests.length)detail+=(detail?' ':'')+t('Henter ruteprøver for A og B.','Loading route samples for A and B.');
          if(comparison.stale&&!controller)detail+=(detail?' ':'')+comparison.stale+t(' gemte ruteprøver bør kontrolleres.',' cached route samples should be checked.');
          windStatus.hidden=!detail;
          if(windStatus.textContent!==detail)windStatus.textContent=detail;
          fetchButton.disabled=false;
          set(fetchButton,controller?'Stop hentning':comparison.count?'Kontrollér vinddata':'Hent vindstatistik',controller?'Stop loading':comparison.count?'Check wind data':'Load wind statistics');
        }
        function updatePassedWind(){
          if(!track||!geometry)return;
          const {s,ox,oy}=geometry;const focused=document.activeElement?.closest?.('.world-passed-wind')?.dataset.leg;passedLayer.replaceChildren();
          const byLeg=new Map();
          for(const segment of track.segments){
            if(segment.stop||segment.end>furthest)continue;
            const key=segment.leg,group=byLeg.get(key)||{segments:[],keys:new Set(),values:[],medians:[],total:0};
            group.segments.push(segment);
            for(const r of windRequests({segments:[segment]})){if(group.keys.has(r.key))continue;group.keys.add(r.key);group.total++;const v=cache.get(r.key);if(v){group.values.push(v.max);group.medians.push(v.median);}}
            byLeg.set(key,group);
          }
          for(const [leg,group] of byLeg){
            if(track.segments.some(seg=>!seg.stop&&seg.leg===leg&&seg.end>furthest)||group.segments.at(-1).end<=clearBefore)continue;
            const sample=group.segments[Math.floor(group.segments.length/2)],point=routeProjection(...sample.position);
            const anchor=[point[0]*s+ox,point[1]*s+oy],pos=bubblePositions.get(leg);if(!pos)continue;
            const value=group.values.length?Math.max(...group.values):null,complete=group.values.length===group.total;
            const icon=el('g',{transform:'translate('+pos[0]+' '+pos[1]+')',class:'world-passed-wind',role:'button',tabindex:'0','data-leg':leg,'aria-pressed':String(selectedBubble===leg),'data-season-risk':sample.risk,'data-wind-level':value===null?'none':value<8?'low':value<14?'middle':'high'});
            const tip=el('title');tip.textContent=sample.name+' · '+windNumber(value)+' · '+group.values.length+'/'+group.total+' historiske ruteprøver';
            const label=el('text',{x:0,y:3,'text-anchor':'middle'});label.textContent=value===null?'—':Math.round(value)+(complete?'':'*');
            const text=sample.name+' · '+t('Sæson: ','Season: ')+(lang()?({G:'Favourable',Y:'Transition',R:'Prefer to avoid'}[sample.risk]):status[sample.risk])+' · '+t('Typisk maksimum: ','Typical maximum: ')+windNumber(group.medians.length?Math.max(...group.medians):null)+' · '+t('5-årsmaks.: ','5-year max: ')+windNumber(value)+' · '+group.values.length+'/'+group.total+t(' ruteprøver',' route samples');
            icon.setAttribute('aria-label',text);
            const select=()=>{selectedBubble=leg;selection.hidden=false;selection.textContent=text;for(const b of passedLayer.children)b.setAttribute('aria-pressed',String(b===icon));selectLeg(leg,true);};
            icon.addEventListener('click',select);icon.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}});
            const leader=el('line',{x1:anchor[0]-pos[0],y1:anchor[1]-pos[1],x2:0,y2:0,class:'world-wind-leader'});
            const season=el('text',{x:0,y:-11,'text-anchor':'middle',class:'world-wind-season-symbol'});season.textContent=symbol[sample.risk];
            icon.append(tip,leader,el('circle',{r:19,class:'world-wind-selection-ring'}),el('circle',{r:15.5,class:'world-wind-season-ring'}),el('circle',{r:11,class:'world-wind-value'}),el('circle',{r:22,class:'world-wind-hit'}),label,season);passedLayer.append(icon);
            if(selectedBubble===leg){selection.textContent=text;selection.hidden=panel.hidden;}
            if(focused===String(leg))icon.focus({preventScroll:true});
          }
          clear.disabled=!passedLayer.children.length;
          if(!passedLayer.querySelector('[aria-pressed=true]')){selectedBubble=null;selection.hidden=true;}
        }
        function render(force=false){
          if(!track||!geometry)return;
          const state=trackAt(track,time),[x,y]=routeProjection(...state.ship),{s,ox,oy}=geometry;
          ship.setAttribute('transform','translate('+(x*s+ox)+' '+(y*s+oy)+')');
          furthest=Math.max(furthest,time);
          const px=Math.max(65,Math.min(geometry.w-65,x*s+ox)),py=y*s+oy;
          windBubble.setAttribute('transform','translate('+px+' '+(py<45?py+48:py-12)+')');
          if(!state.stop&&!state.done){const next=trackAt(track,Math.min(track.last,time+DAY*.01)),[nx,ny]=routeProjection(...next.ship);if(Math.abs(nx-x)<450&&Math.hypot(nx-x,ny-y)>.0001)boat.setAttribute('transform','rotate('+(Math.atan2(ny-y,nx-x)*180/Math.PI+90)+')');}
          else boat.removeAttribute('transform');
          slider.value=String((time-track.first)/DAY);slider.setAttribute('aria-valuetext',dateFull(time));
          const key=[Math.floor(time/DAY),state.leg,state.stop,windKey(state.position,state.month),Math.round(distanceSm(state.ship,state.position)/10),cache.size,message,!!controller,state.done].join('|');
          if(force||lastText!==key){lastText=key;date.textContent='Plan '+choice+' · '+dateFull(time);updateWeather(state);}
        }
        function seek(at){stop();time=Math.max(track.first,Math.min(track.last,at));render(true);}
        function clearBubbles(at){furthest=clearBefore=at;selectedBubble=null;selection.hidden=true;passedLayer.replaceChildren();clear.disabled=true;}
        function tick(now){
          if(!playing||!track||document.hidden||root.closest('[hidden]')||panel.hidden){stop();return;}
          if(lastFrame)time=Math.min(track.last,time+Math.min(100,now-lastFrame)*DAY*Number(speed.value)/1000);
          lastFrame=now;render();if(time>=track.last)stop();else frame=requestAnimationFrame(tick);
        }
        function beginPlayback(){if(!track||panel.hidden||document.hidden)return;pendingPlay=false;if(time>=track.last){time=track.first;clearBubbles(time);}playing=true;windStatus.setAttribute('aria-live','off');set(play,'Ⅱ Pause','Ⅱ Pause');lastFrame=0;frame=requestAnimationFrame(tick);}
        play.addEventListener('click',()=>{
          if(!track)return;if(playing||pendingPlay){stop();return;}
          beginPlayback();
          if(!controller&&attemptedIdentity!==identity&&comparisonRequests.some(r=>windCacheDue(cache.get(r.key),Date.now())))void loadWind(true);
        });
        reset.addEventListener('click',()=>{if(track){clearBubbles(track.first);seek(track.first);}});
        clear.addEventListener('click',()=>{if(track){clearBubbles(time);render(true);}});
        slider.addEventListener('input',()=>{if(track)seek(track.first+Number(slider.value)*DAY);});
        document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
        function cancelLoad(){pendingPlay=false;if(controller){controller.abort();controller=null;}if(!playing)set(play,'▶ Afspil','▶ Play');}
        async function loadWind(auto=false){
          if(controller){if(auto)return;cancelLoad();message=t('Hentning stoppet.','Loading stopped.');render(true);return;}
          if(navigator.onLine===false){message=t('Offline – gemte ruteprøver kan stadig anvendes.','Offline – cached route samples remain available.');attemptedIdentity=identity;render(true);return;}
          const active=new AbortController(),loadIdentity=identity;controller=active;message='';render(true);
          let unavailable=0,changed=0;const timeout=setTimeout(()=>active.abort('timeout'),180000);
          try{
            const pending=comparisonRequests.filter(r=>!auto||windCacheDue(cache.get(r.key),Date.now()));
            for(let month=1;month<=12;month++){
              const group=pending.filter(r=>r.month===month);
              for(let i=0;i<group.length;i+=8){
                const batch=group.slice(i,i+8),values=batch.map(()=>[]);
                for(const year of WIND_YEARS){
                  if(active.signal.aborted)throw Error('Cancelled');
                  const response=await fetch(windUrl(batch,year,month),{signal:active.signal});
                  if(!response.ok)throw Error('HTTP '+response.status);
                  const json=await response.json(),data=Array.isArray(json)?json:[json];
                  if(data.length!==batch.length)throw Error('Unexpected locations');
                  for(let j=0;j<batch.length;j++){
                    const d=data[j],pos=[d?.longitude,d?.latitude];
                    values[j].push(pos.every(Number.isFinite)&&distanceSm(batch[j].position,pos)<=80?monthMax(d,year,month):null);
                  }
                }
                if(active.signal.aborted||controller!==active||identity!==loadIdentity)throw Error('Cancelled');
                batch.forEach((r,j)=>{const v=windStats(values[j]);if(v){const existing=cache.get(r.key),next=windCacheUpdate(existing,v,Date.now());if(existing&&(existing.median!==next.median||existing.max!==next.max))changed++;cache.set(r.key,next);}else unavailable++;});persistCache();render(true);
              }
            }
            if(changed)message=t('Vinddata ændret i '+changed+' ruteprøver.','Wind data changed in '+changed+' route samples.');
            if(unavailable)message+=(message?' ':'')+t('Nogle ruteprøver mangler tilstrækkelige modeldata.','Some route samples lack sufficient model data.');
          }catch(error){if(controller===active)message=active.signal.aborted?t('Hentningen tog for lang tid. Gemt statistik bevares.','Loading timed out. Cached statistics retained.'):t('Kunne ikke hente alle vinddata'+(/^HTTP \d+$/.test(error.message)?' ('+error.message+')':'')+'. Gemt statistik bevares.','Could not load all wind data. Cached statistics retained.');}
          finally{clearTimeout(timeout);if(controller===active){controller=null;attemptedIdentity=loadIdentity;pendingPlay=false;render(true);}}
        }
        fetchButton.addEventListener('click',()=>void loadWind());
        function groupVisits(){
          const grouped=new Map();
          for(const visit of track.visits){const arr=grouped.get(visit.key)||[];arr.push(visit);grouped.set(visit.key,arr);}
          return [...grouped.values()];
        }
        function buildDestinations(){
          placesList.replaceChildren();
          for(const visits of visitGroups){
            const item=make('div','world-destination-item'),name=make('strong','',visits[0].name);item.append(name);
            for(const v of visits){const b=button('','',null);b.removeAttribute('id');b.textContent=visitKind(v.kind)+' · '+dateFull(v.time);b.addEventListener('click',()=>seek(v.time));item.append(b);}
            placesList.append(item);
          }
        }
        function layoutLabels(){
          if(!track||!geometry)return;
          const {w,h,s,ox,oy,occupied}=geometry;overlay.replaceChildren();
          const placed=[...occupied],mobile=w<580;bubblePositions=new Map();
          const groups=visitGroups.map(v=>({visits:v,point:routeProjection(...v[0].position)}));
          const dots=groups.map(({point})=>[point[0]*s+ox,point[1]*s+oy]);
          const order=groups.map((g,i)=>({i,visits:g.visits,nearest:Math.min(...dots.filter((_,j)=>j!==i).map(([x,y])=>Math.hypot(x-dots[i][0],y-dots[i][1])))})).sort((a,b)=>a.nearest-b.nearest);
          for(const {i,visits} of order){
            const [x,y]=dots[i],name=visits[0].name,dates=[...new Set(visits.map(v=>dateShort(v.time)))],dateText=dates.length>2?dates[0]+' … '+dates.at(-1):dates.join(' – ');
            const description=name+' · '+visits.map(v=>visitKind(v.kind)+' '+dateFull(v.time)).join(' · ');
            const g=el('g',{class:'world-destination','data-destination':visits[0].key,'data-date':new Date(visits[0].time).toISOString().slice(0,10),role:'button',tabindex:'0','aria-label':description});
            const title=el('title');title.textContent=description;g.append(title,el('circle',{cx:x,cy:y,r:3,class:'world-destination-dot'}),el('circle',{cx:x,cy:y,r:9,class:'world-destination-hit'}));
            const width=Math.max(name.length*5.7,dateText.length*5.3)+10,height=26;
            let position=null;
            const fits=(cx,cy)=>cx-width/2>=3&&cx+width/2<=w-3&&cy-height/2>=3&&cy+height/2<=h-3&&!placed.some(p=>Math.abs(p.x-cx)<(p.bw+width)/2+3&&Math.abs(p.y-cy)<(p.bh+height)/2+2)&&!dots.some(([dx,dy],j)=>j!==i&&Math.abs(dx-cx)<width/2+3&&Math.abs(dy-cy)<height/2+3);
            // Keep the text near its marker; on small or crowded maps every marker
            // remains selectable and every exact date remains in the list below.
            for(const gap of [8,17,28,40,55,72,90,110]){
              if(mobile&&gap>40)break;
              for(const [cx,cy] of [[x,y-height/2-gap],[x,y+height/2+gap],[x-width/2-gap,y],[x+width/2+gap,y],[x-width/2-gap/2,y-height/2-gap],[x+width/2+gap/2,y-height/2-gap],[x-width/2-gap/2,y+height/2+gap],[x+width/2+gap/2,y+height/2+gap]]){
                if(fits(cx,cy)){position=[cx,cy];break;}
              }
              if(position)break;
            }
            if(position){
              const [cx,cy]=position;placed.push({x:cx,y:cy,bw:width,bh:height});g.dataset.labelDistance=String(Math.round(Math.hypot(cx-x,cy-y)));
              g.append(el('line',{x1:x,y1:y,x2:cx,y2:cy,class:'world-destination-leader'}));
              const label=el('text',{x:cx,y:cy-2,class:'world-destination-name','text-anchor':'middle'});label.textContent=name;
              const datesLabel=el('text',{x:cx,y:cy+10,class:'world-destination-date','text-anchor':'middle'});datesLabel.textContent=dateText;g.append(label,datesLabel);
            }
            const action=()=>seek(visits[0].time);g.addEventListener('click',action);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action();}});overlay.append(g);
          }
          // Reserve every leg's badge against label rectangles and actual destination
          // dots before playback. Positions stay stable as new badges are revealed.
          const legs=new Map();
          for(const seg of track.segments)if(!seg.stop){if(!legs.has(seg.leg))legs.set(seg.leg,[]);legs.get(seg.leg).push(seg);}
          for(const [leg,segments] of legs){
            const sample=segments[Math.floor(segments.length/2)],point=routeProjection(...sample.position),ax=point[0]*s+ox,ay=point[1]*s+oy,r=22;
            const fits=(x,y)=>x>=r+2&&y>=r+2&&x<=w-r-2&&y<=h-r-2&&!placed.some(p=>Math.abs(p.x-x)<p.bw/2+r+2&&Math.abs(p.y-y)<p.bh/2+r+2)&&!dots.some(([dx,dy])=>Math.hypot(x-dx,y-dy)<r+4);
            let pos=null;
            for(const gap of [0,20,32,44,58,74,96,120]){for(let k=0;k<16;k++){const a=k*Math.PI/8,x=ax+gap*Math.cos(a),y=ay+gap*Math.sin(a);if(fits(x,y)){pos=[x,y];break;}}if(pos)break;}
            if(!pos)continue; // Exact value remains in the adjacent A/B table.
            bubblePositions.set(leg,pos);placed.push({x:pos[0],y:pos[1],bw:r*2,bh:r*2});
          }
        }
        function configure(next,nextIdentity,nextChoice,visible){
          if(!next){stop();cancelLoad();track=null;panel.hidden=true;mapLegend.hidden=true;mapUpdated.hidden=true;extremes.hidden=true;selection.hidden=true;overlay.style.display=ship.style.display=windBubble.style.display=passedLayer.style.display='none';return;}
          panel.hidden=!visible;mapLegend.hidden=!visible;mapUpdated.hidden=!visible;if(!visible){selection.hidden=true;extremes.hidden=true;}overlay.style.display=ship.style.display=windBubble.style.display=passedLayer.style.display=visible?'':'none';
          if(!visible){stop();cancelLoad();}
          if(identity!==nextIdentity){stop();cancelLoad();identity=nextIdentity;attemptedIdentity='';choice=nextChoice;track=next;time=track.first;clearBubbles(track.first);lastText='';message='';requests=windRequests(track);visitGroups=groupVisits();slider.max=String((track.last-track.first)/DAY);buildDestinations();}
          layoutLabels();render(true);
        }
        return {configure,setComparison(tracks){const next=comparisonWindRequests(tracks),signature=next.map(r=>r.key).sort().join(',');if(comparisonSignature!==signature){cancelLoad();attemptedIdentity='';comparisonSignature=signature;message='';}comparisonTracks=tracks;comparisonRequests=next;refreshComparisonWind();},resize(w,h,s,ox,oy,occupied){geometry={w,h,s,ox,oy,occupied};layoutLabels();render(true);}};
      }
      const playback=createPlayback();
      function updatePlanner(){
        const plan=currentPlan(),a=planMonth(dateA.value),b=planMonth(dateB.value);areaReset.hidden=!selectedArea;
        routeLayer.replaceChildren();planRows.replaceChildren();planSource.replaceChildren();selectedLegCaption.hidden=true;
        bestButton.disabled=!validPlanMonth(a);
        if(!validPlanMonth(a)||!validPlanMonth(b)){
          summaryA.textContent='Vælg en afgangsmåned for både A og B.';
          summaryB.textContent=planDistance.textContent='';playback.configure(null);
          return;
        }
        const resultA=evaluatePlan(plan,a),resultB=evaluatePlan(plan,b);
        const shown=mapChoice==='A'?resultA:resultB;
        mapA.setAttribute('aria-pressed',String(mapChoice==='A'));
        mapB.setAttribute('aria-pressed',String(mapChoice==='B'));
        svg.setAttribute('aria-label','Verdenskort med afgang '+mapChoice+' · '+dateLabel.format(shown.start));
        let distance=0;
        const arrows=[];let previousArea='';
        for(const [i,leg] of plan.legs.entries()){
          const left=resultA.legs[i],right=resultB.legs[i],onMap=shown.legs[i];
          distance+=routeDistance(onMap.points);
          const paths=projectRoute(onMap.points),arrow=routeDirection(paths);
          const area=areaFor(leg),outside=!!selectedArea&&area!==selectedArea;
          const line=el('path',{d:mapRoutePath(paths),class:'plan-leg'+(markedLeg===i?' active':'')+(outside?' outside-region':''),'data-risk':onMap.risk,'data-area':area,'data-leg':i,role:'button',tabindex:'0','aria-pressed':String(markedLeg===i)});
          const exact=new Intl.DateTimeFormat('da-DK',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});const tip=leg[0]+' · '+areaNames[area][0]+' · Plan '+mapChoice+': '+exact.format(onMap.depart)+' – '+exact.format(onMap.end)+' · '+status[onMap.risk];
          const tooltip=el('title');tooltip.textContent=tip;line.append(tooltip);line.setAttribute('aria-label',tip);
          const hit=el('path',{d:mapRoutePath(paths),class:'plan-leg-hit','aria-hidden':'true','data-leg-hit':i});
          const fromMap=keyboard=>{selectLeg(i,true);if(keyboard)routeLayer.querySelector('.plan-leg[data-leg="'+i+'"]')?.focus();};
          line.addEventListener('click',()=>fromMap(false));hit.addEventListener('click',()=>fromMap(false));
          line.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();fromMap(true);}});
          routeLayer.append(hit,line);
          if(arrow)arrows.push(el('path',{d:'M9 0 L-7 -5.5 L-3 0 L-7 5.5 Z',transform:'translate('+arrow.x+' '+arrow.y+') rotate('+arrow.angle+')',class:'plan-direction'+(outside?' outside-region':''),'data-risk':onMap.risk,'aria-hidden':'true'}));
          if(outside)continue;
          if(area!==previousArea){
            previousArea=area;const group=document.createElement('tr');group.className='plan-region-heading';group.dataset.area=area;group.classList.toggle('selected-region',area===(selectedArea||(markedLeg>=0?areaFor(plan.legs[markedLeg]):'')));
            const label=document.createElement('th');label.colSpan=3;label.scope='rowgroup';label.textContent=areaNames[area][0];label.dataset.en=areaNames[area][1];group.append(label);planRows.append(group);
          }
          const row=document.createElement('tr'),heading=document.createElement('th');
          row.dataset.leg=i;row.dataset.area=area;heading.scope='row';row.classList.toggle('active-row',markedLeg===i);
          const button=document.createElement('button');button.type='button';button.className='button compact';
          button.textContent=leg[0];button.setAttribute('aria-pressed',String(markedLeg===i));
          button.addEventListener('click',()=>{selectLeg(i);planRows.querySelector('tr[data-leg="'+i+'"] button')?.focus();});
          heading.append(button);row.append(heading);
          for(const result of [left,right]){
            const cell=document.createElement('td');cell.className='plan-season';cell.dataset.risk=result.risk;
            const label=document.createElement('strong');label.textContent=symbol[result.risk]+' '+({G:'Grøn',Y:'Gul',R:'Rød'}[result.risk]);
            const dates=document.createElement('div');dates.className='small';
            dates.textContent=dateLabel.format(result.depart)+(result.depart.getUTCMonth()===result.end.getUTCMonth()?'':' – '+dateLabel.format(result.end));
            const wind=document.createElement('div');wind.className='small plan-leg-wind';cell.title=status[result.risk];cell.append(label,dates,wind);row.append(cell);
          }
          planRows.append(row);
        }
        routeLayer.append(...arrows);
        const start=plan.legs[0][1][0],point=routeProjection(...plannerPlaces[start].slice(1)),pin=el('circle',{cx:point[0],cy:point[1],r:6,class:'plan-origin'});
        const tip=el('title');tip.textContent='Start og mål: '+plannerPlaces[start][0];pin.append(tip);routeLayer.append(pin);
        routeLayer.style.display=showRoute.checked?'':'none';
        areaLayer.style.display=showRoute.checked?'':'none';
        for(const shape of areaLayer.children){
          const key=shape.dataset.planRegion,available=plan.legs.some(leg=>areaFor(leg)===key);
          shape.style.display=available?'':'none';shape.setAttribute('aria-pressed',String(key===(selectedArea||(markedLeg>=0?areaFor(plan.legs[markedLeg]):''))));
        }
        selectedLegCaption.hidden=!showRoute.checked||(markedLeg<0&&!selectedArea);
        selectedLegCaption.textContent=[selectedArea?areaNames[selectedArea][0]:'',markedLeg<0?'':'Valgt etape: '+plan.legs[markedLeg][0], 'Afgang '+mapChoice].filter(Boolean).join(' · ');
        appendSummary(summaryA,'A',plan,resultA);
        appendSummary(summaryB,'B',plan,resultB);
        if(dateA.value===dateB.value)summaryB.append(document.createTextNode(' · Samme afgang som A.'));
        planDistance.textContent='Kortets etapelinjer i alt ca. '+fmtNumber.format(Math.round(distance/100)*100)+' sm.';
        const link=document.createElement('a');link.href=plan.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=plan.source;
        planSource.append(document.createTextNode(plan.note+' '),link);
        const tracks=[makeTrack(plan,resultA,plannerPlaces),makeTrack(plan,resultB,plannerPlaces)];playback.setComparison(tracks);
        playback.configure(mapChoice==='A'?tracks[0]:tracks[1],planner.value+'|'+mapChoice+'|'+monthValue(shown.start),mapChoice,showRoute.checked);if(frameReady)resize();
      }
      function selectLeg(i,fromMap=false){
        if(fromMap)selectedArea=areaFor(currentPlan().legs[i]);
        markedLeg=fromMap?i:markedLeg===i?-1:i;showRoute.checked=true;updatePlanner();linkSeason(areaFor(currentPlan().legs[i]),i);
      }
      function selectMap(choice){mapChoice=choice;showRoute.checked=true;updatePlanner();}
      mapA.addEventListener('click',()=>selectMap('A'));
      mapB.addEventListener('click',()=>selectMap('B'));
      bestButton.addEventListener('click',()=>{
        const a=planMonth(dateA.value);
        if(!validPlanMonth(a))return;
        dateB.value=monthValue(bestPlanDeparture(currentPlan(),a).start);selectMap('B');
      });
      planner.addEventListener('change',()=>{markedLeg=-1;selectedArea='';mapChoice='A';setPlanDates();updatePlanner();linkSeason('');});
      for(const field of [dateA,dateB,showRoute])field.addEventListener('change',updatePlanner);
      const showAreas=root.querySelector('#gs-show-areas');
      showAreas.addEventListener('change',()=>{layer.style.display=showAreas.checked?'':'none';resize();});
      setPlanDates();updatePlanner();
      const year=document.createElement("option");year.value=-1;year.textContent="Hele året";picker.append(year);
      months.forEach((v,i)=>{const opt=document.createElement('option');opt.value=i;opt.textContent=v;picker.append(opt);});
      picker.value=month;
      const tr=document.createElement('tr'); const area=document.createElement('th');area.scope='col';area.textContent='Sejladskområde';tr.append(area);
      short.forEach((m,i)=>{const th=document.createElement('th');th.scope='col';th.dataset.month=i;th.textContent=m;tr.append(th);}); head.append(tr);
      let group='';
      rows.forEach((r,i)=>{
        if(r[0]!==group){group=r[0]; const g=document.createElement('tr');g.className='group';g.dataset.group=group;const th=document.createElement('th');th.colSpan=13;th.textContent=group;g.append(th);body.append(g);}
        const row=document.createElement('tr');row.dataset.region=i;row.dataset.group=r[0];
        const th=document.createElement('th');th.scope='row';th.className='region';
        const btn=document.createElement('button');btn.className='button ghost compact';btn.type='button';btn.setAttribute('aria-label','Vis '+r[1]+' på kortet');btn.innerHTML='<span class="num">'+(i+1)+'</span>'+r[1];btn.addEventListener('click',()=>selectSeasonRow(i));th.append(btn);row.append(th);
        [...r[2]].forEach((s,j)=>{const td=document.createElement('td');td.className='cell';td.dataset.month=j;td.dataset.status=s;td.textContent=symbol[s];td.setAttribute('aria-label',months[j]+': '+status[s]);td.title=months[j]+': '+status[s];row.append(td);});
        body.append(row);
      });
      const marks=projected.map((p,j)=>{
        const i=p[2];const g=el('g',{'class':'mark','data-region':i,'role':'button','tabindex':'0'});
        const tip=el('title'),line=el('line',{'class':'marker-line'}),origin=el('circle',{'class':'marker-origin','r':2}),circle=el('circle',{'class':'dot','r':11}),label=el('rect',{'class':'period-label','rx':5,'ry':5}),t=el('text');
        g.append(tip,line,origin,circle,label,t);layer.append(g);
        g.addEventListener('click',()=>selectSeasonRow(i));
        g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectSeasonRow(i);}});
        return {p,i,g,tip,line,origin,circle,label,t,main:projected.findIndex(q=>q[2]===i)===j};
      });
      const filterButtons=[...root.querySelectorAll('button[data-filter]')];
      const isVisible=i=>filter==='A'||(month===-1?rows[i][2].includes(filter):rows[i][2][month]===filter);
      function periods(sequence,category){
        if(!sequence.includes(category))return 'Ingen';
        if([...sequence].every(s=>s===category))return 'Hele året';
        const chunks=[];
        for(let i=0;i<12;i++){
          if(sequence[i]===category&&sequence[(i+11)%12]!==category){
            let j=i;
            while(sequence[(j+1)%12]===category)j++;
            chunks.push({start:i,end:j});
          }
        }
        chunks.sort((a,b)=>(a.end>=12?-1:0)-(b.end>=12?-1:0)||a.start-b.start);
        return chunks.map(({start,end})=>short[start]+(start===end?'':'–'+short[end%12])).join(', ');
      }
      const showPeriods=()=>filter!=='A';
      // Mobile and year views use exactly the same rows, filters and selected area.
      const compact=root.querySelector('#gs-month-view');
      const compactStatus={G:'Gunstig',Y:'Overgang / krævende',R:'Helst undgå'};
      const compactEnglish={G:'Favourable',Y:'Transition / challenging',R:'Best avoided'};
      function compactRender(visible){
        const focused=compact.contains(document.activeElement)?document.activeElement?.dataset.compactRegion:null;
        compact.replaceChildren();
        const make=(tag,cls,text,english)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;if(english)n.dataset.en=english;return n;};
        let group='';
        for(const i of visible){
          const r=rows[i];
          if(r[0]!==group){group=r[0];compact.append(make('h3','stage5-season-group',group));}
          const card=make('button','button stage5-season-card');card.type='button';card.dataset.compactRegion=i;card.setAttribute('aria-pressed',String(i===selected||linkedRows.has(i)));
          const title=make('strong','stage5-season-name');title.append(make('span','num',String(i+1)),make('span','',r[1]));card.append(title);
          const labels=make('span','stage5-season-labels');
          for(const k of month===-1?['G','Y','R']:[r[2][month]]){
            if(month===-1&&!r[2].includes(k))continue;
            const period=month===-1?' · '+periods(r[2],k):'';
            const englishPeriod=period.replaceAll('Hele året','All year').replaceAll('Maj','May').replaceAll('Okt','Oct');
            const badge=make('span','stage5-season-badge',symbol[k]+' '+compactStatus[k]+period,symbol[k]+' '+compactEnglish[k]+englishPeriod);badge.dataset.status=k;
            labels.append(badge);
          }
          card.append(labels);card.addEventListener('click',()=>selectSeasonRow(i));compact.append(card);
        }
        if(!visible.length)compact.append(make('p','small','Ingen områder matcher filteret','No areas match the filter'));
        if(focused!==null&&focused!==undefined)compact.querySelector('[data-compact-region="'+focused+'"]')?.focus({preventScroll:true});
      }
      function update(){
        const visible=rows.map((r,i)=>i).filter(isVisible);
        if(!visible.includes(selected)) selected=visible[0]??-1;
        filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
        root.querySelector('#gs-count').textContent=(month===-1?'Hele året':months[month])+' · '+visible.length+' af '+rows.length+' områder vises'+(showPeriods()?' · Månederne står på kortet':'');
        root.querySelectorAll('[data-month]').forEach(x=>x.classList.toggle('selected-column',Number(x.dataset.month)===month));
        body.querySelectorAll('tr[data-region]').forEach(x=>{
          const i=Number(x.dataset.region);x.hidden=!isVisible(i);x.classList.toggle('active-row',i===selected||linkedRows.has(i));
        });
        body.querySelectorAll('tr.group').forEach(x=>{x.hidden=!visible.some(i=>rows[i][0]===x.dataset.group);});
        compactRender(visible);
        marks.forEach(({i,g,tip,t,main,label,circle})=>{
          const s=filter!=='A'?filter:month===-1?'A':rows[i][2][month];
          const show=showPeriods()&&main&&isVisible(i);
          g.dataset.status=s;g.style.display=isVisible(i)?'':'none';
          g.classList.toggle('selected',selected===i||linkedRows.has(i));g.setAttribute('aria-pressed',String(selected===i||linkedRows.has(i)));g.setAttribute('tabindex',isVisible(i)?'0':'-1');
          circle.style.display=show?'none':'';
          label.style.display=show?'':'none';
          t.textContent=(i+1)+(show?' · '+periods(rows[i][2],filter):'');
          const description=(i+1)+'. '+rows[i][1]+' · '+(filter!=='A'?status[filter]+': '+periods(rows[i][2],filter):month===-1?'Gunstig: '+periods(rows[i][2],'G'):months[month]+': '+status[s]);tip.textContent=description;g.setAttribute('aria-label',description);
        });
        const r=rows[selected];
        root.querySelector('#gs-detail-region').textContent=r?(selected+1)+'. '+r[1]:'Ingen områder matcher filteret';
        root.querySelector('#gs-detail-status').textContent=r?(filter!=='A'?symbol[filter]+' '+status[filter]+': '+periods(r[2],filter):month===-1?'Gunstig: '+periods(r[2],'G'):months[month]+' · '+status[r[2][month]]):'';
        root.querySelector('#gs-detail-note').textContent=r?r[4]:'';
        resize();
      }
      function resize(){
        if(!wrap.clientWidth)return;
        const ys=showRoute.checked&&!showAreas.checked?currentPlan().legs.flatMap(leg=>leg[1].map(p=>routeProjection(...(Array.isArray(p)?p:plannerPlaces[p].slice(1)))[1])):[];
        const {w,s,h,ox,oy}=routeMapFrame(wrap.clientWidth,ys);
        svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.style.height=h+'px';geo.setAttribute('transform','translate('+ox+' '+oy+') scale('+s+')');
        const visibleMarks=marks.filter(m=>isVisible(m.i)),placed=[];
        function overlaps(x,y,bw,bh){return placed.some(n=>Math.abs(n.x-x)<(n.bw+bw)/2+4&&Math.abs(n.y-y)<(n.bh+bh)/2+4);}
        for(const m of visibleMarks){
          const ax=m.p[0]*s+ox,ay=m.p[1]*s+oy,wide=showPeriods()&&m.main;
          const tw=wide?(typeof m.t.getComputedTextLength==='function'?m.t.getComputedTextLength()||m.t.textContent.length*7:m.t.textContent.length*7):12;
          const bw=wide?Math.max(50,tw+16):22,bh=wide?25:22;
          const clamp=(x,y)=>[Math.min(w-bw/2-3,Math.max(bw/2+3,x)),Math.min(h-bh/2-3,Math.max(bh/2+3,y))];
          let [x,y]=clamp(ax,ay),found=!overlaps(x,y,bw,bh);
          for(let d=8;!found&&d<Math.max(w,h);d+=8){
            for(let k=0;k<32;k++){
              const angle=(k/32)*2*Math.PI;
              const [cx,cy]=clamp(ax+d*Math.cos(angle),ay+d*Math.sin(angle));
              if(!overlaps(cx,cy,bw,bh)){x=cx;y=cy;found=true;break;}
            }
          }
          if(!found){
            outer:for(let cy=bh/2+3;cy<h-bh/2;cy+=8)for(let cx=bw/2+3;cx<w-bw/2;cx+=8)if(!overlaps(cx,cy,bw,bh)){x=cx;y=cy;break outer;}
          }
          placed.push({x,y,bw,bh});
          m.line.setAttribute('x1',ax);m.line.setAttribute('y1',ay);m.line.setAttribute('x2',x);m.line.setAttribute('y2',y);
          m.origin.setAttribute('cx',ax);m.origin.setAttribute('cy',ay);m.circle.setAttribute('cx',x);m.circle.setAttribute('cy',y);
          m.label.setAttribute('x',x-bw/2);m.label.setAttribute('y',y-bh/2);m.label.setAttribute('width',bw);m.label.setAttribute('height',bh);
          m.t.setAttribute('x',x);m.t.setAttribute('y',y);
        }
        playback.resize(w,h,s,ox,oy,showAreas.checked?placed:[]);
      }
      root.querySelectorAll('[data-calendar-jump]').forEach(button=>button.addEventListener('click',()=>{
        const target=root.querySelector('#'+button.dataset.calendarJump);if(target?.tagName==='DETAILS')target.open=true;
        target?.scrollIntoView({block:'start'});
      }));
      root.querySelector('#gs-jump-map').addEventListener('click',()=>{showAreas.checked=true;layer.style.display='';resize();wrap.scrollIntoView({block:'start'});});
      picker.addEventListener('change',()=>{month=Number(picker.value);update();});
      filterButtons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;update();}));
      frameReady=true;update();
      if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(resize);observer.observe(wrap);}else window.addEventListener?.('resize',resize);
      return resize;
    
 }
 window.GraceSejlerkalender={show(){if(!refresh)refresh=initialize();else refresh();}};
})();
