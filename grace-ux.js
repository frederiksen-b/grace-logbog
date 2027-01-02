'use strict';
(function(root){
 const minute=60000;
 function forecastFreshness(forecast,gps,now,km){
  const age=forecast&&Number.isFinite(forecast.capturedAt)?Math.max(0,Math.floor((now-forecast.capturedAt)/minute)):null;
  const expired=!!forecast&&(!forecast.rows?.length||forecast.rows.at(-1).at<now);
  const distance=forecast?.requested&&gps?.pos&&Number.isFinite(gps.at)&&now-gps.at<=10*minute?km(forecast.requested,gps.pos):null;
  return {age,expired,current:age!==null&&age<=10&&!expired,distance:Number.isFinite(distance)?distance:null};
 }
 // One offline weather-type icon vocabulary. Icons never encode alert status.
 const weatherIcons=Object.freeze(['wind','gust','visibility','thunder','lightning','pressure','rain','temperature','wave','waterLevel']);
 function weatherIcon(node,kind){
  if(node&&weatherIcons.includes(kind))node.dataset.weatherIcon=kind;
  return node;
 }
 function weatherIconKind(label){
  const value=String(label||'').toLowerCase();
  if(/registr(erede|eret) lyn|recorded lightning/.test(value))return 'lightning';
  if(/torden|thunder/.test(value))return 'thunder';
  if(/sigtbarhed|visibility|tåge|fog/.test(value))return 'visibility';
  if(/vindstød|gust/.test(value))return 'gust';
  if(/middelvind|vindhastighed|vindmåling|vind fra|^vind$|mean wind|wind speed|wind observation|wind from/.test(value))return 'wind';
  if(/lufttryk|tryktendens|barometer|air pressure|pressure trend/.test(value))return 'pressure';
  if(/temperatur|temperature/.test(value))return 'temperature';
  if(/n[eé]dbør|precipitation|rain/.test(value))return 'rain';
  if(/bølge|wave/.test(value))return 'wave';
  if(/vandstand|water level/.test(value))return 'waterLevel';
  return null;
 }
 function setText(node,da,en){if(!node)return;node.dataset.en=en;node.textContent=da;}
 const $=id=>document.getElementById(id);
 // Live nodes remain connected. Compare logical messages rather than the
 // translated DOM text, so a routine rerender does not announce again.
 const statusMessages=new WeakMap();
 function setStatusText(node,text,en){
  if(!node)return false;
  const message=String(text??''),previous=statusMessages.get(node);
  if(previous?.message===message&&previous?.en===en)return false;
  statusMessages.set(node,{message,en});
  if(node.classList?.contains('status-live')){
   node.dataset.userText='';writeLiveText(node,{message,en});
  }else{
   if(en!==undefined)node.dataset.en=en;
   if(node.textContent!==message)node.textContent=message;
  }
  return true;
 }
 function writeLiveText(node,{message,en}){
  const prefs=root.GracePreferences,field=node.dataset.statusChannel==='storage'?'storage-warning':node.dataset.statusChannel==='toast'?'toast':node.id;
  const value=prefs?.get().language==='en'?(en??prefs.t(message,field)):message;
  if(node.textContent!==value)node.textContent=value;
 }
 function refreshStatusLanguage(){
  for(const node of document.querySelectorAll('.status-live')){
   const state=statusMessages.get(node);if(state)writeLiveText(node,state);
  }
 }
 function prepareStatusRegions(){
  for(const dialog of document.querySelectorAll('dialog')){
   for(const [channel,role] of [['storage','alert'],['save','status'],['toast','status']]){
    if(dialog.querySelector('[data-status-channel="'+channel+'"]'))continue;
    const node=document.createElement('div');node.className='status-live';node.dataset.statusChannel=channel;
    node.setAttribute('role',role);node.setAttribute('aria-atomic','true');dialog.append(node);
   }
  }
 }
 // Use exactly one live region, in the active modal if present, or outside
 // the temporarily inert application shell. Never focus a live region.
 function announceStatus(channel,text,en){
  const selector='[data-status-channel="'+channel+'"]';
  const modal=[...document.querySelectorAll('dialog[open]:not([inert])')].at(-1);
  const target=modal?.querySelector(selector)??document.getElementById('app-'+channel+'-live');
  return setStatusText(target,text,en);
 }
 function clearStatusChannel(channel){
  for(const node of document.querySelectorAll('[data-status-channel="'+channel+'"]'))setStatusText(node,'');
 }

 function updateForecast(forecast,gps,now,km,place=''){
  const f=forecastFreshness(forecast,gps,now,km);
  setText($('cockpit-forecast-time-status'),f.age===null?'Tid: ingen prognose':f.expired?'Tid: prognosen er udløbet':(f.age===0?'Netop hentet':'Tid: hentet '+f.age+' min siden')+(f.current?'':' · ældre'),f.age===null?'Time: no forecast':f.expired?'Time: forecast expired':(f.age===0?'Just retrieved':'Time: retrieved '+f.age+' min ago')+(f.current?'':' · older'));
  const d=f.distance===null?null:Math.round(f.distance*10)/10;
  setText($('cockpit-forecast-position-status'),d===null?'Position: '+(place?place+' · GPS ikke verificeret':'ikke verificeret'):d<=1?'Position: '+(place?place.replace(/^GPS · /,'nær '):'nær seneste GPS'):'Position: '+(place?place+' · ':'')+String(d).replace('.',',')+' km fra GPS',d===null?'Position: '+(place?place+' · GPS not verified':'not verified'):d<=1?'Position: '+(place?place.replace(/^GPS · /,'near ').replace(' sm fra ',' nm from '):'near latest GPS'):'Position: '+(place?place+' · ':'')+d+' km from GPS');
 }
 function drawLabels(chart,svg,labels,bounds){
  const {left,right,top,bottom}=bounds,used=[];
  for(const item of labels){
   const full=item.place||'GPS',symbol=item.kind==='departure'?'□':item.kind==='updated'?'◇':'●';
   const maxChars=Math.max(9,Math.floor((right-left-18)/6.7));
   const name=full==='Aktuel GPS-position'?'GPS':full;
   const displayed=symbol+' '+(name.length>maxChars?name.slice(0,maxChars-1)+'…':name);
   const length=Math.min(right-left,displayed.length*6.7),xx=Math.max(left+2,Math.min(right-length-2,item.x+7));
   let yy=Math.max(top+13,Math.min(bottom-4,item.y-8));
   for(let i=0;i<20&&used.some(p=>Math.abs(p.y-yy)<15&&xx<p.x+p.w&&xx+length>p.x);i++){
    const candidate=yy+16;yy=candidate<=bottom-3?candidate:top+13;
   }
   used.push({x:xx,y:yy,w:length});
   const line=svg('line',{x1:item.x,y1:item.y,x2:xx,y2:yy-4,stroke:item.color,'stroke-width':.8,'stroke-opacity':.7,'pointer-events':'none'});
   const label=svg('text',{x:xx,y:yy,fill:item.color,class:'cockpit-series-place','data-graph-series-place':item.kind||'measurement','data-user-text':''},displayed);
   label.append(svg('title',{},full));chart.append(line,label);
  }
 }
 // A secondary recovery action belongs next to the empty result, not in another menu.
 function filterRecovery(da,en,reset,{searchOnly=false}={}){
  const area=document.createElement('div');area.className='filter-recovery';
  const msg=document.createElement('p');msg.className='small';setText(msg,da,en);
  const action=document.createElement('button');action.type='button';action.className='button compact filter-reset';
  setText(action,searchOnly?'Ryd søgning':'Nulstil filtre',searchOnly?'Clear search':'Reset filters');
  action.addEventListener('click',reset);area.append(msg,action);return area;
 }
 function heading(text,en){const h=document.createElement('h4');h.className='info-subheading';setText(h,text,en);return h;}
 function para(text,en){const p=document.createElement('p');setText(p,text,en);return p;}
 const sections=[
  ['Symboler','Symbols','Kvadrat: vejrudsigt ved afgang. Rude: opdateret vejrudsigt. Cirkler: målinger. Åben cirkel: særskilt DMI-måling ved afgang.','Square: departure forecast. Diamond: updated forecast. Circles: observations. Open circle: separate DMI observation at departure.'],
  ['Opdateringer','Updates','DMI-modellen via Open-Meteo opdateres hver 3. time med timeværdier. DMI-målinger af 10-min middelvind frigives normalt hvert 10. minut og vindstød hver time. Forsinkelser kan forekomme.','The DMI model via Open-Meteo updates every 3 hours with hourly values. DMI 10-minute mean wind observations normally arrive every 10 minutes and gusts every hour. Delays are possible.'],
  ['GPS og vejrdata','GPS and weather data','Under aktiv sejlads hentes GPS og vejrdata automatisk hvert 10. minut, når appen er synlig, og ved tilbagevenden. Nye positioner kan ændre prognosen. Afgangsprognosen overskrives ikke.','During active sailing, GPS and weather data are retrieved every 10 minutes while the app is visible and on return. New positions can change forecasts. The departure forecast is not overwritten.'],
  ['Manglende målinger','Missing observations','Manglende stationsmålinger efterhentes med deres oprindelige måletid. Ved GPS-huller bruges seneste kendte station, hvis den findes. Målingerne er ikke vinden ombord. Huller i DMI-data vises fortsat.','Missing station readings are retrieved at their original timestamps. During GPS gaps, the last known station is used if available. Station readings are not onboard wind. Missing DMI data remain visible.'],
  ['Alarmer','Alerts','Prognosealarmer gælder de næste 8 timer uanset grafens interval. Telefonalarmer kan ikke garanteres ved låst telefon eller i baggrunden.','Forecast alerts cover the next 8 hours regardless of chart interval. Phone alerts are not guaranteed when the phone is locked or the app is in the background.'],
  ['Lufttryk','Air pressure','Alarm: fald på mindst 3,6 hPa på 3 timer (meget hurtigt over 6,0 hPa), efter Met Office. Prognose: 3-timers intervaller i de næste 8 timer. Måling: samme DMI-station, præcis 3 timer imellem. Ikke bådens eget barometer eller en garanti for sikre forhold.','Alert: fall of at least 3.6 hPa over 3 hours (very rapid above 6.0 hPa), based on the Met Office. Forecast: rolling three-hour windows over the next 8 hours. Observation: same DMI station, exactly 3 hours apart. Not an onboard barometer or a guarantee of safe conditions.'],
  ['Prognosens aktualitet','Forecast freshness','Tid viser, hvornår prognosen blev hentet, ikke modelkørslen. Position sammenlignes med et GPS-opslag fra de seneste 10 minutter. Nær betyder højst 1 km.','Time shows when the forecast was retrieved, not the model run. Position is compared with a GPS fix from the past 10 minutes. Near means within 1 km.']
 ];
 function setupMobileNavigation(){
  const head=document.querySelector('.sidebar-head'),nav=$('app-navigation'),toggle=$('sidebar-toggle'),sailing=$('mobile-sailing-nav');
  if(!head||!nav||!toggle||!sailing)return;
  const bar=document.createElement('div');bar.className='mobile-navigation-bar';
  const shortcuts=[];
  for(const [view,da,en] of [['log','Logbog','Logbook'],['forecast','Vejrudsigt','Forecast'],['safety','MAYDAY','MAYDAY']]){
   const b=document.createElement('button');b.type='button';b.className='mobile-nav-shortcut';b.dataset.mobileView=view;setText(b,da,en);
   if(view==='forecast'){b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','weather-preview-dialog');b.addEventListener('click',()=>{b.focus({preventScroll:true});$('weather-preview-open').click();});}
   else b.addEventListener('click',()=>nav.querySelector('[data-view="'+view+'"]').click());shortcuts.push(b);
  }
  setText(sailing,'Sejlads','Sailing');
  bar.append(sailing,...shortcuts,toggle);head.append(bar);
  function active(){
   for(const b of shortcuts){
    const target=nav.querySelector('[data-view="'+b.dataset.mobileView+'"]');
    if(b.dataset.mobileView!=='safety'&&target?.hasAttribute('aria-current'))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
   }
  }
  active();new MutationObserver(active).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current']});
  const aside=head.closest('aside'),phone=matchMedia('(max-width:760px)');
  const updateScrollInset=()=>{const sticky=phone.matches&&getComputedStyle(aside).position==='sticky';document.documentElement.style.setProperty('--app-top-inset',(sticky?Math.ceil(aside.getBoundingClientRect().height):0)+'px');};
  const quickActions=document.querySelector('#view-sailing .cockpit-quick-actions');
  if(quickActions){
   const updateBottomInset=()=>document.documentElement.style.setProperty('--app-bottom-inset',(phone.matches?Math.ceil(quickActions.getBoundingClientRect().height):0)+'px');
   new ResizeObserver(updateBottomInset).observe(quickActions);phone.addEventListener('change',updateBottomInset);updateBottomInset();
  }
  new ResizeObserver(updateScrollInset).observe(aside);new MutationObserver(updateScrollInset).observe(aside.parentElement,{attributes:true,attributeFilter:['class']});phone.addEventListener('change',updateScrollInset);updateScrollInset();
  const guide=$('about-getting-started')?.querySelector('.guide-steps');
  if(guide){const li=document.createElement('li'),strong=document.createElement('strong'),span=document.createElement('span');setText(strong,'Navigation på telefonen','Phone navigation');setText(span,'Sejlads, Logbog, Vejrudsigt og MAYDAY er hurtigt tilgængelige. Træk ned ved sidens top for at åbne hele menuen.','Sailing, Logbook, Forecast and MAYDAY are quickly accessible. Pull down at the top of the page to open the full menu.');li.append(strong,span);guide.append(li);}
 }
 // Del kun den offentlige appadresse, aldrig den aktuelle URL eller brugerdata.
 function setupAppShare(){
  const button=$('app-share'),dialog=$('app-share-dialog'),link=$('app-share-link'),copy=$('app-share-copy'),status=$('app-share-status');
  if(!button||!dialog||!link||!copy||!status)return;
  const url='https://frederiksen-b.github.io/grace-logbog/';
  const data={title:'Grace Companion',url};
  let sharing=false,copying=false;
  link.value=url;
  function showLink(){
   status.hidden=true;status.textContent='';
   if(!dialog.open)dialog.showModal();
  }
  button.addEventListener('click',async()=>{
   if(sharing||dialog.open)return;
   sharing=true;
   try{
    if(typeof navigator.share==='function'&&(typeof navigator.canShare!=='function'||navigator.canShare(data))){
     await navigator.share(data);
    }else showLink();
   }catch(error){
    if(error?.name!=='AbortError')showLink();
   }finally{sharing=false;}
  });
  copy.addEventListener('click',async()=>{
   if(copying)return;
   copying=true;
   try{
    await navigator.clipboard.writeText(url);
    if(dialog.open){setText(status,'Linket er kopieret.','Link copied.');status.hidden=false;}
   }catch{
    if(dialog.open){
     link.focus();link.select();link.setSelectionRange(0,link.value.length);
     setText(status,'Kopiér det markerede link manuelt.','Copy the selected link manually.');status.hidden=false;
    }
   }finally{copying=false;}
  });
 }
 // Read-only, structured dialogs start at their heading, never a close/action button.
 function openReadingDialog(dialog){
  if(dialog.open)return;
  const title=$(dialog.getAttribute('aria-labelledby'));
  if(!title||!dialog.contains(title)){dialog.showModal();return;}
  title.tabIndex=-1;
  title.dataset.readingDialogTitle='';
  const hadAutofocus=title.hasAttribute('autofocus');
  title.setAttribute('autofocus','');
  dialog.showModal();
  if(!hadAutofocus)title.removeAttribute('autofocus');
  dialog.scrollTop=0;
  const body=dialog.querySelector('.modal-body');if(body)body.scrollTop=0;
  title.focus({preventScroll:true});
 }
 // A local disclosure must not behave like navigation. Preserve the position
 // of the clicked heading in its own scroll container, including modal bodies.
 // Let native details/summary and keyboard activation work normally.
 function setupDisclosureAnchoring(){
  let pending=null;
  const cancel=()=>{
   if(!pending)return;
   const {scroller,oldAnchor,oldPriority}=pending;
   if(oldAnchor)scroller.style.setProperty('overflow-anchor',oldAnchor,oldPriority);
   else scroller.style.removeProperty('overflow-anchor');
   pending=null;
  };
  const scrollContainer=element=>{
   for(let p=element.parentElement;p&&p!==document.body;p=p.parentElement){
    if(/^(auto|scroll|overlay)$/.test(getComputedStyle(p).overflowY))return p;
   }
   return document.scrollingElement||document.documentElement;
  };
  document.addEventListener('click',event=>{
   const target=event.target instanceof Element?event.target:null;
   const heading=target?.closest('summary,.trip-fold-heading');
   if(!heading||heading.closest('[hidden]')||!heading.getClientRects().length)return;
   const disclosure=heading.matches('summary')?heading.parentElement:null;
   if(disclosure&&disclosure.tagName!=='DETAILS')return;
   const nested=target.closest('a,button,input,select,textarea,[role=button]');
   if(nested&&nested!==heading&&heading.contains(nested))return;
   cancel();
   const state=()=>disclosure?String(disclosure.open):heading.getAttribute('aria-expanded');
   const scroller=scrollContainer(heading),anchor={
    heading,scroller,top:heading.getBoundingClientRect().top,before:state(),
    oldAnchor:scroller.style.getPropertyValue('overflow-anchor'),oldPriority:scroller.style.getPropertyPriority('overflow-anchor')
   };
   pending=anchor;scroller.style.setProperty('overflow-anchor','none');
   function settle(){
    if(pending!==anchor)return;
    if(!heading.isConnected||!heading.getClientRects().length||state()===anchor.before){cancel();return;}
    const delta=heading.getBoundingClientRect().top-anchor.top;
    if(Math.abs(delta)>0.5)scroller.scrollTop+=delta;
   }
   requestAnimationFrame(()=>{settle();requestAnimationFrame(()=>{settle();if(pending===anchor)cancel();});});
  },true);
  // Never compete with a subsequent touch, wheel, or keyboard gesture.
  for(const name of ['pointerdown','touchstart','wheel','keydown'])document.addEventListener(name,cancel,{capture:true,passive:true});
 }
 function setup(){
  prepareStatusRegions();
  setupMobileNavigation();
  setupAppShare();
  setupDisclosureAnchoring();
  const help=document.querySelector('.cockpit-chart-explanation');
  if(!help)return;
  const summary=help.querySelector('summary');setText(summary,'Om grafen','About the chart');
  help.replaceChildren(summary);
  for(const [da,en,body,bodyEn] of sections)help.append(heading(da,en),para(body,bodyEn));
  setText($('cockpit-alarm-test').querySelector('span'),'Alarmer','Alerts');
  setText($('cockpit-alarm-clear').querySelector('span'),'Inden for grænsen','Within limits');
  const windData=$('cockpit-wind-masterdata');
  if(windData)windData.remove();
  help.append(para('Vinddefinitioner findes under Om appen.','Wind definitions are available under About the app.'));
  const auto=$('cockpit-weather-auto-status'),phone=$('cockpit-phone-alarm-status');
  const timestamp=$('cockpit-weather-last-update');document.querySelector('.cockpit-weather-auto-label').remove();
  help.append(heading('Seneste opdatering','Last update'),timestamp);
  const duration=$('cockpit-duration');duration.closest('.cockpit-kpi').remove();$('cockpit-subtitle').append(duration);
  help.append(heading('Seneste opslag','Latest retrieval'),auto,heading('Telefonnotifikationer','Phone notifications'),phone);
  const changes=para('','');changes.id='cockpit-alarm-change-details';help.append(heading('Seneste ændringer i vejrstatus','Latest weather status changes'),changes);
  const moreChanges=document.createElement('button');moreChanges.type='button';moreChanges.id='cockpit-alarm-change-more';moreChanges.className='button compact';moreChanges.hidden=true;setText(moreChanges,'Vis ændringer','View changes');moreChanges.addEventListener('click',()=>{help.open=true;changes.scrollIntoView({block:'center',behavior:'auto'});});$('cockpit-alarm-change').after(moreChanges);
  const brief=para('','');brief.id='cockpit-weather-brief';brief.className='small cockpit-brief';brief.setAttribute('role','status');
  document.querySelector('.cockpit-weather-auto-controls').after(brief);
  const phoneBrief=para('','');phoneBrief.id='cockpit-phone-brief';phoneBrief.className='small cockpit-brief';phoneBrief.setAttribute('role','status');document.querySelector('.cockpit-phone-alarm').after(phoneBrief);
  $('cockpit-forecast-place').remove();
  const button=$('cockpit-forecast-position');button.replaceChildren();
  for(const [id,da,en] of [['cockpit-forecast-position-label','Opdatér for aktuel position','Refresh for current position'],['cockpit-forecast-time-status','Tid: ingen prognose','Time: no forecast'],['cockpit-forecast-position-status','Position: ikke verificeret','Position: not verified']]){
   const span=document.createElement('span');span.id=id;setText(span,da,en);button.append(span);
  }
  const title=$('cockpit-forecast-title');title.replaceChildren();
  const titleText=document.createElement('span');setText(titleText,'Vejrudsigt under sejlads','Forecast underway');
  const place=document.createElement('span');place.id='cockpit-forecast-title-place';place.dataset.userText='';title.append(titleText,place);
  setText($('cockpit-safety'),'MAYDAY','MAYDAY');
  document.querySelector('.cockpit-more-panel').prepend($('cockpit-edit'));
  const distance=document.querySelector('.cockpit-timeline > p.small');distance.id='cockpit-distance-help';distance.hidden=true;setText(distance,'Afstande i fugleflugt · ikke sejlet distance.','Straight-line distances · not distance sailed.');
  for(const [id,gps,clear,status,recent] of [['cockpit-entry-place','cockpit-use-gps','cockpit-clear-gps','cockpit-position-status','cockpit-recent-point'],['quick-wind-place','quick-wind-use-gps','quick-wind-clear-gps','quick-wind-position-status','quick-wind-recent-place']]){
   const input=$(id),field=input.closest('.field');field.classList.add('shared-place-field');
   setText(document.querySelector('label[for="'+id+'"]'),'Stednavn (valgfrit)','Place name (optional)');
   input.placeholder='Søg eller indtast stednavn';input.dataset.enPlaceholder='Search or enter a place name';
   setText($(gps),'Brug aktuel position','Use current position');$(gps).parentElement.classList.add('shared-place-tools');
   setText($(clear),'Fjern GPS-position','Remove GPS position');$(status).classList.add('shared-place-status');
   field.append($(recent));setText($(recent).querySelector('summary'),'Senest anvendte steder','Recently used places');
  }
 }
 // Historical comparison describes only the numerical wind data, never safety.
 const minWindReferenceVoyages=3;
 function historicWindYear(currentYear,yearCounts){
  const years=Object.keys(yearCounts).map(Number).filter(y=>Number.isInteger(y)&&y<=currentYear).sort((a,b)=>b-a);
  return years.find(y=>yearCounts[y]>=minWindReferenceVoyages)??(yearCounts[currentYear]>0?currentYear:years.find(y=>yearCounts[y]>0))??currentYear;
 }
 // The departure verdict uses the same forecast check as the alarm panel.
 function windLimitComparison(check){
  if(!check||!Number.isFinite(check.value)||!Number.isFinite(check.limit))return {direction:'missing',difference:null};
  const delta=check.value-check.limit,difference=Math.round(Math.abs(delta)*10)/10;
  if(check.status==='exceeded')return {direction:'above',difference};
  if(check.status!=='clear')return {direction:'incomplete',difference:null};
  return {direction:delta<0?'below':'same',difference};
 }
 // Display-only margin, not an alarm threshold or assessment of safe sailing.
 // An unchecked one-time lookup control in an existing voyage is not a
 // request to overwrite the previously saved automatic lookup preference.
 function historyAutoPolicy(saved,changed,checked){return changed?checked:saved;}
 function windLimitTone(check){
  const {direction}=windLimitComparison(check);
  if(direction==='above')return 'exceeded';
  if(direction==='same')return 'near';
  return direction==='below'?'clear':'unknown';
 }
 function elapsedLabel(hours){
  if(!Number.isFinite(hours))return ['Starttidspunkt ukendt','Start time unknown'];
  const mins=Math.max(0,Math.round(hours*60)),h=Math.floor(mins/60),m=mins%60;
  return ['Startede for '+(h?h+' t ':'')+m+' min siden','Started '+(h?h+' h ':'')+m+' min ago'];
 }
 function refreshLabel(at,now,busy){
  if(busy)return ['Henter vejrdata…','Retrieving weather…'];
  if(!at)return ['Hent vejrdata','Retrieve weather'];
  const mins=Math.max(0,Math.floor((now-at)/minute));
  if(mins===0)return ['Netop opdateret','Just updated'];
  const age=mins<60?mins+' min':Math.floor(mins/60)+' t '+(mins%60)+' min';
  const ageEn=mins<60?mins+' min':Math.floor(mins/60)+' h '+(mins%60)+' min';
  return ['Opdateret for '+age+' siden','Updated '+ageEn+' ago'];
 }
 function briefWeather({enabled,denied,busy,status,online}){
  if(online===false)return ['Offline · viser gemte vejrdata','Offline · showing saved weather'];
  if(busy)return ['Henter GPS og vejrdata…','Retrieving GPS and weather…'];
  if(!enabled)return ['Automatisk opdatering på pause','Automatic updates paused'];
  if(denied)return ['GPS-tilladelse mangler','GPS permission required'];
  if(/kunne ikke|mangler|ingen ny|ikke tilgængelig|afbrudt|fejl/i.test(status))return ['Nogle vejrdata mangler · se Om grafen','Some weather data missing · see About the chart'];
  return ['',''];
 }
 function alarmChange(events,checks,clock,format,rows){
  const names={measuredGust:['Målt vindstød','Observed gust'],forecastGust:['Forventet vindstød','Forecast gust'],departureGust:['Vindstød ved afgang','Departure gust forecast'],measured:['Målt middelvind','Observed mean wind'],forecast:['Forventet middelvind','Forecast mean wind'],departure:['Middelvind ved afgang','Departure mean wind forecast'],visibility:['Sigtbarhed','Visibility'],thunder:['Torden','Thunderstorms'],pressureMeasured:['Målt trykfald','Observed pressure drop'],pressureForecast:['Forventet trykfald','Forecast pressure drop']};
  const states={new:['over grænsen','above limit'],worse:['forværret','worsened'],reconfirmed:['fortsat over grænsen','still above limit'],resolved:['nu inden for grænsen','now within limit'],available:['data igen · inden for grænsen','data restored · within limit'],unavailable:['data mangler · ikke afklaret','data missing · not cleared'],expired:['prognosen er udløbet','forecast expired']};
  const priority=['new','worse','reconfirmed','unavailable','resolved','available','expired'];
  const sorted=[...events].sort((a,b)=>priority.indexOf(a.event)-priority.indexOf(b.event));
  const result=[0,1].map(lang=>sorted.map(event=>{
   const check=checks.find(c=>c.key===event.key),row=rows.get(event.key);
   const name=names[event.key]?.[lang]??(lang?row?.sourceEn:row?.source)??event.key;
   const state=states[event.event]?.[lang]??event.event;
   let value='';
   if(check&&check.status!=='unknown'&&Number.isFinite(check.value)&&check.kind==='wind')value=' '+format(check.value)+' m/s ('+(lang?'limit ':'grænse ')+format(check.limit)+')';
   else if(check&&check.status!=='unknown'&&Number.isFinite(check.value)&&check.kind==='visibility')value=' '+format(check.value)+' m';
   else if(check&&check.status!=='unknown'&&Number.isFinite(check.value)&&check.kind==='pressure')value=' '+format(check.value)+' hPa / 3 '+(lang?'h':'t');
   return name+': '+state+value;
  }).join('\n'));
  return result.map((s,i)=>(i?'At ':'Kl. ')+clock+' · '+s);
 }
 function renderAlarmChange(da,en){
  const node=$('cockpit-alarm-change'),details=$('cockpit-alarm-change-details');
  // Do not display obsolete aggregate-only messages from a previous release.
  if(/^Ændring kl\./.test(da)){da='';en='';}
  const brief=(s,lang)=>{const a=s.split('\n');return a[0]+(a.length>1?' · +'+(a.length-1)+(lang?' more':' flere'):'');};
  node.hidden=!da;setText(node,brief(da,false),brief(en,true));
 $('cockpit-alarm-change-more').hidden=!da.includes('\n');
 node.dataset.alertState=/over grænsen|forværret|ikke afklaret/.test(da.split('\n')[0])?'warning':'neutral';
  setText(details,da||'Ingen ændring registreret.',en||'No change recorded.');
 }
 function prepareHelp(translate){
  // Preserve controls, linked material and existing translations. Add meaningful
  // headings to long prose only, and split when both languages have matching sentences.
  const rules=[[/alarm|advarsel|sikkerhed|nød/i,'Advarsler og sikkerhed','Alerts and safety'],[/backup|sikkerhedskopi|eksport|import|synkron/i,'Lagring og data','Storage and data'],[/beregn|gennemsnit|afstand|forbrug/i,'Beregning','Calculation'],[/kilde|DMI|prognose|måling|vejr/i,'Datagrundlag','Data sources'],[/service|vedligehold|motortimer/i,'Service og vedligeholdelse','Service and maintenance'],[/position|GPS|havn|sted/i,'Position og steder','Location and places'],[/opdater|tidspunkt|tidligere/i,'Tid og opdatering','Timing and updates']];
  function format(scope){
   if(scope.dataset.uxNoHeading==='true')return;
   for(const p of scope.querySelectorAll(':scope > p')){
    if(p.dataset.uxFormatted||p.children.length||p.textContent.trim().length<230||p.previousElementSibling?.matches('h2,h3,h4,h5'))continue;
    p.dataset.uxFormatted='true';
    const da=p.textContent.trim(),en=p.dataset.en||translate(da,null);
    const rule=rules.find(([re])=>re.test(da))||[null,'Sådan fungerer det','How it works'];
    p.before(heading(rule[1],rule[2]));
    if(typeof Intl.Segmenter!=='function'||typeof en!=='string'||en===da)continue;
    const sentences=(s,lang)=>[...new Intl.Segmenter(lang,{granularity:'sentence'}).segment(s)].map(a=>a.segment.trim()).filter(Boolean);
    const a=sentences(da,'da'),b=sentences(en,'en');
    if(a.length!==b.length||a.length<3)continue;
    let group=[],eng=[],parts=[];for(let i=0;i<a.length;i++){group.push(a[i]);eng.push(b[i]);if(group.join(' ').length>=180||i===a.length-1){parts.push(para(group.join(' '),eng.join(' ')));group=[];eng=[];}}
    if(parts.length>1){for(const part of parts)part.dataset.uxFormatted='true';p.replaceWith(...parts);}
   }
  }
  const selector='details.info-box,details.graph-notes,details.metric-explanation';
  for(const detail of document.querySelectorAll(selector))format(detail);
  document.addEventListener('toggle',event=>{if(document.documentElement.lang==='da'&&event.target.matches?.(selector)&&event.target.open)format(event.target);},true);
 }
 // A single nonmodal chart preview for mouse, trackpad and keyboard. It lives
 // outside the plot, never draws a label on top of a data series.
 let activeChartPreview=null;
 function attachChartPreview(anchor,chart,create,{plot=()=>chart}={}){
  if(typeof HTMLElement==='undefined'||typeof HTMLElement.prototype.showPopover!=='function')return;
  let showTimer,hideTimer,preview;
  const hide=()=>{clearTimeout(showTimer);clearTimeout(hideTimer);if(preview){try{preview.hidePopover();}catch{}preview.remove();preview=null;}if(activeChartPreview?.anchor===anchor)activeChartPreview=null;};
  const delayedHide=()=>{clearTimeout(showTimer);clearTimeout(hideTimer);hideTimer=setTimeout(hide,420);};
  const show=()=>{
   if(!anchor.isConnected||!anchor.getClientRects().length||preview?.isConnected)return;
   activeChartPreview?.hide();preview=document.createElement('div');preview.className='historic-wind-hover chart-preview';preview.setAttribute('popover','manual');preview.setAttribute('role','region');
   preview.setAttribute('aria-label',anchor.getAttribute('aria-label')||'Chart details');preview.append(create());chart.append(preview);preview.showPopover();
   const bounds=plot().getBoundingClientRect(),point=anchor.getBoundingClientRect(),r=preview.getBoundingClientRect(),above=bounds.top-8,below=innerHeight-bounds.bottom-8,preferAbove=above>=r.height||above>below;
   const available=Math.max(0,preferAbove?above:below);if(available<75){hide();return;}
   preview.style.left=Math.max(8,Math.min(innerWidth-r.width-8,point.left+(point.width-r.width)/2))+'px';
   preview.style.maxHeight=Math.min(320,available)+'px';const height=preview.getBoundingClientRect().height;
   preview.style.top=(preferAbove?Math.max(8,bounds.top-height-8):bounds.bottom+8)+'px';
   preview.addEventListener('pointerenter',()=>clearTimeout(hideTimer));preview.addEventListener('pointerleave',delayedHide);
   preview.addEventListener('focusin',()=>clearTimeout(hideTimer));preview.addEventListener('focusout',delayedHide);
   preview.addEventListener('click',event=>{if(event.target.closest('button,a'))hide();});
   activeChartPreview={anchor,hide};
  };
  anchor.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||!matchMedia('(any-hover: hover) and (any-pointer: fine)').matches)return;clearTimeout(hideTimer);showTimer=setTimeout(show,180);});
  anchor.addEventListener('pointerleave',delayedHide);anchor.addEventListener('focus',()=>{if(anchor.matches(':focus-visible')){clearTimeout(hideTimer);showTimer=setTimeout(show,180);}});
  anchor.addEventListener('blur',delayedHide);anchor.addEventListener('click',hide);
 }
 if(typeof document!=='undefined'){
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&activeChartPreview){e.stopPropagation();activeChartPreview.hide();}},true);
  document.addEventListener('scroll',e=>{if(activeChartPreview&&!e.target.closest?.('.chart-preview'))activeChartPreview.hide();},true);
  window.addEventListener('resize',()=>activeChartPreview?.hide());
 }
 // Native text highlights colour semantic wind references without changing
 // the text or translation tree. Older browsers retain ordinary readable prose.
 function setupWindTextHighlights(){
  if(typeof document==='undefined'||!globalThis.CSS?.highlights||typeof globalThis.Highlight!=='function')return;
  const roots='[id^=view-],#trip-dialog,#settings-dialog';
  const paragraphSelector='p, .forecast-metric-copy li, .metric-explanation li, .graph-notes li, .info-box li';
  const terms=/(DMI-måling(?:er)?(?: · (?:10-min middelvind(?: \(maks\.\))?|time-middelvind|vindstød(?: \(time-maks\.\))?))?|DMI observation(?:s)?(?: · (?:10-min mean wind(?: \(max\.\))?|hourly mean wind|gust(?: \(hourly max\.\))?))?|DMI-vejrudsigt(?:en|er)?(?: · (?:middelvind|vindstød(?: \(time-maks\.\))?))?|DMI-prognose(?:n|r|værdi)?|DMI forecast(?:s)?(?: · (?:mean wind|gust(?: \(hourly max\.\))?))?|(?:Grace · )?(?:sand vindhastighed|højeste egne vindstød|true wind speed|highest onboard gusts)|10-min(?:utters)? middelvind|time-middelvind|timemiddelvind|middelvind(?:en|smålinger)?|vindstød(?:ene|smålinger)?|mean wind|gusts?)/gi;
  let scheduled=false;
  const highlight=()=>{
   scheduled=false;const groups={measured:new Highlight(),forecast:new Highlight(),own:new Highlight(),mean:new Highlight(),gust:new Highlight()};
   for(const root of document.querySelectorAll(roots)){
    if(root.hidden)continue;
    for(const paragraph of root.querySelectorAll(paragraphSelector)){
     if(paragraph.closest(' .section-banner,.world-wind-help,[data-user-text],.note-body,.trip-route-line,.trip-crew,[contenteditable],textarea,input,button,select,script,style'))continue;
     const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);let node;
     while(node=walker.nextNode()){
      if(node.parentElement.closest('[data-user-text],.note-body,button,select'))continue;
      for(const match of node.nodeValue.matchAll(terms)){
       const term=match[0].toLowerCase(),key=/^dmi[- ](?:måling|observation)/.test(term)?'measured':/^dmi[- ](?:vejrudsigt|prognose|forecast)/.test(term)?'forecast':/^(?:grace|sand vind|true wind|højeste egne|highest onboard)/.test(term)?'own':/vindstød|gust/.test(term)?'gust':'mean';
       const range=document.createRange();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);groups[key].add(range);
      }
     }
    }
   }
   for(const [key,value] of Object.entries(groups))CSS.highlights.set('grace-wind-'+key,value);
  };
  const queue=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(highlight);};
  const observer=new MutationObserver(queue);
  for(const root of document.querySelectorAll(roots))observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  queue();
 }
 // Context links differ from local folds: reveal the destination, focus its
 // heading without activating a field, and bring it below sticky navigation.
 function focusContextTarget(target,{heading=null,scroll=true}={}){
  if(!target||target.closest('[hidden]'))return false;
  for(let parent=target.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
  const focus=heading??target.querySelector('h1,h2,h3,summary')??target;
  if(focus.tabIndex<0)focus.tabIndex=-1;
  focus.focus({preventScroll:true});
  if(scroll)target.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});
  return true;
 }
 root.GraceUX={setStatusText,announceStatus,clearStatusChannel,refreshStatusLanguage,weatherIcons,weatherIcon,weatherIconKind,focusContextTarget,openReadingDialog,historicWindYear,windLimitComparison,windLimitTone,historyAutoPolicy,forecastFreshness,updateForecast,drawLabels,briefWeather,refreshLabel,elapsedLabel,setText,prepareHelp,alarmChange,renderAlarmChange,attachChartPreview,filterRecovery};
 if(typeof document!=='undefined'){setup();setupWindTextHighlights();}
 if(typeof module!=='undefined')module.exports=root.GraceUX;
})(globalThis);
