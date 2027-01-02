'use strict';
// Whole-app layout audit with a completely isolated synthetic logbook.
// No Firebase login, weather data or private logbook is used.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),delay=ms=>new Promise(r=>setTimeout(r,ms));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp'};
const server=http.createServer((req,res)=>{
 let name=new URL(req.url,'http://localhost').pathname;
 if(name==='/')name='/index.html';
 if(name==='/favicon.ico')name='/ikon-192.png';
 const file=path.resolve(root,'.'+name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
 fs.createReadStream(file).pipe(res);
});

const eventually=async (fn,msg,timeout=20000)=>{
 const deadline=Date.now()+timeout;
 let error;
 do{try{const result=await fn();if(result)return result;}catch(e){error=e;}await delay(100);}while(Date.now()<deadline);
 throw new Error(msg+(error?': '+error.message:''));
};
(async()=>{
 const chrome=process.env.CHROME_BIN||execFileSync('sh',['-c','command -v google-chrome || command -v chromium || command -v chromium-browser'],{encoding:'utf8'}).trim();
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'grace-browser-'));
 let child,socket;
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
  child.on('error',()=>{});
  const port=await eventually(()=>{const file=path.join(profile,'DevToolsActivePort');return fs.existsSync(file)&&fs.readFileSync(file,'utf8').split('\n')[0];},'Chrome did not start');
  const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
  let id=0;const pending=new Map(),exceptions=[],localFailures=[];
  socket.addEventListener('message',evt=>{
   const m=JSON.parse(evt.data);
   if(m.id){const p=pending.get(m.id);if(p){clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}}
   if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
   if(m.method==='Network.responseReceived'&&m.params.response.url.startsWith(origin)&&m.params.response.status>=400)localFailures.push(m.params.response.url+' '+m.params.response.status);
  });
  const call=(method,params={})=>new Promise((resolve,reject)=>{
   const n=++id,timer=setTimeout(()=>{pending.delete(n);reject(Error('CDP timeout: '+method));},15000);
   pending.set(n,{resolve,reject,timer});socket.send(JSON.stringify({id:n,method,params}));
  });
  const evaluate=async expression=>{
   const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
   if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
   return r.result.value;
  };
  await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
  await call('Network.setBlockedURLs',{urls:['https://*']});
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  const at=new Date(Date.now()-7200000),depart=new Date(at.getTime()-at.getTimezoneOffset()*60000).toISOString().slice(0,16),pos={lat:55.72,lon:11.76};
  const trip=(id,date,mean,forecast)=>({id,from:'Holbæk Marina',to:'Roskilde Marina',depart:date+'T10:00',arrive:date+'T12:00',createdAt:date+'T08:00:00Z',updatedAt:date+'T10:00:00Z',harbourPosition:pos,crew:'Testperson',distance:12,engineHours:1,underway:2,windHistory:{source:'DMI Climate Data',stationId:'A',stationName:'Teststation',depart:date+'T10:00',arrive:date+'T12:00',points:[{from:date+'T08:00:00Z',to:date+'T09:00:00Z',mean,peak:mean+1,gust:mean+2}]},departureForecast:{model:'dmi_harmonie_arome_europe',port:'Holbæk Marina',requested:pos,capturedAt:Date.parse(date+'T08:00:00Z')-60000,rows:Array.from({length:8},(_,i)=>({at:Date.parse(date+'T08:00:00Z')+i*3600000,wind:forecast,gust:forecast+2,direction:180,temperature:7,pressure:1015,rain:0,weather:1}))}});
  const seed={type:'grace-logbook',version:1,exportedAt:'2026-03-01T10:00:00Z',backupMeta:{lastExportAt:'2026-03-01T10:00:00Z',lastConfirmedAt:'2026-03-01T10:00:00Z',tripChanges:[['audit-a','saved'],['audit-b','saved']],tripFieldChanges:[['audit-a',{complete:true,fields:[['crew','0'.repeat(64)],['windHistory','1'.repeat(64)]]}]],deletedTripLabels:[],otherGroups:[],otherChanges:0,changes:2},crewNames:['Testperson','Langt besætningsnavn til layoutkontrol'],boatSpecs:[{group:'Fiktiv kategori til test',label:'Primærspil',value:'Fiktiv værdi til layoutkontrol',source:'Testkilde'},{group:'Fiktiv kategori til test',label:'Lang feltbetegnelse til kontrol',value:'Testværdi uden private oplysninger'},{group:'Anden testkategori',label:'Testoplysning',value:'Fiktiv værdi'}],standaloneNotes:[{id:'audit-note',date:'2026-03-01',text:'Fiktivt notat til layoutkontrol med et længere navn',type:'maintenance'}],entries:[trip('audit-a','2026-07-12',3.2,5.1),{...trip('audit-b','2026-08-14',7.4,5.5),from:'Havn med et usædvanligt langt stednavn og flere præciserende stedbetegnelser'}, {...trip('audit-active',depart.slice(0,10),4.4,6.1),depart,arrive:'',quickActive:true,windHistory:null,departureForecast:null,harbourPosition:pos,createdAt:at.toISOString(),updatedAt:at.toISOString()}]};
  const init=await call('Page.addScriptToEvaluateOnNewDocument',{source:'localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(JSON.stringify(seed))+');Object.defineProperty(navigator,"geolocation",{configurable:true,value:{getCurrentPosition(ok){ok({timestamp:Date.now(),coords:{latitude:55.72,longitude:11.76}})},watchPosition(ok){ok({timestamp:Date.now(),coords:{latitude:55.72,longitude:11.76}});return 1},clearWatch(){}}});'});
  await call('Page.navigate',{url:origin+'/?whole-app-audit=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !document.querySelector("#app-shell").inert && typeof GraceLog!=="undefined"'),'App ready');
  assert.ok(await evaluate('!document.querySelector("#sailing-nav").hidden && document.querySelectorAll("#trip-rows>tr").length===3'),'Synthetic active voyage and two historical voyages ready');
  assert.ok(await evaluate('[GraceAnnualView,GracePortView,GraceWindCharts].every(module=>typeof module.create==="function")'),'All split view modules loaded in actual app');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:init.identifier});
  await evaluate(`(()=>{const original=window.fetch;window.fetch=async (input,opts)=>{if(String(input).startsWith('https://api.open-meteo.com/v1/forecast?')){const first=Math.floor(Date.now()/3600000)*3600+3600,time=Array.from({length:24},(_,i)=>first+3600*i);return new Response(JSON.stringify({latitude:55.72,longitude:11.76,hourly_units:{wind_speed_10m:'m/s',wind_gusts_10m:'m/s',wind_direction_10m:'°',temperature_2m:'°C',precipitation:'mm',weather_code:'wmo code',pressure_msl:'hPa'},hourly:{time,wind_speed_10m:time.map(()=>6.1),wind_gusts_10m:time.map(()=>8),wind_direction_10m:time.map(()=>180),temperature_2m:time.map(()=>7),precipitation:time.map(()=>0),weather_code:time.map(()=>1),pressure_msl:time.map(()=>1015)}}));}return original(input,opts);};
  GraceDmi.observeCurrentWind=async()=>({speed:5.7,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4,direction:180,gust:{value:8.6,observedAt:new Date(Math.floor(Date.now()/3600000)*3600000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4}});
  GraceDmi.observePressureTendency=async()=>null;GraceDmi.observeWindSeries=async(group,parameter)=>group.slots.map(at=>({...group.station,value:parameter==='wind_speed'?5.7:8.6,observedAt:new Date(at).toISOString(),fetchedAt:new Date().toISOString()}));
  })()`);
  // The actual browser performs all measurements. Only authored controls and
  // non-degenerate rendered regions count; hidden regions do not pass vacuously.
  await evaluate(`window.layoutAudit=(()=> {
    const q=s=>document.querySelector(s),frame=()=>new Promise(r=>requestAnimationFrame(r));
    const visible=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden]')&&(!e.closest('details:not([open])')||e===e.closest('details:not([open])').querySelector(':scope>summary'));
    const rect=e=>e.getBoundingClientRect();
    const effective=e=>{const r=rect(e),b={left:r.left,right:r.right,top:r.top,bottom:r.bottom};for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const st=getComputedStyle(p),pr=rect(p);if(['auto','scroll','hidden','clip'].includes(st.overflowX)){b.left=Math.max(b.left,pr.left);b.right=Math.min(b.right,pr.right);}if(['auto','scroll','hidden','clip'].includes(st.overflowY)){b.top=Math.max(b.top,pr.top);b.bottom=Math.min(b.bottom,pr.bottom);}}return b;};
    const label=e=>e.id||e.tagName+'.'+String(e.className?.baseVal??e.className).trim().replace(/ +/g,'.')+' '+e.textContent.trim().slice(0,32);
    const clipped=(e,r,limit)=>{for(let p=e.parentElement;p&&p!==limit&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p),b=rect(p);if(['auto','scroll','hidden','clip'].includes(s.overflowX)&&b.width>0&&b.left>=-2&&b.right<=innerWidth+2)return true;}return false};
    const rgba=s=>{const v=(s.match(/[\\d.]+/g)||[]).map(Number);return s.startsWith('color(srgb')?v.map((n,i)=>i<3?n*255:n):v;};
    const lum=rgb=>rgb.slice(0,3).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
    const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
    const blend=(layers)=>{let color=[255,255,255];for(const l of layers.reverse()){const a=l[3]??1;color=color.map((v,i)=>v*(1-a)+l[i]*a);}return color;};
    const geometry=(root,checkContrast=false)=>{
      const w=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth,modal=root.tagName==='DIALOG',r=rect(root),f={};
      const fail=(kind,detail)=>(f[kind]??=[]).push(detail);
      if(!visible(root)||r.width<=0||r.height<=0)fail('missing',label(root));
      if(sw>w+2)fail('pageWidth',[sw+' > '+w,...[...root.querySelectorAll('*')].filter(e=>visible(e)&&!e.closest('svg')&&rect(e).right>w+2&&!clipped(e,rect(e),root)).slice(0,12).map(e=>[label(e),Math.round(rect(e).right)])]);
      if(modal&&(r.left<-2||r.right>w+2||r.top<-2||r.bottom>innerHeight+2||root.scrollWidth>root.clientWidth+2))fail('dialogBounds',[r.x,r.y,r.width,r.height,root.scrollWidth,root.clientWidth]);
      const controls=[...root.querySelectorAll('button:not([disabled]),summary,select:not([disabled]),input:not([type=hidden],[type=radio],[type=checkbox],[type=file],[disabled]),textarea:not([disabled]),a.button,label:has(>input[type=radio]),label:has(>input[type=checkbox])')].filter(visible);
      const measured=controls.map(e=>({e,r:rect(e),id:label(e)}));
      for(const {e,r,id} of measured){
        // The dense charts have full-size equivalent selectors (the chart
        // marks are non-pointer targets in touch layouts); require that selector.
        const dense=e.matches('.annual-stat-bars>button,.month-plot-cell,.season-months button,.season-plot button,.annual-forecast-chart-bars>button,.start-wind-bin,.wind-unified-bar,.wind-forecast-line');
        const touch=matchMedia('(pointer:coarse)').matches||innerWidth<=1180;
        if(dense&&touch){
          const scope=e.closest('.annual-stat-chart,#month-chart,#season-graph,#annual-forecast-chart,#annual-speed-content,.start-wind-distribution,.wind-comparison-plot')||e.parentElement.parentElement.parentElement;
          const alternative=[...scope.querySelectorAll('.stage3-period-picker select')].some(s=>visible(s)&&s.options.length>1&&rect(s).width>=43.5&&rect(s).height>=43.5)&&getComputedStyle(e).pointerEvents==='none';
          const directWind=e.closest('#start-wind-history')&&e.matches('button.start-wind-bin')&&r.width>=43.5&&r.height>=43.5&&getComputedStyle(e).pointerEvents!=='none';
          // Monthly and season plots now use real, full-size targets in an
          // independently scrollable plot instead of duplicate selectors.
          const annualScroll=e.closest('.annual-graph-scroll'),scrollRect=annualScroll&&rect(annualScroll);
          const directAnnual=e.matches('.month-plot-cell,.season-months button')&&annualScroll&&
            ['auto','scroll'].includes(getComputedStyle(annualScroll).overflowX)&&scrollRect.left>=-2&&scrollRect.right<=w+2&&
            r.width>=43.5&&r.height>=43.5&&getComputedStyle(e).pointerEvents!=='none';
          if(!alternative&&!directWind&&!directAnnual)fail('chartAlternative',[id,Math.round(r.width),Math.round(r.height)]);
        }else if(!dense&&(r.width<43.5||r.height<43.5))fail('small',[id,Math.round(r.width),Math.round(r.height),label(e.parentElement)]);
        if((r.left< -2||r.right>w+2)&&!clipped(e,r,root))fail('outside',id);
        if(e.matches('button,summary')&&e.scrollWidth>e.clientWidth+2)fail('controlClip',id);
      }
      // Only overlapping independent real controls, not nested labels and
      // their inputs, nor chart geometry itself. Scrollable data stays scoped.
      const sorted=measured.filter(o=>!o.e.closest('svg')).map(o=>({...o,r:effective(o.e)})).filter(o=>o.r.right>o.r.left&&o.r.bottom>o.r.top).sort((a,b)=>a.r.top-b.r.top);
      for(let i=0;i<sorted.length;i++){const a=sorted[i];for(let j=i+1;j<sorted.length&&sorted[j].r.top<a.r.bottom-2;j++){const b=sorted[j];if(a.e.contains(b.e)||b.e.contains(a.e)||a.e.closest('.settings-save-bar,.cockpit-quick-actions')||b.e.closest('.settings-save-bar,.cockpit-quick-actions')||a.e.closest('.log-sort-options,.analysis-trip-options,.cockpit-more-panel')!==b.e.closest('.log-sort-options,.analysis-trip-options,.cockpit-more-panel'))continue;if(Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left)>2&&Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top)>2)fail('overlap',[a.id,b.id]);}}
      for(const e of root.querySelectorAll('canvas,svg:not(svg svg),.analysis-chart,.table-responsive,.wind-masterdata-table,pre')){
        if(!visible(e)||e.closest('svg')&&e.tagName.toLowerCase()!=='svg')continue;const b=rect(e);
        if((b.left<-2||b.right>w+2)&&!clipped(e,b,root)||b.width<=0||b.height<=0)fail('graphic',label(e));
      }
      if(checkContrast){const seen=new Set();for(const e of root.querySelectorAll('*')){
        if(!visible(e)||e.closest('svg,canvas,.section-banner,.about-hero,[disabled],script,style'))continue;
        const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(Boolean).join(' ');if(!own||!/[A-Za-zÆØÅæøå]/.test(own))continue;
        const style=getComputedStyle(e),fg=rgba(style.color);const layers=[];let bg=null;for(let p=e;p;p=p.parentElement){const st=getComputedStyle(p),b=rgba(st.backgroundColor);if(st.backgroundImage!=='none')break;if(b.length>=3&&b[3]!==0){layers.push(b);if(b.length===3||b[3]===1){bg=blend(layers);break;}}}
        if(!bg||fg.length<3||Number(style.opacity)<.65)continue;const value=contrast(fg,bg),limit=parseFloat(style.fontSize)>=24||parseFloat(style.fontSize)>=18.66&&Number(style.fontWeight)>=700?3:4.5;
        if(value<limit-.02){const key=e.tagName+' '+(e.id||e.className||'');if(!seen.has(key)){seen.add(key);fail('contrast',[key,own.slice(0,45),+value.toFixed(2),style.color,bg.slice(0,3),label(e.parentElement)]);}}
      }}
      return {issues:f,controls:controls.length,graphics:[...root.querySelectorAll('canvas,svg')].filter(visible).length};
    };
    const go=v=>q('nav [data-view="'+v+'"]').click();
    const details=root=>{for(const d of root.querySelectorAll('details'))if(!d.hidden&&!d.matches('#analysis-trip,.log-sort-picker,#cockpit-more'))d.open=true};
    return {q,frame,geometry,go,details,visible};
  })()`);
  await evaluate(`layoutAudit.go('data');document.querySelector('#backup-change-details').open=true`);
  await eventually(()=>evaluate(`document.querySelector('#backup-change-list').children.length>0`),'Backup detail is rendered');
  const backupFields=await evaluate(`[...document.querySelectorAll('#backup-change-list .backup-trip-fields')].map(l=>({trip:l.parentElement.textContent,fields:l.textContent}))`);
  assert.ok(backupFields.some(l=>l.trip.includes('12.07.2026')&&l.fields.includes('Besætning')&&l.fields.includes('DMI-målinger · historik'))&&backupFields.some(l=>l.trip.includes('14.08.2026')&&l.fields.includes('felterne blev ikke registreret')),JSON.stringify(backupFields));
  await evaluate(`document.querySelector('#backup-change-details').open=false`);
  await evaluate(`layoutAudit.go('sailing')`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled'),'Weather refresh control ready');
  await evaluate(`document.querySelector('#cockpit-weather-now').click()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelectorAll("#cockpit-wind-chart-svg circle[data-weather-kind=measurement]").length>0'),'Synthetic measured weather is visible');
  // The audit needs the synthetic completed voyages, not the current
  // calendar year (which may have changed since the fixture was written).
  await evaluate(`(()=>{layoutAudit.go('stats');const year=document.querySelector('#stats-year');year.value='2026';year.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  assert.ok(await evaluate(`document.querySelector('#stats-year').value==='2026'&&!!document.querySelector('#annual-wind-history .wind-proposal-rail')`),'Layout fixture year has comparable completed voyages');
  const screens=[[320,740,true],[375,667,true],[390,844,true],[430,932,true],[667,375,true],[844,390,true],[932,430,true],[768,1024,true],[1024,768,true],[820,1180,true],[1180,820,true],[1024,1366,true],[1366,1024,true],[1280,720,false],[1440,900,false],[1920,1080,false]];
  const appPages=['sailing','log','analysis','stats','notes','crew','ports','calendar','boat','trim','safety','data','help'];
  const issues=[],results=[];
  for(const [width,height,mobile] of screens){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   await call('Emulation.setTouchEmulationEnabled',{enabled:mobile,maxTouchPoints:mobile?5:1});
   const checks=await evaluate(`(async()=>{const {q,frame,geometry,go,details}=layoutAudit,results=[];for(const mode of ['normal','contrast','night']){GracePreferences.apply({language:'da',display:mode},{save:false});for(const page of ${JSON.stringify(appPages)}){go(page);await frame();const root=q('#view-'+page);if(page==='analysis'){const option=q('#analysis-trip-options [data-id=audit-a]');if(option)option.click();}details(root);await frame();results.push({page,mode,...geometry(root,${width===390})});}}return results;})()`);
   for(const c of checks){results.push({width,height,...c});if(Object.keys(c.issues).length){issues.push({width,height,...c});console.log('AUDIT '+JSON.stringify({width,height,...c}));}}
   console.log('CHECKED '+width+'x'+height+' '+checks.length+' page states');
  }
  assert.equal(results.length,13*screens.length*3,'All thirteen pages at all screen sizes and three modes');
  console.log('TOTAL '+results.length+' page states; '+issues.length+' with findings');
  // The graph uses different controls according to input device, not merely
  // viewport size. Verify alignment with each actual bin, choice targets,
  // highlighted bars, default maxima and alternate selections in both languages.
  let proposalChecks=0;
  for(const [width,height,mobile] of screens){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   await call('Emulation.setTouchEmulationEnabled',{enabled:mobile,maxTouchPoints:mobile?5:1});
   const checked=await evaluate(`(async()=>{
    const {q,go,frame,visible}=layoutAudit,findings=[];
    for(const language of ['da','en'])for(const display of ['normal','contrast','night']){
     GracePreferences.apply({language,display},{save:false});go('stats');await frame();
     const host=q('#annual-wind-history'),rail=host.querySelector('.wind-proposal-rail'),plot=host.querySelector('.start-wind-plot'),choices=host.querySelector('.wind-proposal-mobile'),scroll=host.querySelector('.wind-proposal-plot-scroll');
     if(!rail||!plot||!choices||!scroll){findings.push({language,display,missing:true});continue;}
     const touch=matchMedia('(pointer:coarse)').matches||innerWidth<=1180,rect=e=>e.getBoundingClientRect(),fail=(message)=>findings.push({language,display,message});
     if(visible(rail)===touch||visible(choices)!==touch)fail('Wrong controls for screen or input device');
     if(document.documentElement.scrollWidth>document.documentElement.clientWidth+2)fail('Page overflow');
     for(const kind of ['measured','forecast']){
      const buttons=[...rail.querySelectorAll('.wind-proposal-check.'+kind)],bars=buttons.map(b=>plot.children[0]&&[...plot.querySelectorAll('.start-wind-bin-group')][[...rail.children].indexOf(b.parentElement)].children[kind==='measured'?0:1]);
      const picker=choices.querySelector('.wind-choice-'+kind+' select'),marked=()=>buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
      if(!buttons.length||!picker||marked()!==buttons.length-1||Number(picker.value)!==marked())fail('Default choice is not highest: '+kind);
      if(!touch)for(let i=0;i<buttons.length;i++){
       const c=rect(buttons[i]),b=rect(bars[i]);if(c.width<43.5||c.height<43.5||Math.abs(c.left-b.left)>1||Math.abs(c.width-b.width)>1||c.top<b.bottom)fail('Misaligned or undersized check target: '+kind+' '+i);
      }
      if(touch){
       const r=rect(picker),outside=picker.closest('.wind-proposal-plot-scroll');
       if(r.width<43.5||r.height<43.5||r.left<0||r.right>innerWidth+1||outside)fail('Mobile selector outside screen or inside scroll: '+kind);
      }
      const choose=i=>{if(touch){picker.value=String(i);picker.dispatchEvent(new Event('change',{bubbles:true}));}else buttons[i].click();};
      const last=buttons.length-1;
      if(last>=0){choose(0);if(marked()!==0||Number(picker.value)!==0||!bars[0].hasAttribute('data-proposed-limit')||bars.filter(b=>b.hasAttribute('data-proposed-limit')).length!==1)fail('Alternative selection failed: '+kind);choose(last);}
     }
     if(rect(scroll).right>innerWidth+1)fail('Plot scroll container outside viewport');
     const picker=host.querySelector('.stage8-wind-picker select');if(touch&&(!visible(picker)||rect(picker).right>innerWidth+1))fail('Voyage details picker must stay visible');
    }
    return findings;
   })()`);
   assert.deepEqual(checked,[],'Wind proposal controls '+width+'x'+height);
   proposalChecks+=6;
  }
  console.log('PASS '+proposalChecks+' wind proposal checks (all screen sizes, languages and display modes)');

  // Open the actual rendered dialogs with test fixtures. No save or external
  // service operation is performed. Specialized fullscreen dialogs are included.
  await evaluate(`window.auditDialogs=(()=>{
    const {q,go,frame}=layoutAudit,click=s=>q(s).click();
    let menuOriginal;
    return [
      ['annual-range-dialog',()=>{go('stats');click('#annual-range-expand')},()=>click('#annual-range-close')],
      ['standalone-note-panel',()=>{go('notes');click('#standalone-note-add')},()=>q('#standalone-note-panel').close()],
      ['roster-editor',()=>{go('crew');click('#roster-add')},()=>q('#roster-editor').close()],
      ['port-map-dialog',()=>{go('ports');click('#port-map-expand')},()=>click('#port-map-close')],
      ['spec-edit',()=>{go('boat');click('[data-tech-section=specs]');click('#spec-new')},()=>click('#spec-close')],
      ['spec-actions-dialog',()=>{go('boat');click('[data-tech-section=specs]');q('#spec-list .spec-section').open=true;click('#spec-list .spec-actions .spec-menu-trigger')},()=>click('#spec-actions-close')],
      ['gpx-dialog',()=>{go('log');const f=new DataTransfer();f.items.add(new File(['<gpx><trk><trkseg><trkpt lat="55.7" lon="11.7"/><trkpt lat="55.71" lon="11.71"/></trkseg></trk></gpx>'],'test.gpx',{type:'application/gpx+xml'}));q('#gpx-file').files=f.files;q('#gpx-file').dispatchEvent(new Event('change',{bubbles:true}));},()=>click('#gpx-cancel')],
      ['cockpit-wind-alarm-dialog',async()=>{go('sailing');for(let n=0;n<40&&q('#cockpit-alarm-clear').disabled;n++)await new Promise(r=>setTimeout(r,50));click('#cockpit-alarm-clear');},()=>click('#cockpit-wind-alarm-dismiss')],
      ['trip-dialog',()=>{go('sailing');click('#cockpit-finish')},()=>click('#close-form')],
      ['start-wind-trips-dialog',()=>{go('stats');click('#view-stats button.start-wind-bin')},()=>click('#start-wind-trips-done')],
      ['detail-dialog',()=>{go('log');click('#trip-rows [data-action=view][data-id=audit-a]')},()=>click('#finish-detail')],
      ['wind-station-map-dialog',()=>{go('log');click('#trip-rows [data-action=edit][data-id=audit-a]');click('#history-station-map')},()=>{click('#station-map-cancel');click('#close-form')}],
      ['quick-wind-dialog',()=>{go('sailing');click('#cockpit-wind-add')},()=>click('#quick-wind-cancel')],
      ['cockpit-entry-dialog',()=>{go('sailing');click('#cockpit-point-add')},()=>q('#cockpit-entry-dialog').close()],
      ['refuel-dialog',()=>{go('log');click('#refuel-add')},()=>q('#refuel-dialog').close()],
      ['update-completed',()=>{go('help');q('#update-completed').showModal()},()=>q('#update-completed').close()],
      ['settings-unsaved-dialog',()=>{go('help');q('#stage7-menu').open=true;const e=q('#sidebar-preview-seconds');menuOriginal=e.value;e.value=e.value==='7.5'?'6.5':'7.5';e.dispatchEvent(new Event('input',{bubbles:true}));go('log')},()=>{click('#settings-stay');const e=q('#sidebar-preview-seconds');e.value=menuOriginal;e.dispatchEvent(new Event('input',{bubbles:true}));}]
    ];
  })()`);
  const dialogs=[],dialogIssues=[];
  for(const [width,height,mobile] of screens){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   await call('Emulation.setTouchEmulationEnabled',{enabled:mobile,maxTouchPoints:mobile?5:1});
   // Group evaluations to stay below the browser protocol deadline.
   for(let i=0;i<17;i+=4){
    const checked=await evaluate(`(async()=>{const {q,frame,geometry,details}=layoutAudit,results=[];for(const [id,open,close] of auditDialogs.slice(${i},${i+4})){
      GracePreferences.apply({language:'da',display:'normal'},{save:false});await open();await frame();
      const root=q('#'+id);for(let n=0;n<40&&!root.open;n++)await new Promise(r=>setTimeout(r,50));if(!root.open)throw Error('Dialog did not open: '+id);
      // A chart inside a real scrollable modal must remain within that modal.
      // Keep initially folded form sections folded; expand them in the separate
      // complete voyage-form check below, avoiding simultaneously open menus.
      for(const mode of ['normal','contrast','night']){
        GracePreferences.apply({language:'da',display:mode},{save:false});await frame();
        const c=geometry(root,${width===390});if(root.matches('.app-dialog')){
          const shell=root.querySelector(':scope>.app-dialog-form')||root,head=shell.querySelector(':scope>.modal-head'),body=shell.querySelector(':scope>.modal-body'),foot=shell.querySelector(':scope>.modal-foot');
          const h=head?.getBoundingClientRect(),b=body?.getBoundingClientRect(),f=foot?.getBoundingClientRect();
          if(!h||!b||!f||h.bottom>b.top+2||b.bottom>f.top+2||b.height<=0)(c.issues.modalRows??=[]).push(id);
        }
        results.push({id,mode,...c});
      }
      await close();await frame();if(root.open)throw Error('Dialog did not close: '+id);
     }return results;})()`);
    for(const c of checked){dialogs.push({width,height,...c});if(Object.keys(c.issues).length){dialogIssues.push({width,height,...c});console.log('DIALOG '+JSON.stringify({width,height,...c}));}}
   }
   console.log('CHECKED '+width+'x'+height+' 51 dialog states');
  }
  assert.equal(dialogs.length,17*screens.length*3,'Seventeen dialogs at all screen sizes and three modes');
  console.log('TOTAL '+dialogs.length+' dialog states; '+dialogIssues.length+' with findings');
  // The actual content width, not the overall viewport, must determine
  // whether four cockpit actions fit. Exercise wider font metrics as well.
  for(const [width,height] of [[768,1024],[844,390]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
   await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
   const actionFits=await evaluate(`(async()=>{const {q,frame,geometry,go}=layoutAudit;go('sailing');await frame();const root=q('.cockpit-secondary-actions'),buttons=[...root.querySelectorAll('button')];buttons.forEach(b=>{b.style.fontFamily='Arial, sans-serif';b.style.fontSize='16px';});await frame();const issues=geometry(root).issues;buttons.forEach(b=>{b.style.removeProperty('font-family');b.style.removeProperty('font-size')});return issues;})()`);
   assert.deepEqual(actionFits,{},'All cockpit actions fit wider text at '+width+'px');
  }
  // Real keyboard events, not synthetic DOM clicks; make sure focus stays
  // inside the modal and returns to a usable control on close.
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await call('Emulation.setTouchEmulationEnabled',{enabled:false});
  const key=async (name,code,vk,mods=0)=>{await call('Input.dispatchKeyEvent',{type:'keyDown',key:name,code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk,modifiers:mods,...(name==='Enter'?{text:'\r',unmodifiedText:'\r'}:{})});await call('Input.dispatchKeyEvent',{type:'keyUp',key:name,code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk,modifiers:mods});};
  await evaluate(`(async()=>{layoutAudit.go('notes');await layoutAudit.frame();await layoutAudit.frame();document.querySelector('#standalone-note-add').focus()})()`);
  await key('Enter','Enter',13);
  await eventually(()=>evaluate(`document.querySelector('#standalone-note-panel').open`),'Keyboard opens note editor');
  const focusPath=[];
  for(let n=0;n<12&&new Set(focusPath.map(f=>f.id)).size<4;n++){await key('Tab','Tab',9);focusPath.push(await evaluate(`({id:document.activeElement.id,inDialog:document.querySelector('#standalone-note-panel').contains(document.activeElement)})`));}
  assert.ok(focusPath.every(f=>f.inDialog)&&new Set(focusPath.map(f=>f.id)).size>=4,'Tab visits distinct note fields within the modal: '+JSON.stringify(focusPath));
  await key('Escape','Escape',27);
  await eventually(()=>evaluate(`!document.querySelector('#standalone-note-panel').open`),'Escape closes note editor');
  await evaluate(`(async()=>{layoutAudit.go('ports');await layoutAudit.frame();await layoutAudit.frame();document.querySelector('#port-map-expand').focus()})()`);
  await key('Enter','Enter',13);
  await eventually(()=>evaluate(`document.querySelector('#port-map-dialog').open`),'Keyboard opens full-screen map');
  await key('Escape','Escape',27);
  await eventually(()=>evaluate(`!document.querySelector('#port-map-dialog').open && document.activeElement.id==='port-map-expand'`),'Escape closes map and restores focus');

  // Inspect the real priority actions at thumb height and use an actual
  // touch event on the first action, not an element.click().
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  await evaluate(`layoutAudit.go('sailing')`);await eventually(()=>evaluate('!document.querySelector("#app-shell").inert && !document.querySelector("#cockpit-weather-now").disabled'),'Automatic weather update and local transaction complete');const cockpit=await evaluate(`(async()=>{await layoutAudit.frame();scrollTo(0,0);await layoutAudit.frame();return ['cockpit-wind-add','cockpit-point-add'].map(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,hit=document.elementFromPoint(x,y);return {id,x,y,w:r.width,h:r.height,hit:e===hit||e.contains(hit),inside:y>=0&&y<innerHeight,coveredBy:hit?.id||hit?.className||hit?.tagName,visibility:getComputedStyle(e).visibility,saving:document.getElementById("app-shell").inert,openDialogs:[...document.querySelectorAll("dialog[open]")].map(d=>d.id)};});})()`);
  assert.ok(cockpit.every(r=>r.hit&&r.inside&&r.w>=44&&r.h>=44),'Priority cockpit controls visible and not covered: '+JSON.stringify(cockpit));
  const touch=[{x:cockpit[0].x,y:cockpit[0].y}];
  await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touch});await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await eventually(()=>evaluate(`document.querySelector('#quick-wind-dialog').open`),'Actual mobile touch opens own observation');
  await evaluate(`document.querySelector('#quick-wind-cancel').click()`);

  // The dense historical bin picker, the replacement weather graph and the
  // retained form bar picker must provide their real details, not merely appear.
  await evaluate(`layoutAudit.go('stats')`);
  assert.ok(await evaluate(`(()=>{const sel=document.querySelector('#view-stats .start-wind-distribution .stage8-wind-picker select');if(!sel||sel.options.length<2)return false;sel.value='0';sel.dispatchEvent(new Event('change',{bubbles:true}));return document.querySelector('#start-wind-trips-dialog').open&&document.querySelector('#start-wind-trips-list button[data-trip-id]')!==null})()`),'Wind bin selector opens the real voyage list');
  await evaluate(`document.querySelector('#start-wind-trips-done').click();layoutAudit.go('analysis');document.querySelector('#analysis-trip-options [data-id=audit-a]').click()`);
  assert.ok(await evaluate(`(()=>{const root=document.querySelector('#view-analysis'),canvas=root.querySelector('.analysis-chart canvas');if(root.querySelector('.wind-comparison-plot')||!canvas)return false;canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));const selected=!!canvas.windSelection&&root.querySelector('.analysis-hour-values').textContent.includes('m/s');canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return selected&&!canvas.windSelection;})()`),'Weather analysis uses the replacement graph, with keyboard selection, without the redundant bar chart');
  await evaluate(`document.querySelector('#analysis-edit').click()`);
  await eventually(()=>evaluate(`document.querySelector('#trip-dialog').open && document.querySelector('#wind-comparison .stage8-wind-picker select')`),'Original wind bar picker is retained when editing weather');
  assert.ok(await evaluate(`(()=>{const sel=document.querySelector('#wind-comparison .wind-comparison-plot .stage8-wind-picker select');if(!sel||sel.options.length<2)return false;sel.value='0';sel.dispatchEvent(new Event('change',{bubbles:true}));const p=sel.closest('.wind-comparison-plot');return p.querySelector('.wind-unified-bar[aria-pressed=true]')!==null&&p.querySelector('.wind-unified-selected').textContent.includes('m/s')})()`),'Wind value selector selects the original bar and displays the same detail');
  await evaluate(`document.querySelector('#close-form').click()`);

  // English navigation and main headings of all thirteen views, using the
  // same synthetic logbook. No untranslated Danish headings are accepted.
  const english=await evaluate(`(async()=>{GracePreferences.apply({language:'en',display:'normal'},{save:false});const {q,go,frame}=layoutAudit,seen=[];for(const name of ${JSON.stringify(appPages)}){go(name);await frame();seen.push([name,q('nav [data-view="'+name+'"] .nav-label').textContent.trim(),q('#view-'+name+' h1').textContent.trim()]);}return seen;})()`);
  const englishNav=['Voyage underway','Logbook','Weather analysis','Annual summary','Notes','Crew','Ports and places','Sailing calendar','Grace · boat systems','Sail trim guide','Emergency communications','Backups','About the app'];
  assert.deepEqual(english.map(x=>x[1]),englishNav,'All thirteen navigation labels have English names');
  assert.deepEqual(english.map(x=>x[2]),['Voyage underway','Logbook','Weather analysis','Annual summary','Notes','Crew','Ports and places','World sailing calendar','Grace · maintenance and engineering','Sail trim guide · Grace','Emergency communications','Backups','About Grace Companion'],'English headings');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});layoutAudit.go('log')`);
  const stored=await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries.map(e=>({id:e.id,from:e.from,to:e.to,depart:e.depart,arrive:e.arrive,quickActive:e.quickActive})))()`);
  assert.equal(stored.length,3,'No test interaction may add or remove a voyage');
  for(const trip of seed.entries){const t=stored.find(x=>x.id===trip.id);assert.ok(t&&t.depart===trip.depart&&t.arrive===trip.arrive&&t.from===trip.from&&t.to===trip.to&&!!t.quickActive===!!trip.quickActive,'Original voyage unchanged: '+trip.id);}
  console.log('PASS actual keyboard and touch, modal focus, dense chart alternatives, all English navigation and original voyages');
  // Offline app navigation must be usable across the same device matrix.
  // The actual service worker supplies the page and assets with networking disabled.
  await eventually(()=>evaluate('!!navigator.serviceWorker.controller'),'Service worker ready for offline matrix',30000);
  const assetCount=JSON.parse(fs.readFileSync(path.join(root,'sw.js'),'utf8').match(/const assets = (\[[^\n]+\])/)[1].replace(/'/g,'"')).length;
  assert.equal(await evaluate('(async()=>{const key=(await caches.keys()).find(k=>k.startsWith("grace-logbog:"));return (await (await caches.open(key)).keys()).length})()'),assetCount,'Complete worker cache before offline matrix');
  await call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  let offlineViews=0;
  for(const [width,height,mobile] of screens){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   await call('Emulation.setTouchEmulationEnabled',{enabled:mobile,maxTouchPoints:mobile?5:1});
   const query='?offline-audit='+width+'x'+height;
   await call('Page.navigate',{url:origin+'/'+query});
   await eventually(()=>evaluate('document.readyState==="complete" && location.search==='+JSON.stringify(query)+' && !navigator.onLine && !!navigator.serviceWorker.controller && typeof GraceLog!=="undefined" && !document.querySelector("#app-shell")?.inert && document.querySelectorAll("#trip-rows>tr").length===3'),'Offline reload at '+width+'x'+height,20000);
   const failures=await evaluate(`(async()=>{const failures=[];for(const mode of ['normal','contrast','night']){GracePreferences.apply({language:'da',display:mode},{save:false});for(const page of ['log','stats','ports','boat']){document.querySelector('nav [data-view="'+page+'"]').click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const section=document.querySelector('#view-'+page);if(section.hidden||!section.querySelector('h1')?.getClientRects().length||document.documentElement.scrollWidth>document.documentElement.clientWidth+2)failures.push({page,mode,width:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth});}}return failures;})()`);
   assert.deepEqual(failures,[],'Offline navigation at '+width+'x'+height);
   offlineViews+=12;
   const after=await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries.map(e=>({id:e.id,from:e.from,to:e.to,depart:e.depart,arrive:e.arrive,quickActive:e.quickActive})))()`);
   assert.deepEqual(after,stored,'Original voyages preserved after offline navigation '+width+'x'+height);
  }
  assert.equal(offlineViews,screens.length*4*3);
  console.log('PASS '+screens.length+' offline reloads, '+offlineViews+' offline page states and original synthetic voyages preserved');
  assert.equal(issues.length,0,'Whole-app page layout findings');assert.equal(dialogIssues.length,0,'Whole-app dialog layout findings');
  assert.deepEqual(exceptions,[],'Uncaught browser errors');assert.deepEqual(localFailures,[],'Missing local assets');
 }finally{
  socket?.close();child?.kill();server.close();await delay(250);
  try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
 }
})().catch(err=>{console.error(err);process.exitCode=1;});

