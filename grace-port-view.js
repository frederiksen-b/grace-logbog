"use strict";
// Domain-specific view functions; all shared app state is provided explicitly by the private app coordinator.
(function(root){
 function create(deps){
function stage4PortPane(pane,{scroll=false}={}){
 deps.$('ports-layout').dataset.pane=pane;deps.$('port-show-list').setAttribute('aria-pressed',String(pane==='list'));deps.$('port-show-map').setAttribute('aria-pressed',String(pane==='map'));
 if(pane==='map')queuePortMap();
 if(scroll&&deps.$('port-show-map').getClientRects().length)deps.$('port-search-panel').scrollIntoView({block:'start',behavior:'instant'});
}

function stage4ShowPortEditor({scroll=true}={}){
 deps.$('port-editor').hidden=false;stage4PortPane('map');
 if(deps.$('port-map-dialog').open)deps.$('port-map-dialog').close();
 if(scroll)requestAnimationFrame(()=>{if(deps.view==='ports'&&!deps.$('port-editor').hidden){deps.$('port-editor-title').focus({preventScroll:true});deps.$('port-editor').scrollIntoView({block:'start',behavior:'instant'});}});
}

function portError(msg){deps.$('port-error').textContent=msg;deps.$('port-error').hidden=!msg;}

function markPortEdited(){
 deps.$('port-saved').hidden=true;
 deps.$('port-save').disabled=false;
}

function portRegionTags(p){
 const area=GracePorts.norm(p.area),name=GracePorts.norm(p.name),tags=new Set();
 for(const [region,areas] of Object.entries(deps.regionAreas))if(areas.some(a=>area===a)||area===GracePorts.norm(region))tags.add(region);
 // Guldborgsund Kommune spans both Lolland and Falster; Hårbølle is on Møn.
 if(area==='guldborgsund'){
   if(name.includes('haarboelle')||p.lon>=12.13&&p.lat>=54.86&&p.lat<=55.05)tags.add('Møn');
   else if(p.lon>=11.85)tags.add('Falster');else tags.add('Lolland');
 }
 if(area==='vordingborg'&&(name.includes('bogoe')||name.includes('nyord')||p.lon>12.2))tags.add('Møn');
 // User-added ports may be entered with only a geographic area or with coordinates.
 if(!tags.size){
   if(p.lon>=14.65&&p.lon<=15.25&&p.lat>=54.95&&p.lat<=55.35)tags.add('Bornholm');
   else if(p.lat>=54.55&&p.lat<54.97&&p.lon>=11.84&&p.lon<12.17)tags.add('Falster');
   else if(p.lat>=54.55&&p.lat<54.99&&p.lon>=10.9&&p.lon<11.84)tags.add('Lolland');
   else if(p.lat>=54.89&&p.lat<=55.05&&p.lon>=12.17&&p.lon<12.65)tags.add('Møn');
   else if(p.lon>=10.62&&p.lon<=10.98&&p.lat>=54.68&&p.lat<55.17)tags.add('Langeland');
   else if(p.lon>=10.1&&p.lon<10.55&&p.lat>=54.8&&p.lat<54.98)tags.add('Ærø');
   else if(p.lon>=10.47&&p.lon<=10.76&&p.lat>=55.74&&p.lat<=55.95)tags.add('Samsø');
   else if(p.lon>=9.71&&p.lon<=10.85&&p.lat>=55&&p.lat<55.61)tags.add('Fyn');
   else if(p.lon>=11.05&&p.lon<=12.85&&p.lat>=54.96&&p.lat<=56.17)tags.add('Sjælland');
   else if(p.lon<11.15&&p.lat>=54.8)tags.add('Jylland');
 }
 return [...tags];
}

function tripRouteNames(trip){
 return [trip.from,trip.to,trip.via,trip.arrivalHarbour,...(trip.routePoints??[]).map(point=>point.name)];
}

function canDeletePort(place){
 if(!String(place?.id).startsWith('custom-')||place.duplicateIds?.length)return false;
 const names=new Set(deps.entries.flatMap(trip=>[
  ...tripRouteNames(trip), ...GraceLog.ownWindObservations(trip).map(observation=>observation.location?.name)
 ]).concat(deps.refuels.map(fill=>fill.place)).filter(Boolean).map(GracePorts.norm));
 const keys=new Set([place.label,place.legacyLabel,...place.keys].map(GracePorts.norm));
 for(const name of names){
  if(keys.has(name)||place.stems.includes(GracePorts.stem(name))&&!GracePorts.resolve(name))return false;
 }
 return true;
}

function portFiltered(){
 const type=deps.$('port-type-filter').value,q=GracePorts.norm(deps.$('port-search').value),f=deps.$('port-filter').value,region=deps.$('port-region').value;
 if(f==='dmi')return [];
 const exactRegion=deps.regionNames.find(r=>GracePorts.norm(r)===q);
 const usedNames=new Set(),usedIds=new Set();
 if(f==='used'){
  for(const trip of deps.entries){
   for(const name of tripRouteNames(trip)){
    if(name)usedNames.add(GraceLog.nameKey(name));
   }
  }
  for(const name of usedNames){const place=GracePorts.resolve(name);if(place)usedIds.add(place.id);}
 }
 return GracePorts.displayedRecords().filter(p=>{
  if(f==='hidden'?!p.deleted:p.deleted||(f==='edited'&&!p.edited))return false;
  if(f==='used'&&!usedIds.has(p.id)&&!usedNames.has(GraceLog.nameKey(p.label)))return false;
  const tags=portRegionTags(p);if(region&&!tags.includes(region)||type&&p.placeType!==type)return false;
  return !q||(exactRegion?tags.includes(exactRegion):GraceLog.matchesSearch([p.name,p.area,p.label,...p.aliases,...tags,...(deps.placeTypeLabels[p.placeType]??[])].join(' '),q,GracePorts.norm));
 }).sort((a,b)=>a.name.localeCompare(b.name,'da-DK')||(a.area||'').localeCompare(b.area||'','da-DK'));
}

function fromDmm(deg,min,frac){
 if(!/^\d{1,2}$/.test(deg)||!/^\d{1,2}$/.test(min)||!/^\d{0,3}$/.test(frac)||Number(min)>=60)return null;
 return Number(deg)+(Number(min)+(frac?Number('0.'+frac):0))/60;
}

function setRegistryCoordinates(pos){
 for(const axis of ['lat','lon']){
  const v=pos?.[axis],d=Number.isFinite(v)?toDmm(v):null;
  deps.$('port-edit-'+axis).value=d?String(v):'';
  deps.$('port-'+axis+'-decimal').value=d?String(v).replace('.',','):'';
  for(const part of ['deg','min','frac'])deps.$('port-'+axis+'-'+part).value=d?d[part]:'';
 }
}

function updateRegistryDmm(axis){
 const vals=['deg','min','frac'].map(k=>deps.$('port-'+axis+'-'+k).value.trim()),v=fromDmm(...vals);
 deps.$('port-edit-'+axis).value=v===null?'':String(v);
 drawPortMap();
}

function setRegistryCoordinateFormat(format){
 const decimalMode=format==='dd';
 deps.$('port-dmm-fields').hidden=decimalMode;deps.$('port-decimal-fields').hidden=!decimalMode;
 for(const {input} of deps.registryCoordinateFields)input.disabled=decimalMode;
 for(const {input} of deps.registryDecimalFields)input.disabled=!decimalMode;
 deps.$('port-coordinate-format').textContent=decimalMode?'Decimalgrader':'Grader og decimalminutter';
 deps.$('port-coordinate-switch').textContent=decimalMode?'Skift til grader og decimalminutter':'Skift til decimalgrader';
}

function portGpsFresh(){return deps.portGpsFix&&Date.now()-deps.portGpsFix.at<=120000&&Date.now()>=deps.portGpsFix.at?deps.portGpsFix:null;}

function portGpsStatus(state){
 const status=deps.$('port-map-gps-status'),fix=portGpsFresh();
 const candidate=deps.portMapCandidate,gps=deps.portGpsOfferCreate&&fix&&state!=='denied'?fix:null;
 const preview=deps.$('port-map-candidate');
 const selected=GracePorts.allRecords().find(p=>String(p.id)===deps.portSelected),stationMode=deps.$('port-filter').value==='dmi';
 deps.$('port-map-selected').hidden=!!candidate||!!gps;
 deps.$('port-selection-actions').hidden=stationMode||!selected||!!candidate||!!gps;
 deps.$('port-map-detail').hidden=stationMode||!Number.isFinite(selected?.lat)||!!candidate||!!gps;
 preview.hidden=!candidate&&!gps;
 const previewText=candidate?(candidate.suggested?.name??'Ny position')+' · '+portCoordinatesText(candidate.pos):gps?'GPS-position · '+portCoordinatesText(gps):'';
 if(preview.textContent!==previewText)preview.textContent=previewText;
 deps.$('port-map-create-position').hidden=!candidate&&!gps;
 deps.$('port-map-cancel-candidate').hidden=!candidate&&!gps;
 deps.$('port-map-edit-position').hidden=!candidate||(!deps.portSelected&&deps.$('port-editor').hidden);
 status.dataset.state=state;status.hidden=!state;
 const age=fix?Math.max(0,Math.floor((Date.now()-fix.at)/60000)):null;
 const detail=fix?' · '+(age===0?'under 1 min gammel':age+' min gammel')+(Number.isFinite(fix.accuracy)?' · ca. '+deps.fmt(fix.accuracy,0)+' m':''):'';
 const labels={visible:'Blå prik: din aktuelle GPS-position'+detail,outside:'Din GPS-position er uden for kortudsnittet'+detail,loading:'Henter GPS-position …',unavailable:'GPS-signal mangler. Prøv Min position.',timeout:'Positionsopslag tog for lang tid. Prøv Min position.',denied:'Tillad placering i browseren for at vise din position.',retained:'Seneste GPS-position bevaret. Nyt opslag afventer'+detail,retainedOutside:'Seneste GPS-position bevaret uden for kortudsnittet. Nyt opslag afventer'+detail};
 status.textContent=labels[state]||'';
}

function drawPortGps(c,canvas,projection,pixelScale){
 const fix=portGpsFresh();
 if(!fix){portGpsStatus(deps.portGpsError||(deps.portGpsPending?'loading':''));return;}
 const px=projection.x(fix.lon),py=projection.y(fix.lat);
 if(px<0||px>canvas.width||py<0||py>canvas.height){portGpsStatus(deps.portGpsError&&deps.portGpsError!=='denied'?'retainedOutside':'outside');return;}
 c.beginPath();c.arc(px,py,7.5*pixelScale,0,Math.PI*2);c.fillStyle='#0878f1';c.fill();
 c.strokeStyle='#fff';c.lineWidth=2*pixelScale;c.stroke();
 portGpsStatus(deps.portGpsError&&deps.portGpsError!=='denied'?'retained':'visible');
}

function stopPortGps(){
 deps.portGpsActive=false;deps.portGpsRequest++;clearTimeout(deps.portGpsTimer);clearTimeout(deps.portGpsExpiry);deps.portGpsTimer=null;deps.portGpsExpiry=null;
 deps.portMapCandidate=null;deps.portPicking=false;deps.$('port-map-pick').setAttribute('aria-pressed','false');
 deps.portGpsFix=null;deps.portGpsPending=false;deps.portGpsCenter=false;deps.portGpsError='';deps.portGpsOfferCreate=false;
 portGpsStatus('');
}

function refreshPortGps(center=false){
 if(deps.view!=='ports'||document.hidden)return;
 if(center){
  deps.portGpsOfferCreate=true;
  const fix=portGpsFresh();if(fix){deps.portView.lat=fix.lat;deps.portView.lon=fix.lon;drawPortMap();}
  deps.portGpsCenter=true;
 }
 if(deps.portGpsPending)return;
 deps.portGpsActive=true;clearTimeout(deps.portGpsTimer);deps.portGpsTimer=null;deps.portGpsPending=true;deps.portGpsError='';
 const generation=++deps.portGpsRequest;
 const finish=(g,err)=>{
  if(generation!==deps.portGpsRequest||!deps.portGpsActive||deps.view!=='ports')return;
  deps.portGpsPending=false;
  const lat=g?.coords?.latitude,lon=g?.coords?.longitude,at=Number.isFinite(g?.timestamp)?Math.min(Date.now(),g.timestamp):Date.now();
  if(Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180&&Date.now()-at<=120000){
   deps.portGpsFix={lat,lon,at,accuracy:Number.isFinite(g.coords.accuracy)?g.coords.accuracy:null};clearTimeout(deps.portGpsExpiry);deps.portGpsExpiry=setTimeout(()=>{if(deps.portGpsActive&&deps.view==='ports')drawPortMap();},Math.max(1,120001-(Date.now()-at)));
   if(deps.portGpsCenter){deps.portView.lat=lat;deps.portView.lon=lon;}
  }else{if(err?.code===1)deps.portGpsFix=null;deps.portGpsError=err?.code===1?'denied':err?.code===3?'timeout':'unavailable';}
  deps.portGpsCenter=false;drawPortMap();
  if(deps.portGpsError!=='denied'&&navigator.geolocation?.getCurrentPosition)deps.portGpsTimer=setTimeout(()=>refreshPortGps(),deps.portGpsError?60000:30000);
 };
 drawPortMap();
 if(!navigator.geolocation?.getCurrentPosition){finish(null,{code:2});return;}
 deps.requestGeneralGps({highAccuracy:center,maxAge:center?0:30000}).then(g=>finish(g,null),err=>finish(null,err));
}

function portProjection(canvas,view=deps.portView){
 const scale=Math.min(canvas.width/(10.4/360),canvas.height/(deps.mercatorY(53.1)-deps.mercatorY(58.5)))*view.zoom;
 const originX=canvas.width/2-(view.lon+180)/360*scale;
 const originY=canvas.height/2-deps.mercatorY(view.lat)*scale;
 return {scale,originX,originY,x:lon=>originX+(lon+180)/360*scale,y:lat=>originY+deps.mercatorY(lat)*scale,
  lon:x=>(x-originX)/scale*360-180,lat:y=>Math.atan(Math.sinh(Math.PI*(1-2*(y-originY)/scale)))*180/Math.PI};
}

function requestPortTile(z,x,y){
 const key=z+'/'+x+'/'+y;
 if(deps.portTiles.has(key))return deps.portTiles.get(key);
 if(deps.portTiles.size>=96)deps.portTiles.delete(deps.portTiles.keys().next().value);
 const image=new Image(),tile={image,ready:false};
 image.addEventListener('load',()=>{
  tile.ready=true;
  if(deps.view==='ports'&&deps.detailedPortMap&&!deps.portTileFrame)deps.portTileFrame=requestAnimationFrame(()=>{deps.portTileFrame=0;drawPortMap();});
 },{once:true});
 deps.portTiles.set(key,tile);image.src='https://tile.openstreetmap.org/'+key+'.png';return tile;
}

function drawPortDetails(context,canvas,projection){
 if(!deps.detailedPortMap||deps.view!=='ports'||navigator.onLine===false)return;
 const {scale,originX,originY}=projection,z=Math.max(4,Math.min(16,Math.round(Math.log2(scale/256)))),count=2**z,size=scale/count;
 const firstX=Math.max(0,Math.floor(-originX/size)),lastX=Math.min(count-1,Math.floor((canvas.width-originX-1)/size));
 const firstY=Math.max(0,Math.floor(-originY/size)),lastY=Math.min(count-1,Math.floor((canvas.height-originY-1)/size));
 for(let x=firstX;x<=lastX;x++)for(let y=firstY;y<=lastY;y++){
  const tile=requestPortTile(z,x,y);
  if(tile.ready){
   const left=Math.round(originX+x*size),top=Math.round(originY+y*size),edge=Math.ceil(size),display=document.documentElement.dataset.display;
   context.save();const supportsFilter='filter' in context;
   if(supportsFilter)context.filter=getComputedStyle(document.documentElement).getPropertyValue('--port-map-tile-filter').trim()||'none';
   context.drawImage(tile.image,left,top,edge,edge);
   if(!supportsFilter&&display==='night'){context.fillStyle='rgba(29,17,13,.68)';context.fillRect(left,top,edge,edge);}
   context.restore();
  }
 }
}

function normalizePortStations(features,now){
 return features.flatMap(({geometry,properties:p})=>{
  const [lon,lat]=Array.isArray(geometry?.coordinates)?geometry.coordinates:[];
  if(geometry?.type!=='Point'||!p?.stationId||!Number.isFinite(lat)||!Number.isFinite(lon)||lat<54||lat>58||lon<7.5||lon>16.5)return [];
  if(p.country&&p.country!=='DNK')return [];
  const start=Date.parse(p.validFrom),end=Date.parse(p.validTo),operationEnd=Date.parse(p.operationTo);
  if(start>now)return [];
  const active=!['inactive','closed'].includes(String(p.status).toLowerCase())&&!(end<=now)&&!(operationEnd<=now);
  return [{lat,lon,id:String(p.stationId),name:p.name||p.stationId,active}];
 });
}

async function fetchPortStationCatalog(source){
 const endpoint=new URL('https://opendataapi.dmi.dk/v2/'+source+'/collections/station/items');
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
 const seen=new Set(),features=[];
 let next=new URL(endpoint);
 next.search=new URLSearchParams({bbox:'7.5,54,16.5,58',limit:'1000'});
 try{
  while(next){
   if(next.origin!==endpoint.origin||next.pathname!==endpoint.pathname||seen.has(next.href)||seen.size>=30)throw Error('Ugyldig DMI-side');
   seen.add(next.href);
   const response=await fetch(next,{signal:controller.signal,credentials:'omit'});
   if(!response.ok)throw Error('DMI '+response.status);
   const page=await response.json();
   if(!Array.isArray(page.features))throw Error('Ugyldigt stationskatalog');
   features.push(...page.features);
   const href=page.links?.find(link=>link.rel==='next')?.href;
   next=page.features.length&&href?new URL(href,next):null;
  }
  return normalizePortStations(features,Date.now());
 }finally{clearTimeout(timeout);}
}

function groupPortStations(catalog,includeHistorical,windOnly=false){
 const groups=new Map();
 for(const [source,stations] of catalog){
  for(const station of stations){
   if(!includeHistorical&&!station.active)continue;
   if(windOnly&&(source==='oceanObs'||!deps.portWindStationIds.has(station.id)))continue;
   const key=station.lat.toFixed(5)+','+station.lon.toFixed(5);
   if(!groups.has(key))groups.set(key,{lat:station.lat,lon:station.lon,entries:new Map(),active:false});
   const group=groups.get(key),entryKey=source+'|'+station.id+'|'+station.name;
   const previous=group.entries.get(entryKey);
   group.entries.set(entryKey,{...station,source,active:station.active||previous?.active===true});
   group.active||=station.active;
  }
 }
 for(const group of groups.values()){
  const names=[...new Set([...group.entries.values()].map(entry=>entry.name))].sort((a,b)=>a.localeCompare(b,'da'));
  group.label=names.join(' / ');
 }
 return groups;
}

function showPortStation(key,center=false){
 const group=deps.portStationGroups.get(key),detail=deps.$('port-stations-detail');
 deps.portStationSelected=group?key:'';
 for(const button of deps.$('port-list').querySelectorAll('[data-dmi]'))button.setAttribute('aria-pressed',String(button.dataset.dmi===deps.portStationSelected));
 detail.hidden=!deps.portStationsVisible||!group;
 detail.replaceChildren();
 if(group&&deps.portStationsVisible){
  detail.append(deps.el('strong','',group.label),deps.el('p','',portCoordinatesText(group)));
  const list=deps.el('ul','');
  for(const entry of group.entries.values())list.append(deps.el('li','',entry.name+' · DMI '+deps.portStationSources[entry.source]+' · '+entry.id+' · '+(entry.active?'Aktiv':'Historisk')));
  detail.append(list);
  if(center)deps.portView={lat:group.lat,lon:group.lon,zoom:Math.max(deps.portView.zoom,4)};
 }
 drawPortMap();
}

function renderPortStationControls(fit=false){
 const show=deps.portStationsVisible,status=deps.$('port-stations-status');
 deps.$('port-stations-toggle').setAttribute('aria-pressed',String(show));
 deps.$('port-stations-history-label').hidden=!show;
 deps.$('port-stations-wind-label').hidden=!show;
 deps.$('port-stations-retry').hidden=!show||deps.portStationsPending||!deps.portStationsFailed.length;
 status.hidden=!show;
 const catalog=new Map(Object.entries(deps.portStationSnapshot));
 for(const [source,stations] of deps.portStationCatalog)catalog.set(source,stations);
 deps.portStationGroups=show?groupPortStations(catalog,deps.$('port-stations-history').checked,deps.$('port-stations-wind').checked):new Map();
 status.textContent=[
  deps.portStationGroups.size+' stationspositioner · ◆ Aktiv · ◇ Historisk',
  deps.$('port-stations-wind').checked?'Vinddata dokumenteret af DMI pr. 29.12.2026. Data kan mangle for bestemte tidspunkter og tidligere placeringer.':'',
  deps.portStationsPending?'Opdaterer fra DMI …':'',
  deps.portStationsFailed.length?'Gemte DMI-stationslister fra 27.12.2026 bruges til '+deps.portStationsFailed.map(source=>deps.portStationSources[source].toLowerCase()).join(', ')+'.':''
 ].filter(Boolean).join(' · ');
 if(deps.$('port-filter').value==='dmi'){if(fit)fitStationMap();renderPorts();}
 showPortStation(deps.portStationSelected);
}

async function loadPortStations(){
 if(deps.portStationsPending)return;
 const missing=Object.keys(deps.portStationSources).filter(source=>!deps.portStationCatalog.has(source));
 if(!missing.length)return;
 deps.portStationsPending=true;renderPortStationControls();
 const results=await Promise.allSettled(missing.map(source=>fetchPortStationCatalog(source)));
 deps.portStationsFailed=[];
 results.forEach((result,index)=>{
  const source=missing[index];
  if(result.status==='fulfilled')deps.portStationCatalog.set(source,result.value);
  else deps.portStationsFailed.push(source);
 });
 deps.portStationsPending=false;renderPortStationControls();
}

function matchingPortStations(){
 const query=GracePorts.norm(deps.$('port-search').value);
 return [...deps.portStationGroups].filter(([,group])=>!query||[...group.entries.values()].some(entry=>
  GraceLog.matchesSearch(entry.name+' '+entry.id+' '+deps.portStationSources[entry.source],query,GracePorts.norm)
 ));
}

function resetRegistryFilters(stations=false){
 const search=deps.$('port-search');search.value='';
 if(!stations)for(const id of ['port-filter','port-region','port-type-filter'])deps.$(id).value='';
 search.dispatchEvent(new Event('input',{bubbles:true}));search.focus();
}
function renderPortStationList(parent){
 const stations=matchingPortStations().sort((a,b)=>a[1].label.localeCompare(b[1].label,'da'));
 GraceUX.setStatusText(deps.$('port-list-count'),stations.length+' '+(stations.length===1?'stationsposition':'stationspositioner'));
 if(!stations.length){
  if(deps.portStationGroups.size&&deps.$('port-search').value.trim()){
   const recovery=GraceUX.filterRecovery('Ingen målestationer matcher søgningen.','No weather stations match your search.',()=>resetRegistryFilters(true),{searchOnly:true});parent.append(recovery);
  }else if(!deps.portStationsPending)parent.append(deps.bilingualElement('p','small','Ingen målestationer tilgængelige med de valgte kriterier.','No weather stations available with the selected criteria.'));
 }
 for(const [key,group] of stations.slice(0,deps.portStationListLimit)){
  const button=deps.el('button','port-record');button.type='button';button.dataset.dmi=key;
  button.setAttribute('aria-pressed',String(key===deps.portStationSelected));
  const sources=[...new Set([...group.entries.values()].map(entry=>deps.portStationSources[entry.source]))];
  button.append(deps.el('strong','',(group.active?'◆ ':'◇ ')+group.label),deps.el('small','port-record-position',portCoordinatesText(group)),
   deps.el('small','',sources.join(' · ')));
  button.addEventListener('click',()=>{stage4PortPane('map',{scroll:true});showPortStation(key,true);});parent.append(button);
 }
 if(stations.length>deps.portStationListLimit){
  const more=deps.el('button','button compact','Vis flere målestationer');more.type='button';
  more.addEventListener('click',()=>{
   const next=deps.portStationListLimit;
   deps.portStationListLimit+=80;renderPorts();(deps.$('port-list').children[next]?.querySelector('.port-record')??deps.$('port-list').children[next])?.focus();
  });
  parent.append(more);
 }
}

function drawPortMap(list=deps.shownPorts){
 const canvas=deps.$('port-map');if(typeof canvas.getContext!=='function')return;
 const c=canvas.getContext('2d');if(!c)return;
 const fullscreen=deps.$('port-map-dialog').open;
 const width=fullscreen?Math.max(1,canvas.clientWidth):840,height=fullscreen?Math.max(1,canvas.clientHeight):520;
 if(canvas.width!==width)canvas.width=width;
 if(canvas.height!==height)canvas.height=height;
 const projection=portProjection(canvas),{x,y}=projection,w=canvas.width,h=canvas.height;
 const theme=getComputedStyle(document.documentElement),color=name=>theme.getPropertyValue('--port-map-'+name).trim();
 c.clearRect(0,0,w,h);c.fillStyle=color('water');c.fillRect(0,0,w,h);
 c.strokeStyle=color('grid');c.lineWidth=1;
 for(let a=7;a<=17;a++){c.beginPath();c.moveTo(x(a),0);c.lineTo(x(a),h);c.stroke();}
 for(let a=53;a<=59;a++){c.beginPath();c.moveTo(0,y(a));c.lineTo(w,y(a));c.stroke();}
 c.fillStyle=color('land');c.strokeStyle=color('coast');c.lineWidth=.85;
 for(const poly of DenmarkLand){
  c.beginPath();for(const ring of poly){if(!ring.length)continue;c.moveTo(x(ring[0][0]),y(ring[0][1]));for(const p of ring.slice(1))c.lineTo(x(p[0]),y(p[1]));c.closePath();}
  c.fill('evenodd');c.stroke();
 }
 c.font='13px system-ui';c.fillStyle=color('label');c.textAlign='left';
 for(const [name,lat,lon] of [['JYLLAND',56.25,9.25],['FYN',55.28,10.25],['SJÆLLAND',55.53,11.75],['BORNHOLM',55.05,14.95],['KATTEGAT',56.7,11.8]]){c.fillText(name,x(lon),y(lat));}
 drawPortDetails(c,canvas,projection);
 const stationMode=deps.$('port-filter').value==='dmi';
 deps.portPins=(stationMode?[]:list).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)).map(p=>({p,x:x(p.lon),y:y(p.lat)})).filter(a=>a.x>=0&&a.x<=w&&a.y>=0&&a.y<=h);
 for(const a of deps.portPins){if(String(a.p.id)===deps.portSelected)continue;c.beginPath();if(a.p.placeType==='anchorage')c.rect(a.x-3.5,a.y-3.5,7,7);else if(a.p.placeType==='waypoint'){c.moveTo(a.x,a.y-4.7);c.lineTo(a.x+4.7,a.y);c.lineTo(a.x,a.y+4.7);c.lineTo(a.x-4.7,a.y);c.closePath();}else c.arc(a.x,a.y,3.8,0,Math.PI*2);c.fillStyle=a.p.deleted?color('hidden'):a.p.edited?color('edited'):color('port');c.fill();c.strokeStyle=color('outline');c.lineWidth=.7;c.stroke();}
 const pixelScale=w/Math.max(1,canvas.clientWidth||w);
 const stations=deps.$('port-filter').value==='dmi'?matchingPortStations():[...deps.portStationGroups];
 deps.portStationPins=stations.map(([key,group])=>({key,active:group.active,x:x(group.lon),y:y(group.lat)}))
  .filter(pin=>pin.x>=0&&pin.x<=w&&pin.y>=0&&pin.y<=h)
  .sort((a,b)=>Number(a.key===deps.portStationSelected)-Number(b.key===deps.portStationSelected)||Number(a.active)-Number(b.active));
 canvas.dataset.portMarkers=String(deps.portPins.length);canvas.dataset.stationMarkers=String(deps.portStationPins.length);canvas.dataset.zoom=String(deps.portView.zoom);
 for(const pin of deps.portStationPins){
  const chosen=pin.key===deps.portStationSelected,r=(chosen?7:4.5)*pixelScale;
  c.beginPath();c.moveTo(pin.x,pin.y-r);c.lineTo(pin.x+r,pin.y);c.lineTo(pin.x,pin.y+r);c.lineTo(pin.x-r,pin.y);c.closePath();
  c.fillStyle=pin.active?color('station'):color('outline');c.fill();
  c.strokeStyle=chosen?color('station-selected'):pin.active?color('outline'):color('station');c.lineWidth=(chosen?2:1.2)*pixelScale;c.stroke();
 }
 const selected=GracePorts.allRecords().find(p=>String(p.id)===deps.portSelected);
 const candidate=deps.portMapCandidate;
 const lat=candidate?.pos.lat??Number(deps.$('port-edit-lat').value.replace(',','.')),lon=candidate?.pos.lon??Number(deps.$('port-edit-lon').value.replace(',','.'));
 if(!stationMode&&(candidate||(deps.$('port-edit-lat').value&&deps.$('port-edit-lon').value))&&Number.isFinite(lat)&&Number.isFinite(lon)){
  const px=x(lon),py=y(lat);c.beginPath();c.arc(px,py,7,0,Math.PI*2);c.fillStyle=color('selected');c.fill();c.strokeStyle=color('outline');c.lineWidth=2;c.stroke();
  const label=candidate?(candidate.suggested?.name??'Ny position'):(deps.$('port-edit-name').value||selected?.name||'Ny position');c.font='bold 14px system-ui';const tw=Math.min(w-4,c.measureText(label).width+14),tx=Math.max(2,Math.min(w-tw-2,px+12)),ty=Math.max(20,py-10);
  c.fillStyle=color('callout');c.fillRect(tx,ty-17,tw,23);c.fillStyle=color('callout-text');c.fillText(label,tx+7,ty-1,Math.max(1,tw-14));
 }
 drawPortGps(c,canvas,projection,pixelScale);
 c.fillStyle=color('label');c.font='12px system-ui';c.fillText('N ↑',12,20);
}

function fitPortMap(list){
 list=list.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon));
 if(!list.length)return;
 if(!deps.$('port-search').value&&!deps.$('port-region').value&&!deps.$('port-filter').value&&!deps.$('port-type-filter').value){deps.portView={lat:55.8,lon:11.85,zoom:1};return;}
 const lat=list.map(p=>p.lat),lon=list.map(p=>p.lon),lo=Math.min(...lat),hi=Math.max(...lat),west=Math.min(...lon),east=Math.max(...lon);
 deps.portView={lat:(lo+hi)/2,lon:(west+east)/2,zoom:Math.max(1,Math.min(16,4.2/Math.max(.18,hi-lo),9/Math.max(.3,east-west)))};
}

