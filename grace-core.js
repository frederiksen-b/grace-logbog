
"use strict";
function toDmm(dd){
 const all=Math.round(Math.abs(dd)*60000),deg=Math.floor(all/60000),mm=all%60000;
 return {deg:String(deg),min:String(Math.floor(mm/1000)).padStart(2,'0'),frac:String(mm%1000).padStart(3,'0')};
}
const coordinateGap='  ';
function dmmCoordinateSpacing(text,separator=coordinateGap){
 return String(text??'').replace(/(\d{1,2}°\s*\d{1,2}[.,]\d+['′’]\s*[NS])(?:\s*·\s*|[  ]+)(?=\d{1,3}°\s*\d{1,2}[.,]\d+['′’]\s*[ØEVW])/gi,'$1'+separator);
}
function preferredPositionFormat(){
 try{return JSON.parse(localStorage.getItem('Grace.Companion.LogSettings.v1')||'null')?.positionFormat==='dd'?'dd':'dmm';}catch{return 'dmm';}
}
function portCoordinatesText(pos,multiline=false,format=preferredPositionFormat()){
 if(!Number.isFinite(pos?.lat)||!Number.isFinite(pos?.lon))return '';
 const coordinate=(value,positive,negative)=>{
  if(format==='dd')return Math.abs(value).toFixed(5).replace('.',',')+'° '+(value<0?negative:positive);
  const {deg,min,frac}=toDmm(value);
  return deg+'° '+min+','+frac+'′ '+(value<0?negative:positive);
 };
 return coordinate(pos.lat,'N','S')+(multiline?'\n':coordinateGap)+coordinate(pos.lon,'Ø','V');
}
function displayPlaceCoordinates(name,knownPosition,format=preferredPositionFormat()){
 const convert=(match,lat,ns,lon,ew)=>{
  const read=v=>Number(v.replace(',','.'));
  const position=knownPosition??{lat:read(lat)*(ns.toUpperCase()==='S'?-1:1),lon:read(lon)*('VW'.includes(ew.toUpperCase())?-1:1)};
  return Math.abs(position.lat)<=90&&Math.abs(position.lon)<=180?portCoordinatesText(position,false,format):match;
 };
 let text=String(name??'');
 // Stored labels remain independent of the display preference; both legacy formats can be displayed.
 text=text.replace(/(\d{1,2})°\s*(\d{1,2}[.,]\d+)['′’]\s*([NS])(?:\s*·\s*|[  ]+)(\d{1,3})°\s*(\d{1,2}[.,]\d+)['′’]\s*([ØEVW])/gi,
  (match,latD,latM,ns,lonD,lonM,ew)=>convert(match,String(Number(latD)+Number(latM.replace(',','.'))/60),ns,String(Number(lonD)+Number(lonM.replace(',','.'))/60),ew));
 text=text.replace(/(\d{1,2}[.,]\d+)°\s*([NS])(?:\s*[·,]\s*|[  ]+)(\d{1,3}[.,]\d+)°\s*([ØEVW])(?![a-zæøå])/gi,convert);
 return dmmCoordinateSpacing(text);
}
const GraceLog = (() => {
  const numFields = {distance:50000,underway:10000,engineHours:10000,meterStart:100000,meterEnd:100000,fuelUsed:100000,fuelAdded:100000,fuelRate:100,fuelCapacity:10000,fuelStart:10000,wind:100,gust:150,ownWindSample:200,pressure:1100,pressureArrival:1100};
  const textFields = {from:160,via:160,to:160,depart:16,arrive:16,crew:300,windDirection:20,ownWindUnit:2,ownWindAt:16,ownWindOrigin:10,weather:30,sea:30,notes:15000,maintenance:15000};
  const fields = [...Object.keys(textFields),...Object.keys(numFields)];
  const windDirections=['','N','NØ','Ø','SØ','S','SV','V','NV','Skiftende'];
  const weathers=['','Sol / klart','Let skyet','Delvist skyet','Overskyet','Regn','Byger','Tåge','Sne / slud','Torden','Skiftende'];
  const seas=['','Roligt','Let sø','Moderat sø','Grov sø','Meget grov sø','Skiftende'];
  function localDateValid(s){
    if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s))return false;
    const [y,m,d,h,mi]=s.match(/\d+/g).map(Number);
    if(y<1900||y>2200||m<1||m>12||d<1||h>23||mi>59)return false;
    return d<=new Date(Date.UTC(y,m,0)).getUTCDate();
  }
  function elapsedHours(depart,arrive){
    if(!localDateValid(depart)||!localDateValid(arrive))return null;
    const a=danishUtc(depart),b=danishUtc(arrive);
    if(a===null||b===null||b<a)return null;
    return Math.round((b-a)/3600000*10000)/10000;
  }
  const nameKey=s=>dmmCoordinateSpacing(s,' · ').trim().toLocaleLowerCase('da-DK');
  function cleanRoster(list){
    if(!Array.isArray(list)||list.length>200)throw Error('Ugyldig besætningsliste.');
    const seen=new Set(),out=[];
    for(const n of list){
      if(typeof n!=='string')throw Error('Ugyldigt besætningsnavn.');
      const v=n.trim();
      if(!v||v.length>80||/[,;\n\r]/.test(v))throw Error('Navne skal være 1–80 tegn uden komma eller semikolon.');
      const k=nameKey(v);if(!seen.has(k)){seen.add(k);out.push(v);}
    }
    return out;
  }
  const round4=n=>Math.round((n+Number.EPSILON)*10000)/10000;
  function calculatedFuel(engineHours,rate){
    return engineHours===null||rate===null||!Number.isFinite(engineHours)||!Number.isFinite(rate)||engineHours<0||rate<0?null:round4(engineHours*rate);
  }
  function tankBalance(start,added,used,capacity){
    if([start,added,used].some(n=>n!==null&&(!Number.isFinite(n)||n<0)))return {remaining:null,percent:null,error:'Dieselmængder må ikke være negative.'};
    if(capacity!==null&&(!Number.isFinite(capacity)||capacity<=0))return {remaining:null,percent:null,error:'Tankkapaciteten skal være større end 0.'};
    if(start!==null&&capacity!==null&&start>capacity)return {remaining:null,percent:null,error:'Diesel ved afgang er større end tankens kapacitet.'};
    if(start===null||used===null)return {remaining:null,percent:null,error:''};
    const remaining=round4(start+(added??0)-used);
    if(remaining<0)return {remaining:null,percent:null,error:'Beregningen giver negativ tankbeholdning. Kontrollér startbeholdning, optankning og forbrug.'};
    if(capacity!==null&&remaining>capacity)return {remaining:null,percent:null,error:'Beregnet restmængde er større end tankens kapacitet. Kontrollér oplysningerne.'};
    return {remaining,percent:capacity===null?null:round4(remaining/capacity*100),error:''};
  }
  // DMI Beaufort scale: wind speed in m/s, rounded to one decimal.
  const windThresholds=[0,.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7];
  const beaufortLabels=['Stille','Næsten stille','Svag vind','Let vind','Jævn vind','Frisk vind','Hård vind','Stiv kuling','Hård kuling','Stormende kuling','Storm','Stærk storm','Orkan'];
  function windClass(speed){
    if(speed===null||speed===undefined||!Number.isFinite(speed)||speed<0)return null;
    const rounded=Math.round((speed+Number.EPSILON)*10)/10;
    let force=0;
    for(let i=1;i<windThresholds.length;i++)if(rounded>=windThresholds[i])force=i;else break;
    return {force,label:beaufortLabels[force]};
  }
  function latestSavedTrip(list,excludeId=null,predicate=()=>true){
    return list.filter(e=>e.id!==excludeId&&predicate(e))
      .reverse().sort((a,b)=>Date.parse(b.updatedAt)-Date.parse(a.updatedAt)||Date.parse(b.createdAt)-Date.parse(a.createdAt))[0]??null;
  }
  function latestMeterTrip(list,excludeId=null){
    return latestSavedTrip(list,excludeId,e=>Number.isFinite(e.meterEnd)&&e.meterEnd>=0);
  }
  function latestFuelTrip(list,excludeId=null){
    return latestSavedTrip(list,excludeId,e=>Number.isFinite(e.fuelRemaining)&&e.fuelRemaining>=0);
  }
  function fullEndBalance(start,cap){
    if(!Number.isFinite(cap)||cap<=0)return {remaining:null,percent:null,error:'Angiv tankkapacitet.'};
    if(start!==null&&start>cap)return {remaining:null,percent:null,error:'Diesel ved afgang er større end tankens kapacitet.'};
    return {remaining:cap,percent:100,error:''};
  }
  function tripFuelBalance(t){
    const start=t.fuelStart??null,added=t.fuelAdded??0,used=t.fuelUsed??null,cap=t.fuelCapacity??null,before=t.fuelFillTiming==='before',full=!!t.fuelEndFull;
    const bad=error=>({departure:null,remaining:null,percent:null,error});
    if(full){
      if(!Number.isFinite(added)||added<=0)return bad('Du har markeret, at tanken er fyldt helt efter tankning. Angiv faktisk tanket diesel i liter (mere end 0).');
      if(!Number.isFinite(cap)||cap<=0)return bad('Du har markeret fuld tank efter tankning. Angiv tankens kapacitet i liter.');
      if(!before&&!t.arrive)return bad('Ved fuld optankning efter turen skal Ankomst være udfyldt.');
    }
    if(before){
      if(t.fuelStartFull&&added>0)return bad('Ved optankning før afgang: brug kun \'Tank fyldt helt efter tankning\', ikke \'Bekræft faktisk fuld tank ved afgang\'.');
      if(added<0||cap!==null&&added>cap)return bad('Tanket diesel før afgang må ikke overstige tankkapaciteten.');
      if(start!==null&&cap!==null&&start>cap)return bad('Startbeholdningen er større end tankens kapacitet.');
      const departure=full?cap:start===null?null:round4(start+added);
      if(departure!==null&&cap!==null&&departure>cap)return bad('Beholdning efter tankning før afgang overstiger tankkapaciteten. Kontrollér startbeholdning og tankede liter.');
      return {...tankBalance(departure,0,used,cap),departure};
    }
    return {...(full?fullEndBalance(start,cap):tankBalance(start,added,used,cap)),departure:start};
  }
  function overlapIds(ordered){
    const affected=new Set();let latest=null;
    for(let i=0;i<ordered.length;i++){
      const t=ordered[i],next=ordered[i+1];
      if(latest&&latest.arrive>t.depart){affected.add(t.id);affected.add(latest.id);}
      if(next&&(next.depart===t.depart||t.arrive&&next.depart<t.arrive)){affected.add(t.id);affected.add(next.id);}
      if(t.arrive&&(!latest||t.arrive>latest.arrive))latest=t;
    }
    return affected;
  }
  function tripQuality(list){
    const warnings=[],ordered=chronological(list),overlap=overlapIds(ordered);let latestEnd=null,prev=null;
    for(const t of ordered){
      if(latestEnd&&latestEnd.arrive>t.depart)warnings.push({id:t.id,kind:'overlap',reason:'Overlapper '+latestEnd.depart.slice(0,10)+' · '+latestEnd.to+' (slut '+latestEnd.arrive.slice(11,16)+').'});else if(overlap.has(t.id))warnings.push({id:t.id,kind:'overlap',reason:'Denne tur overlapper en anden registreret tur.'});
      if(prev&&prev.depart===t.depart)warnings.push({id:t.id,kind:'overlap',reason:'To sejladser har samme afgangstid.'});
      if(!t.arrive&&!t.quickActive)warnings.push({id:t.id,kind:'open',reason:'Tidspunktet for Ankomst mangler. Angiv tidspunktet, hvis turen er afsluttet.'});
      if(danishUtcChoices(t.depart).length!==1||(t.arrive&&danishUtcChoices(t.arrive).length!==1))warnings.push({id:t.id,kind:'duration',reason:'Tidspunktet er ikke entydigt i dansk tid ved skift mellem sommer- og vintertid. Kontrollér den gemte varighed.'});
      const duration=elapsedHours(t.depart,t.arrive),motor=Number.isFinite(t.engineHours)?t.engineHours:Number.isFinite(t.meterStart)&&Number.isFinite(t.meterEnd)?t.meterEnd-t.meterStart:null;
      if(duration!==null&&Number.isFinite(motor)&&motor>duration+0.1)warnings.push({id:t.id,kind:'duration',reason:'Motortid ('+motor.toLocaleString('da-DK',{maximumFractionDigits:2})+' t) overstiger turens varighed ('+Math.round(duration*60)+' min).'});
      if(prev&&prev.arrive&&prev.arrive<=t.depart&&Number.isFinite(prev.meterEnd)&&Number.isFinite(t.meterStart)&&t.meterStart+0.00005<prev.meterEnd)warnings.push({id:t.id,kind:'meter',reason:'Motortæller ved start ('+t.meterStart.toLocaleString('da-DK',{maximumFractionDigits:4})+' t) er lavere end ved afslutningen af den foregående tur ('+prev.meterEnd.toLocaleString('da-DK',{maximumFractionDigits:4})+' t). Kontrollér begge tællerværdier.'});
      if(t.arrive&&(!latestEnd||t.arrive>latestEnd.arrive))latestEnd=t;
      prev=t;
    }
    return warnings;
  }
  // Full-to-full measured fuel use, independent of estimated fuelUsed and fuelRate.
  // Optional cutoff is the end of the observation period. Never use future observations.
  function fuelCalibration(list,cutoff=null){
    const ordered=chronological(list.filter(t=>!cutoff||t.depart<=cutoff)),overlapSet=overlapIds(ordered);
    let anchor=null,openLitres=0,lastMeter=null,previous=null,issues=new Set(),total=0,hours=0,periods=0,last=null,points=0,intervals=[];
    const finite=v=>Number.isFinite(v)&&v>=0;
    function setAnchor(date,meter,capacity){
      anchor={date,meter,capacity,problem:''};openLitres=0;lastMeter=finite(meter)?meter:null;issues=new Set();
      if(!finite(meter))issues.add('Motortæller mangler ved første fulde målepunkt.');
      if(!finite(capacity)||capacity<=0)issues.add('Tankkapacitet mangler.');anchor.problem=[...issues].join(' ');
    }
    function checkMeter(m){
      if(!finite(m))return;
      if(lastMeter!==null&&m+0.00005<lastMeter)issues.add('Motortælleren er faldet eller nulstillet.');
      lastMeter=m;
    }
    function closeInterval(t,date,meter){
      const elapsed=finite(meter)&&finite(anchor.meter)?meter-anchor.meter:null;
      if(!finite(meter))issues.add('Motortæller mangler ved sidste fulde målepunkt.');
      if(elapsed===null||elapsed<=0)issues.add('Motortællerens forskel skal være positiv.');
      const durationBetween=elapsedHours(anchor.date,date);
      if(elapsed!==null&&durationBetween!==null&&elapsed>durationBetween+0.1)issues.add('Motortællerens forskel overstiger tidsrummet mellem fulde målepunkter.');
      if(!finite(t.fuelAdded)||t.fuelAdded<=0||openLitres<=0)issues.add('Faktisk optankning til fuld tank skal være registreret.');
      const rate=elapsed>0?openLitres/elapsed:null;
      if(rate!==null&&rate>100)issues.add('Forbruget er usædvanligt højt. Kontrollér liter og motortæller.');
      const interval={from:anchor.date,to:date,endId:t.id,litres:openLitres,hours:elapsed,rate,valid:!issues.size,reason:[...issues].join(' ')};
      intervals.push(interval);
      if(interval.valid){total+=openLitres;hours+=elapsed;periods++;last=interval;}
    }
    for(const t of ordered){
      const overlap=overlapSet.has(t.id),before=t.fuelFillTiming==='before',fullBefore=before&&t.fuelEndFull;
      if(fullBefore){
        // The fill closes the preceding interval at the start meter, not the end meter.
        if(anchor){
          if(overlap||previous&&!previous.arrive)issues.add('Sejladser overlapper eller en mellemliggende tur mangler afslutning.');
          if(t.fuelCapacity!==anchor.capacity)issues.add('Tankkapaciteten er ændret mellem målepunkterne.');
          if(!finite(t.fuelAdded))issues.add('Tanket diesel mangler eller er ugyldig.');else openLitres+=t.fuelAdded;
          checkMeter(t.meterStart);closeInterval(t,t.depart,t.meterStart);
        }
        points++;setAnchor(t.depart,t.meterStart,t.fuelCapacity);
        if(overlap)issues.add('Det fulde målepunkt ligger på en overlappende tur. Ret datoerne før kalibrering.');
        anchor.problem=[...issues].join(' ');
      }
      if(cutoff&&(!t.arrive||t.arrive>cutoff)){
        // A start full checkpoint is known at departure; post-trip fuel and meter are not yet known.
        if(t.fuelStartFull&&!fullBefore){points++;setAnchor(t.depart,t.meterStart,t.fuelCapacity);}
        if(anchor)issues.add('En tur i intervallet er ikke afsluttet før det valgte tidspunkt.');
        previous=t;continue;
      }
      if(t.fuelStartFull&&!fullBefore){
        // A new full start after an earlier full end may be redundant; otherwise fuel added before departure is not known.
        if(anchor&&previous?.fuelEndFull&&previous.fuelFillTiming!=='before'&&anchor.date===previous.arrive&&finite(anchor.meter)&&finite(t.meterStart)&&Math.abs(anchor.meter-t.meterStart)<0.00005&&t.fuelCapacity===anchor.capacity&&!overlap&&!anchor.problem){
          // same physical full checkpoint, no double count.
        }else{
          if(anchor)intervals.push({from:anchor.date,to:t.depart,endId:t.id,litres:openLitres,hours:null,rate:null,valid:false,reason:'Nyt fuldt målepunkt ved afgang uden registreret fuld optankning efter forrige tur. Tidligere åbent interval afbrydes.'});
          points++;setAnchor(t.depart,t.meterStart,t.fuelCapacity);
        }
      }
      if(anchor){
        if(overlap||previous&&!previous.arrive&&!t.fuelStartFull)issues.add('Sejladser overlapper eller en mellemliggende tur mangler afslutning.');
        if(!t.arrive)issues.add('Ankomst mangler.');
        const duration=elapsedHours(t.depart,t.arrive),motor=finite(t.meterStart)&&finite(t.meterEnd)?t.meterEnd-t.meterStart:t.engineHours;
        if(duration!==null&&finite(motor)&&motor>duration+0.1)issues.add('Registreret motortid er længere end turens varighed.');
        if(t.fuelCapacity!==anchor.capacity)issues.add('Tankkapaciteten er ændret mellem målepunkterne.');
        const added=t.fuelAdded??0;
        // A fill already counted at a full departure checkpoint must not be counted twice.
        if(!fullBefore){if(!finite(added))issues.add('Tanket diesel mangler eller er ugyldig.');else openLitres+=added;}
        checkMeter(t.meterStart);checkMeter(t.meterEnd);
        if(t.fuelEndFull&&!before)closeInterval(t,t.arrive,t.meterEnd);
      }
      if(t.fuelEndFull&&!before){
        points++;setAnchor(t.arrive,t.meterEnd,t.fuelCapacity);
        if(overlap)issues.add('Det fulde målepunkt ligger på en overlappende tur. Ret datoerne før kalibrering.');
        const duration=elapsedHours(t.depart,t.arrive),motor=finite(t.meterStart)&&finite(t.meterEnd)?t.meterEnd-t.meterStart:t.engineHours;
        if(duration!==null&&finite(motor)&&motor>duration+0.1)issues.add('Motortiden på turen overstiger turens varighed.');
        anchor.problem=[...issues].join(' ');
      }
      previous=t;
    }
    return {rate:periods?Math.round(total/hours*10000)/10000:1.44,periods,litres:total,hours,last,skipped:intervals.filter(i=>!i.valid).length,anchor,points,intervals,openLitres};
  }

  function chronological(list){
    return [...list].sort((a,b)=>a.depart.localeCompare(b.depart)||String(a.id??'').localeCompare(String(b.id??'')));
  }
  function previousTrip(list,excludeId=null,before='9999-12-31T23:59'){
    const prev=chronological(list.filter(e=>e.id!==excludeId&&e.depart<before)).at(-1)??null;
    return prev&&(!prev.arrive||prev.arrive<=before)?prev:null;
  }
  function fuelCarry(list,excludeId=null,before='9999-12-31T23:59'){
    const prior=chronological(list.filter(e=>e.id!==excludeId&&e.depart<before)),candidate=prior.at(-1)??null;
    const valid=e=>Number.isFinite(e?.fuelRemaining)&&e.fuelRemaining>=0;
    const lastKnown=prior.filter(e=>valid(e)&&(!e.arrive||e.arrive<=before)).at(-1)??null;
    const result={value:null,anchor:lastKnown,previous:candidate,through:0,reason:'',lastKnown};
    if(!localDateValid(before)&&before!=='9999-12-31T23:59')return {...result,reason:'dato'};
    if(!candidate)return {...result,reason:'ingen'};
    if(candidate.arrive&&candidate.arrive>before)return {...result,reason:'overlap'};
    if(valid(candidate))return {...result,value:candidate.fuelRemaining,anchor:candidate,reason:''};
    if(!lastKnown)return {...result,reason:'ingen-beholdning'};
    let value=lastKnown.fuelRemaining,prev=lastKnown,through=0;
    for(const t of prior.slice(prior.indexOf(lastKnown)+1)){
      if(t.depart===prev.depart||prev.arrive&&prev.arrive>t.depart||t.arrive&&t.arrive>before)return {...result,reason:'overlap',blocked:t};
      if(!Number.isFinite(t.fuelUsed)||t.fuelUsed<0)return {...result,reason:'forbrug-mangler',blocked:t};
      // A newer manual start measurement is a better anchor, even if an old backup lacks a calculated remainder.
      if(Number.isFinite(t.fuelStart))value=t.fuelStart;
      const calc=tripFuelBalance({...t,fuelStart:value});
      if(calc.error||calc.remaining===null)return {...result,reason:'regnskab',blocked:t};
      value=calc.remaining;through++;prev=t;
    }
    return {...result,value,through,reason:''};
  }
  function inferCarry(list){
    const ordered=chronological(list),seen=[];
    const same=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<0.00005;
    const inferred=ordered.map(e=>{
      const prev=previousTrip(seen,null,e.depart),out={...e};
      if(out.meterStartMode===undefined)out.meterStartMode=same(e.meterStart,prev?.meterEnd)?'auto':'manual';
      if(out.fuelStartMode===undefined)out.fuelStartMode=same(e.fuelStart,prev?.fuelRemaining)?'auto':'manual';
      if(out.weatherMode===undefined)out.weatherMode=e.weather?'manual':'auto';
      if(out.seaMode===undefined)out.seaMode=e.sea?'manual':'auto';
      seen.push(out);return out;
    });
    const map=new Map(inferred.map(e=>[e.id,e]));
    return list.map(e=>map.get(e.id));
  }
  function recalculate(list){
    const ordered=chronological(inferCarry(list)),done=[],changes=[];
    for(const e of ordered){
      const prev=previousTrip(done,null,e.depart),raw={...e};
      if(e.meterStartMode==='auto'){
        raw.meterStart=Number.isFinite(prev?.meterEnd)?prev.meterEnd:null;
        if(raw.meterEnd!==null&&raw.meterStart!==null)raw.engineHours=round4(raw.meterEnd-raw.meterStart);
        else if(e.meterEnd!==null&&e.meterStart!==null)raw.engineHours=null;
      }
      if(e.fuelStartMode==='auto')raw.fuelStart=fuelCarry(done,null,e.depart).value;
      if(raw.meterStart!==e.meterStart||raw.engineHours!==e.engineHours||raw.fuelStart!==e.fuelStart){
        try{
          const next=clean(raw,{imported:true});
          if(next.meterStart!==e.meterStart||next.engineHours!==e.engineHours||next.fuelStart!==e.fuelStart||next.fuelRemaining!==e.fuelRemaining){changes.push(e.id);done.push(next);}else done.push(e);
        }catch(err){
          throw Error('Genberegning stoppet ved '+e.depart.slice(0,10)+' · '+e.to+': '+err.message+' Kontrollér turens målinger eller ret startværdien manuelt. Ingen sejladser er ændret.');
        }
      }else done.push(e);
    }
    const map=new Map(done.map(e=>[e.id,e]));
    return {entries:list.map(e=>map.get(e.id)),changed:changes};
  }
  function cleanHarbourPosition(p){
    if(p===null||p===undefined)return null;
    if(typeof p!=='object'||Array.isArray(p)||typeof p.lat!=='number'||typeof p.lon!=='number'||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||p.lat<54||p.lat>58||p.lon<7.5||p.lon>16.5)
      throw Error('Havnens position skal være i Danmark.');
    return {lat:p.lat,lon:p.lon};
  }
  function cleanMeasurement(m,min,max){
    if(m===null||m===undefined)return null;
    if(typeof m!=='object'||Array.isArray(m)||typeof m.value!=='number'||!Number.isFinite(m.value)||m.value<min||m.value>max||
      typeof m.distanceKm!=='number'||!Number.isFinite(m.distanceKm)||m.distanceKm<0||m.distanceKm>40||
      typeof m.stationId!=='string'||!/^[-a-zA-Z0-9_]{1,30}$/.test(m.stationId)||
      typeof m.stationName!=='string'||m.stationName.length>120||
      typeof m.observedAt!=='string'||m.observedAt.length>40||!Number.isFinite(Date.parse(m.observedAt)))
      throw Error('Ugyldig DMI-observation.');
    return {value:m.value,distanceKm:m.distanceKm,stationId:m.stationId,stationName:m.stationName,observedAt:m.observedAt,...(typeof m.fetchedAt==='string'&&m.fetchedAt.length<=40&&Number.isFinite(Date.parse(m.fetchedAt))?{fetchedAt:m.fetchedAt}:{})};
  }
  // Personal alert limits, not operational safety limits.
  // Stable semantic keys: display labels/colors are preferences, never calculation inputs.
  const windLabels=Object.freeze({
    current:'DMI-måling · 10-min middelvind',
    hourly:'DMI-måling · time-middelvind',
    peak:'DMI-måling · 10-min middelvind (maks.)',
    gust:'DMI-måling · vindstød (time-maks.)',
    forecastMean:'DMI-vejrudsigt · middelvind',
    forecastGust:'DMI-vejrudsigt · vindstød (time-maks.)',
    ownWind:'Grace · sand vindhastighed',
    ownGust:'Grace · højeste egne vindstød'
  });
  // The guide uses the same canonical keys as the rest of the app.
  const windMasterdata=Object.freeze([
    Object.freeze({"key":"current","labelEn":"DMI observation · 10-min mean wind","official":"Latest 10 minutes’ mean wind speed","api":"wind_speed","da":"Den gennemsnitlige vindhastighed målt på en DMI-målestation over 10 minutter. En måling kl. 12:00 repræsenterer perioden kl. 11.50–12.00.","en":"The average wind speed observed at a DMI weather station over 10 minutes. A reading at 12:00 represents the period 11:50–12:00."}),
    Object.freeze({"key":"hourly","labelEn":"DMI observation · hourly mean wind","official":"Mean wind speed","api":"mean_wind_speed","da":"Den gennemsnitlige vindhastighed gennem en hel time, normalt baseret på seks 10-minutters målinger. En værdi kl. 12:00 repræsenterer perioden kl. 11.00–12.00.","en":"The average wind speed over a complete hour, normally based on six 10-minute readings. A value at 12:00 represents 11:00–12:00."}),
    Object.freeze({"key":"peak","labelEn":"DMI observation · 10-min mean wind (max.)","official":"Maximum wind speed (10 minutes average)","api":"max_wind_speed_10min / wind_speed","da":"Den højeste 10-minutters middelvind i en hel klokketime. Ved afgang og ankomst beregner appen maksimum blandt tilgængelige 10-minutters målinger med sluttid i de foregående 60 minutter. Dette viser den kraftigste mere vedvarende vind, ikke korte vindstød.","en":"The highest 10-minute mean wind speed in a complete clock hour. At departure and arrival, the app calculates the maximum of available 10-minute readings ending within the preceding 60 minutes. This represents stronger sustained wind, not short gusts."}),
    Object.freeze({"key":"gust","labelEn":"DMI observation · gust (hourly max.)","official":"Maximum wind speed (3 seconds average)","api":"max_wind_speed_3sec / wind_gust_always_past1h","da":"Den højeste vindhastighed målt som et 3-sekunders gennemsnit inden for den pågældende time. Viser det kraftigste registrerede kortvarige vindstød.","en":"The highest wind speed measured as a 3-second average during the relevant hour. It represents the strongest recorded short gust."}),
    Object.freeze({"key":"forecastMean","labelEn":"DMI forecast · mean wind","official":"Wind Speed (10 m)","api":"wind_speed_10m","da":"Vejrmodellens forventede vindhastighed 10 meter over overfladen på et bestemt sted og klokkeslæt. Det er en beregnet prognoseværdi, ikke et gennemsnit af de foregående 10 eller 60 minutter.","en":"The model’s predicted wind speed 10 metres above the surface at a given location and time. A forecast value, not an average of the preceding 10 or 60 minutes."}),
    Object.freeze({"key":"forecastGust","labelEn":"DMI forecast · gust (hourly max.)","official":"Wind Gusts (10 m)","api":"wind_gusts_10m","da":"Vejrmodellens prognose for det kraftigste vindstød i timen før prognosens klokkeslæt, 10 meter over overfladen. Det er ikke en faktisk måling.","en":"The model’s predicted strongest gust 10 metres above the surface in the hour preceding the forecast timestamp. It is not an actual observation."}),
    Object.freeze({"key":"ownWind","labelEn":"Grace · true wind speed","official":"True Wind Speed (TWS)","api":"","da":"Den sande vindhastighed aflæst på Graces vindinstrument, hvor effekten af bådens egen bevægelse er korrigeret. En lokal observation ombord uden en fastlagt måleperiode i appen.","en":"True wind speed read from Grace’s wind instrument, corrected for the boat’s own motion. A local onboard observation without a fixed averaging period in the app."}),
    Object.freeze({"key":"ownGust","labelEn":"Grace · highest onboard gusts","official":"Egen registrering","officialEn":"Own observation","api":"","da":"Det kraftigste vindstød, som besætningen har observeret og registreret ombord. Ikke nødvendigvis baseret på et 3-sekunders gennemsnit eller en fast måleperiode.","en":"The strongest gust observed and recorded onboard by the crew. Not necessarily based on a 3-second average or a fixed measurement period."})
  ]);
  // Keep the existing public name for DMI consumers; the registry contains all eight base labels.
  const dmiWindLabels=windLabels;
  const fixedWindKpiKeys=Object.freeze(['measured','forecast','own','mean','gust','dmiHourMax','dmiMean','dmiGust','dmiPeak','forecastPeakMean','ownWind','ownGust','deviation','mae','bias','maxDeviation','over','under']);
  const kpiCatalog={
    deviation:{label:'Vejrudsigtens afvigelse',definition:'DMI-vejrudsigt minus DMI-måling. Enkeltvis, time for time.'},
    mae:{label:'Gns. absolut afvigelse',definition:'Gennemsnit af de absolutte forskelle. Over- og undervurderinger ophæver ikke hinanden.',color:'#a86a1d'},
    bias:{label:'Gns. afvigelse med fortegn',definition:'Gennemsnit af vejrudsigt minus måling. Positiv = for høj. Negativ = for lav.'},
    maxDeviation:{label:'Største absolutte afvigelse',definition:'Den største absolutte forskel i én hel klokketime.'},
    measured:{label:'DMI-måling',definition:'Faktisk observation fra en DMI-målestation.',color:'#237084'},
    forecast:{label:'DMI-vejrudsigt',definition:'DMI HARMONIE AROME-modellens forventede værdi.',color:'#ab4824'},
    own:{label:'Egne målinger',definition:'Observationer registreret ombord på båden.',color:'#287b65'},
    forecastPeakMean:{label:windLabels.forecastMean+' · maks. næste 8 timer',definition:'Højeste forventede modelvind blandt de tilgængelige timeværdier i de næste 8 timer.'},
    mean:{label:'Middelvind',definition:'DMI-måling · 10-min middelvind eller DMI-måling · time-middelvind angives særskilt. I sammenligningen bruges modellens forventede vind.',color:'#1b7186'},
    gust:{label:'Vindstød',definition:'Vindstød, hvor måleperiode og kilde angives i den enkelte visning.',color:'#95611f'},
    dmiPeak:{label:windLabels.peak,definition:'Historik: maksimum i en hel klokketime (max_wind_speed_10min). Ved afgang/ankomst: appens maksimum af 10-min målinger med sluttid i de foregående 60 minutter (wind_speed). Perioderne er ikke nødvendigvis ens.',color:'#b35100'},
    dmiHourMax:{label:dmiWindLabels.hourly+' · højeste',definition:'Højeste time-middelvind målt på DMI-stationen under sejladsen. Målingen dækker hele klokketimer og viser ikke 10-minutters maksimum.'},
    dmiMean:{label:dmiWindLabels.hourly+' · gennemsnit',definition:'Gennemsnit af DMI-stationens time-middelvind under sejladsen. Kun dækkede hele klokketimer.'},
    dmiGust:{label:dmiWindLabels.gust+' · højeste',definition:'Største registrerede DMI-vindstød i de dækkede hele timer.'},
    ownGust:{label:windLabels.ownGust+' · højeste i perioden',definition:'Største vindstød blandt egne registreringer.'},
    ownWind:{label:windLabels.ownWind+' · højeste i perioden',definition:'Største registrerede sande vindhastighed (TWS), ikke vindstød.'},
    boatMax:{label:'Højeste registrerede fart',definition:'Den højeste registrerede bådfart, ikke gennemsnitsfarten.',color:'#17677b'},
    boatMeanMax:{label:'Gns. af sejladsernes højeste registrerede fart',definition:'Gennemsnit af hver enkelt sejlads’ højeste registrerede fart.',color:'#82619c'},
    boatAverage:{label:'Gennemsnitsfart',definition:'Sejlet distance divideret med tid undervejs.'},
    hullSpeed:{label:'Teoretisk skrogfart',definition:'Beregnet skrogfart som reference, ikke en måling.',color:'#95611f'},
    voyageCount:{label:'Sejladser',definition:'Antal registrerede sejladser.'},
    distance:{label:'Sejlede sømil',definition:'Samlet registreret sejldistance i sømil.'},
    underway:{label:'Tid undervejs',definition:'Samlet registreret tid undervejs.'},
    engine:{label:'Motortimer',definition:'Registreret tid med motor.'},
    fuelUsed:{label:'Diesel forbrugt',definition:'Registreret eller beregnet dieselforbrug.'},
    fuelAdded:{label:'Diesel tanket',definition:'Registreret optanket diesel.'},
    over:{label:'For høj',definition:'Positiv afvigelse: vejrudsigt højere end måling.',color:'#a23939'},
    under:{label:'For lav',definition:'Negativ afvigelse: vejrudsigt lavere end måling.',color:'#196f85'}
  };
  function validKpiPreferences(value,colors=false){
    return value===undefined||!!value&&typeof value==='object'&&!Array.isArray(value)&&Object.entries(value).every(([k,v])=>Object.hasOwn(kpiCatalog,k)&&typeof v==='string'&&(colors?!!kpiCatalog[k].color&&/^#[0-9a-f]{6}$/i.test(v):v.trim()===v&&v.length>=2&&v.length<=80));
  }
  function kpiLabel(key,settings){return fixedWindKpiKeys.includes(key)?kpiCatalog[key].label:settings?.kpiTerms?.[key]??kpiCatalog[key]?.label??key;}
  
  const windAlertDefaults={measured:7.1,forecast:7.0};
  const visibilityAlertDefault=2000;
  function validVisibilityAlertLimit(v){return Number.isInteger(v)&&v>=100&&v<=20000;}
  function forecastHasFog(code){return code===45||code===48;}
  function alertHours(rows,now){
    return [...new Map((rows??[]).filter(r=>Number.isFinite(r?.at)&&r.at>=now&&r.at<=now+8*3600000).map(r=>[r.at,r])).values()].sort((a,b)=>a.at-b.at).slice(0,8);
  }
  function fullAlertHours(rows,now){
    return rows.length===8&&rows[0].at-now<=3600000&&rows.every((r,i)=>!i||r.at-rows[i-1].at===3600000);
  }
  function visibilityAlertStatus(rows,settings,now=Date.now()){
    const limit=settings?.visibilityAlertMeters??visibilityAlertDefault;
    const future=alertHours(rows,now);
    const valid=future.filter(r=>Number.isFinite(r.visibility)&&r.visibility>=0);
    const minimum=valid.reduce((best,row)=>!best||row.visibility<best.visibility?row:best,null);
    const low=valid.find(r=>r.visibility<limit)??null,fog=future.find(r=>forecastHasFog(r.weather))??null;
    const first=[low,fog].filter(Boolean).sort((a,b)=>a.at-b.at)[0]??null;
    return {limit,coverage:valid.length,minimum,low,fog,first,active:!!first,complete:valid.length===8&&fullAlertHours(future,now)};
  }
  function thunderAlertStatus(rows,now=Date.now()){
    const future=alertHours(rows,now);
    const valid=future.filter(r=>Number.isFinite(r.weather)),storms=valid.filter(r=>[95,96,99].includes(r.weather));
    return {limit:null,coverage:valid.length,storms,active:storms.length>0,complete:valid.length===8&&fullAlertHours(future,now)};
  }
  const pressureAlertLimit=3.6;
  function pressurePairStatus(from,to){
    const valid=r=>r&&Number.isFinite(r.at)&&Number.isFinite(r.pressure)&&r.pressure>=800&&r.pressure<=1100;
    if(!valid(from)||!valid(to)||to.at-from.at!==10800000)return {limit:pressureAlertLimit,active:false,complete:false};
    const drop=Math.round((from.pressure-to.pressure)*10)/10;
    return {limit:pressureAlertLimit,active:drop>=pressureAlertLimit,complete:true,drop,from,to,severe:drop>6};
  }
  function pressureForecastStatus(rows,now=Date.now()){
    const hours=alertHours(rows,now);
    const valid=new Map(hours.map(r=>[r.at,r]));
    const pairs=hours.map(r=>pressurePairStatus(r,valid.get(r.at+10800000))).filter(r=>r.complete);
    const best=pairs.reduce((a,b)=>!a||b.drop>a.drop?b:a,null);
    return {...(best??{limit:pressureAlertLimit,active:false}),complete:fullAlertHours(hours,now)&&valid.size===8&&pairs.length===5};
  }
  function pressureMeasuredStatus(data,now=Date.now()){
    if(!data||now-data.to?.at>3600000||now-data.to?.at<0||!data.stationId)return {limit:pressureAlertLimit,active:false,complete:false};
    return pressurePairStatus(data.from,data.to);
  }
  function validWindAlertLimit(v){return Number.isFinite(v)&&v>=0&&v<=100;}
  function windAlertStatus(actual,rows,settings,now=Date.now()){
    const measuredLimit=settings?.windAlertMeasured??windAlertDefaults.measured,forecastLimit=settings?.windAlertForecast??windAlertDefaults.forecast;
    const age=now-Date.parse(actual?.observedAt);
    const measured=Number.isFinite(actual?.speed)&&age>=0&&age<=3600000?actual.speed:null;
    const future=alertHours(rows,now).filter(r=>Number.isFinite(r.wind));
    const peak=future.length?future.reduce((a,b)=>a.wind>=b.wind?a:b):null;
    return {measured,measuredLimit,peak,forecastLimit,coverage:future.length,measuredExceeded:measured!==null&&measured>measuredLimit,forecastExceeded:!!peak&&peak.wind>forecastLimit};
  }
  function cleanUnderwayDmiWind(rows,max=100){
    if(rows===undefined||rows===null)return [];
    if(!Array.isArray(rows))throw Error('Ugyldige DMI-målinger undervejs.');
    const unique=new Map();
    for(const row of rows){
      const m=cleanMeasurement(row,0,max);if(!m)throw Error('Ugyldig DMI-måling undervejs.');
      unique.set(m.stationId+'|'+Date.parse(m.observedAt),m);
    }
    return [...unique.values()].sort((a,b)=>Date.parse(a.observedAt)-Date.parse(b.observedAt));
  }
  function mergeUnderwayReading(rows,reading,max){
    const previous=cleanUnderwayDmiWind(rows,max);
    if(!reading)return previous;
    const next=cleanMeasurement(reading,0,max);
    const same=previous.find(r=>r.stationId===next.stationId&&Date.parse(r.observedAt)===Date.parse(next.observedAt));
    // Re-reading the same station observation does not create a new point or change its original provenance.
    if(same&&same.value===next.value)return previous;
    return cleanUnderwayDmiWind([...previous.filter(r=>r!==same),next],max);
  }
  function addUnderwayDmiWind(rows,actual){
    return mergeUnderwayReading(rows,Number.isFinite(actual?.speed)?{...actual,value:actual.speed}:null,100);
  }
  function cleanUnderwayDmiGust(rows){return cleanUnderwayDmiWind(rows,150);}
  function addUnderwayDmiGust(rows,actual){return mergeUnderwayReading(rows,actual?.gust??null,150);}
  // Missing measurement slots use the station actually known before the gap.
  // Never infer a vessel track between GPS fixes. Retain all observations;
  // request missing slots in bounded batches (oldest gap first).
  function underwayDmiGaps(rows, fallback, start, end, step){
    if(!Number.isFinite(start)||!Number.isFinite(end)||end<start||![600000,3600000].includes(step))return [];
    const valid=(rows??[]).filter(r=>r?.stationId&&Number.isFinite(Date.parse(r.observedAt))).sort((a,b)=>Date.parse(a.observedAt)-Date.parse(b.observedAt));
    const slots=new Set(valid.map(r=>Math.round(Date.parse(r.observedAt)/step)*step));
    const first=Math.ceil(start/step)*step,last=Math.floor(end/step)*step;
    const groups=new Map();let cursor=0,prior=null;
    for(let at=first;at<=last;at+=step){
      while(cursor<valid.length&&Date.parse(valid[cursor].observedAt)<=at){prior=valid[cursor++];}
      if(slots.has(at))continue;
      const station=prior??valid[cursor]??fallback;
      if(!station?.stationId)continue;
      const key=station.stationId;
      if(!groups.has(key))groups.set(key,{station,slots:[]});
      groups.get(key).slots.push(at);
    }
    return [...groups.values()];
  }
  function mergeUnderwayDmiSeries(rows,added,max=100){
    const map=new Map(cleanUnderwayDmiWind(rows,max).map(r=>[r.stationId+'|'+Date.parse(r.observedAt),r]));
    for(const row of added??[]){
      const reading=cleanMeasurement(row,0,max);if(!reading)continue;
      const key=reading.stationId+'|'+Date.parse(reading.observedAt),old=map.get(key);
      if(!old||old.value!==reading.value)map.set(key,reading);
    }
    return cleanUnderwayDmiWind([...map.values()],max);
  }
  // The same assessment is used at departure and every underway update. A
  // partial forecast can prove an exceedance but cannot prove a clear status.
  function weatherAlarmAssessment({departure=null,snapshot=null,actual=null,pressure=null,settings={},now=Date.now(),starting=false}={}){
    const checks=[];
    const origin=f=>f?.requested&&Number.isFinite(f.requested.lat)&&Number.isFinite(f.requested.lon)?f.requested.lat.toFixed(5)+','+f.requested.lon.toFixed(5):null;
    const add=(key,kind,status,fields)=>checks.push({key,kind,status,...fields});
    const wind=windAlertStatus(actual,snapshot?.rows,settings,now);
    const forecastCheck=(key,f,reference=false)=>{
      const hours=alertHours(f?.rows,now),a=windAlertStatus(null,hours,settings,now);
      const complete=reference?hours.length>0&&hours.every(r=>Number.isFinite(r.wind)):fullAlertHours(hours,now)&&hours.every(r=>Number.isFinite(r.wind));
      add(key,'wind',a.forecastExceeded?'exceeded':complete?'clear':'unknown',{value:a.peak?.wind??null,limit:a.forecastLimit,at:a.peak?.at??null,place:f?.port??'',origin:origin(f),coverage:a.coverage,reference});
    };
    const dep=departure?.kind==='archive'?null:departure;
    if(!starting&&alertHours(dep?.rows,now).length)forecastCheck('departure',dep,true);
    // Keep source order stable during an active voyage; the start view puts the actual observation first.
    const measured=()=>add('measured','wind',wind.measured===null?'unknown':wind.measuredExceeded?'exceeded':'clear',{value:wind.measured,limit:wind.measuredLimit,at:wind.measured===null?null:Date.parse(actual.observedAt),place:actual?.stationName??'',distanceKm:actual?.distanceKm??null,origin:actual?.stationId??null,reason:actual?.meanReason??''});
    if(starting)measured();
    forecastCheck('forecast',snapshot);
    if(!starting)measured();
    // Gusts use their own hourly maximum and optional personal limits.
    // No configured limit or stale/missing data is a neutral unknown, never clear.
    const gustLimit=key=>validWindAlertLimit(settings[key])?settings[key]:null;
    const g=actual?.gust,gustAge=now-Date.parse(g?.observedAt);
    const measuredGust=Number.isFinite(g?.value)&&gustAge>=0&&gustAge<=3600000?g.value:null;
    const measuredGustLimit=gustLimit('gustAlertMeasured');
    const gustStatus=(value,limit,complete)=>limit===null||value===null?'unknown':value>limit?'exceeded':complete?'clear':'unknown';
    const forecastGust=(key,f,reference=false)=>{
      const hours=alertHours(f?.rows,now),known=hours.filter(r=>Number.isFinite(r.gust));
      const peak=known.reduce((best,row)=>!best||row.gust>best.gust?row:best,null),limit=gustLimit('gustAlertForecast');
      const complete=(reference?hours.length>0:fullAlertHours(hours,now))&&known.length===hours.length;
      add(key,'wind',gustStatus(peak?.gust??null,limit,complete),{metric:'gust',value:peak?.gust??null,limit,at:peak?.at??null,place:f?.port??'',origin:origin(f),coverage:known.length,reference});
    };
    if(!starting&&alertHours(dep?.rows,now).length&&gustLimit('gustAlertForecast')!==null)forecastGust('departureGust',dep,true);
    add('measuredGust','wind',gustStatus(measuredGust,measuredGustLimit,measuredGust!==null),{metric:'gust',value:measuredGust,limit:measuredGustLimit,at:measuredGust===null?null:Date.parse(g.observedAt),place:g?.stationName??'',distanceKm:g?.distanceKm??null,origin:g?.stationId??null,reason:actual?.gustReason??''});
    forecastGust('forecastGust',snapshot);
    const vis=visibilityAlertStatus(snapshot?.rows,settings,now),thunder=thunderAlertStatus(snapshot?.rows,now);
    add('visibility','visibility',vis.active?'exceeded':vis.complete&&thunder.complete?'clear':'unknown',{detail:vis,value:vis.minimum?.visibility??null,limit:vis.limit,at:vis.first?.at??null,fog:!!vis.fog,origin:origin(snapshot),place:snapshot?.port??''});
    add('thunder','thunder',thunder.active?'exceeded':thunder.complete?'clear':'unknown',{detail:thunder,limit:null,at:thunder.storms[0]?.at??null,origin:origin(snapshot),place:snapshot?.port??''});
    for(const [key,p,place,id] of [['pressureForecast',pressureForecastStatus(snapshot?.rows,now),snapshot?.port??'',origin(snapshot)],['pressureMeasured',pressureMeasuredStatus(pressure,now),pressure?.stationName??'',pressure?.stationId??null]]){
      add(key,'pressure',p.active?'exceeded':p.complete?'clear':'unknown',{detail:p,value:p.drop??null,limit:p.limit,at:p.to?.at??null,severe:!!p.severe,place,origin:id});
    }
    return checks;
  }
  // Alerts acknowledge only the displayed episode. A first live lookup may
  // reuse the acknowledgement only at the identical forecast point/station.
  function weatherAlarmState(check,fromDeparture=false){
    return {above:check.status==='exceeded',status:check.status,limit:check.limit,anchor:check.value??null,at:check.at??null,fog:!!check.fog,severe:!!check.severe,origin:check.origin??null,fromDeparture};
  }
  function acknowledgeDepartureWeather(checks){
    const states={};
    for(const c of checks){
      if(c.status==='unknown')continue;
      states[c.key]=weatherAlarmState(c,true);
      if(c.key==='forecast')states.departure=weatherAlarmState(c);
      if(c.key==='forecastGust')states.departureGust=weatherAlarmState(c);
    }
    return states;
  }
  function advanceWeatherAlarms(previous,checks){
    const states={},events=[];
    for(const c of checks){
      const old=previous?.[c.key],next=weatherAlarmState(c),from=old?.status;
      const differentStart=old?.fromDeparture&&(!old.origin||!c.origin||old.origin!==c.origin);
      const sameThreshold=old?.limit===c.limit;
      const numeric=Number.isFinite(c.value)&&Number.isFinite(old?.anchor);
      // Notification hysteresis: an additional 2 m/s, 1 hPa/3 h or a
      // material fall in visibility (25%, at least 100 m) is a new worsening.
      const sooner=Number.isFinite(c.at)&&Number.isFinite(old?.at)&&c.at<=old.at-3600000;
      const worsened=c.status==='exceeded'&&old?.above&&(
        c.kind==='wind'&&numeric&&c.value>=old.anchor+2||
        c.kind==='pressure'&&(c.severe&&!old.severe||numeric&&c.value>=old.anchor+1)||
        c.kind==='visibility'&&(c.fog&&!old.fog||numeric&&old.anchor-c.value>=Math.max(100,old.anchor*.25)||sooner)||
        c.kind==='thunder'&&sooner);
      let event=null;
      if(c.status==='exceeded'){
        if(!old?.above||!sameThreshold||differentStart)event='new';
        else if(worsened)event='worse';
        else if(from==='unknown')event='reconfirmed';
        // Keep a notification anchor, rather than resetting it at every
        // small change; gradual worsening is detected as well.
        if(!event&&old){next.anchor=old.anchor;next.at=old.at;next.fog=old.fog;next.severe=old.severe;}
      }else if(c.status==='clear'){
        if(from==='exceeded'||old?.above)event='resolved';
        else if(from==='unknown')event='available';
      }else{
        if(from&&from!=='unknown')event='unavailable';
        // Missing data never cancels a previous exceeded condition.
        if(old){Object.assign(next,old,{status:'unknown'});}
      }
      states[c.key]=next;
      if(event)events.push({key:c.key,event});
    }
    for(const key of ['departure','departureGust'])if(previous?.[key]?.above&&!Object.hasOwn(states,key))events.push({key,event:'expired'});
    return {states,events};
  }
  function cleanStationId(v){if(v===undefined||v===null||v==='')return '';if(typeof v!=='string'||!/^[-a-zA-Z0-9_]{1,30}$/.test(v))throw Error('Ugyldig vindstation.');return v;}
  function cleanPeakWind(m){
    if(m===null||m===undefined)return null;const p=cleanMeasurement(m,0,100);
    if(!Number.isInteger(m.sampleCount)||m.sampleCount<1||m.sampleCount>6)throw Error('Ugyldigt antal vindmålinger.');
    return {...p,sampleCount:m.sampleCount};
  }
  const danishClockFormatter=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function danishLocalTime(value=Date.now()){return danishClockFormatter.format(new Date(value)).replace(' ','T');}
  function danishUtcChoices(s){
    if(!localDateValid(s))return [];
    const utc=Date.parse(s+':00Z');
    return [1,2].map(h=>utc-h*3600000).filter(t=>danishLocalTime(t)===s);
  }
  function danishUtc(s){
    const choices=danishUtcChoices(s);
    return choices.length===1?choices[0]:null;
  }
  function windHistoryBounds(depart,arrive){
    const a=danishUtc(depart),b=danishUtc(arrive);
    if(a===null||b===null||b<=a||b-a>31*86400000)return null;
    const start=Math.floor(a/3600000)*3600000,end=Math.ceil(b/3600000)*3600000;
    return {start,end,count:(end-start)/3600000};
  }
  // A full hourly aggregate is eligible only if its entire measurement period
  // is inside the trip. Keep the rounded-out bounds above for retrieval/graphs.
  function fullTripHourBounds(depart,arrive){
    if(!windHistoryBounds(depart,arrive))return null;
    const start=Math.ceil(danishUtc(depart)/3600000)*3600000,end=Math.floor(danishUtc(arrive)/3600000)*3600000;
    return {start,end,count:Math.max(0,(end-start)/3600000)};
  }
  function isFullTripHour(at,bounds){
    return !!bounds&&Number.isFinite(at)&&at%3600000===0&&at-3600000>=bounds.start&&at<=bounds.end;
  }
  function tripHistoryPoints(w){
    const bounds=fullTripHourBounds(w?.depart,w?.arrive);
    return (w?.points??[]).filter(p=>isFullTripHour(Date.parse(p.to),bounds));
  }
  function cleanWindHistory(w,depart,arrive){
    if(w===null||w===undefined)return null;
    const bounds=windHistoryBounds(depart,arrive);
    if(!bounds||!w||typeof w!=='object'||Array.isArray(w)||w.source!=='DMI Climate Data'||w.depart!==depart||w.arrive!==arrive||!cleanStationId(w.stationId)||typeof w.stationName!=='string'||!w.stationName.trim()||w.stationName.length>120||!Array.isArray(w.points)||!w.points.length||w.points.length>bounds.count)throw Error('Ugyldig eller forældet vindgraf.');
    const seen=new Set(),points=[];
    for(const p of w.points){
      const end=Date.parse(p?.to),start=Date.parse(p?.from);
      if(!Number.isFinite(start)||!Number.isFinite(end)||end-start!==3600000||start%3600000||start<bounds.start||end>bounds.end||seen.has(start))throw Error('Ugyldigt timeinterval i vindgraf.');
      seen.add(start);const row={from:new Date(start).toISOString(),to:new Date(end).toISOString(),qc:{}};
      for(const k of ['mean','peak','gust']){
        const v=p[k];if(v!==null&&(typeof v!=='number'||!Number.isFinite(v)||v<0||v>(k==='gust'?150:100)))throw Error('Ugyldig vindværdi i vindgraf.');
        row[k]=v;row.qc[k]=v===null?null:['manual','none'].includes(p.qc?.[k])?p.qc[k]:'unknown';
      }
      if([row.mean,row.peak,row.gust].some(Number.isFinite))points.push(row);
    }
    if(!points.length)return null;
    const distance=v=>Number.isFinite(v)&&v>=0&&v<=40?v:null;
    return {source:w.source,stationId:w.stationId,stationName:w.stationName,depart,arrive,distanceDepartureKm:distance(w.distanceDepartureKm),distanceArrivalKm:distance(w.distanceArrivalKm),points:points.sort((a,b)=>a.from.localeCompare(b.from))};
  }
  function tripMeanWind(e){
    const bounds=fullTripHourBounds(e.depart,e.arrive);
    const means=tripHistoryPoints(e.windHistory).map(point=>point.mean).filter(Number.isFinite);
    const count=means.length;
    return {average:count?means.reduce((sum,value)=>sum+value,0)/count:null,count,total:bounds?.count??null};
  }
  function windHistoryMax(w,key){const vals=tripHistoryPoints(w).map(p=>p[key]).filter(Number.isFinite);return vals.length?Math.max(...vals):null;}
  function ownWindMs(e){return Number.isFinite(e.ownWindSample)?e.ownWindSample*(e.ownWindUnit==='kn'?1852/3600:1):null;}
  function observationMs(o){return Number.isFinite(o?.sample)?o.sample*(o.unit==='kn'?1852/3600:1):null;}
  function cleanObservationLocation(v){
    if(v==null)return null;
    if(typeof v!=='object'||Array.isArray(v)||typeof (v.name??'')!=='string'||(v.name??'').length>160)throw Error('Kontrollér vindobservationens sted.');
    const name=(v.name??'').trim();let position=null;
    if(v.position!=null){const p=v.position;if(!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>90||Math.abs(p.lon)>180)throw Error('Ugyldig position for vindobservation.');position={lat:p.lat,lon:p.lon};}
    if(!name&&!position)return null;
    return {name,position,...(position&&typeof v.positionAt==='string'&&Number.isFinite(Date.parse(v.positionAt))?{positionAt:v.positionAt}:{}),...(position&&Number.isFinite(v.accuracy)&&v.accuracy>=0?{accuracy:v.accuracy}:{})};
  }
  function validObservationId(value){return typeof value==='string'&&/^[-a-zA-Z0-9_]{1,100}$/.test(value);}
  function cleanSpeedObservations(rows,depart,arrive){
    if(rows==null)return [];
    if(!Array.isArray(rows)||rows.length>1000)throw Error('Der kan gemmes op til 1.000 fartmålinger pr. sejlads.');
    return rows.map(row=>{
      if(!row||typeof row!=='object'||Array.isArray(row))throw Error('Ugyldig fartmåling.');
      const at=row.at??'';
      if(typeof at!=='string'||(at!==''&&(!localDateValid(at)||danishUtc(at)===null||at<depart||(arrive&&at>arrive))))throw Error('Fartmålingens tidspunkt skal ligge inden for sejladsen, eller være helt tomt.');
      if(!Number.isFinite(row.knots)||row.knots<0||row.knots>100)throw Error('Bådens fart skal være mellem 0 og 100 knob.');
      const location=cleanObservationLocation(row.location);
      return {at,knots:row.knots,...(validObservationId(row.observationId)?{observationId:row.observationId}:{}),...(location?{location}:{})};
    }).sort((a,b)=>a.at.localeCompare(b.at));
  }
  function topBoatSpeed(e){
    return (e?.speedObservations??[]).reduce((max,row)=>max===null||row.knots>max?row.knots:max,null);
  }
  function cleanWindObservation(o){
    if(!o||typeof o!=='object'||Array.isArray(o)||typeof o.at!=='string'||(o.at&&(!localDateValid(o.at)||danishUtc(o.at)===null))||!['ms','kn'].includes(o.unit))throw Error('Angiv et gyldigt måletidspunkt og vindenhed for vindobservationen.');
    const number=(v,max)=>{if(v===null||v===undefined||v==='')return null;const n=typeof v==='number'||typeof v==='string'&&v.trim()?Number(String(v).replace(',','.')):NaN;if(!Number.isFinite(n)||n<0||n>max)throw Error('Kontrollér vindobservationens talværdier.');return n;};
    const sample=number(o.sample,200),gust=number(o.gust,150),row={at:o.at,sample,unit:o.unit,gust};
    if(sample===null&&gust===null)throw Error('Indtast sand vindhastighed eller vindstød.');
    if(observationMs(row)>100)throw Error('Kontrollér enheden for egen vindmåling.');
    const location=cleanObservationLocation(o.location);if(location)row.location=location;
    if(validObservationId(o.observationId))row.observationId=o.observationId;
    return row;
  }
  function cleanAdditionalWindObservations(rows){
    if(rows===undefined||rows===null)return [];
    if(!Array.isArray(rows)||rows.length>1000)throw Error('Ugyldige ekstra vindobservationer (maks. 1.000 pr. tur).');
    return rows.map(cleanWindObservation);
  }
  function ownWindObservations(e){
    if(Array.isArray(e.manualMeasurements))return e.manualMeasurements.filter(r=>Number.isFinite(r.sample)||Number.isFinite(r.gust)).map(r=>({at:r.at,sample:r.sample,unit:r.unit,gust:r.gust,origin:r.origin,location:r.location,direction:r.direction,pressure:r.pressure})).sort((a,b)=>(a.at||'9999').localeCompare(b.at||'9999'));
    const first={sample:e.ownWindSample??null,unit:e.ownWindUnit||'ms',gust:e.gust??null,at:e.ownWindAt||'',origin:e.ownWindOrigin||'manual',...(e.ownWindLocation?{location:e.ownWindLocation}:{})};
    return [...(Number.isFinite(first.sample)||Number.isFinite(first.gust)?[first]:[]),...(e.additionalWindObservations??[]).map(o=>({...o,origin:'manual'}))].sort((a,b)=>(a.at||'9999').localeCompare(b.at||'9999'));
  }
  function legacyMeasurementRecords(e){
    const winds=(e.additionalWindObservations??[]).map((wind,windIndex)=>({wind,windIndex,at:wind.at}));
    if(Number.isFinite(e.ownWindSample)||Number.isFinite(e.gust)){
      winds.unshift({wind:{sample:e.ownWindSample,unit:e.ownWindUnit||'ms',gust:e.gust,location:e.ownWindLocation,observationId:e.ownWindId},windIndex:-1,at:e.ownWindAt||''});
    }
    const speeds=e.speedObservations??[],windTimes=new Map(),speedTimes=new Map(),windIds=new Map();
    for(const record of winds){
      const key=record.wind.observationId;
      if(key)windIds.set(key,windIds.has(key)?null:record);
      else if(record.at)windTimes.set(record.at,windTimes.has(record.at)?null:record);
    }
    for(const speed of speeds)if(!speed.observationId) speedTimes.set(speed.at,(speedTimes.get(speed.at)||0)+1);
    // Older backups used separate arrays. Pair by minute only when neither side has more than one candidate.
    speeds.forEach((speed,speedIndex)=>{
      const record=speed.observationId?windIds.get(speed.observationId):speedTimes.get(speed.at)===1?windTimes.get(speed.at):null;
      if(record&&record.at===speed.at&&record.speedIndex===undefined)Object.assign(record,{speed,speedIndex});
      else winds.push({at:speed.at,speed,speedIndex});
    });
    return winds.sort((a,b)=>b.at.localeCompare(a.at));
  }
  function manualRows(e){
    if(Array.isArray(e?.manualMeasurements))return e.manualMeasurements;
    if(!e)return [];
    const rows=legacyMeasurementRecords(e).map((r,index)=>{
      const w=r.wind,v=r.speed,location=w?.location??v?.location??null, speedLocation=v&&JSON.stringify(v.location??null)!==JSON.stringify(location)?v.location??null:undefined;
      return {at:r.at,sample:w?.sample??null,unit:w?.unit??'ms',gust:w?.gust??null,knots:v?.knots??null,direction:'',pressure:null,origin:r.windIndex===-1?e.ownWindOrigin||'manual':'manual',primary:r.windIndex===-1,observationId:w?.observationId??v?.observationId??'legacy-'+index,location,...(speedLocation!==undefined?{speedLocation}:{})};
    });
    const create=(id,at,direction,pressure,role)=>({at,sample:null,unit:'ms',gust:null,knots:null,direction,pressure,role,origin:'manual',observationId:id,location:null});
    if(e.windDirection)rows.push(create('legacy-direction','',e.windDirection,null,'trip'));
    if(Number.isFinite(e.pressure))rows.push(create('legacy-pressure-depart',e.depart,'',e.pressure,'departure'));
    if(Number.isFinite(e.pressureArrival)&&e.pressureArrivalMode!=='copy')rows.push(create('legacy-pressure-arrive',e.arrive||'','',e.pressureArrival,'arrival'));
    return rows;
  }
  function cleanManualRows(rows,depart,arrive){
    if(!Array.isArray(rows)||rows.length>3000)throw Error('Ugyldige egne målinger (maks. 3.000 pr. tur).');
    const number=(v,min,max,label)=>{if(v===null||v===undefined||v==='')return null;const n=typeof v==='number'||typeof v==='string'&&v.trim()?Number(String(v).replace(',','.')):NaN;if(!Number.isFinite(n)||n<min||n>max)throw Error('Kontrollér '+label+'.');return n;};
    return rows.map((r,index)=>{
      if(!r||typeof r!=='object'||Array.isArray(r))throw Error('Ugyldig egen måling.');
      const at=r.at??'',unit=r.unit??'ms',direction=r.direction??'';
      if(typeof at!=='string'||at&&(!localDateValid(at)||danishUtc(at)===null||at<depart||arrive&&at>arrive))throw Error('Måletidspunktet skal ligge inden for sejladsen, eller være helt tomt.');
      if(!['ms','kn'].includes(unit)||!windDirections.includes(direction))throw Error('Kontrollér enhed og vindretning.');
      const sample=number(r.sample,0,200,'sand vindhastighed'),gust=number(r.gust,0,150,'vindstød'),knots=number(r.knots,0,100,'bådens fart'),pressure=number(r.pressure,800,1100,'lufttryk (800–1100 hPa)');
      if(observationMs({sample,unit})>100)throw Error('Kontrollér enheden for egen vindmåling.');
      if(sample===null&&gust===null&&knots===null&&pressure===null&&!direction)throw Error('Indtast mindst én måleværdi.');
      const location=cleanObservationLocation(r.location),role=['trip','departure','arrival'].includes(r.role)?r.role:'';
      return {at,sample,unit,gust,knots,direction,pressure,role,origin:r.origin==='legacy'?'legacy':'manual',primary:r.primary===true,observationId:validObservationId(r.observationId)?r.observationId:'measurement-'+index,location,...(r.speedLocation!==undefined?{speedLocation:cleanObservationLocation(r.speedLocation)}:{})};
    });
  }
  function projectManualRows(rows,depart,arrive,previous={}){
    const winds=rows.filter(r=>r.sample!==null&&r.sample!==undefined||r.gust!==null&&r.gust!==undefined),first=winds.find(r=>r.primary)??winds[0];
    const wind=r=>({at:r.at,sample:r.sample??null,unit:r.unit,gust:r.gust??null,observationId:r.observationId,location:r.location});
    const direction=[...new Set(rows.map(r=>r.direction).filter(Boolean))];
    const pressureAt=(at,role)=>rows.find(r=>Number.isFinite(r.pressure)&&r.role===role&&r.at===at)?.pressure??rows.find(r=>Number.isFinite(r.pressure)&&at&&r.at===at)?.pressure??null;
    const pressure=pressureAt(depart,'departure'),arrival=pressureAt(arrive,'arrival'),copy=arrival===null&&previous.pressureArrivalMode==='copy'&&pressure!==null;
    return {manualMeasurements:rows,ownWindSample:first?.sample??null,gust:first?.gust??null,ownWindUnit:first?.unit??'ms',ownWindAt:first?.at??'',ownWindOrigin:first?.origin??'manual',ownWindLocation:first?.location??null,ownWindId:first?.observationId??null,additionalWindObservations:winds.filter(r=>r!==first).map(wind),speedObservations:rows.filter(r=>r.knots!==null&&r.knots!==undefined).map(r=>({at:r.at,knots:r.knots,observationId:r.observationId,location:r.speedLocation!==undefined?r.speedLocation:r.location})),windDirection:direction.length>1?'Skiftende':direction[0]??'',pressure,pressureArrival:copy?pressure:arrival,pressureArrivalMode:copy?'copy':'manual'};
  }
  function measurementRecords(e){
    return manualRows(e).map((r,manualIndex)=>({at:r.at,manualIndex,manual:r,wind:r.sample!==null||r.gust!==null||r.direction||r.pressure!==null?{sample:r.sample,unit:r.unit,gust:r.gust,direction:r.direction,pressure:r.pressure,origin:r.origin,location:r.location,observationId:r.observationId}:null,speed:r.knots!==null?{knots:r.knots,location:r.speedLocation!==undefined?r.speedLocation:r.location,observationId:r.observationId}:null})).sort((a,b)=>b.at.localeCompare(a.at));
  }
  function withoutMeasurement(e,record){
    if(Number.isInteger(record.manualIndex))return {...e,...projectManualRows(manualRows(e).filter((_,index)=>index!==record.manualIndex),e.depart,e.arrive,e)};

    const result={...e};
    if(record.windIndex===-1){
      Object.assign(result,{ownWindSample:null,gust:null,ownWindAt:'',ownWindLocation:null,ownWindOrigin:'manual',ownWindId:null});
    }else if(Number.isInteger(record.windIndex)){
      result.additionalWindObservations=e.additionalWindObservations.filter((_,index)=>index!==record.windIndex);
    }
    if(Number.isInteger(record.speedIndex))result.speedObservations=e.speedObservations.filter((_,index)=>index!==record.speedIndex);
    return result;
  }
  function maximumObservation(e,kind){
    const value=o=>kind==='gust'?o.gust:observationMs(o);
    return ownWindObservations(e).filter(o=>Number.isFinite(value(o))).reduce((best,o)=>!best||value(o)>value(best)?o:best,null);
  }
  function plottedObservations(e,arrive=e.arrive){
    const start=danishUtc(e.depart),end=danishUtc(arrive);
    if(start===null||end===null)return [];
    return ownWindObservations(e).flatMap(o=>{const time=danishUtc(o.at);return time!==null&&time>=start&&time<=end?[{...o,time,speed:observationMs(o)}]:[];});
  }
  function cleanDepartureWeather(w,from,depart){
    if(w===null||w===undefined)return null;
    if(typeof w!=='object'||Array.isArray(w)||w.source!=='DMI Open Data'||w.from!==from||w.depart!==depart)
      throw Error('Ugyldig DMI-måling eller tidspunkt.');
    const wind=w.speed===null||w.speed===undefined?null:cleanMeasurement({value:w.speed,distanceKm:w.distanceKm,stationId:w.stationId,stationName:w.stationName,observedAt:w.observedAt},0,100);
    const gust=cleanMeasurement(w.gust,0,150),peakWind=cleanPeakWind(w.peakWind),pressure=cleanMeasurement(w.pressure,800,1100),temperature=cleanMeasurement(w.temperature,-100,65);
    const weatherCode=cleanMeasurement(w.weatherCode,0,199),cloudCover=cleanMeasurement(w.cloudCover,0,112);
    const weatherChecked=w.weatherChecked===true;
    const direction=w.direction??null;
    if(direction!==null&&(!wind||typeof direction!=='number'||!Number.isFinite(direction)||direction<0||direction>360))throw Error('Ugyldig DMI-vindretning.');
    if(!wind&&!gust&&!peakWind&&!pressure&&!temperature&&!weatherCode&&!cloudCover)return null;
    return {source:'DMI Open Data',from,depart,speed:wind?.value??null,direction,distanceKm:wind?.distanceKm??null,stationId:wind?.stationId??null,stationName:wind?.stationName??null,observedAt:wind?.observedAt??null,gust,peakWind,pressure,temperature,weatherCode,cloudCover,weatherChecked};
  }
  function cleanWave(w,port,date,position){
    if(w===null||w===undefined)return null;
    if(!w||typeof w!=='object'||!['DMI WAM · danske farvande','Open-Meteo Marine · DWD EWAM'].includes(w.source)||w.port!==port||w.date!==date||!position||!Number.isFinite(w.height)||w.height<0||w.height>40||!Number.isFinite(w.distanceKm)||w.distanceKm<0||w.distanceKm>(w.source==='DMI WAM · danske farvande'?2:8)||!Number.isFinite(Date.parse(w.validAt)))throw Error('Ugyldige eller forældede bølgedata.');
    const grid=cleanHarbourPosition(w.grid),requested=cleanHarbourPosition(w.requested);
    if(!grid||!requested||Math.abs(requested.lat-position.lat)>1e-6||Math.abs(requested.lon-position.lon)>1e-6)throw Error('Bølgedata passer ikke til havnens position.');
    const utc=Date.parse(date+':00Z'),at=Date.parse(w.validAt);
    if(![utc-3600000,utc-7200000].some(t=>at<=t&&t-at<3600000))throw Error('Bølgedata passer ikke til tidspunktet.');
    return {source:w.source,port,date,height:w.height,distanceKm:w.distanceKm,validAt:w.validAt,grid,requested};
  }
  const archiveForecastCutoff=Date.parse('2026-04-02T00:00:00Z'),archiveForecastCycle=3*3600000,archiveForecastDelay=3*3600000;
  function archiveRunAt(referenceAt){
    return Math.floor((referenceAt-archiveForecastDelay)/archiveForecastCycle)*archiveForecastCycle;
  }
  function cleanDepartureForecast(f){
    if(f===null||f===undefined)return null;
    if(!f||typeof f!=='object'||Array.isArray(f)||f.model!=='dmi_harmonie_arome_europe'||typeof f.port!=='string'||!f.port.trim()||f.port.length>160||!Number.isFinite(f.capturedAt)||!Number.isFinite(new Date(f.capturedAt).getTime())||!Array.isArray(f.rows)||f.rows.length<8||f.rows.length>(f.kind==='archive'?48:8))throw Error('Ugyldig gemt vejrudsigt.');
    const requested=cleanHarbourPosition(f.requested);if(!requested)throw Error('Vejrudsigten mangler havneposition.');
    const point=f.point===null||f.point===undefined?null:f.point;
    if(point&&(!Number.isFinite(point.lat)||Math.abs(point.lat)>90||!Number.isFinite(point.lon)||Math.abs(point.lon)>180))throw Error('Ugyldigt modelpunkt for vejrudsigten.');
    const archived=f.kind==='archive';
    if(f.kind!==undefined&&!['live','archive'].includes(f.kind))throw Error('Ukendt kilde til vejrudsigten.');
    if(archived&&(!Number.isFinite(f.referenceAt)||!Number.isFinite(f.runAt)||f.runAt<archiveForecastCutoff||f.runAt%archiveForecastCycle||f.runAt>archiveRunAt(f.referenceAt)||f.referenceAt>f.capturedAt))throw Error('Ugyldig historisk modelkørsel.');
    const first=Math.floor((archived?f.referenceAt:f.capturedAt)/3600000)*3600000+3600000,ranges={wind:[0,100],gust:[0,150],direction:[0,360],temperature:[-90,65],rain:[0,500],weather:[0,99]};
    const rows=f.rows.map((r,i)=>{
      if(!r||r.at!==first+i*3600000)throw Error('Ugyldigt tidspunkt for vejrudsigten.');
      const row={at:r.at};
      for(const [k,[lo,hi]] of Object.entries(ranges)){const v=r[k];if(v!==null&&(!Number.isFinite(v)||v<lo||v>hi))throw Error('Ugyldig værdi i vejrudsigten.');row[k]=v;}
      if(r.pressure!==undefined&&r.pressure!==null){const v=r.pressure;if(!Number.isFinite(v)||v<800||v>1100)throw Error('Ugyldigt lufttryk i vejrudsigten.');row.pressure=v;}
      if(r.visibility!==undefined){const v=r.visibility;if(v!==null&&(!Number.isFinite(v)||v<0||v>1000000))throw Error('Ugyldig sigtbarhed i vejrudsigten.');row.visibility=v;}
      return row;
    });
    if(!rows.some(r=>Number.isFinite(r.wind)||Number.isFinite(r.gust)))throw Error('Vejrudsigten mangler vinddata.');
    return {model:f.model,port:f.port.trim(),requested,point:point?{lat:point.lat,lon:point.lon}:null,capturedAt:f.capturedAt,rows,...(archived?{kind:'archive',referenceAt:f.referenceAt,runAt:f.runAt,positionSource:f.positionSource==='registry'?'registry':'trip'}: {})};
  }
  function forecastComparison(e){
    const f=e.departureForecast,bounds=windHistoryBounds(e.depart,e.arrive);
    if(!f)return {reason:'Ingen vejrudsigt gemt for turen.',rows:[]};
    if(!bounds)return {reason:e.arrive?'Turens tidsinterval kan ikke sammenlignes.':'Afslut turen for at sammenligne med efterfølgende målinger.',rows:[]};
    if(f.kind==='archive'&&danishUtc(e.depart)!==f.referenceAt)return {reason:'Afgangstidspunktet er ændret. Den historiske vejrudsigt skal hentes igen.',rows:[]};
    const p=e.harbourPosition??(f.kind==='archive'&&f.port===e.from?f.requested:null),same=p&&Math.abs(p.lat-f.requested.lat)<1e-5&&Math.abs(p.lon-f.requested.lon)<1e-5;
    if(!same)return {reason:'Afgangshavnens position er ændret siden vejrudsigten blev gemt. Den oprindelige vejrudsigt bevares, men sammenlignes ikke.',rows:[]};
    const hours=new Map((e.windHistory?.points??[]).map(r=>[Date.parse(r.to),r]));
    const graphRows=f.rows.filter(r=>r.at>bounds.start&&r.at<=bounds.end).map(r=>{
      const actual=hours.get(r.at);
      const measuredWind=Number.isFinite(actual?.mean)?actual.mean:null,measuredGust=Number.isFinite(actual?.gust)?actual.gust:null;
      const diff=Number.isFinite(r.gust)&&measuredGust!==null?r.gust-measuredGust:null;
      return {...r,measuredWind,measuredGust,diff};
    });
    const full=fullTripHourBounds(e.depart,e.arrive);
    const rows=graphRows.filter(r=>isFullTripHour(r.at,full));
    return {rows,graphRows,reason:rows.length?'':!full?.count?'Sejladsen indeholder ingen hele klokketimer. Vejrdata omkring turen vises i grafen, men indgår ikke i præcisionsberegningen.':'Ingen fælles hele klokketimer mellem turen og den gemte vejrudsigt.'};
  }
  const departureCheckKeys=['wind','warnings','lightning','firing','fuel','crew'];
  function cleanDepartureChecks(v){return Array.isArray(v)?departureCheckKeys.filter(k=>v.includes(k)):[];}
  function cleanRoutePoints(rows,depart,arrive){
    if(rows==null)return [];
    if(!Array.isArray(rows)||rows.length>200)throw Error('Maks. 200 steder undervejs pr. tur.');
    const seen=new Set(),start=danishUtc(depart),end=arrive?danishUtc(arrive):null;
    const points=rows.map(p=>{
      if(!p||typeof p.id!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(p.id)||seen.has(p.id))throw Error('Ugyldigt ID for sted undervejs.');
      const name=typeof p.name==='string'?p.name.trim():'',at=p.at??'';
      if(!name||name.length>160)throw Error('Angiv et navn for stedet undervejs.');
      if(at!==''){
        const t=danishUtc(at);
        if(!localDateValid(at)||t===null||start===null||t<start||end!==null&&t>end)throw Error('Tidspunktet for stedet skal ligge inden for turen.');
      }
      seen.add(p.id);const v=p.position;let position=null;
      if(v!=null){if(!Number.isFinite(v.lat)||!Number.isFinite(v.lon)||Math.abs(v.lat)>90||Math.abs(v.lon)>180)throw Error('Ugyldig position for sted undervejs.');position={lat:v.lat,lon:v.lon};}
      let weather=null;try{weather=position&&at?cleanDepartureWeather(p.weather,name,at):null;}catch{}
      return {id:p.id,name,at,position,weather,...(position&&Number.isFinite(p.accuracy)&&p.accuracy>=0?{accuracy:p.accuracy}:{}),...(position&&typeof p.positionAt==='string'&&Number.isFinite(Date.parse(p.positionAt))?{positionAt:p.positionAt}:{})};
    });
    const timed=points.filter(p=>p.at).sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id));
    let index=0;
    return points.map(p=>p.at?timed[index++]:p);
  }
  function cleanRefuels(rows){
    if(rows==null)return [];
    if(!Array.isArray(rows)||rows.length>20000)throw Error('Ugyldige selvstændige optankninger.');
    const ids=new Set();
    return rows.map(r=>{
      if(!r||typeof r.id!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(r.id)||ids.has(r.id)||!localDateValid(r.at)||danishUtc(r.at)===null)throw Error('Kontrollér optankningens ID, dato og tid.');
      const place=typeof r.place==='string'?r.place.trim():'';
      if(place.length>160||!Number.isFinite(r.litres)||r.litres<=0||!Number.isFinite(r.capacity)||r.capacity<=0||r.capacity>10000||r.litres>r.capacity||!Number.isFinite(r.meter)||r.meter<0||r.meter>100000||typeof r.full!=='boolean')throw Error('Kontrollér optanket mængde, kapacitet og faktisk motortæller.');
      ids.add(r.id);return {id:r.id,at:r.at,place,litres:r.litres,capacity:r.capacity,meter:r.meter,full:r.full};
    }).sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id));
  }
  function refuelLedger(list,refuels=[]){
    const events=cleanRefuels(refuels),dates=new Set(),ids=new Set(list.map(e=>e.id));
    const synthetic=events.map(r=>{
      if(dates.has(r.at)||ids.has('refuel_'+r.id)||list.some(e=>r.at>=e.depart&&(!e.arrive||r.at<e.arrive)||r.at===e.depart||r.at===e.arrive&&e.fuelAdded>0&&e.fuelFillTiming!=='before'))throw Error('Optankning '+r.at.replace('T',' ')+' overlapper en tur eller anden optankning. Registrér den kun én gang.');
      dates.add(r.at);const name=r.place?('Optankning · '+r.place).slice(0,160):'Optankning';
      const e=clean({from:name,to:name,depart:r.at,arrive:r.at,meterStart:r.meter,meterEnd:r.meter,meterStartMode:'manual',engineHours:0,fuelStartMode:'auto',fuelStart:null,fuelCapacity:r.capacity,fuelAdded:r.litres,fuelEndFull:r.full,fuelFillTiming:'after',fuelUsed:0,fuelMode:'manual'});
      return {...e,id:'refuel_'+r.id,createdAt:new Date(danishUtc(r.at)).toISOString(),updatedAt:new Date(danishUtc(r.at)).toISOString()};
    });
    if(!synthetic.length)return {entries:list,ledger:list,changed:[]};
    const result=recalculate([...list,...synthetic]),byId=new Set(list.map(e=>e.id));
    return {entries:result.entries.filter(e=>byId.has(e.id)),ledger:result.entries,changed:result.changed.filter(id=>byId.has(id))};
  }
  function clean(raw,{imported=false}={}){
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Ugyldig tur.');
    const manual=raw.manualMeasurements===undefined?null:cleanManualRows(raw.manualMeasurements,raw.depart,raw.arrive);
    if(manual)raw={...raw,...projectManualRows(manual,raw.depart,raw.arrive,raw)};
    const out={};
    if(manual)out.manualMeasurements=manual;
    for(const [key,max] of Object.entries(textFields)){
      const val=raw[key]??'';
      if(typeof val!=='string'||val.length>max)throw Error('Ugyldigt tekstfelt: '+key);
      out[key]=val.trim();
    }
    out.notesFollowUp=!!out.notes&&raw.notesFollowUp===true;
    out.maintenanceFollowUp=!!out.maintenance&&raw.maintenanceFollowUp===true;
    for(const key of ['notes','maintenance']){
      const at=raw[key+'SavedAt'];
      if(out[key]&&typeof at==='string'&&at.length<=30&&Number.isFinite(Date.parse(at)))out[key+'SavedAt']=new Date(at).toISOString();
    }
    out.quickActive=raw.quickActive===true&&!out.arrive;
    out.quickWeatherState=out.arrive&&['pending','incomplete','done'].includes(raw.quickWeatherState)?raw.quickWeatherState:'';
    out.quickWeatherAttemptAt=out.quickWeatherState&&typeof raw.quickWeatherAttemptAt==='string'&&Number.isFinite(Date.parse(raw.quickWeatherAttemptAt))?raw.quickWeatherAttemptAt:'';
    if(!out.from||!out.to)throw Error('Indtast både afgangshavn og destination.');
    if(!localDateValid(out.depart)|| (out.arrive&&!localDateValid(out.arrive)))throw Error('Kontrollér dato og klokkeslæt.');
    out.routePoints=cleanRoutePoints(raw.routePoints,out.depart,out.arrive);out.departureChecks=cleanDepartureChecks(raw.departureChecks);
    out.harbourPosition=cleanHarbourPosition(raw.harbourPosition);
    out.departureForecast=cleanDepartureForecast(raw.departureForecast);
    if(raw.underwayForecast)out.underwayForecast=cleanDepartureForecast(raw.underwayForecast);
    const underwayWind=cleanUnderwayDmiWind(raw.underwayDmiWind);if(underwayWind.length)out.underwayDmiWind=underwayWind;
    const underwayGust=cleanUnderwayDmiGust(raw.underwayDmiGust);if(underwayGust.length)out.underwayDmiGust=underwayGust;
    const speeds=cleanSpeedObservations(raw.speedObservations,out.depart,out.arrive);
    if(speeds.length)out.speedObservations=speeds;
    if(raw.originalDepartureForecast)out.originalDepartureForecast=cleanDepartureForecast(raw.originalDepartureForecast);
    if(raw.extraWeather&&typeof raw.extraWeather.key==='string'&&raw.extraWeather.key.length<4000){const x=raw.extraWeather;out.extraWeather={key:x.key,items:Array.isArray(x.items)?x.items.filter(m=>m&&['dep','arr','via'].includes(m.role)&&['pressure','sealev_dvr','tw','routeWind'].includes(m.type)&&Number.isFinite(m.value)&&typeof m.station==='string'&&m.station.length<=160&&typeof m.at==='string'&&Number.isFinite(Date.parse(m.at))).slice(0,12).map(m=>({role:m.role,type:m.type,value:m.value,station:m.station,at:m.at,distance:Number.isFinite(m.distance)?m.distance:null})):[]};}
    out.destinationPosition=cleanHarbourPosition(raw.destinationPosition);
    out.viaPosition=out.via?cleanHarbourPosition(raw.viaPosition):null;
    out.departureWeather=cleanDepartureWeather(raw.departureWeather,out.from,out.depart);
    out.arrivalHarbourMode=raw.arrivalHarbourMode??'from';
    if(!['from','to','other'].includes(out.arrivalHarbourMode))throw Error('Ugyldig ankomsthavn.');
    if(out.arrivalHarbourMode==='other'&&(typeof raw.arrivalHarbour!=='string'||raw.arrivalHarbour.length>160))throw Error('Indtast ankomsthavn.');
    out.arrivalHarbour=out.arrivalHarbourMode==='from'?out.from:out.arrivalHarbourMode==='to'?out.to:raw.arrivalHarbour.trim();
    if(out.arrive&&!out.arrivalHarbour)throw Error('Indtast ankomsthavn.');
    out.arrivalHarbourPosition=out.arrivalHarbourMode==='from'||nameKey(out.arrivalHarbour)===nameKey(out.from)?out.harbourPosition:cleanHarbourPosition(raw.arrivalHarbourPosition);
    if(out.arrivalHarbourMode==='to'&&out.arrivalHarbourPosition)out.destinationPosition=out.arrivalHarbourPosition;
    out.arrivalWeather=out.arrive?cleanDepartureWeather(raw.arrivalWeather,out.arrivalHarbour,out.arrive):null;
    out.departureWindStation=cleanStationId(raw.departureWindStation);out.arrivalWindStation=cleanStationId(raw.arrivalWindStation);
    out.windHistory=cleanWindHistory(raw.windHistory,out.depart,out.arrive);
    out.windHistoryAuto=raw.windHistoryAuto!==false;
    out.windHistoryStation=cleanStationId(raw.windHistoryStation===undefined?out.windHistory?.stationId:raw.windHistoryStation);
    out.ownWindUnit=out.ownWindUnit||'ms';
    if(!['ms','kn'].includes(out.ownWindUnit)||out.ownWindAt&&!localDateValid(out.ownWindAt))throw Error('Kontrollér enhed og tidspunkt for egen vindmåling.');
    out.departureWave=cleanWave(raw.departureWave,out.from,out.depart,out.harbourPosition);
    out.arrivalWave=out.arrive?cleanWave(raw.arrivalWave,out.arrivalHarbour,out.arrive,out.arrivalHarbourPosition):null;
    if(!windDirections.includes(out.windDirection)||!weathers.includes(out.weather)||!seas.includes(out.sea))throw Error('Ukendt værdi for vejr eller vind.');
    for(const [key,max] of Object.entries(numFields)){
      const v=raw[key];const n=v===null||v===undefined||v===''?null:(typeof v==='number'||typeof v==='string'&&v.trim()!==''?Number(String(v).replace(',','.')):NaN);
      const min=key==='pressure'||key==='pressureArrival'?800:0;
      if(n!==null&&(!Number.isFinite(n)||n<min||n>max))throw Error('Kontrollér talværdien for '+({distance:'distance',underway:'tid undervejs',engineHours:'motortid',meterStart:'motortæller start',meterEnd:'motortæller slut',fuelUsed:'dieselforbrug',fuelAdded:'tanket diesel',fuelRate:'liter pr. motortime',fuelCapacity:'tankkapacitet',fuelStart:'diesel ved afgang',wind:'vind',gust:'vindpust',ownWindSample:'egen vindmåling (TWS)',pressure:'lufttryk ved afgang',pressureArrival:'lufttryk ved ankomst'}[key])+'.');
      out[key]=n;
    }
    if(!['','manual','legacy'].includes(out.ownWindOrigin))throw Error('Ugyldig kilde for egen vindmåling.');
    // Migrate only once. The existing original wind remains archived.
    // Prefer a separately entered TWS sample if one already exists.
    if(!out.ownWindOrigin){
      if(out.gust!==null&&out.wind!==null&&out.gust<out.wind)throw Error('Højeste vindpust må ikke være mindre end den typiske vind.');
      if(out.ownWindSample===null&&out.wind!==null){
        out.ownWindSample=out.wind;out.ownWindUnit='ms';out.ownWindOrigin='legacy';
      }else out.ownWindOrigin='manual';
    }
    if(ownWindMs(out)>100)throw Error('Kontrollér enheden for egen vindmåling.');
    out.additionalWindObservations=cleanAdditionalWindObservations(raw.additionalWindObservations);
    if(validObservationId(raw.ownWindId)&&(out.ownWindSample!==null||out.gust!==null))out.ownWindId=raw.ownWindId;
    const ownLocation=cleanObservationLocation(raw.ownWindLocation);if(ownLocation&&(out.ownWindSample!==null||out.gust!==null))out.ownWindLocation=ownLocation;
    for(const k of ['meterStartMode','fuelStartMode','weatherMode','seaMode']){
      if(raw[k]!==undefined){if(!['auto','manual'].includes(raw[k]))throw Error('Ugyldig automatisk indstilling.');out[k]=raw[k];}
    }
    if(raw.pressureArrivalMode!==undefined){
      if(!['copy','manual'].includes(raw.pressureArrivalMode))throw Error('Ugyldig indstilling for lufttryk ved ankomst.');
      out.pressureArrivalMode=raw.pressureArrivalMode;
      if(out.pressureArrivalMode==='copy')out.pressureArrival=out.pressure;
    }
    if(raw.underwayMode!==undefined){
      if(!['auto','manual'].includes(raw.underwayMode))throw Error('Ugyldig beregningsmetode for sejltid.');
      out.underwayMode=raw.underwayMode;
      if(!imported&&out.underwayMode==='auto'){
        out.underway=out.arrive?elapsedHours(out.depart,out.arrive):null;
        if(out.arrive&&(out.underway===null||out.underway>numFields.underway)){
          if(danishUtcChoices(out.depart).length!==1||danishUtcChoices(out.arrive).length!==1)throw Error('Klokkeslættet kan ikke bestemmes entydigt i dansk tid ved skift mellem sommer- og vintertid. Vælg et entydigt tidspunkt, eller indtast varigheden manuelt.');
          throw Error('Ankomst skal være efter afgang. Kontrollér dato og klokkeslæt.');
        }
      }
    }
    if(out.meterStart!==null&&out.meterEnd!==null){
      if(out.meterEnd<out.meterStart)throw Error('Motortæller ved slut må ikke være mindre end ved start. Ved nulstilling: lad den ikke sammenlignelige tællerværdi stå tom.');
      const diff=Math.round((out.meterEnd-out.meterStart)*10000)/10000;
      if(diff>numFields.engineHours)throw Error('Den beregnede motortid er uden for det tilladte interval.');
      if(out.engineHours===null)out.engineHours=diff;
      else if(Math.abs(out.engineHours-diff)>.051)throw Error('Motortiden afviger fra forskellen på motortælleren. Kontrollér tællerværdierne.');
    }
    for(const k of ['fuelStartFull','fuelEndFull']){if(raw[k]!==undefined&&typeof raw[k]!=='boolean')throw Error('Ugyldig fuld tank-indstilling.');out[k]=raw[k]===true;}
    out.fuelFillTiming=raw.fuelFillTiming??'after';
    if(!['before','after'].includes(out.fuelFillTiming))throw Error('Ugyldigt tidspunkt for optankning.');
    if(out.fuelStartFull){
      if(!Number.isFinite(out.fuelCapacity)||out.fuelCapacity<=0)throw Error('Angiv tankkapacitet ved fuld tank.');
      out.fuelStart=out.fuelCapacity;out.fuelStartMode='manual';
    }
    if(raw.fuelMode!==undefined){
      if(!['auto','manual'].includes(raw.fuelMode))throw Error('Ugyldig beregningsmetode for diesel.');
      out.fuelMode=raw.fuelMode;
      if(out.fuelMode==='auto'){
        out.fuelUsed=calculatedFuel(out.engineHours,out.fuelRate);
        if(out.fuelUsed!==null&&out.fuelUsed>numFields.fuelUsed)throw Error('Det beregnede dieselforbrug er for stort. Kontrollér motortid og liter pr. time.');
      }
    }
    const balance=tripFuelBalance(out);
    if(balance.error)throw Error(balance.error);
    out.fuelDeparture=balance.departure;out.fuelRemaining=balance.remaining;out.fuelPercent=balance.percent;
    const wind=windClass(out.wind);out.windForce=wind?.force??null;out.windLabel=wind?.label??null;
    if(imported){
      if(typeof raw.id!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(raw.id))throw Error('Ugyldigt tur-ID.');
      const validStamp=v=>typeof v==='string'&&v.length<=40&&Number.isFinite(Date.parse(v));
      if(!validStamp(raw.createdAt)||!validStamp(raw.updatedAt))throw Error('Ugyldige registreringstidspunkter.');
      out.id=raw.id;out.createdAt=raw.createdAt;out.updatedAt=raw.updatedAt;
    }
    return out;
  }
  function decode(data){
    if(!data||data.type!=='grace-logbook'||data.version!==1||!Array.isArray(data.entries)||data.entries.length>20000)throw Error('Filen er ikke en understøttet sikkerhedskopi af logbogen.');
    const seen=new Set(),entries=[];
    for(const r of data.entries){const e=clean(r,{imported:true});if(seen.has(e.id))throw Error('Sikkerhedskopien indeholder dobbelte tur-ID’er.');seen.add(e.id);entries.push(e);}
    return inferCarry(entries);
  }
  function cleanStandaloneNotes(input){
    if(!Array.isArray(input)||input.length>20000)throw Error('Ugyldige selvstændige notater.');
    const seen=new Set();
    return input.map(n=>{
      if(!n||typeof n!=='object'||typeof n.id!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(n.id)||seen.has(n.id))throw Error('Ugyldigt eller gentaget notat-ID.');
      const text=typeof n.text==='string'?n.text.trim():'';
      if(typeof n.date!=='string'||n.date.length!==10||!localDateValid(n.date+'T12:00')||!['notes','maintenance'].includes(n.type)||!text||text.length>15000)throw Error('Kontrollér notatets dato, type og tekst.');
      seen.add(n.id);return {id:n.id,date:n.date,type:n.type,text,followUp:n.followUp===true};
    });
  }
  function backup(entries,crewNames,portChanges,standaloneNotes,extras){return {type:'grace-logbook',version:1,exportedAt:new Date().toISOString(),entries,...(crewNames===undefined?{}:{crewNames:cleanRoster(crewNames)}),...(portChanges===undefined?{}:{portChanges}),...(standaloneNotes===undefined?{}:{standaloneNotes:cleanStandaloneNotes(standaloneNotes)}),...(extras??{})};}
  function merge(existing,incoming){const ids=new Set(existing.map(e=>e.id));const add=incoming.filter(e=>!ids.has(e.id));return {entries:[...existing,...add],added:add.length,skipped:incoming.length-add.length};}
  // Actual refuelling is distinct from a recorded zero or missing value.
  function refuellingStats(list,standalone=[]){
    const recorded=list.filter(e=>Number.isFinite(e.fuelAdded)&&e.fuelAdded>=0);
    const trips=recorded.filter(e=>e.fuelAdded>0);
    const fills=standalone.filter(r=>Number.isFinite(r.litres)&&r.litres>0);
    return {tripCount:trips.length,standaloneCount:fills.length,count:trips.length+fills.length,
      litres:trips.reduce((sum,e)=>sum+e.fuelAdded,0)+fills.reduce((sum,r)=>sum+r.litres,0),
      known:recorded.length>0||fills.length>0,zeroCount:recorded.length-trips.length,missingCount:list.length-recorded.length};
  }
  function rankedCrew(roster,tripNames,selected=[],limit=4){
    const names=new Map(),counts=new Map();
    for(const name of [...roster,...selected])if(name&&!names.has(nameKey(name)))names.set(nameKey(name),name);
    for(const trip of tripNames)for(const key of new Set(trip.map(nameKey)))if(names.has(key))counts.set(key,(counts.get(key)||0)+1);
    const all=[...names.values()].sort((a,b)=>(counts.get(nameKey(b))||0)-(counts.get(nameKey(a))||0)||a.localeCompare(b,'da-DK'));
    const selectedKeys=new Set(selected.map(nameKey));
    return {all,compact:all.filter((name,i)=>i<limit||selectedKeys.has(nameKey(name)))};
  }
  function aggregate(list){
    const values={count:list.length};
    for(const key of ['distance','underway','engineHours','fuelUsed','fuelAdded']){const present=list.filter(x=>x[key]!==null&&x[key]!==undefined);values[key]=present.reduce((sum,e)=>sum+e[key],0);values[key+'Count']=present.length;}
    // Match engine and underway time on the same voyages, including known
    // zero engine hours. Missing readings must not be interpreted as zero.
    const engineTrips=list.filter(x=>Number.isFinite(x.engineHours)&&x.engineHours>=0&&Number.isFinite(x.underway)&&x.underway>=0);
    const engineTime=engineTrips.reduce((sum,e)=>sum+e.engineHours,0),sailingTime=engineTrips.reduce((sum,e)=>sum+e.underway,0);
    values.engineShare=sailingTime>0?100*engineTime/sailingTime:null;values.engineShareCount=engineTrips.length;
    const matched=list.filter(x=>x.fuelUsed!==null&&x.engineHours!==null&&x.engineHours>0);
    const totalFuel=matched.reduce((s,e)=>s+e.fuelUsed,0),totalEngine=matched.reduce((s,e)=>s+e.engineHours,0);
    values.fuelRate=totalEngine>0?totalFuel/totalEngine:null;values.fuelRateCount=matched.length;
    const speedTrips=list.filter(x=>x.distance!==null&&x.underway!==null&&x.underway>0);
    const miles=speedTrips.reduce((s,e)=>s+e.distance,0),hours=speedTrips.reduce((s,e)=>s+e.underway,0);
    values.speed=hours>0?miles/hours:null;values.speedCount=speedTrips.length;
    return values;
  }
  function comparableForecast(e){
   const f=e.departureForecast;
   if(danishUtc(e.depart)===null)return {reason:'Afgangstidspunktet kan ikke bestemmes entydigt i dansk tid.',rows:[]};
   if(f&&f.kind!=='archive'&&(f.capturedAt>=danishUtc(e.depart)+60000||f.rows[0].at>Math.floor(danishUtc(e.depart)/3600000)*3600000+3600000))return {reason:'Vejrudsigten blev hentet for sent i forhold til afgangen. Afventer historisk vejrudsigt fra før turen.',rows:[]};
   if(f?.kind==='archive'&&(f.referenceAt!==danishUtc(e.depart)||nameKey(f.port)!==nameKey(e.from)))return {reason:'Afgangstiden er ændret. Afventer ny arkiveret vejrudsigt.',rows:[]};
   return forecastComparison(e);
  }
  // Comparable complete-hour data only; a historical reference is not an alarm.
  function historicalWeatherReferences(trips,year,metric){
   if(!['wind','gust','visibility'].includes(metric))return [];
   const result={forecast:[],measured:[]},extreme=metric==='visibility'?Math.min:Math.max;
   for(const trip of trips){
    if(!trip.arrive||Number(trip.depart?.slice(0,4))!==year)continue;
    const total=fullTripHourBounds(trip.depart,trip.arrive)?.count??0;
    if(!total)continue;
    const required=Math.ceil(total/2);
    const predicted=comparableForecast(trip).rows.map(p=>p[metric]).filter(Number.isFinite);
    if(predicted.length>=required)result.forecast.push(extreme(...predicted));
    if(metric!=='visibility'){
     const observed=tripHistoryPoints(trip.windHistory).map(p=>p[metric==='wind'?'peak':'gust']).filter(Number.isFinite);
     if(observed.length>=required)result.measured.push(extreme(...observed));
    }
   }
   return Object.entries(result).filter(([,values])=>values.length).map(([source,values])=>({source,value:extreme(...values),count:values.length,year}));
  }
  function forecastAccuracy(e,rows=comparableForecast(e).rows){
   const bounds=fullTripHourBounds(e.depart,e.arrive),total=bounds?.count??0;
   const eligible=rows.filter(r=>isFullTripHour(r.at,bounds));
   const measure=(actual,predicted)=>{
    const pairs=eligible.filter(r=>Number.isFinite(r[actual])&&Number.isFinite(r[predicted])).map(r=>({at:r.at,actual:r[actual],predicted:r[predicted],error:r[predicted]-r[actual]}));
    const count=pairs.length,largest=pairs.reduce((best,p)=>!best||Math.abs(p.error)>Math.abs(best.error)+1e-9||Math.abs(Math.abs(p.error)-Math.abs(best.error))<1e-9&&p.at<best.at?p:best,null);
    return {count,actualMean:count?pairs.reduce((sum,p)=>sum+p.actual,0)/count:null,predictedMean:count?pairs.reduce((sum,p)=>sum+p.predicted,0)/count:null,mean:count?pairs.reduce((sum,p)=>sum+Math.abs(p.error),0)/count:null,max:largest?Math.abs(largest.error):null,maxAt:largest?.at??null,maxActual:largest?.actual??null,maxPredicted:largest?.predicted??null,maxError:largest?.error??null,bias:count?pairs.reduce((sum,p)=>sum+p.error,0)/count:null};
   };
   return {total,gust:measure('measuredGust','gust'),wind:measure('measuredWind','wind')};
  }
  // Descriptive comparison, not alarm limits. Only complete hours and like-for-like
  // DMI station/model values are eligible; missing values are never zero.
  function windGraphInterpretation(history){
    const bounds=fullTripHourBounds(history?.depart,history?.arrive),total=bounds?.count??0;
    const valid=v=>Number.isFinite(v)&&v>=0;
    const hours=[...new Map(tripHistoryPoints(history).map(p=>[Date.parse(p.to),p])).values()].sort((a,b)=>Date.parse(a.to)-Date.parse(b.to));
    const metric=(observed,forecast,tolerance)=>{
      const values=hours.map(p=>p[observed]).filter(valid);
      const pairs=hours.filter(p=>valid(p[observed])&&valid(p[forecast])).map(p=>p[observed]-p[forecast]);
      const stronger=pairs.filter(d=>d>tolerance+1e-9),weaker=pairs.filter(d=>d< -tolerance-1e-9);
      return {observed:values.length,min:values.length?Math.min(...values):null,max:values.length?Math.max(...values):null,
        count:pairs.length,close:pairs.length-stronger.length-weaker.length,stronger:stronger.length,weaker:weaker.length,
        maxStronger:stronger.length?Math.max(...stronger):null,maxWeaker:weaker.length?-Math.min(...weaker):null,
        forecast:hours.filter(p=>valid(p[forecast])).length};
    };
    const mean=metric('mean','forecastWind',1),gust=metric('gust','forecastGust',1.5);
    // Compare the first two and last two complete hours, not the instantaneous
    // endpoint readings. Require coverage of both ends and most of the voyage.
    let trend=null;
    if(total>=4&&mean.observed>=Math.ceil(total*.75)){
      const byTime=new Map(hours.map(p=>[Date.parse(p.to),p]));
      const edge=[bounds.start+3600000,bounds.start+7200000,bounds.end-3600000,bounds.end].map(t=>byTime.get(t));
      const change=key=>edge.every(p=>valid(p?.[key]))?(edge[2][key]+edge[3][key]-edge[0][key]-edge[1][key])/2:null;
      const measured=change('mean'),predicted=change('forecastWind');
      if(measured!==null&&Math.abs(measured)>=1-1e-9)
        trend={direction:measured>0?'rising':'falling',moreThanExpected:predicted!==null&&Math.sign(measured)*(measured-predicted)>=1-1e-9};
    }
    return {total,mean,gust,trend};
  }
  // Period figures use completed voyages grouped by departure year, and the same
  // full-hour observations and paired forecast errors as the individual voyage.
  function periodWindObservations(list){
   const completed=list.filter(e=>e.arrive),stations=new Set();
   let total=0,meanCount=0,meanSum=0,dmiMeanMax=null,dmiPeak=null,dmiGust=null,ownGust=null,ownWind=null;
   const maxRecord=(record,trip,point,key)=>Number.isFinite(point[key])&&(!record||point[key]>record.value||point[key]===record.value&&point.to<record.point.to)?{trip,point,value:point[key]}:record;
   for(const trip of completed){
    total+=fullTripHourBounds(trip.depart,trip.arrive)?.count??0;
    for(const point of tripHistoryPoints(trip.windHistory)){
     if(Number.isFinite(point.mean)){meanCount++;meanSum+=point.mean;if(trip.windHistory?.stationName)stations.add(trip.windHistory.stationName);}
     dmiMeanMax=maxRecord(dmiMeanMax,trip,point,'mean');
     dmiPeak=maxRecord(dmiPeak,trip,point,'peak');
     dmiGust=maxRecord(dmiGust,trip,point,'gust');
    }
    for(const observation of ownWindObservations(trip)){
     const wind=observationMs(observation);
     if(Number.isFinite(wind)&&(!ownWind||wind>ownWind.value))ownWind={trip,observation,value:wind};
     if(Number.isFinite(observation.gust)&&(!ownGust||observation.gust>ownGust.value))ownGust={trip,observation,value:observation.gust};
    }
   }
   return {voyages:completed.length,total,meanCount,mean:meanCount?meanSum/meanCount:null,stations:[...stations].sort((a,b)=>a.localeCompare(b,'da')),dmiMeanMax,dmiPeak,dmiGust,ownGust,ownWind};
  }
  // A single measured hourly mean is redundant only when the comparison uses
  // that very same source voyage, hour and numeric observation.
  function sameSingleHourlyMean(observed,comparison,pair=comparison){
    const measured=observed?.dmiMeanMax;
    return observed?.meanCount===1&&comparison?.count===1&&!!measured&&Number.isFinite(measured.value)&&measured.value===comparison.actualMean&&Date.parse(measured.point.to)===pair?.maxAt&&(!pair.trip||pair.trip.id===measured.trip.id);
  }
  function periodForecastMetric(rows){
   const valid=rows.filter(r=>r.count>0);
   const count=valid.reduce((sum,r)=>sum+r.count,0),weighted=key=>count?valid.reduce((sum,r)=>sum+r[key]*r.count,0)/count:null;
   const maximum=valid.reduce((best,r)=>!Number.isFinite(r.max)?best:!best||r.max>best.max||r.max===best.max&&r.maxAt<best.maxAt?r:best,null);
   const stations=[...new Set(valid.map(r=>r.trip.windHistory?.stationName).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'da'));
   const ports=[...new Set(valid.map(r=>r.trip.departureForecast?.port).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'da'));
   return {count,mean:weighted('mean'),bias:weighted('bias'),predictedMean:weighted('predictedMean'),actualMean:weighted('actualMean'),maximum,stations,ports,voyages:valid.length};
  }
  function forecastRankingRows(rows,mode){
    const field=mode==='max-signed'?'maxError':mode==='signed'?'bias':'mean';
    return rows.filter(row=>row.count>0&&Number.isFinite(row[field])).map(row=>({...row,rankingValue:row[field]}))
      .sort((a,b)=>{const difference=Math.abs(b.rankingValue)-Math.abs(a.rankingValue);return Math.abs(difference)>1e-9?difference:b.count-a.count||b.trip.depart.localeCompare(a.trip.depart)||String(a.trip.id).localeCompare(String(b.trip.id));});
  }
  const forecastSortSpec=sort=>{
    const match=/^forecast-(gust|wind)-(bias-)?(max|min)$/.exec(sort);
    return match?{metric:match[1],field:match[2]?'bias':'mean',ascending:match[3]==='min'}:null;
  };
  const forecastSortMetric=sort=>forecastSortSpec(sort)?.metric??null;
  function tripSortValue(e,sort){
    const spec=forecastSortSpec(sort);if(spec)return forecastAccuracy(e)[spec.metric][spec.field];
    const historyKeys={'dmi-gust':'gust','dmi-peak':'peak','dmi-mean':'mean'};
    if(sort==='dmi-mean-average')return tripMeanWind(e).average;
    if(historyKeys[sort])return windHistoryMax(e.windHistory,historyKeys[sort]);
    if(sort==='own-gust')return maximumObservation(e,'gust')?.gust??null;
    if(sort==='own-wind')return observationMs(maximumObservation(e,'wind'));
    if(sort==='average-speed')return Number.isFinite(e.distance)&&Number.isFinite(e.underway)&&e.underway>0?e.distance/e.underway:null;
    if(sort==='top-speed')return topBoatSpeed(e);
    return ['distance','underway','engineHours','fuelUsed'].includes(sort)?e[sort]:null;
  }
  // Full-record free-text search: every word may occur in a different field
  // or in another order. Keep identity matching and date parsing separate.
  const searchKey=value=>String(value??'').trim().toLocaleLowerCase('da-DK').replace(/æ/g,'ae').replace(/ø/g,'oe').replace(/å/g,'aa').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function matchesSearch(text,query,normalize=searchKey){
    const haystack=normalize(text),words=normalize(query).split(/\s+/).filter(Boolean);
    return words.every(word=>haystack.includes(word));
  }
  function matchesDatedSearch(text,query,start,end){
    const q=String(query??'').trim();
    if(logDateSearch(start,end,q))return true;
    return q.split(/\s+/).filter(Boolean).every(word=>logDateSearch(start,end,word)||matchesSearch(text,word));
  }
  function logDateSearch(start,end,query){
    const q=String(query??'').trim().toLocaleLowerCase('da-DK');
    if(!q||!start)return false;
    const iso=/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/.exec(q);
    const dk=/^(\d{1,2})[-./](\d{1,2})[-./](\d{2}|\d{4})$/.exec(q);
    if(iso||dk){
      const parts=iso?[iso[1],iso[2],iso[3]]:[dk[3].length===2?'20'+dk[3]:dk[3],dk[2],dk[1]];
      const date=parts.map((v,i)=>i===0?v:v.padStart(2,'0')).join('-');
      if(!localDateValid(date+'T00:00'))return false;
      return start.slice(0,10)<=date&&date<=(end||start).slice(0,10);
    }
    const monthNames=['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
    return [start,end].filter(Boolean).some(value=>{
      const [y,m,d]=value.slice(0,10).split('-'),month=monthNames[Number(m)-1]??'';
      const dates=[value.slice(0,10),d+'.'+m+'.'+y,d+'-'+m+'-'+y,d+'/'+m+'/'+y,Number(d)+'/'+Number(m)+'/'+y,Number(d)+'.'+Number(m)+'.'+y,Number(d)+'-'+Number(m)+'-'+y,d+'. '+month+' '+y,Number(d)+'. '+month+' '+y,month+' '+y,month.slice(0,3)+' '+y];
      return dates.some(date=>date.includes(q));
    });
  }
  function filterTrips(entries,{year='',search='',sort='desc'}={}){
    return entries.filter(e=>(!year||e.depart.slice(0,4)===String(year))&&matchesDatedSearch([e.from,e.via,e.to,e.arrivalHarbour,...(e.routePoints??[]).map(p=>p.name),e.crew,e.notes,e.maintenance,e.weather,e.sea].join(' '),search,e.depart,e.arrive)).sort((a,b)=>{
      const n=a.depart.localeCompare(b.depart)||a.id.localeCompare(b.id);if(sort==='asc'||sort==='desc')return sort==='asc'?n:-n;
      const av=tripSortValue(a,sort),bv=tripSortValue(b,sort),hasA=Number.isFinite(av),hasB=Number.isFinite(bv);
      const least=forecastSortSpec(sort)?.ascending===true;
      return hasA!==hasB?(hasA?-1:1):hasA&&av!==bv?(least?av-bv:bv-av):-n;
    });
  }
  const dmiExtraColumns=[];
  for(const [phase,stage] of [['dep','afgang'],['arr','ankomst']])for(const [kind,label,u] of [['gust','vindstød (seneste time)','m/s'],['peakWind','højeste 10-min. middel (seneste time)','m/s'],['pressure','lufttryk (havniveau)','hPa'],['temperature','lufttemperatur','°C'],['weatherCode','vejrkode','kode'],['cloudCover','skydække','%']]){const k=phase+':'+kind;dmiExtraColumns.push([(kind==='gust'?windLabels.gust:kind==='peakWind'?windLabels.peak+' · foregående 60 min.':'DMI '+label)+' ved '+stage+' ('+u+')',k+':value'],[(kind==='gust'?windLabels.gust:kind==='peakWind'?windLabels.peak+' · foregående 60 min.':'DMI '+label)+' ved '+stage+' – målestation',k+':station'],[(kind==='gust'?windLabels.gust:kind==='peakWind'?windLabels.peak+' · foregående 60 min.':'DMI '+label)+' ved '+stage+' – afstand (km)',k+':distanceKm'],[(kind==='gust'?windLabels.gust:kind==='peakWind'?windLabels.peak+' · foregående 60 min.':'DMI '+label)+' ved '+stage+' – måletid (UTC)',k+':observedAt']);}
  const csvColumns=[['Afgangshavn','from'],['Via','via'],['Destination','to'],['Afgang lokal','depart'],['Ankomst (lokal tid)','arrive'],['Besætning','crew'],['Distance (sømil)','distance'],['Tid undervejs (timer)','underway'],['Tid undervejs (timer/minutter)','underwayFormatted'],['Beregning af tid','underwayMode'],['Motortid (timer)','engineHours'],['Motortæller start (timer)','meterStart'],['Motortæller slut (timer)','meterEnd'],['Dieselforbrug (l/t)','fuelRate'],['Beregning af dieselforbrug','fuelMode'],['Diesel forbrugt (liter)','fuelUsed'],['Diesel tanket (liter)','fuelAdded'],['Fuld tank ved afgang','fuelStartFull'],['Tank fyldt helt efter tankning','fuelEndFull'],['Tidspunkt for tankning','fuelFillTiming'],['Tankkapacitet (liter)','fuelCapacity'],['Diesel før evt. optankning ved afgang (liter)','fuelStart'],['Diesel ved afgang (liter)','fuelDeparture'],['Liter tilbage i tanken (beregnet)','fuelRemaining'],['Procent tilbage i tanken (beregnet)','fuelPercent'],['Vind fra','windDirection'],['Typisk vind (m/s)','wind'],['Vindbetegnelse','windLabel'],['Beaufort (typisk vind)','windForce'],[windLabels.ownGust+' (m/s)','gust'],[windLabels.ownWind+' (indtastet)','ownWindSample'],[windLabels.ownWind+' · enhed','ownWindUnitLabel'],[windLabels.ownWind+' (m/s)','ownWindMs'],[windLabels.ownWind+' · tidspunkt','ownWindAt'],['Egen vind – kilde','ownWindOriginLabel'],['Alle egne vindobservationer (lokal tid, m/s)','allOwnWindObservations'],['Valgt vindstation ved afgang (ID)','departureWindStation'],['Valgt vindstation ved ankomst (ID)','arrivalWindStation'],['DMI vindgraf station','historyStation'],[windLabels.peak+' · højeste i hele klokketimer (m/s)','historyPeak'],[dmiWindLabels.gust+' · højeste i hele klokketimer (m/s)','historyGust'],['DMI-måling · 10-min middelvind ved afgang (m/s)','dmiSpeed'],['DMI Beaufort ved afgang','dmiForce'],['DMI vindretning (grader)','dmiDirection'],['DMI målestation','dmiStation'],['DMI afstand (km)','dmiDistance'],['DMI måletid (UTC)','dmiObserved'],['DMI kilde','dmiSource'],['Havn ved ankomst','arrivalHarbour'],['DMI-måling · 10-min middelvind ved ankomst (m/s)','arr:wind:value'],['DMI vindretning ved ankomst (grader)','arr:wind:direction'],['DMI vind ved ankomst – målestation','arr:wind:station'],['DMI vind ved ankomst – afstand (km)','arr:wind:distanceKm'],['DMI vind ved ankomst – måletid (UTC)','arr:wind:observedAt'],...dmiExtraColumns,['DMI ændring i lufttryk (hPa)','dmiDelta'],['Vejr','weather'],['Vejr – kilde','weatherMode'],['Diesel ved afgang – kilde','fuelStartMode'],['Motortæller start – kilde','meterStartMode'],['Søforhold','sea'],['Søforhold – kilde','seaMode'],['Bølger ved afgang (m) – model','waveDep'],['Bølger ved ankomst (m) – model','waveArr'],['Bølgemodel afgang – kilde','waveDepSource'],['Bølgemodel ankomst – kilde','waveArrSource'],['Bølgemodel afgang – afstand (km)','waveDepDistance'],['Bølgemodel ankomst – afstand (km)','waveArrDistance'],['Bølgemodel afgang – tidspunkt (UTC)','waveDepTime'],['Bølgemodel ankomst – tidspunkt (UTC)','waveArrTime'],['Eget lufttryk ved afgang (hPa)','pressure'],['Eget lufttryk ved ankomst (hPa)','pressureArrival'],['Ankomsttryk – kilde','pressureArrivalMode'],['Logbogsnotat','notes'],['Logbogsnotat til opfølgning','notesFollowUp'],['Tekniske observationer','maintenance'],['Teknik til opfølgning','maintenanceFollowUp'],['Tur-ID','id']];
  const csvCell=v=>{
    if(v===null||v===undefined)return '""';let s=typeof v==='number'?String(v).replace('.',','):String(v);
    if(typeof v!=='number'&&/^[\s\u0000-\u001f]*[=+\-@]/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"';
  };
  function csvValue(e,key){
    if(key==='topBoatSpeed')return topBoatSpeed(e);
    if(key==='allManualMeasurements')return manualRows(e).map(r=>[r.at||'Uden tidspunkt',r.sample!==null?(r.origin==='legacy'?'Typisk vind (arkiv)':windLabels.ownWind)+': '+r.sample+' '+(r.unit==='kn'?'kn':'m/s'):'',r.gust!==null?windLabels.ownGust+': '+r.gust+' m/s':'',r.direction?'Vind fra '+r.direction:'',r.pressure!==null?'Lufttryk '+r.pressure+' hPa':'',r.knots!==null?'Fart '+r.knots+' kn':'',r.location?.name??''].filter(Boolean).join(' · ')).join(' | ');
    if(key==='routePointsText')return (e.routePoints??[]).map(p=>p.at?p.at.replace('T',' ')+' · '+displayPlaceCoordinates(p.name):displayPlaceCoordinates(p.name)).join(' | ');
    if(key==='departChecksText')return (e.departureChecks??[]).join(', ');
    if(key==='notesFollowUp'||key==='maintenanceFollowUp')return e[key]?'Ja':'Nej';
    if(key==='ownWindOriginLabel')return e.ownWindSample==null?'':e.ownWindOrigin==='legacy'?'Manuelt registreret typisk vind':'Manuelt indtastet TWS';
    if(key==='ownWindUnitLabel')return e.ownWindSample==null?'':e.ownWindUnit==='kn'?'knob':'m/s';
    if(key==='ownWindMs')return ownWindMs(e);
    if(key==='allOwnWindObservations')return ownWindObservations(e).map(o=>(o.at||'Uden tidspunkt')+' · '+(o.origin==='legacy'?'Typisk vind (arkiv)':windLabels.ownWind)+': '+(observationMs(o)===null?'–':String(Math.round(observationMs(o)*100)/100).replace('.',',')+' m/s')+' · '+windLabels.ownGust+': '+(o.gust===null?'–':String(o.gust).replace('.',',')+' m/s')+(o.location?' · Sted: '+displayPlaceCoordinates(o.location.name||'GPS-position')+(o.location.position?' · '+portCoordinatesText(o.location.position):''): '')).join(' | ');
    if(key==='historyStation')return e.windHistory?.stationName??'';
    if(key==='historyPeak')return windHistoryMax(e.windHistory,'peak');
    if(key==='historyGust')return windHistoryMax(e.windHistory,'gust');
    if(key==='fuelFillTiming')return e.fuelAdded>0?(e.fuelFillTiming==='before'?'Før afgang':'Efter turen'):'';
    if(key==='fuelDeparture')return e.fuelDeparture===undefined?e.fuelStart:e.fuelDeparture;
    if(key==='underwayFormatted'){if(!Number.isFinite(e.underway))return '';const min=Math.round(e.underway*60);return Math.floor(min/60)+' t '+(min%60)+' min';}
    if(key==='seaMode')return e.seaMode==='auto'?(e.sea?'Automatisk modelberegning':'Ingen modeldata'):e.seaMode==='manual'?'Manuelt':'';
    if(key.startsWith('waveDep')||key.startsWith('waveArr')){const w=key.startsWith('waveDep')?e.departureWave:e.arrivalWave;return w?(key.endsWith('Distance')?w.distanceKm:key.endsWith('Time')?w.validAt:key.endsWith('Source')?w.source:w.height):null;}

    if(key==='dmiDelta')return e.departureWeather?.pressure&&e.arrivalWeather?.pressure?Math.round((e.arrivalWeather.pressure.value-e.departureWeather.pressure.value)*10)/10:'';
    if(key.includes(':')){
      const [phase,kind,field]=key.split(':'),w=phase==='dep'?e.departureWeather:e.arrivalWeather;
      const m=kind==='wind'?(w?.speed!==null&&w?.speed!==undefined?{...w,value:w.speed}:null):w?.[kind];
      if(!m)return '';
      return field==='station'?m.stationName+' ('+m.stationId+')':m[field];
    }
    if(key.startsWith('dmi')){
      const w=e.departureWeather;if(!w)return '';
      return ({dmiSpeed:w.speed,dmiForce:windClass(w.speed)?.force,dmiDirection:w.direction,dmiStation:w.stationId?w.stationName+' ('+w.stationId+')':'',dmiDistance:w.distanceKm,dmiObserved:w.observedAt,dmiSource:w.source})[key];
    }
    if(key==='pressureArrivalMode'){
      if(e.pressureArrival===null||e.pressureArrival===undefined)return '';
      return e.pressureArrivalMode==='copy'?'Kopieret fra afgang':e.pressureArrivalMode==='manual'?'Indtastet':'';
    }
    return e[key];
  }
  csvColumns.push(['Steder undervejs','routePointsText'],['Højeste loggede bådfart (kn)','topBoatSpeed'],['Egne målinger (alle felter)','allManualMeasurements']);
  function csv(list){return '\uFEFF'+[csvColumns.map(c=>csvCell(c[0])).join(';'),...list.map(e=>csvColumns.map(c=>csvCell(csvValue(e,c[1]))).join(';'))].join('\r\n');}
  const autoNightDefault=Object.freeze({enabled:true,offset:30});
  function validAutoNight(v){return !!v&&typeof v.enabled==='boolean'&&Number.isInteger(v.offset)&&v.offset>=-120&&v.offset<=120;}
  // Approximate apparent sunrise and sunset at latitude/longitude, from
  // solar declination and equation of time. Used only for display comfort.
  function solarNightWindow(at,lat,lon,offset=30){
   if(!Number.isFinite(at)||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180||!validAutoNight({enabled:true,offset}))return null;
   const dayMs=86400000,rad=Math.PI/180,day=Math.floor((at+lon*dayMs/360)/dayMs);
   const times=d=>{
    const start=d*dayMs,date=new Date(start),year=date.getUTCFullYear(),n=(start-Date.UTC(year,0,1))/dayMs+1;
    const days=(Date.UTC(year+1,0,1)-Date.UTC(year,0,1))/dayMs,gamma=2*Math.PI/days*(n-1);
    const eq=229.18*(.000075+.001868*Math.cos(gamma)-.032077*Math.sin(gamma)-.014615*Math.cos(2*gamma)-.040849*Math.sin(2*gamma));
    const dec=.006918-.399912*Math.cos(gamma)+.070257*Math.sin(gamma)-.006758*Math.cos(2*gamma)+.000907*Math.sin(2*gamma)-.002697*Math.cos(3*gamma)+.00148*Math.sin(3*gamma);
    const cosHour=(Math.cos(90.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec));
    if(!Number.isFinite(cosHour)||Math.abs(cosHour)>1)return null;
    const span=4*Math.acos(cosHour)/rad,noon=720-4*lon-eq;
    return {rise:start+(noon-span)*60000,set:start+(noon+span)*60000};
   };
   const windows=[];
   for(let d=day-1;d<=day+1;d++){const today=times(d),tomorrow=times(d+1);if(today&&tomorrow){const start=today.set+offset*60000;if(start<tomorrow.rise)windows.push({day:new Date(d*dayMs).toISOString().slice(0,10),sunset:today.set,start,end:tomorrow.rise});}}
   return windows.find(w=>at>=w.start&&at<w.end)??windows.find(w=>w.start>at)??null;
  }
  return {refuellingStats,rankedCrew,historicalWeatherReferences,autoNightDefault,validAutoNight,solarNightWindow,weatherAlarmAssessment,acknowledgeDepartureWeather,advanceWeatherAlarms,underwayDmiGaps,mergeUnderwayDmiSeries,fields,textFields,numFields,clean,topBoatSpeed,manualRows,projectManualRows,cleanManualRows,measurementRecords,withoutMeasurement,cleanRoutePoints,cleanDepartureChecks,departureCheckKeys,cleanRefuels,refuelLedger,cleanDepartureForecast,kpiCatalog,validKpiPreferences,kpiLabel,dmiWindLabels,windLabels,windMasterdata,fixedWindKpiKeys,windAlertDefaults,pressureAlertLimit,pressureForecastStatus,pressureMeasuredStatus,validWindAlertLimit,windAlertStatus,visibilityAlertDefault,validVisibilityAlertLimit,forecastHasFog,visibilityAlertStatus,thunderAlertStatus,cleanUnderwayDmiWind,addUnderwayDmiWind,cleanUnderwayDmiGust,addUnderwayDmiGust,forecastComparison,comparableForecast,forecastAccuracy,windGraphInterpretation,periodWindObservations,periodForecastMetric,sameSingleHourlyMean,forecastRankingRows,forecastSortMetric,forecastSortSpec,archiveRunAt,archiveForecastCutoff,archiveForecastCycle,cleanWindHistory,windHistoryBounds,fullTripHourBounds,isFullTripHour,tripHistoryPoints,windHistoryMax,tripMeanWind,ownWindMs,observationMs,ownWindObservations,maximumObservation,cleanWindObservation,plottedObservations,danishUtc,danishUtcChoices,danishLocalTime,fullEndBalance,tripFuelBalance,fuelCalibration,tripQuality,decode,backup,merge,aggregate,filterTrips,logDateSearch,matchesSearch,matchesDatedSearch,tripSortValue,csv,localDateValid,elapsedHours,cleanRoster,cleanStandaloneNotes,cleanHarbourPosition,nameKey,calculatedFuel,tankBalance,windClass,latestMeterTrip,latestFuelTrip,latestSavedTrip,chronological,previousTrip,fuelCarry,inferCarry,recalculate};
})();
