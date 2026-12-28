'use strict';
// GPX data remains in the browser. Distance is a sum of trackpoint segments,
// not straight-line routing; gaps between separate segments are not counted.
(function(root){
 const rad=x=>x*Math.PI/180;
 function nauticalMiles(a,b){
  const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2;
  return 3440.065*2*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));
 }
 function summarise(segments){
  let distance=0,count=0,first=null,last=null,timed=0,untimed=0,datedPairs=0,maxSpeed=null,tracks=0;
  for(const segment of segments){
   if(!segment.length)continue;tracks++;
   let previous=null;
   for(const p of segment){
    if(!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>90||Math.abs(p.lon)>180)throw Error('Ugyldige koordinater i GPX-filen.');
    count++;if(count>250000)throw Error('GPX-filen indeholder for mange punkter.');
    if(Number.isFinite(p.at)){timed++;first=first===null?p.at:Math.min(first,p.at);last=last===null?p.at:Math.max(last,p.at);}else untimed++;
    if(previous){
     const nm=nauticalMiles(previous,p);distance+=nm;
     if(Number.isFinite(previous.at)&&Number.isFinite(p.at)&&p.at>previous.at){
      const speed=nm/(p.at-previous.at)*3600000;
      if(p.at-previous.at<=300000&&p.at-previous.at>=1000){maxSpeed=maxSpeed===null?speed:Math.max(maxSpeed,speed);datedPairs++;}
     }
    }
    previous=p;
   }
  }
  if(count<2)throw Error('GPX-filen skal indeholde mindst to sporpunkter.');
  return {distance,count,first,last,timed,untimed,segments:tracks,estimatedMaxSpeed:maxSpeed,datedPairs};
 }
 function parse(source){
  if(typeof source!=='string'||source.length>30*1024*1024||/<!DOCTYPE|<!ENTITY/i.test(source))throw Error('GPX-filen er for stor eller indeholder en XML-type, der ikke understøttes.');
  const doc=new DOMParser().parseFromString(source,'application/xml');
  if(doc.querySelector('parsererror')||doc.documentElement.localName!=='gpx')throw Error('Filen er ikke en gyldig GPX-fil.');
  const segments=Array.from(doc.getElementsByTagNameNS('*','trkseg')).map(seg=>Array.from(seg.children).filter(el=>el.localName==='trkpt').map(el=>{
   const lat=el.getAttribute('lat'),lon=el.getAttribute('lon');
   const time=Array.from(el.children).find(child=>child.localName==='time')?.textContent?.trim()||'';
   // Require explicit timezone; otherwise the timestamp is ambiguous.
   const at=/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(time)?Date.parse(time):null;
   return {lat:lat===null||!lat.trim()?NaN:Number(lat),lon:lon===null||!lon.trim()?NaN:Number(lon),at:Number.isFinite(at)?at:null};
  }));
  return summarise(segments);
 }
 root.GraceGpx={summarise,parse,nauticalMiles};
})(globalThis);