function fitStationMap(){
 const list=matchingPortStations().map(([,group])=>group).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon));
 if(!list.length){deps.portView={lat:55.8,lon:11.85,zoom:1};return;}
 const lats=list.map(p=>p.lat),lons=list.map(p=>p.lon),south=Math.min(...lats),north=Math.max(...lats),west=Math.min(...lons),east=Math.max(...lons);
 deps.portView={lat:(north+south)/2,lon:(west+east)/2,zoom:Math.max(1,Math.min(4,4.2/Math.max(.18,north-south),9/Math.max(.3,east-west)))};
}

function renderPorts(list=portFiltered()){
 deps.shownPorts=list;const parent=deps.$('port-list');parent.replaceChildren();
 const selected=GracePorts.allRecords().find(place=>String(place.id)===deps.portSelected);
 deps.$('port-delete').hidden=!canDeletePort(selected);
 for(const key of ['hide','restore','delete']){const proxy=deps.$('port-menu-'+key),action=deps.$('port-'+key);if(proxy){proxy.hidden=action.hidden||!deps.$('port-editor').hidden;proxy.textContent=action.textContent;}}
 const menu=deps.$('port-selected-menu');if(menu)menu.open=false;
 const stationMode=deps.$('port-filter').value==='dmi';
 deps.$('port-region-field').hidden=stationMode;deps.$('port-type-field').hidden=stationMode;
 deps.$('port-selection-actions').hidden=stationMode||!selected;
 deps.$('port-map-detail').hidden=stationMode||!Number.isFinite(selected?.lat);
 if(stationMode)deps.$('port-editor').hidden=true;
 deps.$('port-search-label').textContent=stationMode?'Søg målestation':'Søg sted eller område';
 deps.$('port-search').placeholder=stationMode?'Fx Holbæk Flyveplads eller 29038':'Fx Holbæk, Falster, Sjælland';
 deps.$('restore-recent').hidden=stationMode||!deps.hiddenRecentDestinations.length;
 if(stationMode){renderPortStationList(parent);drawPortMap();return;}
 GraceUX.setStatusText(deps.$('port-list-count'),list.length+' '+(list.length===1?'sted':'steder'));
 if(!list.length){
  const filtered=['port-search','port-filter','port-region','port-type-filter'].some(id=>deps.$(id).value.trim());
  if(filtered){
   const recovery=GraceUX.filterRecovery('Ingen steder matcher filtrene.','No places match the filters.',()=>resetRegistryFilters());parent.append(recovery);
  }else parent.append(deps.bilingualElement('p','small','Ingen aktive steder.','No active places.'));
 }
 for(const place of list.slice(0,deps.portRecordsLimit)){
  const button=deps.el('button','port-record');button.type='button';
  button.setAttribute('aria-pressed',String(String(place.id)===deps.portSelected));
  button.append(deps.el('strong','',displayPlaceCoordinates(place.label,place)),deps.el('small','port-record-position',portCoordinatesText(place)||'Position mangler'));
  const type=deps.placeTypeLabels[place.placeType]??deps.placeTypeLabels.unknown;button.append(deps.bilingualElement('small','port-type-label',type[0],type[1]));
  const detail=[place.area,portRegionTags(place).join(' / '),place.deleted?'Skjult':place.edited?'Tilpasset':''].filter(Boolean).join(' · ');
  if(detail)button.append(deps.el('small','',detail));
  button.addEventListener('click',()=>{selectRegistryPort(place);stage4PortPane('map',{scroll:true});});
  if(String(place.id)===deps.portSelected){
   // P49: the selected list card itself owns its right-hand vertical menu.
   const card=deps.el('div','port-record-card');card.dataset.portId=String(place.id);
   const actions=[];
   for(const key of ['edit-selected','hide','restore','delete']){
    const action=deps.$('port-'+key);
    if(action.hidden||key!=='edit-selected'&&!deps.$('port-editor').hidden)continue;
    const proxy=deps.el('button','button compact'+(key==='delete'?' danger':''),action.textContent);
    proxy.type='button';proxy.dataset.portAction=key;
    if(action.dataset.en)proxy.dataset.en=action.dataset.en;
    proxy.addEventListener('click',()=>{if(String(place.id)===deps.portSelected&&!action.hidden&&(key==='edit-selected'||deps.$('port-editor').hidden))action.click();});
    actions.push(proxy);
   }
   const menu=deps.secondaryActions(...actions);menu.classList.add('port-record-menu');
   const trigger=menu.querySelector('summary');trigger.setAttribute('aria-label','Flere handlinger: '+place.label);trigger.title=trigger.getAttribute('aria-label');
   card.append(button,menu);parent.append(card);
  }else parent.append(button);
 }
 if(list.length>deps.portRecordsLimit){const more=deps.bilingualElement('button','button','Vis flere steder ('+(list.length-deps.portRecordsLimit)+')','Show more places ('+(list.length-deps.portRecordsLimit)+')');more.type='button';more.addEventListener('click',()=>{const next=deps.portRecordsLimit;deps.portRecordsLimit+=40;renderPorts();(deps.$('port-list').children[next]?.querySelector('.port-record')??deps.$('port-list').children[next])?.focus();});parent.append(more);}
 drawPortMap();
}

function selectRegistryPort(p){
 deps.portMapCandidate=null;deps.portGpsOfferCreate=false;deps.portSelected=p?String(p.id):null;deps.portPicking=false;portError('');deps.$('port-editor').hidden=true;
 deps.$('port-editor-title').textContent=p?'Redigér sted':'Opret sted';
 deps.$('port-map-selected').textContent=p?p.label:'';
 const detail=deps.$('port-map-detail');detail.replaceChildren();detail.hidden=!Number.isFinite(p?.lat);
 if(Number.isFinite(p?.lat)){
  const a=deps.el('a','button compact','Vis detaljeret kort ↗');a.href='https://www.openstreetmap.org/?mlat='+p.lat+'&mlon='+p.lon+'#map=15/'+p.lat+'/'+p.lon;a.target='_blank';a.rel='noopener noreferrer';detail.append(a);
 }
 for(const [field,v] of [['name',p?.name??''],['area',p?.area??''],['aliases',p?.aliases?.join('; ')??''],['type',p?.placeType??'unknown']])deps.$('port-edit-'+field).value=v;setRegistryCoordinates(p);setRegistryCoordinateFormat(preferredPositionFormat());
 deps.$('port-hide').hidden=!p||!!p.deleted;deps.$('port-use-existing').hidden=!deps.pendingPortField||!p||p.deleted;
 deps.$('port-restore').hidden=!p||!p.edited||(!p.deleted&&String(p.id).startsWith('custom-'));
 deps.$('port-restore').textContent=p?.deleted?(String(p.id).startsWith('custom-')?'Vis sted igen':'Gendan original'):'Gendan original';
 deps.$('port-save').textContent=p?.deleted?'Gem og vis sted':'Gem sted';
 deps.$('port-save').disabled=!p?.deleted;
 deps.$('port-saved').hidden=true;
 deps.$('port-map-pick').setAttribute('aria-pressed','false');
 deps.$('port-map-status').textContent='Træk med to fingre for at flytte kortet, eller knib for at zoome. Brug søkort til navigation.';
 if(Number.isFinite(p?.lat)&&(deps.portView.zoom>1||deps.detailedPortMap)){deps.portView.lat=p.lat;deps.portView.lon=p.lon;if(deps.detailedPortMap)deps.portView.zoom=Math.max(16,deps.portView.zoom);}
 renderPorts();
}

function openRegistryFromTrip(field,gpsPosition=null){
 const state=field==='from'||field==='dep'?deps.dmiStates.dep:field==='arr'?deps.dmiStates.arr:null, name=gpsPosition?'':field==='dep'?deps.$('from').value.trim():deps.portInput(field).value.trim(),pos=gpsPosition??(state?deps.dmiPosition(state):deps.knownPosition(name));
 deps.pendingPortField=field;deps.$('trip-dialog').close();deps.navigate('ports');deps.$('port-return-wrap').hidden=false;
 deps.$('port-search').value='';deps.$('port-filter').value='';deps.$('port-region').value='';deps.$('port-type-filter').value='';selectRegistryPort(gpsPosition?null:GracePorts.resolve(name));deps.$('port-edit-name').value=name;
 if(pos)setRegistryCoordinates(pos);
 drawPortMap();markPortEdited();stage4ShowPortEditor();
}

function returnFromRegistry(p=null){
 const field=deps.pendingPortField;if(!field)return;
 deps.pendingPortField=null;deps.$('port-return-wrap').hidden=true;deps.$('port-editor').hidden=true;if(deps.$('port-map-dialog').open)deps.$('port-map-dialog').close();deps.navigate(deps.weatherOnly?'analysis':'log');deps.renderRecents();deps.$('trip-dialog').showModal();
 if(p)deps.applyPort(field,p);else deps.updatePortHints();
 Object.values(deps.dmiStates).forEach(deps.scheduleDmi);
}

function registryOption(field){const b=deps.el('button','button compact port-new-option','+ Opret sted i registret');b.type='button';b.addEventListener('click',()=>openRegistryFromTrip(field));return b;}

async function commitPortChanges(next,selected){
 GracePorts.applyChanges(GracePorts.synchronizeDuplicateEdit(next,selected));const saved=await deps.persist(true,true,true);deps.renderData();deps.renderRecents();const selectedPort=GracePorts.canonicalRecord(selected)??null;selectRegistryPort(selectedPort);
 if(deps.pendingPortField&&selectedPort&&!selectedPort.deleted)returnFromRegistry(selectedPort);
 deps.toast(saved?'Stedregistret er gemt.':'Stedregistret er opdateret i denne session. Gem en sikkerhedskopi.',!saved);
 return saved;
}

function queuePortMap(){
 if(!deps.portMapFrame)deps.portMapFrame=requestAnimationFrame(()=>{deps.portMapFrame=0;drawPortMap();});
}

function portCanvasPoint(clientX,clientY){
 const canvas=deps.portCanvas,bounds=canvas.getBoundingClientRect(),css=getComputedStyle(canvas);
 const px=name=>parseFloat(css[name])||0;
 const left=px('borderLeftWidth')+px('paddingLeft'),right=px('borderRightWidth')+px('paddingRight'),top=px('borderTopWidth')+px('paddingTop'),bottom=px('borderBottomWidth')+px('paddingBottom');
 const w=Math.max(1,bounds.width-left-right),h=Math.max(1,bounds.height-top-bottom);
 const scale=css.objectFit==='contain'?Math.min(w/canvas.width,h/canvas.height):null;
 const rw=scale?canvas.width*scale:w,rh=scale?canvas.height*scale:h;
 return {x:(clientX-bounds.left-left-(w-rw)/2)*canvas.width/rw,y:(clientY-bounds.top-top-(h-rh)/2)*canvas.height/rh};
}

function portTouchPair(){
 if(deps.portTouches.size!==2)return null;
 const [a,b]=deps.portTouches.values();
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
}

function movePortView(canvas,current,previous,next,maxZoom){
 const old=portProjection(canvas,current);
 const zoom=Math.max(1,Math.min(maxZoom,current.zoom*next.distance/previous.distance));
 const updated=portProjection(canvas,{...current,zoom});
 return {
  lat:Math.max(52,Math.min(61,updated.lat(updated.y(old.lat(previous.y))+canvas.height/2-next.y))),
  lon:Math.max(5,Math.min(19,updated.lon(updated.x(old.lon(previous.x))+canvas.width/2-next.x))),
  zoom
 };
}

function releasePortTouch(event){
 if(deps.portTouches.delete(event.pointerId))deps.portGesture=portTouchPair();
}
 return Object.freeze({canDeletePort,commitPortChanges,drawPortMap,fitPortMap,fitStationMap,loadPortStations,markPortEdited,movePortView,openRegistryFromTrip,portCanvasPoint,portError,portFiltered,portGpsFresh,portProjection,portTouchPair,queuePortMap,refreshPortGps,registryOption,releasePortTouch,renderPortStationControls,renderPorts,returnFromRegistry,selectRegistryPort,setRegistryCoordinateFormat,setRegistryCoordinates,showPortStation,stage4PortPane,stage4ShowPortEditor,stopPortGps,updateRegistryDmm});
 }
 root.GracePortView=Object.freeze({create});
})(typeof window!=='undefined'?window:globalThis);
