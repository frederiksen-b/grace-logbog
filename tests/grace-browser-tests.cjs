'use strict';
// Real browser smoke test on a completely empty, temporary profile.
// No Firebase login, weather data or private logbook is used.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),delay=ms=>new Promise(r=>setTimeout(r,ms));
const version=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<span id="app-version">([^<]+)<\/span>/)[1];
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp'};
// At the end of the run the isolated local server presents a synthetic next release.
let testUpdateVersion=null;
const server=http.createServer((req,res)=>{
 let name=new URL(req.url,'http://localhost').pathname;
 if(name==='/')name='/index.html';
 if(name==='/favicon.ico')name='/ikon-192.png';
 const file=path.resolve(root,'.'+name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
 if(testUpdateVersion&&['/index.html','/sw.js','/release.json'].includes(name)){
  let raw=fs.readFileSync(file,'utf8');
  if(name==='/sw.js')raw=raw.replace(/const cacheName = cachePrefix \+ '[^']+';/,"const cacheName = cachePrefix + 'test-update-fixture';");
  else raw=raw.replaceAll(version,testUpdateVersion);
  return res.end(raw);
 }
 fs.createReadStream(file).pipe(res);
});
const drillServer=http.createServer(server.listeners("request")[0]),sleepServer=http.createServer(server.listeners("request")[0]),stationServer=http.createServer(server.listeners("request")[0]),meterServer=http.createServer(server.listeners("request")[0]),copyServer=http.createServer(server.listeners("request")[0]);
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
  // Evidence from the empty synthetic browser only. Never capture private user data.
  const visualEvidence=async(name,selector)=>{
   const dir=process.env.GRACE_VISUAL_EVIDENCE_DIR;if(!dir)return;
   const box=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e||!e.getClientRects().length)return null;e.scrollIntoView({block:'center',inline:'nearest'});const r=e.getBoundingClientRect();return {x:Math.max(0,r.left+scrollX),y:Math.max(0,r.top+scrollY),width:r.width,height:r.height,scale:1};})()`);
   assert.ok(box&&box.width>0&&box.height>0,'Visual evidence target: '+name);
   const screenshot=await call('Page.captureScreenshot',{format:'png',clip:box,captureBeyondViewport:true,fromSurface:true});
   fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,name+'.png'),Buffer.from(screenshot.data,'base64'));
  };
  const visualViewport=async(name,selector)=>{
   const dir=process.env.GRACE_VISUAL_EVIDENCE_DIR;if(!dir)return;
   await evaluate(`(async()=>{const e=document.querySelector(${JSON.stringify(selector)});if(!e||!e.getClientRects().length)throw Error('Missing evidence target: '+${JSON.stringify(selector)});e.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));})()`);
   const screenshot=await call('Page.captureScreenshot',{format:'png',fromSurface:true});
   fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,name+'.png'),Buffer.from(screenshot.data,'base64'));
  };
  // All visual evidence comes from this isolated fictional browser profile.
  const sourceAuditViewport=async name=>{
   const dir=process.env.GRACE_VISUAL_EVIDENCE_DIR;if(!dir)return;
   const screenshot=await call('Page.captureScreenshot',{format:'png',fromSurface:true});
   fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,name+'.png'),Buffer.from(screenshot.data,'base64'));
  };
  await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
  await call('Network.setBlockedURLs',{urls:['https://*']});
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  const migrationSeed='{"type":"grace-logbook","version":1,"exportedAt":"2026-01-01T10:00:00Z","entries":[],"crewNames":["Migrationstest"]}';
  const seedScript=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?browser-smoke=1")localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(migrationSeed)+')'});
  await call('Page.navigate',{url:origin+'/?browser-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !!document.querySelector("#view-log:not([hidden])") && typeof GraceLog!=="undefined" && !document.querySelector("#app-shell").inert'),'App did not initialize');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:seedScript.identifier});
  assert.equal((await evaluate('GracePrimary.create(indexedDB).read()')).raw,migrationSeed,'Exact legacy migration');
  assert.equal(await evaluate('localStorage.getItem("Grace.Companion.Logbog.v1")'),migrationSeed);
  assert.match(await evaluate('document.querySelector("#storage-mode-status").textContent'),/IndexedDB/);
  console.log('PASS initial legacy-to-primary migration preserving original bytes');
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  const banner=()=>evaluate('(()=>{const b=document.querySelector("main>section:not([hidden]) .section-banner"),r=b?.getBoundingClientRect();return r&&{left:r.left,right:r.right,width:r.width,viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth}})()');
  const checkBanner=async name=>{
   const b=await banner();assert.ok(b&&b.width>0,name+' banner missing');
   assert.ok(b.left>=-1&&b.right<=b.viewport+1,name+' banner outside viewport: '+JSON.stringify(b));
  };
  await eventually(()=>evaluate('document.querySelector("#view-log .section-photo").complete && document.querySelector("#view-log .section-photo").naturalWidth>0'),'Log photo not loaded');
  await checkBanner('Logbook at 390px');
  // A connected live region receives the message only once, without focus movement.
  const statusResult=await evaluate(`(async()=>{const q=s=>document.querySelector(s),field=q('#search'),live=q('#app-toast-live'),old=GracePreferences.get();field.focus();const before=document.activeElement,changes=[];const observer=new MutationObserver(r=>changes.push(...r));observer.observe(live,{childList:true,characterData:true,subtree:true});GraceUX.announceStatus('toast','Fiktiv status','Synthetic status');GraceUX.announceStatus('toast','Fiktiv status','Synthetic status');await Promise.resolve();const one=changes.length===1&&live.textContent==='Fiktiv status'&&document.activeElement===before;observer.disconnect();GracePreferences.apply({...old,language:'en'},{save:false});const english=live.textContent==='Synthetic status';GracePreferences.apply(old,{save:false});const danish=live.textContent==='Fiktiv status';return {one,english,danish,connected:live.isConnected&&!live.closest('[hidden],[inert]'),focus:document.activeElement===before,atomic:live.getAttribute('aria-atomic')==='true'};})()`);
  assert.ok(Object.values(statusResult).every(Boolean),JSON.stringify(statusResult));
  const liveObject=(await call('Runtime.evaluate',{expression:"document.querySelector('#app-toast-live')"})).result.objectId;
  const ax=await call('Accessibility.getPartialAXTree',{objectId:liveObject,fetchRelatives:false});
  assert.ok(ax.nodes.some(n=>!n.ignored&&n.role?.value==='status'&&n.properties?.some(p=>p.name==='live'&&p.value?.value==='polite')),'Chromium exposes a polite status region in its accessibility tree');
  await evaluate(`GraceUX.clearStatusChannel('toast');document.querySelector('#search').blur()`);
  assert.ok(await evaluate(`document.querySelector('#latest-fuel-live').getAttribute('role')==='status'&&!document.querySelector('#latest-fuel-live').hidden&&!document.querySelector('#cockpit-status').hasAttribute('role')`),'Tank status and single mirrored storage warning');

  assert.ok(await evaluate(`(()=>{const d=document.querySelector('#backup-scope-details'),t=d.querySelector('table');return !d.open&&d.previousElementSibling.classList.contains('stage6-status-grid')&&t.tBodies[0].rows.length===10&&[...t.tBodies[0].rows].every(r=>r.cells.length===5&&r.cells[0].scope==='row')})()`),'Compact comparison starts closed under backup status cards');
  // The phone's primary navigation has no hidden horizontally scrolling items.
  await evaluate(`(()=>{const shell=document.querySelector('#app-shell');if(shell.classList.contains('is-sidebar-collapsed'))document.querySelector('#sidebar-toggle').click();})()`);
  const phoneNav=await evaluate(`(()=>{const nav=document.querySelector('#app-navigation'),bar=document.querySelector('.mobile-navigation-bar'),visible=e=>!e.hidden&&e.id!=='sidebar-toggle'&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0;return {nav:[nav.scrollWidth,nav.clientWidth],bar:[bar.scrollWidth,bar.clientWidth],buttons:[...bar.querySelectorAll('button')].filter(visible).map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height];})};})()`);
  assert.ok(phoneNav.nav[0]<=phoneNav.nav[1]+1&&phoneNav.bar[0]<=phoneNav.bar[1]+1&&phoneNav.buttons.length>=3&&phoneNav.buttons.every(([w,h])=>w>=44&&h>=44),'Phone navigation fits viewport with touch targets');
  await evaluate(`(()=>{const q=s=>document.querySelector(s);if(q('#sidebar-toggle').getAttribute('aria-expanded')==='true')q('#sidebar-toggle').click();window.scrollTo(0,0);window.dispatchEvent(new WheelEvent('wheel',{deltaY:-60}));})()`);
  assert.ok(await evaluate(`document.querySelector('#sidebar-toggle').getAttribute('aria-expanded')==='true'&&getComputedStyle(document.querySelector('#sidebar-toggle')).clipPath!=='none'`),'Phone pull at page top opens menu without a fixed visible Menu button');
  await evaluate(`document.querySelector('#sidebar-toggle').click()`);
  // P48: all navigation items fit at normal laptop heights, even with active voyage.
  for(const [width,height] of [[1366,768],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:false,deviceScaleFactor:1});
   const fit=await evaluate(`(()=>{const q=s=>document.querySelector(s),aside=q('.shell>aside'),shell=q('#app-shell'),toggle=q('#sidebar-toggle'),active=q('#sailing-nav'),was=active.hidden;if(shell.classList.contains('is-sidebar-collapsed'))toggle.click();active.hidden=false;const r=aside.getBoundingClientRect(),nav=q('#app-navigation'),last=nav.lastElementChild.getBoundingClientRect(),result={height:aside.clientHeight,scroll:aside.scrollHeight,last:last.bottom,bottom:r.bottom,allVisible:[...nav.children].filter(e=>!e.hidden).every(e=>e.getBoundingClientRect().height>=44)};active.hidden=was;return result;})()`);
   assert.ok(fit.scroll<=fit.height+1&&fit.last<=fit.bottom+1&&fit.allVisible,'P48 desktop navigation: '+JSON.stringify(fit));
   if(process.env.GRACE_VISUAL_EVIDENCE_DIR){await evaluate(`window.auditSailingHidden=document.querySelector('#sailing-nav').hidden;document.querySelector('#sailing-nav').hidden=false`);await sourceAuditViewport('p48-navigation-'+width);await evaluate(`document.querySelector('#sailing-nav').hidden=window.auditSailingHidden;delete window.auditSailingHidden`);}
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  assert.equal(await evaluate(`document.querySelector('[data-mobile-view=forecast]').textContent.trim()`),'Vejrudsigt');
  // Test local disclosure anchoring in a real scrollable dialog with room
  // on both sides, then repeat for an ordinary button-controlled section.
  for(const [width,height] of [[390,844],[844,390]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
   const anchorResult=await evaluate(`(async()=>{
   const dialog=document.createElement('dialog');dialog.className='app-dialog';
   const body=document.createElement('div');body.className='modal-body';body.style.height='360px';body.style.maxHeight='360px';
   const spacer=()=>{const el=document.createElement('div');el.style.height='900px';return el};
   const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Test fold';details.append(summary,spacer());
   const button=document.createElement('button');button.className='trip-fold-heading';button.type='button';button.textContent='Test custom fold';button.setAttribute('aria-expanded','false');
   const content=spacer();content.hidden=true;button.addEventListener('click',()=>{content.hidden=!content.hidden;button.setAttribute('aria-expanded',String(!content.hidden))});
   body.append(spacer(),details,button,content,spacer());dialog.append(body);document.body.append(dialog);dialog.showModal();
   const frame=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   // In a short landscape viewport the real app scrolls the complete dialog,
   // not its body. Exercise that actual scroll container and verify movement.
   const scroller=/^(auto|scroll|overlay)$/.test(getComputedStyle(body).overflowY)?body:dialog;
   async function position(heading){scroller.scrollTop+=heading.getBoundingClientRect().top-scroller.getBoundingClientRect().top-80;await frame();const r=heading.getBoundingClientRect(),s=scroller.getBoundingClientRect();return scroller.scrollTop>0&&r.top>=s.top&&r.bottom<=s.bottom;}
   async function toggle(heading){const visible=await position(heading);const top=heading.getBoundingClientRect().top;heading.click();await frame();return visible&&Math.abs(heading.getBoundingClientRect().top-top)<=2;}
   try{const results=[await toggle(summary),await toggle(summary),await toggle(button),await toggle(button),!details.open&&content.hidden];const visible=await position(summary);summary.focus({preventScroll:true});summary.click();scroller.dispatchEvent(new WheelEvent('wheel',{deltaY:100,bubbles:true}));const before=scroller.scrollTop;scroller.scrollTop+=100;const user=scroller.scrollTop;await frame();return [...results,visible,user>before,details.open,document.activeElement===summary,Math.abs(scroller.scrollTop-user)<=2]}finally{dialog.close();dialog.remove()}
  })()`);
   assert.ok(anchorResult.every(Boolean),'Dialog fold and user-scroll interruption '+width+'×'+height+': '+JSON.stringify(anchorResult));
  }
  for(const [width,height] of [[390,844],[844,390]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:1});
   const result=await evaluate(`(async()=>{const host=document.createElement('section'),spacer=()=>{const n=document.createElement('div');n.style.height='1200px';return n},details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Synthetic disclosure';details.append(summary,spacer());host.append(spacer(),details,spacer());document.querySelector('#view-log').append(host);const scroller=document.scrollingElement,frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));try{scroller.scrollTop+=summary.getBoundingClientRect().top-190;await frame();const a=summary.getBoundingClientRect().top;summary.click();await frame();const open=Math.abs(summary.getBoundingClientRect().top-a)<=2;summary.click();await frame();const close=Math.abs(summary.getBoundingClientRect().top-a)<=2;summary.click();document.dispatchEvent(new WheelEvent('wheel',{deltaY:120,bubbles:true}));scroller.scrollTop+=120;const user=scroller.scrollTop;await frame();return [open,close,Math.abs(scroller.scrollTop-user)<=2,details.open];}finally{host.remove();scroller.scrollTop=0;}})()`);
   assert.ok(result.every(Boolean),'Disclosure and user-scroll interruption '+width+'×'+height+': '+JSON.stringify(result));
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  console.log('PASS disclosure anchoring in dialog and ordinary page, portrait/landscape, and interruption by user scroll');
  console.log('PASS UX-003 dialog and page tested independently in both orientations, with focus and user-scroll interruption');
  // Standalone forecast opens the same controls without opening a trip form.
  await evaluate(`document.querySelector('[data-mobile-view=forecast]').click()`);
  await eventually(()=>evaluate(`document.querySelector('#weather-preview-dialog').open&&!document.querySelector('#trip-dialog').open&&!!document.querySelector('#weather-preview-content #departure-forecast')&&!!document.querySelector('#weather-preview-content #start-wind-alert')`),'Standalone forecast opens independently');
  const weatherPreview=await evaluate(`(()=>{const q=id=>document.getElementById(id),select=q('weather-preview-port'),dialog=q('weather-preview-dialog'),before=select.value;select.selectedIndex=(select.selectedIndex+1)%select.options.length;select.dispatchEvent(new Event('change'));return {options:select.options.length>1,changed:before!==select.value,location:q('forecast-port').textContent.length>0,fit:dialog.getBoundingClientRect().right<=document.documentElement.clientWidth+1}})()`);
  assert.ok(Object.values(weatherPreview).every(Boolean),JSON.stringify(weatherPreview));
  assert.ok(await evaluate(`(()=>{const chart=document.querySelector('#preview-wind-chart'),alert=document.querySelector('#start-wind-alert');return !chart.hidden&&chart.previousElementSibling===alert&&alert.querySelector('.start-weather-manual')&&chart.querySelector('svg')&&!document.querySelector('.start-wind-overview');})()`),'Preview chart immediately after manual checks; duplicate summary absent');
  await evaluate(`document.querySelector('#weather-preview-dialog .modal-foot button').click()`);
  await eventually(()=>evaluate(`!document.querySelector('#weather-preview-dialog').open&&!!document.querySelector('#trip-dialog #departure-forecast')&&!document.querySelector('#trip-dialog').open`),'Forecast returns controls to trip form without starting a trip');
  // The secondary share action always sends only the canonical public URL.
  // Native share and clipboard are mocked: no system share sheet or external recipient is used.
  await evaluate(`document.querySelector('nav [data-view=help]').click()`);
  await eventually(()=>evaluate(`!document.querySelector('#view-help').hidden&&!!document.querySelector('#view-help #app-share')&&!document.querySelector('#app-navigation #app-share')`),'Share action is under About the app');
  const shareResult=await evaluate(`(async()=>{
   const q=id=>document.getElementById(id),button=q('app-share'),dialog=q('app-share-dialog'),link=q('app-share-link'),status=q('app-share-status'),copy=q('app-share-copy');
   const keys=['share','canShare','clipboard'],saved=Object.fromEntries(keys.map(k=>[k,Object.getOwnPropertyDescriptor(navigator,k)]));
   const set=(k,value)=>Object.defineProperty(navigator,k,{value,configurable:true});
   const settle=()=>new Promise(resolve=>setTimeout(resolve,0));
   const rectangle=button.getBoundingClientRect(),data={width:rectangle.width,height:rectangle.height};
   try{
    set('canShare',()=>true);set('share',value=>{data.payload=value;return Promise.resolve()});
    button.click();await settle();data.nativeClosed=!dialog.open;
    set('share',()=>Promise.reject(new DOMException('Cancelled','AbortError')));
    button.click();await settle();data.cancelClosed=!dialog.open;
    set('share',()=>Promise.reject(new DOMException('Not allowed','NotAllowedError')));
    button.focus();button.click();await settle();data.failureFallback=dialog.open;dialog.close();await settle();
    set('share',()=>{throw new Error('Unsupported payload should not be shared')});set('canShare',()=>false);
    button.click();await settle();data.unsupportedFallback=dialog.open;dialog.close();await settle();
    set('share',undefined);set('canShare',undefined);
    button.click();await settle();data.fallback=dialog.open;data.link=link.value;data.readonly=link.readOnly;
    data.dialogFit=dialog.getBoundingClientRect().right<=document.documentElement.clientWidth+1;
    set('clipboard',{writeText:value=>{data.copied=value;return Promise.resolve()}});
    copy.click();await settle();data.copyFeedback=!status.hidden&&status.textContent.includes('kopieret');
    set('clipboard',{writeText:()=>Promise.reject(new DOMException('Not allowed','NotAllowedError'))});
    copy.click();await settle();data.manual=!status.hidden&&document.activeElement===link&&link.selectionStart===0&&link.selectionEnd===link.value.length;
    dialog.querySelector('form button').click();await settle();data.closed=!dialog.open;
    data.navUnchanged=!q('view-help').hidden;
    return data;
   }finally{
    if(dialog.open)dialog.close();
    for(const k of keys){if(saved[k])Object.defineProperty(navigator,k,saved[k]);else delete navigator[k];}
   }
  })()`);
  const appShareUrl='https://frederiksen-b.github.io/grace-logbog/';
  assert.deepEqual(shareResult.payload,{title:'Grace Companion',url:appShareUrl});
  assert.equal(shareResult.link,appShareUrl);assert.equal(shareResult.copied,appShareUrl);
  for(const key of ['nativeClosed','cancelClosed','failureFallback','unsupportedFallback','fallback','readonly','dialogFit','copyFeedback','manual','closed','navUnchanged'])assert.ok(shareResult[key],'Share app '+key);
  assert.ok(shareResult.width>=44&&shareResult.height>=44,'Share app has a phone touch target');
  console.log('PASS app sharing uses only the public link, cancellation and clipboard fallback');
  await evaluate(`document.querySelector('nav [data-view=log]').click()`);
  // Exercise the real navigation events at the mobile width.
  for(const name of ['analysis','stats','ports','trim','boat','safety','data','log']){
   await evaluate('document.querySelector("nav [data-view='+name+']").click()');
   await eventually(()=>evaluate('!document.querySelector("#view-'+name+'").hidden'),name+' view did not open');
   await checkBanner(name+' at 390px');
  }
  // Internal emergency guide jumps must still focus the correct section,
  // but must not leave a stale URL fragment when returning to other views.
  await evaluate(`document.querySelector('nav [data-view=safety]').click();document.querySelector('.safety-choices a[href="#safety-mayday"]').click()`);
  assert.equal(await evaluate('location.hash'),'');
  assert.equal(await evaluate('document.activeElement.id'),'safety-mayday');
  await evaluate(`history.replaceState(history.state,'','#safety-panpan');document.querySelector('nav [data-view=log]').click()`);
  assert.equal(await evaluate('location.hash'),'');
  console.log('PASS emergency guide internal scroll without stale URL fragment');
  // Render the actual conflict comparison with synthetic data (no Firebase reads/writes).
  // Use the same historical import URL as the unchanged sync consumer. Exercise
  // the plan -> original renderer -> enhanced renderer path and original buttons.
  await evaluate(`(async()=>{document.querySelector('nav [data-view=data]').click();
    const {planFull}=await import('/grace-register-sync.mjs?v=20261228-100');
    const root=document.querySelector('#trip-sync-conflicts'),a={id:'port',name:'Holbæk Marina',lat:55.7,deleted:false};
    const local=[a],remote=[{...a,lat:55.71},{id:'test',name:'Test <img src=x>',deleted:false}];
    const plan=await planFull({before:{trips:[],deletions:new Map(),registers:{portChanges:local}},
     cloud:new Map(),documents:new Map(),remoteRegisters:new Map([['portChanges',{value:remote,time:'fake'}]]),
     tripBaseline:new Map(),registerBaseline:new Map([['portChanges','old']]),uid:'fake',choices:new Map(),tripSignature:async()=>null,planTrip:()=>null});
    if(plan.conflicts.length!==2)throw Error('Missing individual fixture conflicts');
    window.graceTestConflictChoice=null;
    const sections=[];
    for(const c of plan.conflicts){
     const section=document.createElement('details'),title=document.createElement('summary');title.textContent='Vælg version · Havne og steder';section.append(title);section.open=true;
     for(const [side,value] of [['local',c.local],['remote',c.remote]]){
      const row=document.createElement('div'),detail=document.createElement('details'),raw=document.createElement('pre'),button=document.createElement('button');raw.textContent=JSON.stringify(value);detail.append(raw);button.textContent=side;button.addEventListener('click',()=>{window.graceTestConflictChoice=[c.id,side]});row.append(detail,button);section.append(row);
     }
     sections.push(section);
    }
    root.replaceChildren(...sections);
  })()`);
  await eventually(()=>evaluate('document.querySelectorAll("#trip-sync-conflicts .sync-conflict-record").length===2'),'Conflict display integration did not enhance original renderer');
  await evaluate('document.querySelectorAll("#trip-sync-conflicts .sync-conflict-record").forEach(d=>d.open=true)');
  await eventually(()=>evaluate('document.querySelectorAll("#trip-sync-conflicts .sync-conflict-field").length>=2'),'Conflict field details not rendered');
  assert.match(await evaluate('document.querySelector("#trip-sync-conflicts").textContent'),/Kun online/);
  assert.match(await evaluate('document.querySelector("#trip-sync-conflicts").textContent'),/Test <img src=x>/);
  assert.equal(await evaluate('document.querySelectorAll("#trip-sync-conflicts pre,#trip-sync-conflicts img").length'),0);
  assert.match(await evaluate('document.querySelector("#trip-sync-conflicts").textContent'),/55,71/);
  const conflictFits=()=>evaluate('(()=>{const root=document.querySelector("#trip-sync-conflicts"),r=root.getBoundingClientRect();return r.width>0&&root.scrollWidth<=root.clientWidth+1&&[...root.querySelectorAll("button")].every(e=>e.getBoundingClientRect().right<=r.right+1&&e.getBoundingClientRect().height>=44)})()');
  assert.ok(await conflictFits(),'Conflict comparison overflows at 390px');
  await call('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await eventually(conflictFits,'Conflict comparison overflows or has undersized buttons on desktop');
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  await eventually(conflictFits,'Conflict comparison overflows or has undersized buttons at 320px');
  await evaluate('document.querySelector("#trip-sync-conflicts .sync-conflict-choices button:last-child").click()');
  assert.deepEqual(await evaluate('window.graceTestConflictChoice'),['register:portChanges:record:port','remote']);
  await evaluate(`(async()=>{const {planFull}=await import('/grace-register-sync.mjs?v=20261228-100');
    const root=document.querySelector('#trip-sync-conflicts'),record={id:'note-test',date:'2026-12-25',type:'maintenance',text:'TETS'};
    const plan=await planFull({before:{trips:[],deletions:new Map(),registers:{}},cloud:new Map(),documents:new Map(),remoteRegisters:new Map([['standaloneNotes',{value:[record],time:'fake'}]]),tripBaseline:new Map(),registerBaseline:new Map([['standaloneNotes','old']]),uid:'fake',choices:new Map(),tripSignature:async()=>null,planTrip:()=>null});
    const c=plan.conflicts[0],section=document.createElement('details'),title=document.createElement('summary');title.textContent='Vælg version · Notater';section.append(title);section.open=true;
    for(const [side,value] of [['local',c.local],['remote',c.remote]]){const row=document.createElement('div'),detail=document.createElement('details'),raw=document.createElement('pre'),button=document.createElement('button');raw.textContent=JSON.stringify(value);detail.append(raw);button.textContent=side;button.addEventListener('click',()=>{window.graceTestConflictChoice=[c.id,side]});row.append(detail,button);section.append(row);}root.replaceChildren(section);
  })()`);
  await eventually(()=>evaluate('!!document.querySelector("#trip-sync-conflicts .sync-conflict-delete-note")'),'Per-note deletion missing');
  assert.equal(await evaluate('document.querySelector(".sync-conflict-delete-note").textContent'),'Slet registrering fra alle enheder');
  assert.ok(await conflictFits(),'Delete control overflows at 320px');
  await evaluate('document.querySelector(".sync-conflict-delete-note").click()');
  assert.deepEqual(await evaluate('window.graceTestConflictChoice'),['register:standaloneNotes:note:note-test','local']);
  await evaluate('document.querySelector("#trip-sync-conflicts").replaceChildren();delete window.graceTestConflictChoice;document.querySelector("nav [data-view=log]").click()');
  console.log('PASS real Chromium: readable conflicts at 320px, 390px and desktop; safe text rendering and explicit choice');
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  await checkBanner('Logbook at 320px');
  const appSource=fs.readFileSync(path.join(root,'grace-app.js'),'utf8'),gaugeSource=appSource.slice(appSource.indexOf('function renderSpeedGauge('),appSource.indexOf('function tripAverageSpeed('));
  const instrument=await evaluate(`(()=>{const el=(tag,cls='',text)=>{const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;},fmt=(n,max=1)=>Number.isFinite(n)?n.toLocaleString('da-DK',{maximumFractionDigits:max}):'–';${gaugeSource}const host=document.createElement('div');host.className='speed-gauge';host.style.width='min(240px,100%)';document.body.append(host);renderSpeedGauge(host,2.54,6.3,6.6);const dial=host.querySelector('svg'),labels=[...dial.querySelectorAll('.speed-dial-label')].map(e=>e.textContent),pointers=[...dial.querySelectorAll('[data-speed-value]')].map(e=>Number(e.dataset.speedValue)),rect=dial.getBoundingClientRect(),fit=rect.width<=host.clientWidth,value=dial.querySelector('.speed-dial-value').textContent,colors=[...dial.querySelectorAll('[data-speed-value]')].map(e=>getComputedStyle(e).stroke);renderSpeedGauge(host,null,14.2,17);const range=[...host.querySelectorAll('.speed-dial-label')].at(-1).textContent,missing=host.querySelectorAll('[data-speed-value]').length;host.remove();return {labels,pointers,fit,value,range,missing,colors};})()`);
  assert.deepEqual(instrument.labels,['0','2','4','6','8','10']);
  assert.deepEqual(instrument.pointers,[6.6,6.3,2.54]);assert.ok(instrument.fit);assert.equal(instrument.value,'2,54');assert.equal(instrument.range,'20');assert.equal(instrument.missing,2);assert.deepEqual(instrument.colors,['rgb(48, 75, 180)','rgb(168, 92, 0)','rgb(8, 112, 128)']);
  console.log('PASS graduated speedometer with three original readings, automatic scale and no invented missing value');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await checkBanner('Logbook at 1440px');
  const aligned=await evaluate(`(()=>{const host=document.createElement('div');host.className='analysis-wind-metrics';host.style.width='1200px';for(const count of [4,5]){const group=document.createElement('div'),grid=document.createElement('div');group.className='analysis-wind-metric-group';grid.className='analysis-kpis';for(let i=0;i<count;i++){const card=document.createElement('div');card.className='analysis-kpi';card.textContent='Card';grid.append(card);}group.append(grid);host.append(group);}document.body.append(host);const rows=[...host.querySelectorAll('.analysis-kpis')].map(grid=>[...grid.children].map(c=>{const r=c.getBoundingClientRect();return {left:r.left,width:r.width};}));host.remove();return rows;})()`);
  for(let i=1;i<=2;i++){assert.ok(Math.abs(aligned[0].at(-i).left-aligned[1].at(-i).left)<1);assert.ok(Math.abs(aligned[0].at(-i).width-aligned[1].at(-i).width)<1);assert.ok(aligned[0].at(-i).width>aligned[0][0].width);}
  console.log('PASS broader equal-width wind comparison cards aligned across rows');
  // The actual browser must preserve select values and local records when changing UI language.
  await evaluate('document.querySelector("nav [data-view=help]").click()');
  await eventually(()=>evaluate('document.querySelector("#update-latest").textContent==="'+version+'"'),'Latest release metadata missing');
  assert.equal(await evaluate('document.querySelector("#update-release-date").textContent'),JSON.parse(fs.readFileSync(path.join(root,'release.json'),'utf8')).released.split('-').reverse().join('.'));
  assert.equal(await evaluate('document.querySelector(".backup-matrix th:last-child").textContent'),'Firebase');
  assert.ok(await evaluate(`(()=>{const a=document.querySelector('#settings-wind-alert-forecast').getBoundingClientRect(),b=document.querySelector('#settings-wind-alert-measured').getBoundingClientRect();return a.width>0&&b.width>0&&Math.abs(a.top-b.top)<1;})()`),'Wind limit inputs should align even when their labels wrap');
  assert.equal(await evaluate('document.querySelector("#settings-visibility-alert").value'),'2000');
  assert.equal(await evaluate('document.querySelector("#backup-storage-warning").hidden'),false,'Legacy logbook with unconfirmed changes should show the warning');
  if(version!=='3.9.1'){assert.equal(await evaluate('document.querySelector(".backup-matrix thead th:nth-child(2)").textContent'),'Lokalt lager');
  assert.ok(await evaluate('[...document.querySelectorAll(".backup-matrix tbody tr")].every(r=>r.cells.length===5)'));}
  assert.ok(await evaluate('document.querySelector(".architecture-map").querySelectorAll(".arch-node").length>=8'));
  assert.equal(await evaluate('document.querySelector("#app-shell").classList.contains("is-sidebar-collapsed")'),true);
  await evaluate('document.querySelector("#app-shell>aside").click()');
  assert.equal(await evaluate('document.querySelector("#app-shell").classList.contains("is-sidebar-collapsed")'),false);
  await evaluate(`document.querySelector('#app-shell>aside').dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',bubbles:true}))`);
  assert.equal(await evaluate('document.querySelector("#app-shell").classList.contains("is-sidebar-collapsed")'),false,'Sidebar activity should leave the menu open');
  await evaluate(`document.querySelector('#view-help h1').dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',bubbles:true}))`);
  await eventually(()=>evaluate('document.querySelector("#app-shell").classList.contains("is-sidebar-collapsed")'),'Mouse activity in the main content must collapse the menu');
  await evaluate('document.querySelector("#sidebar-toggle").click()');
  assert.equal(await evaluate('document.querySelector("#app-shell").classList.contains("is-sidebar-collapsed")'),false);
  await evaluate('document.querySelector("#view-help h1").click()');
  await eventually(()=>evaluate('document.querySelector("#app-shell").classList.contains("is-sidebar-collapsed")'),'Click in the main content must collapse the menu');
  console.log('PASS main-content activity automatically collapses sidebar without closing it during menu activity');
  const modeBefore=await evaluate('document.querySelector("#import-mode").value');
  await evaluate('(()=>{const e=document.querySelector("#app-language");document.querySelector("#stage7-display").open=true;e.value="en";e.dispatchEvent(new Event("change",{bubbles:true}));})()');
  assert.equal(await evaluate('document.documentElement.lang'),'da','Language change stays pending until saved');
  assert.equal(await evaluate('document.querySelector("#settings-save-all").disabled'),false);
  await evaluate('document.querySelector("#settings-save-all").click()');
  await eventually(()=>evaluate('document.documentElement.lang==="en" && document.querySelector("#view-help h1").textContent==="About Grace Companion"'),'English language not applied');
  await eventually(()=>evaluate('document.querySelector("#storage-mode-status").textContent.startsWith("Primary storage: IndexedDB")'),'English primary-storage status missing');
  assert.match(await evaluate('document.querySelector("#backup-count").textContent'),/recorded voyages/);
  assert.equal(await evaluate('document.querySelector("#import-mode").value'),modeBefore);
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  await evaluate('(()=>{const e=document.querySelector("#app-display");e.value="night";e.dispatchEvent(new Event("change",{bubbles:true}));document.querySelector("#settings-save-all").click();})()');
  assert.equal(await evaluate('document.documentElement.dataset.display'),'night');
  const gpx=await evaluate(`GraceGpx.parse('<gpx xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg><trkpt lat="55.7" lon="11.7"><time>2026-07-12T08:00:00Z</time></trkpt><trkpt lat="55.71" lon="11.71"><time>2026-07-12T08:10:00Z</time></trkpt></trkseg></trk></gpx>')`);
  assert.equal(gpx.count,2);assert.ok(gpx.distance>0);
  await evaluate('(()=>{document.querySelector("#app-language").value="da";const e=document.querySelector("#app-display");e.value="normal";e.dispatchEvent(new Event("change",{bubbles:true}));document.querySelector("#settings-save-all").click();})()');
  await eventually(()=>evaluate('document.documentElement.lang==="da" && document.querySelector("#view-help h1").textContent==="Om Grace Companion"'),'Danish language not restored');
  assert.match(await evaluate('document.querySelector("#storage-mode-status").textContent'),/Primært lager: IndexedDB/);
  await evaluate('document.querySelector("nav [data-view=log]").click()');
  console.log('PASS language switching, unchanged import mode, night display and real GPX parsing');
  assert.equal(await evaluate('document.querySelector("#view-log #gpx-import")'),null);
  await evaluate('document.querySelector("nav [data-view=data]").click()');
  assert.ok(await evaluate('document.querySelector("#view-data #gpx-import").getClientRects().length>0'));
  await evaluate(`(()=>{const input=document.querySelector('#gpx-file'),dt=new DataTransfer();dt.items.add(new File(['<gpx xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg><trkpt lat="55.7" lon="11.7"><time>2026-07-12T08:00:00Z</time></trkpt><trkpt lat="55.71" lon="11.71"><time>2026-07-12T08:10:00Z</time></trkpt></trkseg></trk></gpx>'],'test.gpx',{type:'application/gpx+xml'}));input.files=dt.files;input.dispatchEvent(new Event('change'));})()`);
  await eventually(()=>evaluate('document.querySelector("#gpx-dialog").open && !document.querySelector("#gpx-apply").disabled'),'GPX preview from backups');
  await evaluate('document.querySelector("#gpx-apply").click()');
  assert.ok(await evaluate('!document.querySelector("#view-log").hidden && document.querySelector("#trip-dialog").open && Number(document.querySelector("#distance").value)>0 && document.querySelector("#from").value===""'));
  await evaluate(`(()=>{const before=window.confirm;try{window.confirm=()=>true;document.querySelector('#cancel-form').click();}finally{window.confirm=before;}})()`);
  await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open'),'GPX review closes without saving');
  console.log('PASS GPX import moved to backups, preview and manual voyage review in logbook');
  // Quality audit on synthetic records only. No private data or remote APIs.
  const qualitySeed={type:'grace-logbook',version:1,exportedAt:'2026-03-01T10:00:00Z',backupMeta:{lastExportAt:'2026-03-01T10:00:00Z',lastConfirmedAt:'2026-03-01T10:00:00Z',tripChanges:[],deletedTripLabels:[],otherGroups:[],otherChanges:0,changes:0},crewNames:['Testperson','Vind'],entries:Array.from({length:48},(_,i)=>{const d=new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10);return {id:'quality-'+i,from:i===47?'Havn med et usædvanligt langt stednavn og flere præciserende stedbetegnelser':'Holbæk Marina',to:'Roskilde Marina',depart:d+'T10:00',arrive:d+'T12:00',underway:2,engineHours:i===0?0:1,distance:12,crew:'Testperson',notes:'Vind',...(i===46?{windHistory:{source:'DMI Climate Data',stationId:'A',stationName:'Teststation',depart:d+'T10:00',arrive:d+'T12:00',points:[{from:new Date(d+'T10:00:00+01:00').toISOString(),to:new Date(d+'T11:00:00+01:00').toISOString(),mean:5,peak:7,gust:9}]}}:{}),createdAt:d+'T12:00:00Z',updatedAt:d+'T12:00:00Z'};})};
  // localhost is a different origin from 127.0.0.1, so this fixture cannot affect the ordinary test profile.
  const auditSeed=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?quality-smoke=1")localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(JSON.stringify(qualitySeed))+')'});
  await call('Page.navigate',{url:'http://localhost:'+server.address().port+'/?quality-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?quality-smoke=1" && !document.querySelector("#app-shell").inert && document.querySelectorAll("#trip-rows>tr").length===48'),'Quality fixture failed to initialize');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:auditSeed.identifier});
  assert.equal(await evaluate('document.querySelector("#log-stats .stat-km").textContent'),'≈ 1.067 km','Convert the unrounded distance sum to kilometres');
  assert.equal(await evaluate('document.querySelector("#log-stats .stat-engine-share").textContent'),'49 % af samlet sejltid · Beregnet for alle 48 sejladser');
  assert.equal(await evaluate("document.querySelector('#stats-year').value"),'2026','Default year follows latest actual data year');
  await evaluate(`(()=>{document.querySelector('nav [data-view=stats]').click();const y=document.querySelector('#stats-year');y.value='2026';y.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  assert.equal(await evaluate('document.querySelector("#year-stats .stat-km").textContent'),'≈ 1.067 km','Annual distance card must also show kilometres');
  assert.equal(await evaluate('document.querySelector("#year-stats .stat-engine-share").textContent'),'49 % af samlet sejltid · Beregnet for alle 48 sejladser');
  // Different description heights must never move monthly bar baselines.
  const assertAnnualChartAlignment=async()=>{
   const geometry=await evaluate(`[...document.querySelectorAll('#year-stats .annual-stat-chart')].map(chart=>({card:chart.closest('.stat').getBoundingClientRect().top,plot:chart.querySelector('.annual-stat-bar-plot').getBoundingClientRect().bottom}))`);
   assert.equal(geometry.length,4);
   for(const a of geometry)for(const b of geometry)if(Math.abs(a.card-b.card)<1)assert.ok(Math.abs(a.plot-b.plot)<1,'Monthly chart baselines must align within each card row: '+JSON.stringify(geometry));
  };
  await assertAnnualChartAlignment();
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),c=q('#month-chart'),m=c.querySelector('[data-activity-month="0"]'),reset=c.querySelector('.annual-month-reset');m.click();const selected=m.getAttribute('aria-pressed')==='true'&&!reset.hidden;reset.click();return selected&&reset.hidden&&m.getAttribute('aria-pressed')==='false'&&!c.querySelector('select')&&getComputedStyle(m).pointerEvents==='auto'&&m.getBoundingClientRect().width>=44;})()`),'Direct monthly graph selection and reset with touch-sized cells');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),m=q('#season-months button[data-month="0"]'),reset=q('#season-reset');m.click();const selected=m.getAttribute('aria-pressed')==='true'&&!reset.hidden;m.click();return selected&&reset.hidden&&m.getAttribute('aria-pressed')==='false'&&!q('#season-graph select')&&getComputedStyle(m).pointerEvents==='auto'&&m.getBoundingClientRect().width>=44;})()`),'Direct season graph selection and second-press reset');

  await evaluate(`document.querySelector('#year-stats .stat-engine-share').textContent='49 % af sejltiden · Beregnet for de 47 af 48 sejladser med motortid';document.querySelector('#year-stats details summary').click()`);
  await assertAnnualChartAlignment();
  await evaluate(`document.querySelector('#year-stats details summary').click()`);
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await assertAnnualChartAlignment();
  await visualEvidence('p60-season-mobile','#season-comparison');
  await visualEvidence('p61-data-year-mobile','.stats-year-control');
  await visualEvidence('p64-month-mobile','#month-chart');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`document.querySelector('#season-months button[data-month="0"]').click()`);
   await visualEvidence('p60-season-mobile-selected','#season-comparison');
   await evaluate(`document.querySelector('#season-months button[data-month="0"]').click()`);
   await evaluate(`document.querySelector('#month-chart [data-activity-month="0"]').click()`);
   await visualEvidence('p64-month-mobile-selected','#month-chart');
   await evaluate(`document.querySelector('#month-chart .annual-month-reset').click()`);
  }

  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS annual monthly chart baselines aligned with unequal text, expanded details, and mobile wrapping');
  // The actual log rows are reused as cards and resolve to the original voyage.
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate(`document.querySelector('nav [data-view=log]').click()`);
  await eventually(()=>evaluate(`document.querySelectorAll('#trip-rows>tr').length===48&&!document.querySelector('#view-log').hidden`),'The 48 logbook cards are ready');
  const cards=await evaluate(`(()=>{
    const rows=[...document.querySelectorAll('#trip-rows>tr')],first=rows[0],root=document.querySelector('#tablewrap'),rect=root.getBoundingClientRect();
    const fit=rows.every(r=>{const b=r.getBoundingClientRect();return b.left>=rect.left-1&&b.right<=rect.right+1&&r.scrollWidth<=r.clientWidth+1;});
    const menu=first.querySelector('.log-card-menu'),trigger=menu.querySelector('summary');trigger.click();const primary=menu.querySelector('[data-action=view]'),b=primary.getBoundingClientRect(),labels=[...first.querySelectorAll('.log-card-label')].map(e=>e.textContent);
    primary.click();const detail=document.querySelector('#detail-dialog').open&&document.querySelector('#detail-body').firstElementChild.classList.contains('detail-wind-section');document.querySelector('#finish-detail').click();
    return {count:rows.length,card:getComputedStyle(first).display,fit,hit:b.width>=43&&b.height>=43,detail,labels,time:first.querySelector('.log-cell-underway').textContent,scroll:root.scrollHeight<=root.clientHeight+1};
  })()`);
  assert.equal(cards.count,48);assert.equal(cards.card,'grid');assert.ok(cards.fit&&cards.hit&&cards.detail&&cards.scroll,JSON.stringify(cards));assert.ok(cards.labels.includes('Tid undervejs'));assert.match(cards.time,/2 t/);
  await eventually(()=>evaluate(`!document.querySelector('#detail-dialog').open&&!document.querySelector('#view-log').hidden`),'Logbook detail must close before filtering');
  await evaluate(`document.querySelector('#trip-rows .log-map-image').scrollIntoView({block:'center'})`);
  await eventually(()=>evaluate(`document.querySelector('#trip-rows .log-map-image')?.naturalWidth>0`),'Offline place map draws when visible');
  const logPreview=await evaluate(`(()=>{
    const map=document.querySelector('#trip-rows .log-map-image'),r=map.closest('tr'),menu=r.querySelector('.log-card-menu'),summary=menu.querySelector('summary'),analysis=menu.querySelector('[data-action=analysis]'),edit=menu.querySelector('[data-action=edit]');
    const shown=n=>n.getClientRects().length>0,closed=!menu.open&&!shown(analysis)&&!shown(edit);
    summary.click();const opened=menu.open&&shown(analysis)&&shown(edit),hit=summary.getBoundingClientRect();
    summary.focus();summary.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    return {map:map.alt.includes('Ikke et GPS-spor'),places:Number(map.dataset.placeCount)>0,card:shown(r.querySelector('.log-compact-route'))&&shown(r.querySelector('.log-cell-wind-peak'))&&!shown(r.querySelector('.log-cell-engine'))&&!shown(r.querySelector('.log-cell-weather')),menuAtDate:menu.parentElement.matches('.log-cell-date')&&!shown(r.querySelector('.log-table-actions')),noFooter:!shown(r.querySelector('.log-no-primary-actions')),closed,opened,escape:!menu.open&&document.activeElement===summary,hit:hit.height>=43&&hit.width>=43};
  })()`);
  assert.ok(Object.values(logPreview).every(Boolean),JSON.stringify(logPreview));
  const kpiFont=await evaluate(`(()=>{const nodes=[...document.querySelectorAll('#log-stats .description,#log-stats .stat-average-speed span')];return [...new Set(nodes.map(n=>{const s=getComputedStyle(n);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight].join('|');}))];})()`);
  assert.equal(kpiFont.length,1,'P20 secondary KPI typography is identical: '+kpiFont.join('; '));
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await visualViewport('p20-kpi-type-mobile','#log-stats');
   await visualEvidence('p65-mobile-primary-navigation','.mobile-navigation-bar');
   await visualViewport('p59-log-card-map-mobile','#trip-rows>tr');
   await evaluate(`document.querySelector('#trip-rows .log-card-menu summary').click()`);
   await visualViewport('p22-log-card-detail-menu-mobile','#trip-rows .log-card-menu');
   await evaluate(`document.querySelector('#trip-rows .log-card-menu summary').click()`);
  }
  const cardWindStates=await evaluate(`(()=>{const get=id=>{const w=document.querySelector('[data-trip-id='+id+'] .log-cell-wind-peak');return {value:w.querySelector('.log-card-wind-value').textContent,missing:w.querySelector('.log-card-wind-missing')?.textContent??null,sources:[...w.querySelectorAll('.log-card-wind-source')].map(n=>n.textContent)};};return {missing:get('quality-47'),measured:get('quality-46')};})()`);
  assert.deepEqual(cardWindStates,{missing:{value:'–',missing:'Ingen måling',sources:['DMI · 10 min']},measured:{value:'7,0 m/s',missing:null,sources:['DMI · 10 min','1/2 timer']}});
  assert.ok(await evaluate(`(()=>{const c=document.querySelector('[data-trip-id=quality-47] .log-compact-route');return c.querySelector('.log-route-title').textContent==='Formiddagstur · destination Roskilde Marina'&&c.textContent.includes('Rundtur fra Havn med et usædvanligt langt stednavn');})()`),'Derived title and actual recorded route are both accessible');
  for(const width of [320,390,768]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:true});
   assert.ok(await evaluate(`(()=>{const row=document.querySelector('#trip-rows>tr'),menu=row.querySelector('.log-card-menu'),b=menu.querySelector('summary').getBoundingClientRect(),date=row.querySelector('.log-compact-date').getBoundingClientRect();menu.open=true;const panel=menu.querySelector('.secondary-actions-panel').getBoundingClientRect();menu.open=false;return b.width>=44&&b.height>=44&&b.right<=row.getBoundingClientRect().right&&Math.abs(b.top-date.top)<45&&panel.left>=0&&panel.right<=document.documentElement.clientWidth;})()`),'Compact voyage menu fits '+width+'px');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});

  assert.ok(await evaluate(`(()=>{const row=document.querySelector('[data-trip-id=quality-47]'),actions=selector=>[...row.querySelectorAll(selector+' [data-action]')].map(b=>b.dataset.action);const mobile=actions('.log-card-menu'),desktop=actions('.log-table-actions');return JSON.stringify(mobile)===JSON.stringify(desktop)&&mobile.includes('view')&&mobile.includes('edit')&&mobile.includes('analysis')&&new Set(mobile).size===mobile.length;})()`),'Both logbook layouts offer exactly the same named voyage actions');
  for(const [width,id] of [[390,'quality-47'],[1440,'quality-46']]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<600});
   await evaluate(`(()=>{const row=document.querySelector('[data-trip-id=${id}]'),menu=row.querySelector('.log-card-menu'),button=width=>width<600?menu.querySelector('[data-action=analysis]'):row.querySelector('.log-table-actions [data-action=analysis]');const visibleMenu=${width}<600?menu:row.querySelector('.log-table-actions details.secondary-actions');visibleMenu.querySelector('summary').click();button(${width}).click();})()`);
   await eventually(()=>evaluate(`(()=>{const h=document.querySelector('#analysis-comparison h2'),r=h.getBoundingClientRect(),inset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;return document.querySelector('#analysis-trip-options [aria-current=true]')?.dataset.id==='${id}'&&document.activeElement===h&&r.top>=inset-2&&r.bottom<=innerHeight;})()`),'Context link lands at selected voyage weather analysis on '+width+'px');
   assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),menu=q('#analysis-actions'),trigger=menu.querySelector('summary'),before=trigger.getBoundingClientRect();trigger.click();const after=trigger.getBoundingClientRect(),panel=menu.querySelector('.secondary-actions-panel').getBoundingClientRect(),update=q('#weather-update').getBoundingClientRect(),picker=q('#analysis-trip-current').getBoundingClientRect(),buttons=[q('#analysis-edit'),q('#analysis-edit-trip')];const ok=Math.abs(before.left-after.left)<1&&Math.abs(before.top-after.top)<1&&panel.left>=0&&panel.right<=document.documentElement.clientWidth+1&&panel.top>=picker.bottom-1&&update.top>=panel.bottom-1&&buttons.every(b=>b.getBoundingClientRect().height>=44&&getComputedStyle(b).fontWeight==='400');menu.open=false;return ok;})()`),'Weather analysis actions stay anchored and do not cover the weather update control at '+width+'px');
   if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
    await evaluate(`(async()=>{const m=document.querySelector('#analysis-actions'),s=m.querySelector('summary');s.scrollIntoView({block:'center',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));m.open=true;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));m.querySelector('.secondary-actions-panel').scrollIntoView({block:'center',behavior:'instant'});})()`);
    await eventually(()=>evaluate(`(()=>{const m=document.querySelector('#analysis-actions'),r=m.querySelector('.secondary-actions-panel').getBoundingClientRect(),inset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;return m.open&&r.height>0&&r.top>=inset-1&&r.bottom<=innerHeight+1;})()`),'P43 unfolded menu visibly in viewport');
    await sourceAuditViewport('p43-secondary-action-weights-'+width);
    await visualEvidence('p43-secondary-action-panel-'+width,'#analysis-actions .secondary-actions-panel');
    await evaluate(`document.querySelector('#analysis-actions').open=false`);
   }
   await evaluate(`document.querySelector('#analysis-context-back').click()`);
   await eventually(()=>evaluate(`!document.querySelector('#view-log').hidden&&document.activeElement.closest('[data-trip-id]')?.dataset.tripId==='${id}'`),'Return to relevant voyage card');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});


  // The list-level secondary actions retain the visible heading and result count.
  for(const [width,height] of [[320,568],[390,844],[844,390],[768,1024],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:1});
   const menuGeometry=await evaluate(`(async()=>{const q=s=>document.querySelector(s),menu=q('.log-list-actions'),trigger=menu.querySelector('summary'),panel=menu.querySelector('.secondary-actions-panel'),settle=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));trigger.scrollIntoView({block:'center',behavior:'instant'});await settle();const b=trigger.getBoundingClientRect();trigger.click();await settle();const a=trigger.getBoundingClientRect(),r=panel.getBoundingClientRect(),heading=q('.log-list-title').getBoundingClientRect(),filter=q('#search').getBoundingClientRect();const ok=b.width>=43.5&&b.height>=43.5&&Math.abs(a.left-b.left)<1&&Math.abs(a.top-b.top)<1&&r.top>=heading.bottom-1&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=filter.top&&q('#result-count').getClientRects().length>0;menu.querySelector('.log-wind-guide').open=true;const guide=menu.querySelector('.wind-arrow-guide').getClientRects().length>0;menu.querySelector('.log-wind-guide').open=false;trigger.focus({preventScroll:true});trigger.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return {ok,guide,closed:!menu.open,b:b.toJSON(),a:a.toJSON(),panel:r.toJSON(),heading:heading.toJSON(),filter:filter.toJSON(),width:innerWidth};})()`);
   assert.ok(menuGeometry.ok&&menuGeometry.guide&&menuGeometry.closed,'Compact voyage menu fits and retains position at '+width+'×'+height+' '+JSON.stringify(menuGeometry));
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate("document.querySelector('#add-btn').click()");
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('#trip-dialog');return d.open&&document.activeElement.id==='form-title'&&d.querySelector('.modal-body').scrollTop===0&&d.scrollTop===0&&document.querySelector('#trip-fetched-weather-section').getBoundingClientRect().width>0&&document.querySelector('#history-auto').checked})()`),'Retrospective voyage initially opens at the top without focusing an editable field');
  await evaluate("document.querySelector('#cancel-form').click()");
  await eventually(()=>evaluate("!document.querySelector('#trip-dialog').open"),'Retrospective voyage dialog closes');

  // External data must never be shown as editable voyage fields.
  await evaluate(`document.querySelector('#trip-rows>tr [data-action=view]').click();document.querySelector('#edit-detail').click()`);
  await eventually(()=>evaluate(`document.querySelector('#trip-dialog').open&&document.querySelector('#trip-form').dataset.foldSections==='true'`),'Existing voyage editor did not open');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),focus=q('#close-form'),field=q('#fuelCapacity'),error=q('#form-error'),check=q('#fuel-start-full'),timing=q('#fuel-fill-timing'),old=field.getAttribute('aria-describedby'),value=field.value,checked=check.checked,when=timing.value;focus.focus();field.value='';timing.value='after';check.checked=true;check.dispatchEvent(new Event('change',{bubbles:true}));const ok=document.activeElement===focus&&!error.hidden&&field.getAttribute('aria-describedby').split(' ').includes(error.id)&&q('#form-error-live').textContent===error.textContent&&q('#form-error-live').getAttribute('role')==='alert';field.value=value;field.dispatchEvent(new Event('input',{bubbles:true}));check.checked=checked;timing.value=when;return ok&&field.getAttribute('aria-describedby')===old&&error.hidden})()`),'Dynamic field error names the field, retains focus and removes description on clear');

  assert.ok(await evaluate(`document.querySelector('#history-auto').checked&&document.querySelector('#trip-planned-destination').hidden`),'Existing voyage requests only missing historic wind by default and hides planned destination');
  const weatherEditor=await evaluate(`(()=>{const q=s=>document.querySelector(s),own=q('#trip-weather-section'),fetched=q('#trip-fetched-weather-section'),head=s=>s.querySelector('.trip-fold-heading'),shown=e=>e.getBoundingClientRect().width>0;
    const initiallyClosed=[own,fetched].every(s=>head(s).getAttribute('aria-expanded')==='false');
    head(own).click();const editOnly=own.contains(q('#edit-trip-measurements'))&&own.contains(q('.sea-choices'))&&shown(q('#edit-trip-measurements'))&&!own.contains(q('#dmi-result'))&&!own.contains(q('#wave-summary'))&&!shown(q('.dmi-grid'));
    head(fetched).click();const readOnly= head(fetched).querySelector('.trip-edit-cue').textContent==='Vis'&&fetched.querySelector('.trip-fetched-data-note').textContent.includes('kun visning')&&['#dmi-result','#dmi-arr-result','#dmi-fetch','#dmi-arr-fetch','#history-fetch','#wave-fetch'].every(id=>fetched.contains(q(id)))&&!fetched.contains(q('#edit-trip-measurements'))&&shown(q('.dmi-grid'))&&[q('#dmi-value'),q('#dmi-arr-value'),q('#history-result')].every(e=>!e.querySelector('input,textarea,[contenteditable=true]'));
    q('#dmi-settings').open=true;const sourceOnly=shown(q('#dmi-wind-station-map'))&&!shown(q('#dmi-dep-port'))&&!shown(q('#port-gps-dep'));q('#dmi-settings').open=false;
    return {initiallyClosed,editOnly,readOnly,sourceOnly,separate:own.parentNode===fetched.parentNode&&Boolean(q('#trip-notes-section').compareDocumentPosition(fetched)&Node.DOCUMENT_POSITION_FOLLOWING)};
  })()`);
  assert.ok(Object.values(weatherEditor).every(Boolean),JSON.stringify(weatherEditor));
  // A text status must never occupy the rotated disclosure pseudo-element.
  await evaluate(`(()=>{const section=document.querySelector('#trip-fuel-section');if(section){const h=section.querySelector('.trip-fold-heading');if(h?.getAttribute('aria-expanded')==='false')h.click();}})()`);
  const fuelConfirmation=await evaluate(`(()=>{
    const d=document.querySelector('#fuel-start-point'),box=document.querySelector('#fuel-start-full'),summary=d.querySelector('summary'),status=summary.querySelector('.fuel-confirmation-status'),previous=box.checked;
    box.checked=true;d.open=true;
    const style=getComputedStyle(summary,'::after'),r=summary.getBoundingClientRect(),b=status.getBoundingClientRect();
    const result={status:status.getClientRects().length>0,plain:getComputedStyle(status).transform==='none',arrow:style.content==='""'||style.content==="''",fits:b.left>=r.left-1&&b.right<=r.right+1&&summary.scrollWidth<=summary.clientWidth+1};
    box.checked=false;result.hidden=getComputedStyle(status).display==='none';box.checked=previous;d.open=false;return result;
  })()`);
  assert.ok(Object.values(fuelConfirmation).every(Boolean),JSON.stringify(fuelConfirmation));

  for(const width of [320,390,768,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<800});
   assert.ok(await evaluate(`(()=>['#trip-weather-section','#trip-fetched-weather-section'].every(id=>{const b=document.querySelector(id+' .trip-fold-heading'),r=b.getBoundingClientRect();return r.height>=44&&b.scrollWidth<=b.clientWidth+1&&r.right<=document.documentElement.clientWidth+1;}))()`),'Weather editor headings fit at '+width+'px');
  }
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#trip-fetched-weather-section .trip-fold-heading').textContent.includes('Retrieved weather data')&&document.querySelector('#trip-fetched-weather-section .trip-edit-cue').textContent==='View'`),'English retrieved weather disclosure');
  await evaluate(`(()=>{GracePreferences.apply({language:'da',display:'normal'},{save:false});const before=window.confirm;try{window.confirm=()=>true;document.querySelector('#cancel-form').click();}finally{window.confirm=before;}})()`);
  await eventually(()=>evaluate("!document.querySelector('#trip-dialog').open"),'Existing voyage editor closes without saving');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  console.log('PASS own observations and sea state separated from view-only retrieved weather and source retrieval controls, four screen sizes and English');

  await evaluate(`(()=>{const search=document.querySelector('#search');search.value='usædvanligt';search.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`document.querySelectorAll('#trip-rows>tr').length===1`),'The long harbour name must match exactly one card');
  await evaluate(`(()=>{const search=document.querySelector('#search');search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`document.querySelectorAll('#trip-rows>tr').length===48`),'Clearing search must restore all 48 cards');
  const logReset=await evaluate(`(()=>{const q=s=>document.querySelector(s),search=q('#search'),sort=q('#sort-filter').value;search.value='__ingen_match__';search.dispatchEvent(new Event('input',{bubbles:true}));const empty=!q('#empty-view').hidden&&!q('#log-clear-filters').hidden&&q('#empty-add').hidden&&q('#result-count').getAttribute('role')==='status';q('#log-clear-filters').click();return empty&&!search.value&&document.activeElement===search&&q('#sort-filter').value===sort&&document.querySelectorAll('#trip-rows>tr').length===48;})()`);
  assert.ok(logReset,'An empty logbook search restores results without changing sort or data');
  const groupSnapshot=()=>evaluate(`[...document.querySelectorAll('#sort-filter,#boat-tech-mobile')].map(s=>({value:s.value,groups:[...s.querySelectorAll('optgroup')].map(g=>g.label)}))`);
  const originalGroups=await groupSnapshot();
  // The actual logbook picker is custom, backed by a hidden native select.
  // Test its visible named groups. The boat menu is a visible native select.
  const visibleGroupAX=async()=>{
   const out=[];
   for(const [view,selector,groupSelector] of [['log','#log-sort-picker','#log-sort-options .log-sort-group'],['boat','#boat-tech-mobile','#boat-tech-mobile optgroup']]){
    await evaluate(`document.querySelector('nav [data-view=${view}]').click()`);
    const labels=await evaluate(`(()=>{const e=document.querySelector('${selector}');if(!e.getClientRects().length)throw Error('Hidden control '+e.id);if(e.tagName==='DETAILS'){e.open=true;return [...e.querySelectorAll('.log-sort-group-title')].map(g=>g.textContent);}e.setAttribute('size','8');return [...e.querySelectorAll('optgroup')].map(g=>g.label)})()`);
    try{
     const doc=await call('DOM.getDocument'),groups=await call('DOM.querySelectorAll',{nodeId:doc.root.nodeId,selector:groupSelector});
     assert.equal(groups.nodeIds.length,labels.length);
     for(const [i,nodeId] of groups.nodeIds.entries()){
      const ax=await call('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:true});
      assert.ok(ax.nodes.some(n=>!n.ignored&&n.name?.value===labels[i]),'Visible group AX name '+selector+' '+labels[i]+' '+JSON.stringify(ax.nodes.map(n=>({role:n.role?.value,name:n.name?.value,ignored:n.ignored}))));
     }
     out.push(labels);
    }finally{await evaluate(`(()=>{const e=document.querySelector('${selector}');if(e.tagName==='DETAILS')e.open=false;else e.removeAttribute('size')})()`);}
   }
   await evaluate(`document.querySelector('nav [data-view=log]').click()`);
   return out;
  };
  assert.deepEqual(await visibleGroupAX(),originalGroups.map(x=>x.groups),'Danish visible group AX names');
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#trip-rows .log-cell-distance .log-card-label')?.textContent==='Nautical miles'`),'English small-screen metric labels');
  await eventually(()=>evaluate(`document.querySelector('[data-trip-id=quality-47] .log-route-title').textContent==='Late morning trip · destination Roskilde Marina'`),'English automatically generated title retains recorded place name');
  const englishGroups=await groupSnapshot();assert.deepEqual(englishGroups.map(x=>x.value),originalGroups.map(x=>x.value));assert.ok(englishGroups.every((x,i)=>x.groups.some((g,j)=>g!==originalGroups[i].groups[j])),'English optgroup names are translated');
  assert.deepEqual(await visibleGroupAX(),englishGroups.map(x=>x.groups),'English visible group AX names');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#trip-rows .log-cell-distance .log-card-label')?.textContent==='Sømil'`),'Danish small-screen metric labels restored');
  assert.deepEqual(await groupSnapshot(),originalGroups,'Language round-trip restores optgroup labels and selections');
  assert.deepEqual(await visibleGroupAX(),originalGroups.map(x=>x.groups),'Restored Danish visible group AX names');
  console.log('PASS TXT-002 visible sort-group and native optgroup AX names in Danish and English, restored selection and labels');
  await evaluate(`document.querySelector('nav [data-view=stats]').click()`);
  const auditText=async(width,height,fontSize,dpr)=>{
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:dpr});
   const old=await evaluate('GracePreferences.get()'),failures=[];
   await evaluate(`document.documentElement.style.fontSize='${fontSize}px'`);
   try{
    // Keep every original theme/language/view assertion, but avoid putting
    // all 36 render/layout cycles inside a single 15-second CDP request.
    for(const display of ['normal','contrast','night'])for(const language of ['da','en']){
     const result=await evaluate(`(async()=>{const failures=[],q=s=>document.querySelector(s),frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))),root=document.documentElement,display=${JSON.stringify(display)},language=${JSON.stringify(language)};GracePreferences.apply({language,display},{save:false});for(const [view,controls] of [['log',['#search','#sort-filter-label']],['analysis',['#analysis-trip-current','#analysis-back']],['safety',['#safety-locate','.safety-choices .safety-mayday']],['boat',['#view-boat h1']],['data',['#stage6-status-heading']],['stats',['#stats-year']]]){q('nav [data-view='+view+']').click();await frame();const w=root.clientWidth,sw=root.scrollWidth,bad=controls.map(sel=>({sel,node:q(sel)})).filter(({node})=>{if(!node?.getClientRects().length)return true;const r=node.getBoundingClientRect();return r.left< -2||r.right>w+2||node.scrollWidth>node.clientWidth+2;}).map(x=>x.sel);if(sw>w+2||bad.length)failures.push({view,display,language,width:w,scrollWidth:sw,bad});}return failures;})()`);
     failures.push(...result);
    }
    return failures;
   }finally{await evaluate(`(async()=>{document.documentElement.style.removeProperty('font-size');GracePreferences.apply(${JSON.stringify(old)},{save:false});document.querySelector('nav [data-view=stats]').click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));})()`);}
  };
  const zoomFailures=[...await auditText(1280,900,30,1),...await auditText(640,450,15,2)];
  assert.deepEqual(zoomFailures,[],'Central pages must preserve critical controls under separate 200% text and 2x reflow');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  console.log('PASS 200 percent text and separate reflow audit of logbook, comparison, safety, maintenance, data and annual overview in three themes and two languages');
  const monthPicker=await evaluate(`(()=>{const card=document.querySelector('#year-stats .stat'),picker=card.querySelector('[data-kpi-month-select]'),b=picker.getBoundingClientRect();picker.value='0';picker.dispatchEvent(new Event('change',{bubbles:true}));const selected=card.querySelector('[data-kpi-month="0"]').getAttribute('aria-pressed')==='true';const details=card.querySelector('details');const opened=details.open&&details.dataset.month==='0';details.open=false;return {height:b.height,width:b.width,selected,opened};})()`);
  assert.ok(monthPicker.height>=43&&monthPicker.width>=43&&monthPicker.selected&&monthPicker.opened,JSON.stringify(monthPicker));
  await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
  await evaluate(`document.querySelector('nav [data-view=log]').click()`);
  assert.equal(await evaluate('getComputedStyle(document.querySelector("#trip-rows>tr")).display'),'table-row');
  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS 48 shared table/card records, long-place search, time underway, detail navigation, English labels and equivalent touch month selection');



  await evaluate('document.querySelector("nav [data-view=data]").click()');
  assert.ok(await evaluate('document.querySelector("#backup-storage-warning").hidden&&!document.querySelector("#backup-risk-info").hidden&&!document.querySelector("#backup-risk-info").open'),'Confirmed unchanged fixture should hide the yellow warning and keep collapsed help');
  const quality=await evaluate(`(async()=>{
    const oldLang=GracePreferences.get();
    const navigate=name=>document.querySelector('nav [data-view='+name+']').click();const views=['log','analysis','stats','notes','crew','ports','calendar','boat','trim','safety','data','help'];
    const results={};
    try{
      GracePreferences.apply({language:'da',display:'normal'},{save:false});navigate('log');
      const search=document.getElementById('search');
      const times=[];for(let i=0;i<9;i++){let start=performance.now();search.dispatchEvent(new Event("input",{bubbles:true}));await Promise.resolve();document.body.offsetHeight;const elapsed=performance.now()-start;if(i>1)times.push(elapsed);}
      times.sort((a,b)=>a-b);results.renderLogMs=times.map(v=>+v.toFixed(1));results.medianMs=+times[Math.floor(times.length/2)].toFixed(1);
      results.records=document.querySelectorAll("#trip-rows>tr").length;
      GracePreferences.apply({language:'en',display:'night'},{save:false});navigate('notes');results.noteDefaults=[document.querySelector('#filter-note-log').checked,document.querySelector('#filter-note-tech').checked];document.querySelector('#filter-note-log').click();await Promise.resolve();
      results.userNote=document.querySelector('.note-body')?.textContent;
      navigate('crew');await Promise.resolve();results.crewNames=[...document.querySelectorAll('.crew-row strong')].map(e=>e.textContent);
      const checks=[];
      function rgba(s){const v=(s.match(/[\\d.]+/g)||[]).map(Number);return s.startsWith('color(srgb')?v.map((n,i)=>i<3?n*255:n):v;}
      function blend(layers){let color=[255,255,255];for(const l of layers.reverse()){const a=l[3]??1;color=color.map((v,i)=>v*(1-a)+l[i]*a);}return color;}
      function luminance(rgb){return rgb.slice(0,3).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);}
      function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
      for(const name of views){navigate(name);await Promise.resolve();const root=document.querySelector('#view-'+name),calendarFold=root.querySelector('#gs-season-overview'),calendarWasOpen=calendarFold?.open;if(calendarFold)results.seasonOverviewInitiallyClosed=!calendarWasOpen;for(const d of root.querySelectorAll('details'))d.open=true;await Promise.resolve();
        const fails=new Map();for(const e of root.querySelectorAll('*')){
          if(e.closest('[hidden],svg,canvas,.section-banner,.about-hero,[disabled],script,style')||!e.getBoundingClientRect().width||!e.getBoundingClientRect().height||getComputedStyle(e).visibility==='hidden')continue;
          const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(Boolean).join(' ');if(!own||!/[A-Za-zÆØÅæøå]/.test(own))continue;
          const style=getComputedStyle(e),fg=rgba(style.color);const layers=[];let bg=null;for(let p=e;p;p=p.parentElement){const st=getComputedStyle(p),b=rgba(st.backgroundColor);if(st.backgroundImage!=='none')break;if(b.length>=3&&b[3]!==0){layers.push(b);if(b.length===3||b[3]===1){bg=blend(layers);break;}}}
          if(!bg||fg.length<3||Number(style.opacity)<.65)continue;const r=contrast(fg,bg);const limit=parseFloat(style.fontSize)>=24||parseFloat(style.fontSize)>=18.66&&Number(style.fontWeight)>=700?3:4.5;
          if(r<limit){const key=e.tagName+' '+(e.id||e.className||'');if(!fails.has(key))fails.set(key,{selector:key,text:own.slice(0,80),ratio:+r.toFixed(2),fg:style.color,bg:bg.slice(0,3)});}
        }
        checks.push({view:name,failures:[...fails.values()].slice(0,18),count:fails.size});if(calendarFold)calendarFold.open=calendarWasOpen;
      }
      results.contrast=checks;
      return results;
    }finally{
      GracePreferences.apply(oldLang,{save:false});navigate('log');
    }
  })()`);
  console.log('QUALITY benchmark 48 synthetic voyages, render+layout median (7 runs): '+JSON.stringify({version,records:quality.records,medianMs:quality.medianMs,samples:quality.renderLogMs}));
  console.log('QUALITY preserved private display text: '+JSON.stringify({note:quality.userNote,crew:quality.crewNames}));
  for(const item of quality.contrast)console.log('QUALITY night '+item.view+' '+item.count+' possible text contrast issues: '+JSON.stringify(item.failures));
  assert.ok(quality.seasonOverviewInitiallyClosed,'Season overview defaults to closed before the expanded contrast audit');assert.equal(quality.records,48);if(version!=='3.9.1'){assert.equal(quality.contrast.reduce((n,r)=>n+r.count,0),0,'Night display text contrast checks');assert.equal(quality.userNote,'Vind','User note must never be translated');assert.ok(quality.crewNames.includes('Vind'),'User name must never be translated');
  assert.equal(await evaluate('document.querySelector("#print-details").children.length'),0,'Print-only details must not be built during regular display');
  await evaluate('window.dispatchEvent(new Event("beforeprint"))');
  assert.equal(await evaluate('document.querySelectorAll("#print-details article").length'),48,'Printing must still show all matching voyages');
  await evaluate('window.dispatchEvent(new Event("afterprint"))');}
  // Stage 4: real operations on the synthetic quality logbook. The profile is
  // temporary; production logbook data is not used.
  const stage4Navigate=async v=>{await evaluate(`document.querySelector('nav [data-view=${v}]').click()`);await eventually(()=>evaluate(`!document.querySelector('#view-${v}').hidden`),'Stage 4 view '+v);};
  const stage4Read=()=>evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw))()`);
  const stage4Input=(id,value)=>evaluate(`(()=>{const e=document.getElementById(${JSON.stringify(id)});e.value=${JSON.stringify(value)};e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  const stage4Click=id=>evaluate(`document.getElementById(${JSON.stringify(id)}).click()`);
  const stage4LongNote='Testnotat · '+('En meget lang teknisk observation om motor, filter og vedligeholdelse. '.repeat(12))+'Søgeord-unik-slutning';
  const stage4Crew='Testperson med usædvanligt langt navn og mange dele i besætningen';
  const stage4Place='Testhavn med usædvanligt langt navn og et alternativt stednavn';
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await stage4Navigate('notes');
  assert.deepEqual(quality.noteDefaults,[false,true],'Default note filter is preserved');
  await evaluate(`if(document.querySelector('#filter-note-log').checked)document.querySelector('#filter-note-log').click()`);
  await stage4Click('standalone-note-add');assert.ok(await evaluate(`document.querySelector('#standalone-note-panel').open`));
  await stage4Input('standalone-note-text',stage4LongNote);await stage4Click('standalone-note-followup');
  await evaluate(`document.querySelector('#standalone-note-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.standaloneNotes?.some(n=>n.text===stage4LongNote&&n.followUp);},'Save long standalone note');
  await eventually(()=>evaluate(`!document.querySelector('#standalone-note-panel').open&&!!document.querySelector('#notes-list .stage4-note-details')`),'Saved note is visible');
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('#notes-list .stage4-note-details'),p=d.previousElementSibling;return !d.open&&p.textContent.length<d.querySelector('.note-body').textContent.length;})()`),'Long note shows a short preview');
  await evaluate(`document.querySelector('#notes-list .stage4-note-details summary').click()`);
  assert.ok(await evaluate(`document.querySelector('#notes-list .stage4-note-details').open&&getComputedStyle(document.querySelector('.stage4-note-preview')).display==='none'`),'Full text is readable without duplicate preview');
  await stage4Input('notes-search','Søgeord-unik-slutning');
  assert.equal(await evaluate(`document.querySelectorAll('#notes-list article').length`),1,'Search includes hidden end of long note');
  await stage4Input('notes-search','__ingen_match__');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s);const empty=!q('#notes-empty').hidden&&!q('#notes-clear-filters').hidden&&q('#notes-count').getAttribute('role')==='status';q('#notes-clear-filters').click();return empty&&q('#notes-search').value===''&&q('#filter-note-log').checked&&q('#filter-note-tech').checked&&q('#notes-empty').hidden&&document.activeElement===q('#notes-search');})()`),'Note recovery resets search, year and all note filters');
  await stage4Input('notes-search','Søgeord-unik-slutning');
  for(const [width,height] of [[320,740],[390,844]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
   assert.ok(await evaluate(`(()=>{const a=document.querySelector('#notes-list .stage4-note-actions'),menu=a.querySelector('.secondary-actions'),summary=menu.querySelector('summary'),r=a.getBoundingClientRect(),buttons=[...a.querySelectorAll(':scope > button')],before=buttons.map(b=>b.getBoundingClientRect().height),h=r.height;summary.click();const panel=menu.querySelector('.secondary-actions-panel').getBoundingClientRect(),ok=menu.open&&summary.getBoundingClientRect().width>=44&&Math.abs(a.getBoundingClientRect().height-h)<1&&buttons.every((b,i)=>Math.abs(b.getBoundingClientRect().height-before[i])<1)&&panel.left>=0&&panel.right<=document.documentElement.clientWidth;summary.click();return ok;})()`),'Note actions remain aligned when the secondary menu opens at '+width+'px');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate(`document.querySelector('#notes-list [data-action=note-edit]').click()`);
  assert.equal(await evaluate(`document.querySelector('#standalone-note-text').value`),stage4LongNote);
  await stage4Input('standalone-note-text',stage4LongNote+' Redigeret.');await evaluate(`document.querySelector('#standalone-note-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.standaloneNotes?.some(n=>n.text===stage4LongNote+' Redigeret.');},'Edit long standalone note');
  await eventually(()=>evaluate(`!document.querySelector('#standalone-note-panel').open&&!!document.querySelector('#notes-list [data-action=standalone-followup]')`),'Updated note is visible');
  await evaluate(`document.querySelector('#notes-list [data-action=standalone-followup]').click()`);
  await eventually(async()=>{const d=await stage4Read();return d.standaloneNotes?.some(n=>n.text===stage4LongNote+' Redigeret.'&&!n.followUp);},'Finish note follow-up');
  await stage4Click('filter-note-followup');assert.equal(await evaluate(`document.querySelectorAll('#notes-list article').length`),0);await stage4Click('filter-note-followup');
  await stage4Navigate('crew');assert.ok(await evaluate(`!document.querySelector('#roster-editor').open`));
  await stage4Click('roster-add');await stage4Input('roster-name',stage4Crew);await evaluate(`document.querySelector('#roster-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.crewNames.includes(stage4Crew);},'Save long crew name');
  await eventually(()=>evaluate(`!document.querySelector('#roster-editor').open&&[...document.querySelectorAll('.stage4-crew-person strong')].some(e=>e.textContent===${JSON.stringify(stage4Crew)})`),'New crew card visible');
  await evaluate(`(()=>{const e=document.querySelector('#crew-sort');e.value='name';e.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await evaluate(`([...document.querySelectorAll('.crew-row')].find(e=>e.querySelector('.stage4-crew-person strong').textContent===${JSON.stringify(stage4Crew)})).querySelector('button').click()`);
  assert.equal(await evaluate(`document.querySelector('#roster-name').value`),stage4Crew);await stage4Input('roster-name',stage4Crew+' X');await evaluate(`document.querySelector('#roster-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.crewNames.includes(stage4Crew+' X');},'Edit crew name');
  await eventually(()=>evaluate(`!document.querySelector('#roster-editor').open`),'Crew edit dialog closed');
  await stage4Navigate('ports');await stage4Click('port-new');assert.ok(await evaluate(`!document.querySelector('#port-editor').hidden`),'New place opens editor');
  await stage4Input('port-edit-name',stage4Place);await stage4Input('port-edit-aliases','Testalias-unik');await stage4Input('port-edit-type','anchorage');
  await evaluate(`if(document.querySelector('#port-decimal-fields').hidden)document.querySelector('#port-coordinate-switch').click()`);
  await stage4Input('port-lat-decimal','55,72');await stage4Input('port-lon-decimal','11,76');await evaluate(`document.querySelector('#port-edit-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.portChanges?.some(p=>p.name===stage4Place&&p.lat===55.72&&p.lon===11.76&&p.placeType==='anchorage');},'Save place and exact coordinates');
  await eventually(()=>evaluate(`document.querySelector('#port-editor').hidden&&!document.querySelector('#port-saved').hidden`),'Saved place hides editor and shows confirmation');
  await stage4Input('port-search','Testalias-unik');assert.equal(await evaluate(`document.querySelectorAll('#port-list .port-record').length`),1);
  await stage4Input('port-search','unik  navn  TESTALIAS');assert.equal(await evaluate(`document.querySelectorAll('#port-list .port-record').length`),1);
  const duplicatePlacePreview=await evaluate(`(()=>{const saved=GracePorts.getChanges(),original=saved.find(p=>p.name===${JSON.stringify(stage4Place)}),duplicate={...original,id:'custom-duplicate-test',area:'Isefjord',aliases:['Testalias-unik','Andet alias']};const search=document.querySelector('#port-search'),refresh=()=>search.dispatchEvent(new Event('input',{bubbles:true}));try{GracePorts.applyChanges([...saved,duplicate]);refresh();return {shown:document.querySelectorAll('#port-list .port-record').length,sourceRecords:GracePorts.getChanges().filter(p=>p.name===original.name).length,alias:GracePorts.resolve('Andet alias')?.id,original:GracePorts.canonicalRecord(original.id)?.id};}finally{GracePorts.applyChanges(saved);refresh();}})()`);
  assert.deepEqual(duplicatePlacePreview,{shown:1,sourceRecords:2,alias:'custom-duplicate-test',original:'custom-duplicate-test'});
  await stage4Input('port-search','__ingen_match__');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),b=q('#port-list .filter-reset');if(!b)return false;b.click();return !q('#port-search').value&&q('#port-list-count').getAttribute('role')==='status'&&!!q('#port-list .port-record')&&document.activeElement===q('#port-search');})()`),'Place filter recovery restores all active places');
  await stage4Input('port-search','Testalias-unik');
  await evaluate(`(()=>{const p=document.querySelector('#port-type-filter');p.value='harbour';p.dispatchEvent(new Event('change',{bubbles:true}));})()`);assert.equal(await evaluate(`document.querySelectorAll('#port-list .port-record').length`),0);await evaluate(`(()=>{const p=document.querySelector('#port-type-filter');p.value='anchorage';p.dispatchEvent(new Event('change',{bubbles:true}));})()`);assert.equal(await evaluate(`document.querySelectorAll('#port-list .port-record').length`),1);await evaluate(`(()=>{const p=document.querySelector('#port-type-filter');p.value='';p.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  assert.equal(await evaluate(`document.querySelector('#ports-layout').dataset.pane`),'list');
  await evaluate(`document.querySelector('#port-list .port-record').click()`);
  assert.ok(await evaluate(`document.querySelector('#ports-layout').dataset.pane==='map'&&document.querySelector('#port-editor').hidden&&!document.querySelector('#port-selection-actions').hidden`),'Select place reveals map without editor');
  await stage4Click('port-show-list');
  await visualEvidence('place-card-mobile-closed','#port-list .port-record-card');
  const placeMenu=await evaluate(`(()=>{const card=document.querySelector('#port-list .port-record-card'),trigger=card?.querySelector('.port-record-menu summary'),row=card?.querySelector('.port-record'),a=trigger?.getBoundingClientRect(),b=row?.getBoundingClientRect(),c=card?.getBoundingClientRect();if(!a||!b||!c)return false;trigger.click();return row.getAttribute('aria-pressed')==='true'&&a.left>=b.right-1&&a.right<=c.right&&a.width>=44&&a.height>=44&&card.querySelector('.port-record-menu').open&&!!card.querySelector('[data-port-action=edit-selected]');})()`);
  assert.ok(placeMenu,'P49 selected place card has a right-side vertical menu within the card, not a map toolbar');
  await visualEvidence('place-card-mobile-open','#port-list .port-record-card');
  await evaluate(`document.querySelector('#port-list [data-port-action=edit-selected]').click()`);
  console.log('PASS P49 selected place card right-side menu geometry and edit action');
  assert.equal(await evaluate(`document.querySelector('#port-edit-type').value`),'anchorage');await stage4Input('port-edit-area','Isefjord');await stage4Input('port-edit-type','waypoint');await evaluate(`document.querySelector('#port-edit-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.portChanges?.some(p=>p.name===stage4Place&&p.area==='Isefjord'&&p.placeType==='waypoint');},'Edit saved place');
  await eventually(()=>evaluate(`document.querySelector('#port-editor').hidden`),'Place editor closes after change');
  // 3 pages, 7 emulated screens, 3 display modes. The map and list are tested
  // separately wherever the screen uses tabs, including the actual editor.
  const stage4Failures=[];
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
   const check=await evaluate(`(async()=>{
    const result=[],old=GracePreferences.get(),go=v=>document.querySelector('nav [data-view='+v+']').click(),frame=()=>new Promise(r=>requestAnimationFrame(r));
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
    const examine=(v,mode,which,root)=>{const w=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;const selectors='button:not([disabled]),a.button,input:not([type=hidden],[type=checkbox],[type=radio],[disabled]),select:not([disabled]),summary,label:has(>input[type=checkbox])';
     const targets=[...root.querySelectorAll(selectors)].filter(visible);const small=targets.filter(e=>{const r=e.getBoundingClientRect();return r.width<43||r.height<43;}).map(e=>({id:e.id,cls:String(e.className),text:e.textContent.trim().slice(0,40),w:Math.round(e.getBoundingClientRect().width),h:Math.round(e.getBoundingClientRect().height)}));
     const out=targets.filter(e=>{const r=e.getBoundingClientRect();return r.left<-2||r.right>w+2;}).map(e=>e.id||e.className);
     if(sw>w+2||small.length||out.length)result.push({v,mode,which,w,sw,small,out});};
    for(const mode of ['normal','contrast','night']){GracePreferences.apply({language:'da',display:mode},{save:false});
     for(const v of ['notes','crew','ports']){go(v);await frame();const root=document.querySelector('#view-'+v);
      if(v==='ports'){for(const pane of ['list','map']){document.querySelector('#port-show-'+pane).click();await frame();examine(v,mode,pane,root);}document.querySelector('#port-new').click();await frame();examine(v,mode,'editor',root);document.querySelector('#port-cancel').click();}
      else{examine(v,mode,'page',root);document.querySelector(v==='notes'?'#standalone-note-add':'#roster-add').click();await frame();const d=document.querySelector(v==='notes'?'#standalone-note-panel':'#roster-editor');examine(v,mode,'dialog',d);d.querySelector('.close').click();}
     }
    }
    GracePreferences.apply(old,{save:false});return result;
   })()`);
   stage4Failures.push(...check.map(c=>({...c,width,height})));
  }
  for(const f of stage4Failures)console.log('STAGE4 layout '+JSON.stringify(f));
  assert.equal(stage4Failures.length,0,'Stage 4 layout and touch targets');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await stage4Navigate('ports');await stage4Click('port-show-map');
  const palettes=await evaluate(`(async()=>{const old=GracePreferences.get(),data=[];for(const display of ['normal','contrast','night']){GracePreferences.apply({language:'da',display},{save:false});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const c=document.querySelector('#port-map');data.push([...c.getContext('2d').getImageData(3,3,1,1).data]);}GracePreferences.apply(old,{save:false});return data;})()`);
  assert.notDeepEqual(palettes[0],palettes[2]);assert.ok(palettes[2].slice(0,3).every(n=>n<80),'Night map background is actually dark, not merely a dark frame');
  await stage4Click('port-map-expand');await eventually(()=>evaluate(`document.querySelector('#port-map-dialog').open&&document.querySelector('#port-map-dialog #port-station-controls')!==null`),'Full screen map retains station controls');
  for(const [width,height] of [[390,844],[844,390],[768,1024],[1024,768]]){await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});const g=await evaluate(`(()=>{const d=document.querySelector('#port-map-dialog'),c=document.querySelector('#port-map'),r=c.getBoundingClientRect();return {width:r.width,height:r.height,fit:d.scrollWidth<=d.clientWidth+2&&r.right<=document.documentElement.clientWidth+2};})()`);assert.ok(g.width>100&&g.height>=140&&g.fit,JSON.stringify({width,height,g}));}
  await stage4Click('port-map-close');await eventually(()=>evaluate(`document.querySelector('#port-station-home #port-station-controls')!==null&&!document.querySelector('#port-map-dialog').open`),'Full screen map returns shared controls');
  await stage4Navigate('notes');await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);await eventually(()=>evaluate(`document.querySelector('.stage4-open-note')?.textContent==='Read full note'`),'English note preview');
  await stage4Navigate('crew');await eventually(()=>evaluate(`document.querySelector('.stage4-crew-metrics .small')?.textContent==='Completed voyages'`),'English crew statistics');
  await stage4Navigate('ports');await eventually(()=>evaluate(`document.querySelector('#port-show-list').textContent==='List'`),'English map tabs');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  // Deletion is confirmed and operates on the isolated fixture only.
  await evaluate(`window.stage4Confirm=window.confirm;window.confirm=()=>true`);
  await stage4Input('port-search','Testalias-unik');await evaluate(`document.querySelector('#port-list .port-record').click()`);await stage4Click('port-edit-selected');await stage4Click('port-delete');
  await eventually(async()=>{const d=await stage4Read();return !d.portChanges?.some(p=>p.name===stage4Place);},'Delete unused custom place');
  await stage4Navigate('crew');await evaluate(`([...document.querySelectorAll('.crew-row')].find(e=>e.querySelector('.stage4-crew-person strong').textContent===${JSON.stringify(stage4Crew+' X')})).querySelector('.stage4-crew-remove').click()`);
  await eventually(async()=>{const d=await stage4Read();return !d.crewNames.includes(stage4Crew+' X');},'Remove only added crew member');
  await stage4Navigate('notes');await evaluate(`document.querySelector('#notes-list [data-action=note-delete]').click()`);
  await eventually(async()=>{const d=await stage4Read();return !d.standaloneNotes?.some(n=>n.text===stage4LongNote+' Redigeret.');},'Delete only added standalone note');
  await evaluate(`window.confirm=window.stage4Confirm;delete window.stage4Confirm`);
  const stage4Final=await stage4Read();assert.equal(stage4Final.entries.length,48);assert.ok(stage4Final.entries.every(e=>e.crew==='Testperson'&&e.notes==='Vind'));assert.deepEqual(stage4Final.crewNames,['Testperson','Vind']);
  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS Stage 4: note preview/search/add/edit/follow-up/delete, crew add/sort/edit/remove, custom harbour coordinates and search, map/list/editor/fullscreen, seven device sizes, all display modes, English labels and unchanged historic voyages');
  // Etape 5: identical monthly/annual calendar data, real trim controls, technical
  // register and service operations. The existing synthetic log is the only data used.
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await stage4Navigate('calendar');
  assert.ok(await evaluate(`!document.querySelector('#gs-season-overview').open&&Boolean(document.querySelector('#gs-plan-rows').compareDocumentPosition(document.querySelector('#gs-season-overview'))&Node.DOCUMENT_POSITION_FOLLOWING)`),'Season overview must begin closed at the bottom');
  await evaluate(`document.querySelector('[data-calendar-jump=gs-season-overview]').click()`);
  assert.ok(await evaluate(`document.querySelector('#gs-season-overview').open`),'Season overview shortcut must open it');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),fold=q('#gs-season-overview'),map=q('#gs-map-wrap');return ['#gs-detail-region','#gs-count','#gs-month','#gs-jump-map'].every(id=>fold.contains(q(id)))&&!q('#gs-plan-stats')&&map.contains(q('#gs-plan-distance'))&&Boolean(q('.stage5-calendar-explainer').compareDocumentPosition(map)&Node.DOCUMENT_POSITION_FOLLOWING);})()`),'Season card stays with the folded overview; departure help before map and distance on map, without duplicate stats');
  await evaluate(`(()=>{const e=document.querySelector('#gs-month');e.value='5';e.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('[data-filter=A]').click()})()`);
  assert.equal(await evaluate(`document.querySelectorAll('#gs-month-view [data-compact-region]').length`),21,'All regions in compact calendar');
  assert.ok(await evaluate(`(()=>{const c=[...document.querySelectorAll('#gs-month-view [data-compact-region]')];return c.every(b=>b.querySelector('[data-status]').dataset.status===document.querySelector('#gs-body tr[data-region="'+b.dataset.compactRegion+'"] [data-month="5"]').dataset.status)})()`),'Compact calendar uses same seasonal values as the full year');
  await evaluate(`document.querySelector('[data-filter=G]').click()`);
  assert.ok(await evaluate(`[...document.querySelectorAll('#gs-month-view [data-status]')].every(e=>e.dataset.status==='G')`),'Season filter applies to mobile list');
  await evaluate(`document.querySelector('#gs-month-view [data-compact-region]').click()`);
  assert.ok(await evaluate(`document.querySelector('#gs-show-areas').checked&&document.querySelector('#gs-month-view [aria-pressed=true]')!==null&&document.querySelector('#gs-markers .mark[aria-pressed=true]')!==null`),'Area selection and map share selection');
  // P09/P12/P17: contextual help and controls belong to the relevant plan fields.
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),a=q('#gs-start-a').closest('.field'),b=q('#gs-start-b').closest('.field'),r=q('#gs-plan').closest('.field');return a.contains(q('#gs-map-a'))&&b.contains(q('#gs-map-b'))&&b.contains(q('#gs-best-start'))&&r.contains(q('#gs-route-choices'))&&Boolean(q('#gs-plan').compareDocumentPosition(q('#gs-route-choices'))&Node.DOCUMENT_POSITION_FOLLOWING)&&q('.world-plan-dates').contains(q('.stage5-calendar-explainer'));})()`),'Plan actions and help are physically grouped with their fields');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),b=q('#gs-start-b');b.value='2028-07';b.dispatchEvent(new Event('change'));q('#gs-map-b').click();const unchanged=b.value==='2028-07';q('#gs-best-start').click();return unchanged&&b.value!=='2028-07'&&q('#gs-map-b').getAttribute('aria-pressed')==='true';})()`),'P11 show B preserves the chosen month; suggesting a month recalculates it');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`document.querySelector('.world-plan-controls').scrollIntoView({block:'start',behavior:'instant'})`);
   await sourceAuditViewport('p09-p12-p17-plan-mobile');
   await visualEvidence('p09-p12-plan-a-b-mobile','.world-plan-dates');
   await visualEvidence('p17-route-help-mobile','#gs-plan');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
   await evaluate(`document.querySelector('.world-plan-controls').scrollIntoView({block:'start',behavior:'instant'})`);
   await sourceAuditViewport('p09-p12-p17-plan-desktop');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  }
  await evaluate(`(()=>{const p=document.querySelector('#gs-plan');p.selectedIndex=1;p.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#gs-best-start').click();document.querySelector('#gs-map-b').click()})()`);
  assert.ok(await evaluate(`document.querySelector('#gs-map-b').getAttribute('aria-pressed')==='true'&&document.querySelector('#gs-plan-rows').children.length>0&&document.querySelector('#gs-routes .plan-leg')!==null`),'Route choice, best departure and map comparison');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),r=q('#gs-map').getBoundingClientRect();return r.height<=r.width*.5+65&&q('#gs-bubble-legend').textContent.includes('5-årsmaks.');})()`),'Compact world map follows projection proportions and has a bubble legend');
  // Tempo is a shared styled, single-choice native select, not an unstyled square field.
  const tempo=await evaluate(`(()=>{const q=s=>document.querySelector(s),field=q('#gs-play-speed'),r=field.getBoundingClientRect(),cs=getComputedStyle(field);return {value:field.value,width:r.width,height:r.height,appearance:cs.appearance,rounded:parseFloat(cs.borderTopLeftRadius)>0,chevron:cs.backgroundImage!=='none'};})()`);
  assert.ok(tempo.value==='25'&&tempo.width>44&&tempo.height>=44&&tempo.appearance==='none'&&tempo.rounded&&tempo.chevron,'Tempo follows shared select styling: '+JSON.stringify(tempo));
  await visualEvidence('tempo-mobile','#gs-playback .world-playback-tools');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
   await visualEvidence('tempo-desktop','#gs-playback .world-playback-tools');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  }
  console.log('PASS route playback tempo native select and shared control styling');
  const simulation=await evaluate(`(()=>{const q=s=>document.querySelector(s),a=q('#gs-start-a'),b=q('#gs-start-b');a.value='2027-01';b.value='2027-07';a.dispatchEvent(new Event('change',{bubbles:true}));b.dispatchEvent(new Event('change',{bubbles:true}));q('#gs-map-a').click();const datesA=[...document.querySelectorAll('#gs-destination-labels [data-date]')].map(e=>e.dataset.date);q('#gs-map-b').click();const datesB=[...document.querySelectorAll('#gs-destination-labels [data-date]')].map(e=>e.dataset.date),ship=q('#gs-play-ship').getAttribute('transform');const slider=q('#gs-play-time');slider.value=String(Number(slider.max)*.6);slider.dispatchEvent(new Event('input',{bubbles:true}));return {datesA,datesB,ship,moved:q('#gs-play-ship').getAttribute('transform')!==ship,display:q('#gs-play-date').textContent,locations:q('#gs-route-dates').querySelectorAll('button').length};})()`);
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),p=q('#gs-playback');return !q('#gs-play-current')&&!p.querySelector('.world-playback-endpoints')&&p.querySelector('.world-wind-help').textContent.includes('Farverne er ikke sikre sejladsgrænser')&&!p.querySelector('#gs-wind-status').textContent.includes('Ruteprøve:');})()`),'P14 redundant playback block removed; safety legend retained in contextual help');
  assert.ok(simulation.datesA.length>10&&simulation.datesA[0]!==simulation.datesB[0]&&simulation.moved&&simulation.display.includes('Plan B')&&simulation.locations>=simulation.datesA.length,'Dated route labels follow A/B and slider moves ship');
  await evaluate(`(()=>{const fetchBefore=window.fetch;window.__routeFetch=fetchBefore;window.__holdRouteFetch=true;window.__routeOffset=0;window.fetch=async (input,opts)=>{const u=new URL(String(input),location.href);if(u.hostname!=='archive-api.open-meteo.com')return fetchBefore(input,opts);if(window.__holdRouteFetch)await new Promise(r=>window.__releaseRouteFetch=r);const p=u.searchParams,year=Number(p.get('start_date').slice(0,4)),month=Number(p.get('start_date').slice(5,7)),prefix=p.get('start_date').slice(0,8),days=new Date(Date.UTC(year,month,0)).getUTCDate(),lats=p.get('latitude').split(',').map(Number),lons=p.get('longitude').split(',').map(Number),data=lats.map((latitude,i)=>({latitude,longitude:lons[i],daily_units:{wind_speed_10m_max:'m/s'},daily:{time:Array.from({length:days},(_,d)=>prefix+String(d+1).padStart(2,'0')),wind_speed_10m_max:Array(days).fill(year-2013+window.__routeOffset)}}));return new Response(JSON.stringify(data.length===1?data[0]:data));};document.querySelector('#gs-restart').click();document.querySelector('#gs-play').click()})()`);
  await eventually(()=>evaluate('typeof window.__releaseRouteFetch==="function" && Number(document.querySelector("#gs-play-time").value)>0.1'),'Playback advances while the very first data request is still blocked');
  await evaluate('window.__holdRouteFetch=false;window.__releaseRouteFetch()');
  await eventually(()=>evaluate('document.querySelector("#gs-load-wind").textContent.includes("Kontrollér vinddata") && document.querySelector("#gs-wind-typical").textContent.includes("10,0") && document.querySelector("#gs-wind-max").textContent.includes("12,0")'),'Historical route statistics calculated from synthetic archive',30000);
  await eventually(()=>evaluate('Number(document.querySelector("#gs-play-time").value)>0.1'),'Playback advances independently of wind statistics load');
  await evaluate(`document.querySelector('#gs-play').click();document.querySelector('#gs-restart').click()`);
  const firstCache=await evaluate(`JSON.parse(localStorage.getItem('grace-route-era5-2021-2025-v1'))`);
  assert.ok(Object.values(firstCache).some(v=>v.changedAt>0&&v.checkedAt===v.changedAt));
  await evaluate(`document.querySelector('#gs-load-wind').click()`);
  await eventually(()=>evaluate('document.querySelector("#gs-load-wind").textContent.includes("Kontrollér vinddata")'),'Identical weather refresh completed',30000);
  const sameCache=await evaluate(`JSON.parse(localStorage.getItem('grace-route-era5-2021-2025-v1'))`);
  for(const [k,v] of Object.entries(firstCache))if(sameCache[k])assert.equal(sameCache[k].changedAt,v.changedAt,'Identical content does not change content timestamp');
  await evaluate(`window.__routeOffset=1;document.querySelector('#gs-load-wind').click()`);
  await eventually(()=>evaluate('document.querySelector("#gs-load-wind").textContent.includes("Kontrollér vinddata")&&document.querySelector("#gs-wind-status").textContent.includes("Vinddata ændret")'),'Actual changed weather is reported',30000);
  assert.ok(await evaluate(`(()=>{const rows=[...document.querySelectorAll('#gs-plan-rows tr[data-leg]')];return rows.length>0&&rows.every(r=>r.querySelectorAll('.plan-leg-wind').length===2)&&rows.every(r=>[...r.querySelectorAll('.plan-leg-wind')].every(e=>e.textContent.includes('13,0 m/s')));})()`),'P15 departure table shows historical sample maxima for both plans when available');
  assert.ok(await evaluate(`(()=>{const e=document.querySelector('#gs-route-extremes');return !e.hidden&&e.textContent.includes('13,0 m/s (')&&e.textContent.includes('11,0 m/s')&&e.textContent.includes('Typisk maksimum op til')&&e.textContent.includes('fuld dækning')&&e.textContent.includes('Plan B');})()`),'P18 selected route statistics use actual cached historical maxima and expose coverage');
  assert.ok(await evaluate(`(()=>{const n=document.querySelector('#gs-wind-map-updated'),clock=/[0-9]{2}:[0-9]{2}$/;return clock.test(n.textContent)&&clock.test(n.title);})()`),'P42 calendar updated and checked timestamps use colon');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){await evaluate(`document.querySelector('#gs-wind-map-updated').scrollIntoView({block:'center',behavior:'instant'})`);await sourceAuditViewport('p08-calendar-cache-updated');}
  await evaluate(`if(document.querySelector('#gs-show-areas').checked)document.querySelector('#gs-show-areas').click()`);
  await visualViewport('p18-route-extremes-mobile','#gs-map-wrap');
  await visualEvidence('p08-p18-map-status-mobile','#gs-map-wrap');
  // P03/P05/P10/P13: exercise completed route at wide and compact sizes.
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate(`(()=>{const q=s=>document.querySelector(s);if(q('#gs-show-areas').checked)q('#gs-show-areas').click();const slider=q('#gs-play-time');slider.value=slider.max;slider.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`document.querySelectorAll('#gs-passed-wind .world-wind-season-ring').length>0`),'Completed route rings are present');
  const mapProof=await evaluate(`(()=>{const q=s=>document.querySelector(s),overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;const labels=[...document.querySelectorAll('.world-destination-name,.world-destination-date')].map(e=>e.getBoundingClientRect());const bubbles=[...document.querySelectorAll('.world-passed-wind')];const clear=bubbles.every(b=>labels.every(l=>!overlap(b.querySelector('.world-wind-season-ring').getBoundingClientRect(),l)));const consistent=bubbles.every(b=>b.dataset.seasonRisk===q('.plan-leg[data-leg="'+b.dataset.leg+'"]').dataset.risk);const selected=bubbles[0];selected.dispatchEvent(new MouseEvent('click',{bubbles:true}));const active=q('.world-passed-wind[aria-pressed=true]');const ring=active&&getComputedStyle(active.querySelector('.world-wind-selection-ring'));return {clear,consistent,selected:!!active&&ring.stroke!=='none'&&ring.strokeWidth!=='0px',linked:!q('#gs-linked-area').hidden,hasCape:!!q('.world-destination[data-destination=capeTown] .world-destination-dot')};})()`);
  assert.ok(mapProof.clear&&mapProof.consistent&&mapProof.selected&&mapProof.linked&&mapProof.hasCape,JSON.stringify(mapProof));
  await evaluate(`document.querySelector('.world-passed-wind[aria-pressed=true]').focus({preventScroll:true})`);
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
  assert.ok(await evaluate(`(()=>{const e=document.activeElement,r=e?.querySelector('.world-wind-hit')?.getBoundingClientRect();return e?.classList.contains('world-passed-wind')&&e.getAttribute('aria-pressed')==='true'&&r.width>=43.5&&r.height>=43.5;})()`),'Keyboard selection retains focus and bubble has a 44px hit circle');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){await evaluate(`document.querySelector('#gs-map-wrap').scrollIntoView({block:'start',behavior:'instant'})`);await sourceAuditViewport('p03-p05-p10-p13-route-bubbles-desktop');}
  await visualViewport('p14-playback-desktop','#gs-playback');
  await visualViewport('p18-route-extremes-desktop','#gs-map-wrap');
  await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,mobile:false,deviceScaleFactor:1});
  await eventually(()=>evaluate(`(()=>{const q=s=>document.querySelector(s),a=q('.world-route-map-column').getBoundingClientRect(),b=q('.world-route-table-column').getBoundingClientRect(),cape=q('.world-destination[data-destination=capeTown]');return b.left>=a.right&&Math.abs(a.top-b.top)<2&&!!cape.querySelector('.world-destination-name')&&Number(cape.dataset.labelDistance)<=150;})()`),'P13 and P15: Cape Town label close to its marker and comparison table to right on a wide screen');
  await visualViewport('p13-p15-wide-route-and-table','.world-route-comparison');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   for(const [width,height,name] of [[844,390,'landscape'],[768,1024,'tablet']]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
    await visualEvidence('p03-p15-map-'+name,'#gs-map-wrap');
   }
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  // P04/P16: when viewing the route alone, unused polar space is cropped.
  await evaluate(`document.querySelector('#gs-plan-area-reset').click()`);
  const mapCrop=await evaluate(`(()=>{const q=s=>document.querySelector(s),map=q('#gs-map'),crop=map.getBoundingClientRect().height;q('#gs-show-areas').click();const full=map.getBoundingClientRect().height;q('#gs-show-areas').click();return {crop,full};})()`);
  assert.ok(mapCrop.crop<mapCrop.full,JSON.stringify(mapCrop));
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){await evaluate(`document.querySelector('#gs-map-wrap').scrollIntoView({block:'start',behavior:'instant'})`);await sourceAuditViewport('p04-p06-p16-route-map-desktop');await evaluate(`document.querySelector('.world-route-comparison').scrollIntoView({block:'start',behavior:'instant'})`);await sourceAuditViewport('p15-comparison-desktop');}
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),slider=q('#gs-play-time');slider.value=slider.max;slider.dispatchEvent(new Event('input',{bubbles:true}));const n=q('#gs-passed-wind').children.length,first=q('#gs-passed-wind [role=button]');first?.dispatchEvent(new MouseEvent('click',{bubbles:true}));const details=!q('#gs-passed-detail').hidden&&q('#gs-passed-detail').textContent.includes('5-årsmaks.');const date=q('#gs-play-date').textContent;q('#gs-clear-wind').click();const cleared=!q('#gs-passed-wind').children.length&&q('#gs-play-date').textContent===date&&q('#gs-passed-detail').hidden;q('#gs-restart').click();return n>0&&details&&cleared&&!q('#gs-passed-wind').children.length&&q('#gs-plan-summary-a').parentElement.contains(q('#gs-start-a'))&&q('#gs-map-wrap').contains(q('#gs-plan-distance'));})()`),'Completed route badges selectable, clearable independently, and reset on restart');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),region=q('#gs-plan-regions [data-plan-region=pacific]');region.dispatchEvent(new MouseEvent('click',{bubbles:true}));const ok=region.getAttribute('aria-pressed')==='true'&&q('#gs-selected-leg').textContent.includes('Stillehavet');q('#gs-plan-area-reset').click();return ok;})()`),'Ocean planning area selectable without clicking a route segment');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`document.querySelector('#gs-plan-regions [data-plan-region=pacific]').dispatchEvent(new MouseEvent('click',{bubbles:true}))`);
   await visualViewport('p06-p07-selected-ocean-mobile','#gs-map-wrap');
   await visualViewport('p07-linked-area-mobile','#gs-selected-leg');
   await evaluate(`document.querySelector('#gs-season-overview').open=true`);
   assert.ok(await evaluate(`document.querySelectorAll('#gs-month-view [aria-pressed=true]').length>1&&document.querySelectorAll('#gs-body .active-row').length>1`),'P07 actual monthly list marks linked regions');
   await visualViewport('p07-monthly-list-mobile','#gs-linked-area');
   await visualViewport('p07-monthly-list-selected-mobile','#gs-month-view [aria-pressed=true]');
   await evaluate(`document.querySelector('#gs-season-overview').open=false`);
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
   await visualViewport('p06-p07-selected-ocean-desktop','#gs-map-wrap');
   await evaluate(`document.querySelector('#gs-plan-area-reset').click()`);
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  }
  await evaluate(`window.fetch=window.__routeFetch;delete window.__routeFetch;document.querySelector('#gs-show-route').click()`);
  assert.ok(await evaluate('document.querySelector("#gs-playback").hidden && document.querySelector("#gs-destination-labels").style.display==="none"'),'Route toggle hides simulation and labels');
  await evaluate(`document.querySelector('#gs-show-route').click();document.querySelector('#gs-plan-rows button').click()`);
  assert.ok(await evaluate(`!document.querySelector('#gs-selected-leg').hidden&&document.querySelector('#gs-routes .plan-leg.active')!==null`),'Route leg and map highlight');
  const areaSelection=await evaluate(`(()=>{
   const root=document.querySelector('#grace-world-seasons'),q=s=>root.querySelector(s),all=[...root.querySelectorAll('#gs-plan-rows tr[data-leg]')].map(r=>r.dataset.leg),summary=q('#gs-plan-summary-a').textContent,dist=q('#gs-plan-distance').textContent;
   const reset=q('#gs-plan-area-reset'),leg=root.querySelector('#gs-routes .plan-leg[data-area="pacific"]'),legId=leg.dataset.leg;leg.dispatchEvent(new MouseEvent('click',{bubbles:true}));
   const fromMap=!reset.hidden&&!q('#gs-plan-area')&&root.querySelector('#gs-routes .plan-leg.active')?.dataset.leg===legId&&[...root.querySelectorAll('#gs-plan-rows tr[data-leg]')].every(r=>r.dataset.area==='pacific');
   const groups=[...root.querySelectorAll('#gs-plan-rows .plan-region-heading')].map(r=>r.dataset.area);
   const other=[...root.querySelectorAll('#gs-routes .plan-leg[data-area="pacific"]')].find(l=>l.dataset.leg!==legId);let precise=false;if(other){const id=other.dataset.leg;other.click?other.click():other.dispatchEvent(new MouseEvent('click',{bubbles:true}));precise=root.querySelector('#gs-routes .plan-leg.active')?.dataset.leg===id;}
   reset.click();
   const restored=JSON.stringify(all)===JSON.stringify([...root.querySelectorAll('#gs-plan-rows tr[data-leg]')].map(r=>r.dataset.leg))&&q('#gs-plan-summary-a').textContent===summary&&q('#gs-plan-distance').textContent===dist;
   const regionHeadings=root.querySelectorAll('#gs-plan-rows .plan-region-heading').length;
   q('#gs-season-overview').open=false;
   return {fromMap,groups,restored,regionHeadings,precise,resetHidden:reset.hidden};
  })()`);
  assert.ok(areaSelection.fromMap&&areaSelection.restored&&areaSelection.precise&&areaSelection.resetHidden&&areaSelection.regionHeadings>1);assert.deepEqual(areaSelection.groups,['pacific']);
  console.log('PASS Stage D calendar: closed overview, region grouping, map selection, restored full itinerary and unchanged A/B calculations');

  await stage4Navigate('trim');await evaluate(`document.querySelector('[data-trim-wind="12"]').click();document.querySelector('[data-trim-angle="90"]').click();document.querySelector('input[name=grace-trim-sea][value=waves]').click()`);
  assert.equal(await evaluate(`document.querySelector('#trim-wind').value`),'12');assert.equal(await evaluate(`document.querySelector('#trim-twa').value`),'90');
  assert.ok(await evaluate(`document.querySelector('#trim-advice').textContent.length>0&&document.querySelector('#trim-reef-recommendation').textContent.length>0`),'Trim and reef guidance updates');
  await evaluate(`(()=>{const panel=document.querySelector('.trim-dmi-select');panel.open=true;window.savedTrimDmi=GraceDmi.observeCurrentWind;GraceDmi.observeCurrentWind=async(pos)=>{window.trimDmiPosition=pos;const at=new Date().toISOString();return {speed:7.2,stationId:'TEST',stationName:'Trim-teststation',distanceKm:3.4,observedAt:at,fetchedAt:at,gust:{value:11,stationName:'Vindstød-teststation',distanceKm:4.5,observedAt:at,fetchedAt:at}};};})()`);
  await eventually(()=>evaluate(`document.querySelector('#trim-dmi-place').options.length===1`),'Trim initially offers GPS only');
  await stage4Input('trim-dmi-search','Holbæk');
  await eventually(()=>evaluate(`document.querySelector('#trim-dmi-place').options.length>1&&document.querySelector('#trim-dmi-place').options.length<=6`),'Bounded common location search');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await visualViewport('p46-trim-location-search-mobile','.trim-dmi-select');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  }
  await evaluate(`(()=>{const select=document.querySelector('#trim-dmi-place');select.value=[...select.options].find(o=>o.textContent.includes('Holbæk Marina')).value;document.querySelector('#trim-dmi-fetch').click();})()`);
  await eventually(()=>evaluate(`document.querySelector('#trim-wind').value==='7.2'&&!document.querySelector('#trim-dmi-fetch').disabled`),'Manual trim DMI retrieval');
  assert.ok(await evaluate(`document.querySelector('#trim-wind-source').textContent.includes('Trim-teststation')&&document.querySelector('#trim-gust-source').textContent.includes('Vindstød-teststation')&&document.querySelector('#trim-dmi-status').textContent.includes('Netop opdateret')&&document.querySelector('#trim-twa').value==='90'&&document.querySelector('input[name=grace-trim-sea][value=waves]').checked`),'Station source, relative fetch time, unchanged course and sea state');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),b=q('#trim-bft'),slider=q('#trim-wind'),panel=q('.trim-dmi-select');return b.getBoundingClientRect().bottom<=slider.getBoundingClientRect().top+1&&b.textContent===GraceLog.windClass(7.2).label+' · '+GraceLog.windClass(7.2).force+' Bft'&&panel.contains(q('#trim-wind-source'))&&panel.contains(q('#trim-gust-source'))&&q('#trim-wind-origin').textContent==='DMI-måling'&&q('#trim-gust-origin').textContent==='DMI-måling'&&q('[data-view=trim] .trim-menu-icon').querySelectorAll('circle').length===3;})()`),'P45, P47, P71 classifications, compact source and menu icon');
  await evaluate(`document.querySelector('[data-trim-wind="12"]').click();GraceDmi.observeCurrentWind=window.savedTrimDmi;delete window.savedTrimDmi;document.querySelector('.trim-dmi-select').open=false`);
  assert.ok(await evaluate(`document.querySelector('#trim-wind-origin').textContent==='Manuel'&&document.querySelector('#trim-gust-origin').textContent==='DMI-måling'&&document.querySelector('#trim-bft').textContent===GraceLog.windClass(12).label+' · '+GraceLog.windClass(12).force+' Bft'`),'Manual wind does not change gust origin');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await evaluate(`document.querySelector('.trim-speed-context').scrollIntoView({block:'center',behavior:'instant'})`);await sourceAuditViewport('p45-p47-trim-class-source-mobile');await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});}
  await visualEvidence('p71-trim-menu-icon-desktop','nav [data-view=trim]');
  assert.ok(await evaluate(`document.querySelector('#trim-wind-source').hidden&&document.querySelector('#trim-dmi-status').textContent.includes('justeret')`),'Manual override distinguishes previously fetched value');
  await evaluate(`document.querySelector('#trim-line-main button').click();document.querySelector('[data-line-action=haul]').click()`);
  assert.ok(await evaluate(`!document.querySelector('#trim-line-result').hidden&&document.querySelector('#trim-line-name').textContent.length>0&&document.querySelector('[data-line-action=haul]').getAttribute('aria-pressed')==='true'`),'Trim line and direction selection');
  await evaluate(`document.querySelector('[data-line-action=ease]').click()`);
  assert.equal(await evaluate(`document.querySelector('[data-line-action=ease]').getAttribute('aria-pressed')`),'true');

  await stage4Navigate('boat');
  await evaluate(`document.querySelector('[data-tech-section=specs]').click()`);
  const specGroup='Testkategori – usædvanligt langt navn',specValue='Testoplysning – UniktSøgeord – må aldrig oversættes';
  await stage4Click('spec-new');assert.ok(await evaluate(`document.querySelector('#spec-edit').open`));
  await stage4Input('spec-group',specGroup);await stage4Input('spec-label','Vind');await stage4Input('spec-value',specValue);await stage4Input('spec-source','Testkilde');
  await evaluate(`document.querySelector('#spec-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.boatSpecs?.some(r=>r.group===specGroup&&r.value===specValue);},'Save technical register entry');
  await eventually(()=>evaluate(`!document.querySelector('#spec-edit').open`),'Register editor closes');
  await stage4Input('spec-search','UniktSøgeord');
  assert.equal(await evaluate(`document.querySelectorAll('#spec-list .spec-section:not([hidden])').length`),1);
  assert.ok(await evaluate(`document.querySelector('#spec-list .spec-section:not([hidden])').open`),'Search expands matching category');
  await stage4Input('spec-search','__ingen_match__');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),b=q('#spec-empty .filter-reset');if(!b)return false;b.click();return !q('#spec-search').value&&!q('#spec-empty').children.length&&!!q('#spec-list .spec-section:not([hidden])')&&document.activeElement===q('#spec-search');})()`),'Technical register search recovery');
  await stage4Input('spec-search','UniktSøgeord');
  await evaluate(`document.querySelector('#spec-list .spec-section:not([hidden]) .spec-actions .spec-menu-trigger').click()`);
  assert.ok(await evaluate(`document.querySelector('#spec-actions-dialog').open&&document.querySelectorAll('#spec-actions-list .spec-arrow').length===2&&!!document.querySelector('#spec-actions-list .stage5-spec-delete')`),'Compact menu retains edit, move and delete');
  await evaluate(`document.querySelector('#spec-actions-list .spec-edit-action').click()`);
  assert.equal(await evaluate(`document.querySelector('#spec-value').value`),specValue);
  // Existing edit, move and delete functions must be available only in the compact action dialog.
  assert.ok(await evaluate(`(()=>{const row=document.querySelector('.spec-section:not([hidden]) tr:not([hidden])'),trigger=row.querySelector('.spec-menu-trigger');return row.querySelectorAll('button').length===1&&trigger.getBoundingClientRect().width>=44;})()`),'Technical row has exactly one large compact action trigger');
  await stage4Input('spec-value',specValue+' redigeret');await evaluate(`document.querySelector('#spec-form').requestSubmit()`);
  await eventually(async()=>{const d=await stage4Read();return d.boatSpecs?.some(r=>r.group===specGroup&&r.value===specValue+' redigeret');},'Edit technical register');
  await eventually(()=>evaluate(`!document.querySelector('#spec-edit').open`),'Edited register editor closes');

  // A custom interval remains opt-in, editable and saved using the existing register.
  await evaluate(`document.querySelector('[data-tech-section=hours]').click();document.querySelector('#maintenance-interval-editor').open=true`);
  await stage4Input('maintenance-task','Testinterval');await stage4Input('maintenance-last','10');await stage4Input('maintenance-period','100');
  await evaluate(`document.querySelector('#maintenance-interval-form').requestSubmit()`);
  assert.ok(await evaluate(`JSON.parse(localStorage.getItem('Grace.Companion.MaintenanceIntervals.v1')).some(r=>r.name==='Testinterval'&&r.interval===100)`));
  await evaluate(`document.querySelector('#maintenance-items .revision-row button').click()`);
  assert.ok(await evaluate(`document.querySelector('#maintenance-interval-editor').open`));
  await stage4Input('maintenance-period','120');await evaluate(`document.querySelector('#maintenance-interval-form').requestSubmit()`);
  assert.ok(await evaluate(`JSON.parse(localStorage.getItem('Grace.Companion.MaintenanceIntervals.v1')).some(r=>r.name==='Testinterval'&&r.interval===120)`));
  await evaluate(`document.querySelector('[data-tech-section=service]').click();document.querySelector('#maintenance-service-intervals .revision-row button').click()`);
  await stage4Input('maintenance-when','2025-12-31');await stage4Input('maintenance-last','110');await stage4Input('maintenance-comment','Fiktiv motortjeneste');
  await evaluate(`document.querySelector('#maintenance-interval-form').requestSubmit()`);
  assert.ok(await evaluate(`JSON.parse(localStorage.getItem('Grace.Companion.MaintenanceIntervals.v1')).some(r=>r.name==='Testinterval'&&r.history?.[0]?.meter===110)`),'Service history records actual engine hours');
  await evaluate(`document.querySelector('[data-tech-section=service]').click()`);
  // Save a genuine partial service and then a completed service in the isolated test profile.
  await evaluate(`(()=>{const d=document.querySelector('[data-service-item="oil"]');d.open=true;const c=d.querySelector('input[type=checkbox]');c.click();d.querySelector('.maintenance-work .button-row button').click()})()`);
  await eventually(async()=>{const d=await stage4Read();return d.maintenanceBook?.items?.oil?.draft?.done?.length===1;},'Save intermediate service draft');
  await evaluate(`(()=>{const d=document.querySelector('[data-service-item="oil"]');d.open=true;for(const c of d.querySelectorAll('input[type=checkbox]'))if(!c.checked)c.click();const date=d.querySelector('input[type=date]'),meter=d.querySelector('input[type=number]');date.value='2025-01-01';date.dispatchEvent(new Event('input',{bubbles:true}));meter.value='100';meter.dispatchEvent(new Event('input',{bubbles:true}));d.querySelector('.maintenance-work .button-row button:last-child').click()})()`);
  await eventually(async()=>{const d=await stage4Read();return d.maintenanceBook?.items?.oil?.history?.some(h=>h.meter===100&&h.when==='2025-01-01');},'Complete recorded service');
  await eventually(()=>evaluate(`document.querySelector('[data-service-item="oil"] .maintenance-history')!==null`),'Service history visible');
  assert.ok(await evaluate(`document.querySelector('.stage5-maintenance-state[data-state=due] .stage5-count').textContent!=='0'`),'Known overdue service shown separately from missing history');

  // Private seasonal-import fixture: never use the owner's workbook.
  await evaluate(`document.querySelector('[data-tech-section=season]').click()`);
  await evaluate(`(()=>{const row={id:'season-test',kind:'task',phase:'water',section:'Testafsnit',subsection:'Fiktiv kategori',title:'Fiktivt kontrolpunkt',serviceLinks:['oil'],instruction:'Testvejledning',status:'open',remember:true,critical:true,history:[{id:'seed-old',date:'2025-11-07',status:'done',comment:'Historisk testkommentar',sourceStatus:'07-11-2025'}],note:'',parts:['test-part'],images:['test-picture'],source:{sheet:'Fiktivt ark',row:4},cells:[{cell:'A4',value:'Original testtekst',link:'https://example.com/fixture',highlight:true}],highlight:true};
   const plan={version:1,season:'2026/27',rows:[row,{...row,id:'land-test',phase:'land',section:'Landtest',critical:false,serviceLinks:[],cells:[],history:[],parts:[],images:[]}],parts:[{id:'test-part',name:'Fiktiv reservedel',number:'123',application:'Test',note:'',price:'',statusText:'',purchased:false,needed:false,source:null,cells:[]}],pictures:[{id:'test-picture',name:'Fiktivt foto',source:null,data:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aL1sAAAAASUVORK5CYII='}]};
   window.seasonFixture={version:1,type:'grace-maintenance-plan',plan};const files=new DataTransfer();files.items.add(new File([JSON.stringify(window.seasonFixture)],'synthetic-season.json',{type:'application/json'}));const input=document.querySelector('#checklist-import-file');input.files=files.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`[...document.querySelectorAll('#season-checklist button')].some(b=>b.textContent==='Importér og gem')`),'Season import preview');
  await evaluate(`[...document.querySelectorAll('#season-checklist button')].find(b=>b.textContent==='Importér og gem').click()`);
  await eventually(async()=>{const d=await stage4Read();return d.maintenancePlan?.rows.length===2;},'Season import preserved in primary database');
  assert.ok(await evaluate(`document.querySelector('[data-gc-phase=all]').getAttribute('aria-pressed')==='true'&&document.querySelectorAll('#season-checklist .gc-group').length===2`),'All phases and sections shown by default');
  await evaluate(`(()=>{const search=document.querySelector('#season-checklist input[type=search]');search.value='__ingen_match__';search.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  assert.ok(await evaluate(`(()=>{const live=document.querySelector('#maintenance-results-live'),search=document.querySelector('#season-checklist input[type=search]');window.statusTestMaintenanceNode=live;return live.getAttribute('role')==='status'&&live.textContent.startsWith('0 af ')&&document.activeElement===search;})()`),'Maintenance empty result is announced without losing search context');

  assert.ok(await evaluate(`(()=>{const host=document.querySelector('#season-checklist'),b=host.querySelector('.filter-recovery-actions .filter-reset');if(!b||b.getBoundingClientRect().height<43||b.closest('details'))return false;b.click();return host.querySelectorAll('.gc-group').length===2&&host.querySelector('input[type=search]').value===''&&document.activeElement===host.querySelector('input[type=search]');})()`),'Checklist recovery is visible outside the advanced filter and restores all phases');

  assert.ok(await evaluate(`window.statusTestMaintenanceNode===document.querySelector('#maintenance-results-live')&&document.querySelector('#maintenance-results-live').textContent.startsWith('2 af ')`),'Reset updates the same connected live region');await evaluate(`delete window.statusTestMaintenanceNode`);
  await evaluate(`for(const key of ['images','parts','links','history'])document.querySelector('[data-gc-content-filter='+key+']').click()`);
  await eventually(()=>evaluate(`!!document.querySelector('[data-checklist-id=season-test]')&&!document.querySelector('[data-checklist-id=land-test]')`),'Combined content filters');
  await evaluate(`for(const key of ['images','parts','links','history'])document.querySelector('[data-gc-content-filter='+key+']').click();document.querySelector('[data-gc-phase=water]').click()`);
  await eventually(()=>evaluate(`!!document.querySelector('[data-checklist-id=season-test]')`),'Season task visible');
  assert.equal(await evaluate(`document.querySelectorAll('[data-checklist-id=land-test]').length`),0,'Phase filter hides land task');
  assert.ok(await evaluate(`(()=>{const c=document.querySelector('[data-checklist-id=season-test] input[type=checkbox]');return c.getBoundingClientRect().width>=44&&c.getBoundingClientRect().height>=44})()`),'Large touch target');
  await evaluate(`(()=>{let d=document.querySelector('[data-checklist-id=season-test] details');d.open=true;const c=d.querySelector('textarea');c.value='Ny fiktiv kommentar';c.dispatchEvent(new Event('input',{bubbles:true}));const m=d.querySelector('input[type=number]');m.value='123.4';m.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-checklist-id=season-test] input[type=checkbox]').click()})()`);
  await eventually(async()=>{const r=(await stage4Read()).maintenancePlan.rows[0];return r.status==='done'&&r.note==='Ny fiktiv kommentar'&&r.history.length===2&&r.history[1].meter===123.4;},'Complete task, local date, note and prior history');
  await eventually(()=>evaluate(`document.querySelector('[data-checklist-id=season-test] input[type=checkbox]').checked`),'Completion visible');
  await evaluate(`document.querySelector('[data-checklist-id=season-test] details').open=true`);
  assert.ok(await evaluate(`(()=>{const row=document.querySelector('[data-checklist-id=season-test]'),heading=row.closest('.gc-group').querySelector(':scope > summary'),style=getComputedStyle(heading),nav=document.querySelector('#boat-tech-nav');return style.position==='sticky'&&Number.parseFloat(style.top)>=nav.getBoundingClientRect().height-1&&getComputedStyle(heading.parentElement).overflowY==='visible'})()`),'Checklist grouping header is sticky under the technical navigation');
  await eventually(()=>evaluate(`document.querySelector('[data-checklist-id=season-test] img')?.src.startsWith('data:image/png')`),'Local reference image');
  await evaluate(`document.querySelector('[data-checklist-id=season-test] .gc-image-button').click()`);
  assert.ok(await evaluate(`document.querySelector('.gc-image-dialog').open`),'Reference picture enlargement');
  await evaluate(`document.querySelector('.gc-image-dialog button').click();document.querySelector('[data-checklist-id=season-test] .gc-part button').click()`);
  assert.ok(await evaluate(`document.querySelector('[data-checklist-part-id=test-part]')&&document.querySelector('[data-gc-view=parts]').getAttribute('aria-pressed')==='true'`),'Exact linked part opened');
  await evaluate(`document.querySelector('.gc-part-usage').open=true;document.querySelector('[data-gc-part-usage=season-test]').click()`);
  assert.ok(await evaluate(`!!document.querySelector('[data-checklist-id=season-test]')&&!!document.querySelector('.gc-related-context button')`),'Part usage follows exact linked checklist row');
  await evaluate(`document.querySelector('.gc-related-context button').click()`);
  assert.ok(await evaluate(`!!document.querySelector('[data-checklist-part-id=test-part]')`),'Part usage return restores the selected part');
  await evaluate(`[...document.querySelectorAll('#season-checklist button')].find(b=>b.textContent==='Tilbage til servicepunkt').click()`);
  assert.ok(await evaluate(`document.querySelector('[data-checklist-id=season-test] details').open`),'Back to original expanded task');
  await evaluate(`document.querySelector('[data-checklist-id=season-test] .gc-part input[type=checkbox]').click()`);
  await eventually(async()=>{const d=await stage4Read();return d.maintenancePlan.parts[0].needed;},'Linked item on shopping list');
  assert.ok(await evaluate(`GraceTripSyncStore.fullSnapshot().registers.maintenancePlan.rows.length===2`),'Season register in full private sync snapshot');
  // The source is a real synthetic completed checklist entry, not a second service completion.
  await evaluate(`(()=>{document.querySelector('[data-tech-section=service]').click();const d=document.querySelector('[data-service-item=oil]');d.open=true})()`);
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('[data-service-item=oil]'),first=document.querySelector('[data-service-item=first-drive]');return !!d.querySelector('[data-service-imported-history=oil]')&&d.querySelector('[data-service-imported-history=oil]').textContent.includes('Ny fiktiv kommentar')&&[...d.querySelectorAll('.maintenance-check input')].every(c=>!c.checked)&&(first.dataset.deadlineState!=='due'||first.querySelector('summary').textContent.includes('Dokumentation for første service mangler'));})()`),'Imported dated work visible in service without automatically marking service complete');
  await evaluate(`document.querySelector('[data-service-item=oil] [data-service-related=oil]').click()`);
  assert.ok(await evaluate(`document.querySelector('#gc-service-filter').value==='oil'&&!!document.querySelector('[data-checklist-id=season-test]')&&!document.querySelector('[data-checklist-id=land-test]')`),'Service-to-checklist link filters by selected service');
  assert.ok(await evaluate(`!document.querySelector('#boat-tech-back').hidden&&document.querySelector('#boat-tech-context').textContent.includes('Vedligeholdelsesplan')`),'Cross-reference navigation shows context and return action');
  await evaluate(`document.querySelector('#boat-tech-back').click()`);
  assert.ok(await evaluate(`document.querySelector('[data-service-item=oil]').open&&!document.querySelector('#maintenance-plan').hidden`),'Return restores original service item');
  await evaluate(`document.querySelector('[data-service-item=oil] [data-service-related=oil]').click()`);
  await evaluate(`(()=>{const r=document.querySelector('[data-checklist-id=season-test]');r.querySelector('details').open=true;r.querySelector('[data-gc-service-reuse=oil]').click()})()`);
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('[data-service-item=oil]');return d.open&&d.querySelector('input[type=date]').value!==''&&Number(d.querySelector('input[type=number]').value)===123.4&&d.querySelector('textarea').value==='Ny fiktiv kommentar'&&d.querySelector('.service-evidence').textContent.includes('Fiktivt kontrolpunkt')&&[...d.querySelectorAll('.maintenance-check input')].every(c=>!c.checked)&&d.querySelector('.maintenance-work .button-row button:last-child').disabled;})()`),'Checklist record pre-fills service without checking any service activity');
  await evaluate(`document.querySelector('[data-service-item=oil] .maintenance-work .button-row button').click()`);
  await eventually(async()=>{const item=(await stage4Read()).maintenanceBook.items.oil;return item.history.length===1&&item.draft?.checklistRefs?.[0]?.rowId==='season-test'&&item.draft.done.length===0;},'Draft preserves checklist evidence without resetting service deadline');
  await evaluate(`(()=>{const d=document.querySelector('[data-service-item=oil]');for(const c of d.querySelectorAll('.maintenance-check input'))if(!c.checked)c.click();d.querySelector('.maintenance-work .button-row button:last-child').click()})()`);
  await eventually(async()=>{const item=(await stage4Read()).maintenanceBook.items.oil;return item.history.length===2&&item.history.some(h=>h.meter===123.4&&h.checklistRefs?.[0]?.rowId==='season-test')&&!item.draft;},'Only explicit full service posts the linked record');
  await evaluate(`(()=>{const d=document.querySelector('[data-service-item=oil]');d.querySelector('.maintenance-history').open=true;d.querySelector('.maintenance-history .service-evidence-row button').click()})()`);
  assert.ok(await evaluate(`!!document.querySelector('[data-checklist-id=season-test] details[open]')&&!document.querySelector('[data-checklist-id=land-test]')`),'Return from service history to exact source item');

  await evaluate(`document.querySelector('[data-tech-section=report]').click();document.querySelector('#maint-report-photos').click()`);
  assert.ok(await evaluate(`document.querySelector('#maintenance-report-preview').textContent.includes('Ny fiktiv kommentar')&&document.querySelector('#maintenance-report-preview').textContent.includes('Fiktiv motortjeneste')&&document.querySelector('#maintenance-report-preview').textContent.includes('Tjekpunktshenvisning')&&!!document.querySelector('#maintenance-report-preview img')`),'Unified service report with local photos and notes');
  assert.ok(await evaluate(`document.querySelectorAll('#maintenance-report-preview .gc-report-section').length>=3`),'Report groups records by provenance and section');
  await evaluate(`(()=>{const q=s=>document.querySelector(s),t=q('#maint-report-topic');t.value='season';t.dispatchEvent(new Event('change',{bubbles:true}));q('#maint-report-planned').click()})()`);
  assert.ok(await evaluate(`(()=>{const h=document.querySelector('#maintenance-report-preview');return h.textContent.includes('Ny fiktiv kommentar')&&!h.textContent.includes('Fiktiv motortjeneste')&&!!h.querySelector('.gc-report-planned')&&h.textContent.includes('Seneste motortæller')})()`),'Report can distinguish seasonal history from current service status');
  await evaluate(`(()=>{const q=s=>document.querySelector(s),t=q('#maint-report-topic');t.value='all';t.dispatchEvent(new Event('change',{bubbles:true}));q('#maint-report-planned').click()})()`);
  await evaluate(`window.testPrint=window.print;window.print=()=>{window.printReportSeen=!!document.querySelector('#maintenance-print-report');window.dispatchEvent(new Event('afterprint'))};document.querySelector('#maint-report-print').click()`);
  await eventually(()=>evaluate(`window.printReportSeen&&!document.querySelector('#maintenance-print-report')`),'Print report and cleanup');
  await evaluate(`window.print=window.testPrint;document.querySelector('#maint-report-photos').click();document.querySelector('[data-tech-section=overview]').click()`);
  await evaluate(`(()=>{document.querySelector('[data-tech-section=season]').click();const plan=structuredClone(window.seasonFixture.plan),base=plan.rows[0];plan.rows.push({...base,id:'reference-test',title:'Se andet sted (test)',status:'elsewhere',referenceTargets:['season-test'],history:[],parts:[],images:[],cells:[]},{...base,id:'moment-test',kind:'reference',phase:'reference',section:'Moment test',title:'Fiktiv montage',status:'open',history:[],parts:[],images:[],cells:[],momentSpec:{category:'Test',application:'Test',component:'Fiktiv fastgørelse',value:'Fiktiv montageværdi',condition:'Kilde kræves',source:'Fiktiv testkilde',confirmed:false}});const files=new DataTransfer();files.items.add(new File([JSON.stringify({type:'grace-maintenance-plan',version:1,plan})],'synthetic-links.json',{type:'application/json'}));const input=document.querySelector('#checklist-import-file');input.files=files.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`[...document.querySelectorAll('#season-checklist button')].some(b=>b.textContent==='Importér og gem')`),'Linked plan import preview');
  await evaluate(`[...document.querySelectorAll('#season-checklist button')].find(b=>b.textContent==='Importér og gem').click()`);
  await eventually(async()=>{const d=await stage4Read();return d.maintenancePlan?.rows.length===4;},'Linked plan import persisted');
  await evaluate(`document.querySelector('[data-gc-phase=water]').click();document.querySelectorAll('#season-checklist .gc-group').forEach(d=>d.open=true)`);
  await eventually(()=>evaluate(`!!document.querySelector('[data-checklist-id=reference-test]')`),'Reference item visible');
  assert.ok(await evaluate(`(()=>{const r=document.querySelector('[data-checklist-id=reference-test]');r.querySelector('details').open=true;return !r.querySelector('input[type=checkbox]')&&r.textContent.includes('Tilknyttet arbejde udført')})()`),'Reference displays original status without duplicate completion control');
  await evaluate(`document.querySelector('[data-gc-view=moment]').click();document.querySelectorAll('#season-checklist .gc-group').forEach(d=>d.open=true)`);
  await eventually(()=>evaluate(`!!document.querySelector('[data-checklist-id=moment-test]')`),'Dedicated torque register displays entry');
  assert.ok(await evaluate(`(()=>{const r=document.querySelector('[data-checklist-id=moment-test]');r.querySelector('details').open=true;return r.textContent.includes('Fiktiv montageværdi')&&r.textContent.includes('kontrollér')})()`),'Torque register shows source caution');
  await evaluate(`document.querySelector('[data-gc-view=tasks]').click();document.querySelector('[data-tech-section=overview]').click()`);
  console.log('PASS seasonal maintenance import, phase filter, touch target, completion, original history, offline image, shopping list and private sync registration');
  const stage5Failures=[];
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   const result=await evaluate(`(async()=>{const failures=[],old=GracePreferences.get(),frame=()=>new Promise(r=>requestAnimationFrame(r)),go=v=>document.querySelector('nav [data-view='+v+']').click();
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&(!e.closest('details:not([open])')||e===e.closest('details:not([open])').querySelector(':scope>summary'));
    function check(v,mode,which,root){
     const w=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;
     const controls=[...root.querySelectorAll('button:not([disabled]),summary,select,input:not([type=hidden],[type=radio],[type=checkbox],[disabled]),textarea,a.button,label:has(>input[type=checkbox]),label:has(>input[type=radio])')].filter(visible);
     const small=controls.map(e=>{const r=e.getBoundingClientRect();return {text:e.id||e.textContent.trim().slice(0,40),w:r.width,h:r.height}}).filter(r=>r.w<43.5||r.h<43.5);
     const out=controls.filter(e=>{const r=e.getBoundingClientRect();return r.left<-2||r.right>w+2;}).map(e=>e.id||e.textContent.trim().slice(0,30));
     const tables=[...root.querySelectorAll('.table-responsive')].filter(visible).filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.id||e.className);
     if(sw>w+2||small.length||out.length||tables.length)failures.push({v,mode,which,w,sw,small,out,tables});
    }
    for(const mode of ['normal','contrast','night']){
     GracePreferences.apply({language:'da',display:mode},{save:false});
     for(const v of ['calendar','trim','boat']){go(v);await frame();const root=document.querySelector('#view-'+v);
      for(const selector of ['.spec-section:not([hidden])','.maintenance-card','#maintenance-interval-editor','.trim-condition-more','.trim-rose','.trim-feedback']){const d=root.querySelector(selector);if(d)d.open=true}
      await frame();check(v,mode,'page',root);
      if(v==='calendar'){const fold=document.querySelector('#gs-season-overview'),list=document.querySelector('#gs-month-view'),year=document.querySelector('#gs-year-view');
       if(fold.open||visible(list)||visible(year))failures.push({v,mode,reason:'Calendar overview must be closed by default'});
       fold.open=true;await frame();check(v,mode,'expanded calendar overview',root);
       if(visible(list)===visible(year))failures.push({v,mode,reason:'Exactly one expanded calendar layout should be visible'});fold.open=false;
      }
      if(v==='boat'){for(const panel of ['overview','season','hours','service','specs','report']){document.querySelector('[data-tech-section='+panel+']').click();await frame();check(v,mode,'panel:'+panel,root);}document.querySelector('[data-tech-section=specs]').click();document.querySelector('#spec-new').click();await frame();check(v,mode,'dialog',document.querySelector('#spec-edit'));document.querySelector('#spec-close').click();}
     }
    }
    GracePreferences.apply(old,{save:false});return failures;})()`);
   stage5Failures.push(...result.map(f=>({...f,width,height})));
  }
  for(const f of stage5Failures)console.log('STAGE5 layout '+JSON.stringify(f));
  assert.equal(stage5Failures.length,0,'Stage 5 touch targets, responsive layout and tables');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await stage4Navigate('calendar');await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#gs-jump-map').textContent==='Show on map'&&document.querySelector('.stage5-season-badge')?.textContent.includes('Favourable')`),'English calendar labels');
  const calendarHelp=await evaluate(`document.querySelector('.world-wind-help p').textContent`);
  assert.match(calendarHelp,/Typical monthly maximum is the median/);assert.match(calendarHelp,/They do not show a forecast, a safe limit or a gust estimate/);assert.doesNotMatch(calendarHelp,/;/);
  const oldSyncCopy=await evaluate(`(()=>{const n=document.querySelector('#trip-sync-status'),old=n.textContent;n.textContent='Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang · 18.00.';return old;})()`);
  await eventually(()=>evaluate(`document.querySelector('#trip-sync-status').textContent==='Voyages are synchronised. Other registers are awaiting Firebase access · 18:00.'`),'English sync status preserves partial-access limitation');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});document.querySelector('#trip-sync-status').textContent='Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang · 18.00.'`);
  await eventually(()=>evaluate(`document.querySelector('#trip-sync-status').textContent==='Sejladser er synkroniseret. Øvrige registre afventer Firebase-adgang · 18:00.'`),'Danish sync status preserves partial-access limitation');
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false});document.querySelector('#trip-sync-status').textContent=${JSON.stringify(oldSyncCopy)}`);
  console.log('PASS English route wind help and partial sync status with unchanged data and safety caveats');
  await stage4Navigate('trim');await eventually(()=>evaluate(`document.querySelector('.trim-feedback>summary').textContent==='Sail feedback and telltales'`),'English trim label');
  await stage4Navigate('boat');await eventually(()=>evaluate(`document.querySelector('#stage5-maintenance-title').textContent==='Maintenance overview'&&document.querySelector('#spec-search-count').textContent.includes('entries')`),'English technical overview');
  assert.ok(await evaluate(`[...document.querySelectorAll('.spec-table td:first-child')].some(e=>e.textContent==='Vind')`),'User-provided spec field must never be translated');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});window.stage5Confirm=window.confirm;window.confirm=()=>true`);
  await stage4Input('spec-search','UniktSøgeord');await evaluate(`document.querySelector('.spec-section:not([hidden]) .spec-actions .spec-menu-trigger').click();document.querySelector('#spec-actions-list .stage5-spec-delete').click()`);
  await eventually(async()=>{const d=await stage4Read();return !d.boatSpecs?.some(r=>r.group===specGroup);},'Delete only test technical entry');
  await evaluate(`document.querySelector('#maintenance-items .revision-row button:last-child').click();window.confirm=window.stage5Confirm;delete window.stage5Confirm;document.querySelector('#spec-search').value='';document.querySelector('#spec-search').dispatchEvent(new Event('input',{bubbles:true}))`);
  assert.ok(await evaluate(`JSON.parse(localStorage.getItem('Grace.Companion.MaintenanceIntervals.v1')).some(r=>r.name==='Testinterval'&&r.archived&&r.history.length===1)`),'Archive custom interval without losing history');
  const stage5Final=await stage4Read();assert.deepEqual(stage5Final.entries,stage4Final.entries,'Stage 5 changes no synthetic voyages');
  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS Stage 5: matching calendar data, routes and filters, trim controls and guidance, searchable technical register and modal edits, service draft/history and interval operations, seven sizes and all display modes, English labels and unchanged voyages');

  // Stage 6: emergency guide and backup workflow. Only temporary synthetic records and
  // simulated device positions are used. Do not follow any phone or external links.
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate(`window.stage6Geo=Object.getOwnPropertyDescriptor(navigator,'geolocation');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok,fail){fail({code:1})}}});`);
  await stage4Navigate('safety');await stage4Click('safety-locate');
  await eventually(()=>evaluate(`document.querySelector('#safety-gps-value').hidden&&document.querySelector('#safety-gps-status').textContent.includes('Adgang')`),'Denied GPS leaves no trusted position');
  await evaluate(`document.querySelector('#safety-manual').open=true;document.querySelector('#safety-map-box').open=true;document.querySelector('.stage6-routine-vhf').open=false`);
  await stage4Input('safety-manual-lat','93');await stage4Input('safety-manual-lon','11.76');await stage4Click('safety-manual-use');
  assert.ok(await evaluate(`!document.querySelector('#safety-manual-error').hidden&&document.querySelector('#safety-gps-value').hidden`),'Invalid manual position must not be used');
  await stage4Input('safety-manual-lat','55.72');await stage4Click('safety-manual-use');
  assert.ok(await evaluate(`document.querySelector('#safety-pos-mayday').textContent.includes('55 grader 43 komma')&&document.querySelector('#safety-pos-panpan').textContent===document.querySelector('#safety-pos-mayday').textContent&&document.querySelector('#safety-map').dataset.position==='55.720000,11.760000'`),'Manual fix populates both emergency templates and map');
  const stage6MapWidth=await evaluate(`Number(document.querySelector('#safety-map').dataset.mapWidth)`);
  await stage4Click('safety-map-zoom-in');assert.ok(await evaluate(`Number(document.querySelector('#safety-map').dataset.mapWidth)<${stage6MapWidth}`));
  const stage6MapPalette=await evaluate(`(async()=>{const canvas=document.querySelector('#safety-map'),read=()=>Array.from(canvas.getContext('2d').getImageData(1,1,1,1).data),old=GracePreferences.get(),colors=[];for(const display of ['normal','contrast','night']){GracePreferences.apply({language:'da',display},{save:false});await new Promise(r=>requestAnimationFrame(r));colors.push(read());}GracePreferences.apply(old,{save:false});return colors;})()`);
  assert.notDeepEqual(stage6MapPalette[0],stage6MapPalette[2],'Position map must redraw for night mode');
  assert.ok(await evaluate(`[...document.querySelectorAll('#view-safety a[href^="tel:"]')].length>=3`),'Telephone links preserved without placing calls');
  await evaluate(`window.stage6Print=window.print;window.print=()=>{window.dispatchEvent(new Event('beforeprint'));window.stage6Printed=document.querySelector('.stage6-routine-vhf').open;window.dispatchEvent(new Event('afterprint'));};document.querySelector('#safety-print').click();window.print=window.stage6Print;delete window.stage6Print;`);
  assert.ok(await evaluate(`window.stage6Printed&&!document.querySelector('.stage6-routine-vhf').open`),'Print includes routine example and restores folded state');
  await call('Emulation.setEmulatedMedia',{media:'print'});
  assert.ok(await evaluate(`getComputedStyle(document.querySelector('#view-safety .safety-card')).breakInside.includes('avoid')&&getComputedStyle(document.querySelector('#safety-print')).display==='none'`),'Print keeps safety card together and hides print command');
  const safetyPdf=await call('Page.printToPDF',{preferCSSPageSize:true,printBackground:true});assert.ok(safetyPdf.data.length>1000,'Safety print produces a real PDF');
  await call('Emulation.setEmulatedMedia',{media:'screen'});
  await evaluate(`if(window.stage6Geo)Object.defineProperty(navigator,'geolocation',window.stage6Geo);else delete navigator.geolocation;delete window.stage6Geo;`);

  await stage4Navigate('data');
  assert.equal(await evaluate(`document.querySelector('#import-mode').value`),'merge');
  assert.ok(await evaluate(`document.querySelector('#stage6-restore-warning').hidden`));
  assert.ok(await evaluate(`document.querySelector('#restore-choices').hidden`),'No restore options before the file is inspected');
  const stage6Before=await stage4Read();
  assert.ok(await evaluate(`(async()=>{const n=document.querySelector('#backup-scope-live'),focus=document.querySelector('#backup-scope-details summary');focus.focus();const message=n.textContent,changes=[];const observer=new MutationObserver(r=>changes.push(...r));observer.observe(n,{childList:true,characterData:true,subtree:true});document.documentElement.setAttribute('lang',document.documentElement.lang);await Promise.resolve();document.documentElement.setAttribute('lang',document.documentElement.lang);await Promise.resolve();observer.disconnect();return n.getAttribute('role')==='status'&&n.textContent===message&&!changes.length&&document.activeElement===focus})()`),'Backup warning is persistent and unchanged rerenders remain silent');

  // Earlier contrast checks deliberately open all details. Reset only this disclosure before testing keyboard use.
  await evaluate(`document.querySelector('#backup-scope-details').open=false`);
  assert.ok(await evaluate(`(()=>{const s=document.querySelector('#backup-scope-details summary');s.scrollIntoView({block:'center'});s.focus();return document.activeElement===s})()`),'Comparison summary receives keyboard focus');
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
  await eventually(()=>evaluate(`document.querySelector('#backup-scope-details').open`),'Keyboard opens native comparison');
  await evaluate(`document.querySelector('#backup-scope-details').open=false`);
  assert.deepEqual((await stage4Read()).entries,stage6Before.entries,'Comparison is read-only');

  const stage6DownloadDir=path.join(profile,'stage6-downloads');fs.mkdirSync(stage6DownloadDir);
  await call('Page.setDownloadBehavior',{behavior:'allow',downloadPath:stage6DownloadDir});
  await stage4Click('backup-btn');
  await eventually(()=>evaluate(`!document.querySelector('#backup-confirm-json').hidden&&!document.querySelector('#stage6-json-pending').hidden`),'JSON prepared, not yet confirmed');
  assert.equal((await stage4Read()).backupMeta.lastConfirmedAt,stage6Before.backupMeta.lastConfirmedAt,'Preparing JSON must not count as confirmation');
  const stage6JsonFile=await eventually(()=>fs.readdirSync(stage6DownloadDir).find(f=>f.endsWith('.json')),'Actual synthetic JSON download');
  const stage6Json=JSON.parse(fs.readFileSync(path.join(stage6DownloadDir,stage6JsonFile),'utf8'));
  assert.equal(stage6Json.entries.length,stage6Before.entries.length,'Downloaded logbook contains synthetic voyages');
  assert.deepEqual(stage6Json.maintenancePlan,stage6Before.maintenancePlan,'JSON backup retains the entire seasonal checklist');
  assert.ok(['entries','refuels','standaloneNotes','crewNames','portChanges','hiddenRecentDestinations','boatSpecs','maintenanceBook','maintenancePlan'].every(k=>Object.hasOwn(stage6Json,k)));
  assert.ok(['boatProfile','displayPreferences','session','drafts'].every(k=>!Object.hasOwn(stage6Json,k)));
  await evaluate(`window.stage6Confirm=window.confirm;window.confirm=()=>{throw Error('Duplicate confirmation dialog');}`);await stage4Click('backup-confirm-json');
  await eventually(()=>evaluate(`document.querySelector('#stage6-json-pending').hidden&&document.querySelector('#stage6-json-verified').dataset.confirmed==='true'`),'JSON confirmation and top status agree');
  assert.notEqual((await stage4Read()).backupMeta.lastConfirmedAt,stage6Before.backupMeta.lastConfirmedAt);
  await stage4Click('project-backup-btn');
  await eventually(()=>evaluate(`!document.querySelector('#backup-confirm-zip').hidden&&!document.querySelector('#stage6-zip-pending').hidden`),'ZIP prepared, not yet confirmed');
  assert.equal(await evaluate(`document.querySelector('#stage6-zip-verified').dataset.confirmed`),'false');
  const stage6ZipFile=await eventually(()=>fs.readdirSync(stage6DownloadDir).find(f=>f.endsWith('.zip')),'Actual synthetic ZIP download');
  assert.equal(fs.readFileSync(path.join(stage6DownloadDir,stage6ZipFile)).subarray(0,2).toString(),'PK','ZIP file has archive signature');
  const zipChecklist=JSON.parse(require('node:child_process').execFileSync('python3',['-c','import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("privat/logbog.json"))',path.join(stage6DownloadDir,stage6ZipFile)],{maxBuffer:10*1024*1024})).maintenancePlan;
  assert.deepEqual(zipChecklist,stage6Before.maintenancePlan,'ZIP retains seasonal checklist, history and pictures');
  const zipSettings=JSON.parse(require('node:child_process').execFileSync('python3',['-c','import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("privat/indstillinger.json"))',path.join(stage6DownloadDir,stage6ZipFile)],{maxBuffer:10*1024*1024}));
  assert.ok(['boatProfile','logSettings','maintenanceIntervals','displayPreferences','sidebarPreviewSeconds','sidebarIdleSeconds'].every(k=>Object.hasOwn(zipSettings,k)));
  assert.ok(['session','drafts'].every(k=>!Object.hasOwn(zipSettings,k)));
  // Compare a real downloaded synthetic ZIP with the visible backup status,
  // without reading any private app coordinator variables.
  const zipLog=JSON.parse(require('node:child_process').execFileSync('python3',['-c','import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("privat/logbog.json"))',path.join(stage6DownloadDir,stage6ZipFile)],{maxBuffer:10*1024*1024}));
  const {exportedAt:ignoredExport,backupMeta:ignoredMeta,...logContent}=zipLog;
  const stable=value=>JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
  const digest=value=>require('node:crypto').createHash('sha256').update(stable(value)).digest('hex');
  const appVersion=await evaluate(`document.querySelector('#app-version').textContent.trim()`);
  const row={kind:'zip',version:appVersion,logDigest:digest(logContent),digest:digest([logContent,zipSettings,appVersion]),stamp:new Date().toISOString()};
  const journalBefore=(await stage4Read()).backupMeta;
  const sharedReceiptUi=await evaluate(`(async()=>{
   const owner=GraceTripSyncStore.deletionOwner,uid='synthetic-receipt-account',q=s=>document.querySelector(s),row=${JSON.stringify(row)};
   try{
    GraceTripSyncStore.deletionOwner=()=>uid;
    await GraceTripSyncStore.acceptSharedBackupReceipts(uid,[row],()=>true);
    const exact=q('#stage6-zip-verified').dataset.confirmed==='true'&&q('#stage6-zip-verified').textContent.includes('delt kvittering')&&!q('#stage6-zip-pending').hidden&&!localStorage.getItem('grace-companion-backup-receipt-v1-zip-confirmed');
    await GraceTripSyncStore.acceptSharedBackupReceipts(uid,[{...row,digest:'f'.repeat(64)}],()=>true);
    const divergence=q('#stage6-zip-verified').dataset.confirmed==='false'&&!q('#backup-storage-warning').hidden;
    GraceTripSyncStore.clearSharedBackup();
    await GraceTripSyncStore.acceptSharedBackupReceipts(uid,[row],()=>false);
    const fenced=q('#stage6-zip-verified').dataset.confirmed==='false';
    return {exact,divergence,fenced};
   }finally{GraceTripSyncStore.deletionOwner=owner;GraceTripSyncStore.clearSharedBackup();}
  })()`);
  assert.deepEqual(sharedReceiptUi,{exact:true,divergence:true,fenced:true},'Exact shared receipt only overlays reminders; diverging ZIP and account fence preserve local warning');
  assert.deepEqual((await stage4Read()).backupMeta,journalBefore,'Shared confirmation never clears the local journal');
  console.log('PASS shared backup receipt UI: real downloaded ZIP, exact matching, different settings fingerprint, account fence and unchanged local journal');
  await stage4Click('backup-confirm-zip');
  await eventually(()=>evaluate(`document.querySelector('#stage6-zip-pending').hidden&&document.querySelector('#stage6-zip-verified').dataset.confirmed==='true'`),'ZIP confirmation and top status agree');
  assert.ok(await evaluate(`localStorage.getItem('grace-companion-backup-receipt-v1-zip-confirmed')`),'ZIP confirmation stored independently');
  const chooseRestoreJson=async(raw,name='synthetic-test.json')=>{
   await evaluate(`(()=>{const input=document.querySelector('#import-input'),files=new DataTransfer();files.items.add(new File([${JSON.stringify(JSON.stringify(raw))}],${JSON.stringify(name)},{type:'application/json'}));input.files=files.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
   await eventually(()=>evaluate(`!document.querySelector('#restore-choices').hidden&&!document.querySelector('#restore-file-summary').textContent.includes('Undersøger')`),'File inspected without importing');
  };
  const restoreChoice=mode=>evaluate(`document.querySelector('input[name=restore-option][value='+${JSON.stringify(mode)}+']').click()`);
  await evaluate(`window.confirm=message=>{window.stage6RestorePreview=message;return false;}`);
  await chooseRestoreJson({...stage6Json,entries:[]},'synthetic-empty.json');
  assert.equal(await evaluate(`document.querySelector('#import-mode').value`),'merge');
  assert.ok(await evaluate(`!window.stage6RestorePreview&&document.querySelector('[data-restore-mode=project-settings]').hidden`),'JSON excludes ZIP settings; opening file cannot confirm or write');
  await restoreChoice('replace');assert.ok(await evaluate(`!document.querySelector('#stage6-restore-warning').hidden`));await stage4Click('restore-review');
  await eventually(()=>evaluate(`document.querySelector('#import-result').textContent.includes('annulleret')`),'Restore preview can be cancelled');
  assert.match(await evaluate(`window.stage6RestorePreview`),/Erstat alle registreringer/);
  assert.match(await evaluate(`window.stage6RestorePreview`),/Før → efter/);
  assert.deepEqual((await stage4Read()).entries,stage6Before.entries,'Cancelled full restore must not change voyages');
  await evaluate(`window.confirm=()=>true`);
  const importNote={id:'stage6-merge-note',date:'2026-03-01',text:'Fiktivt importnotat til kvalitetstest',type:'maintenance'};
  const mergeRaw={...stage6Json,standaloneNotes:[...(stage6Json.standaloneNotes||[]),importNote]};
  await chooseRestoreJson(mergeRaw,'synthetic-merge.json');
  assert.ok(!(await stage4Read()).standaloneNotes.some(n=>n.id===importNote.id),'File selection never writes data');
  await stage4Click('restore-review');
  await eventually(async()=>{const d=await stage4Read();return d.standaloneNotes.some(n=>n.id===importNote.id);},'Merge from a synthetic JSON adds a note');
  const updatedRaw={...mergeRaw,standaloneNotes:mergeRaw.standaloneNotes.map(n=>n.id===importNote.id?{...n,text:'Fiktiv opdateret version'}:n)};
  await chooseRestoreJson(updatedRaw,'synthetic-update.json');await restoreChoice('update');await stage4Click('restore-review');
  await eventually(async()=>{const d=await stage4Read();return d.standaloneNotes.some(n=>n.id===importNote.id&&n.text==='Fiktiv opdateret version');},'Update restores the backup version of matching data');
  const partialRaw={...stage6Json,crewNames:[...stage6Json.crewNames,'Backup testbesætning'],boatSpecsRevision:4,boatSpecs:[{group:'Testgruppe',label:'Fiktiv post',value:'Fiktiv værdi',source:'Test'}]};
  await chooseRestoreJson(partialRaw,'synthetic-parts.json');
  await evaluate(`document.querySelector('#restore-parts').open=true`);await restoreChoice('crew');await stage4Click('restore-review');
  await eventually(async()=>(await stage4Read()).crewNames.includes('Backup testbesætning'),'Partial crew import adds names');
  await restoreChoice('specs');await stage4Click('restore-review');
  await eventually(async()=> (await stage4Read()).boatSpecs?.some(row=>row.label==='Fiktiv post'),'Partial specs import adds technical data');
  await evaluate(`window.confirm=message=>{window.stage6RestorePreview=message;return false;}`);
  const restoreDoc=await call('DOM.getDocument'),restoreInput=await call('DOM.querySelector',{nodeId:restoreDoc.root.nodeId,selector:'#import-input'});
  await call('DOM.setFileInputFiles',{nodeId:restoreInput.nodeId,files:[path.join(stage6DownloadDir,stage6ZipFile)]});
  await eventually(()=>evaluate(`!document.querySelector('#restore-choices').hidden&&!document.querySelector('[data-restore-mode=project-settings]').hidden`),'ZIP inspection offers separate settings import');
  await evaluate(`document.querySelector('#restore-parts').open=true`);await restoreChoice('project-settings');await stage4Click('restore-review');
  await eventually(()=>evaluate(`document.querySelector('#import-result').textContent.includes('annulleret')`),'ZIP settings preview can be cancelled');assert.match(await evaluate(`window.stage6RestorePreview`),/båd-, logbogs- og menuindstillinger/);
  await evaluate(`(()=>{const input=document.querySelector('#import-input'),files=new DataTransfer();files.items.add(new File(['not JSON'],'broken.json',{type:'application/json'}));input.files=files.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`document.querySelector('#restore-choices').hidden&&document.querySelector('#restore-file-summary').textContent.includes('Ingen understøttede')`),'Invalid file gives visible error and no actions');
  await evaluate(`window.confirm=window.stage6Confirm;delete window.stage6Confirm;delete window.stage6RestorePreview;`);
  assert.ok(await evaluate(`document.querySelector('#trip-sync-panel').hidden||document.querySelector('#stage6-sync-status').textContent===document.querySelector('#trip-sync-status').textContent`),'Sync summary mirrors real status, no simulated login');

  await chooseRestoreJson(partialRaw,'synthetic-layout.json');
  const stage6Failures=[];
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   const result=await evaluate(`(async()=>{const failures=[],old=GracePreferences.get(),frame=()=>new Promise(r=>requestAnimationFrame(r)),go=v=>document.querySelector('nav [data-view='+v+']').click();
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&(!e.closest('details:not([open])')||e===e.closest('details:not([open])').querySelector(':scope>summary'));
    for(const mode of ['normal','contrast','night']){
     GracePreferences.apply({language:'da',display:mode},{save:false});
     for(const v of ['safety','data']){go(v);await frame();const root=document.querySelector('#view-'+v);
      for(const d of root.querySelectorAll('details'))d.open=true;
      if(v==='safety'){document.querySelector('#safety-manual-lat').value='55.72';document.querySelector('#safety-manual-lon').value='11.76';document.querySelector('#safety-manual-use').click();}
      await frame();
      const w=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;
      const controls=[...root.querySelectorAll('button:not([disabled]),summary,select,input:not([type=hidden],[type=radio],[type=checkbox],[type=file],[disabled]),textarea,a.button,a[href^="tel:"],.safety-choices a,#safety-map-link')].filter(visible);
      const small=controls.map(e=>{const r=e.getBoundingClientRect();return {text:e.id||e.textContent.trim().slice(0,40),w:r.width,h:r.height}}).filter(r=>r.w<43.5||r.h<43.5);
      const out=controls.filter(e=>{const r=e.getBoundingClientRect();return r.left<-2||r.right>w+2;}).map(e=>e.id||e.textContent.trim().slice(0,30));
      const tables=[...root.querySelectorAll('.backup-matrix-wrap,.routine-dialog')].filter(visible).filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.className);
      const maps=[...root.querySelectorAll('canvas')].filter(visible).filter(e=>{const r=e.getBoundingClientRect();return r.left<-2||r.right>w+2||r.width<=0||r.height<=0;}).map(e=>e.id);
      if(sw>w+2||small.length||out.length||tables.length||maps.length)failures.push({v,mode,w,sw,small,out,tables,maps});
     }
    }
    GracePreferences.apply(old,{save:false});return failures;})()`);
   stage6Failures.push(...result.map(f=>({...f,width,height})));
  }
  for(const f of stage6Failures)console.log('STAGE6 layout '+JSON.stringify(f));
  assert.equal(stage6Failures.length,0,'Stage 6 touch targets, responsive layout, maps and tables');
  await stage4Navigate('data');await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#stage6-status-heading').textContent==='Backup and sync status'&&document.querySelector('#stage6-json-verified').textContent.startsWith('Confirmed: ')`),'Stage 6 English backup labels');
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[1440,900,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   await evaluate(`document.querySelector('#backup-scope-details').open=true`);
   await eventually(()=>evaluate(`(()=>{const d=document.querySelector('#backup-scope-details'),w=d.querySelector('.backup-matrix-wrap');return d.querySelector('summary').textContent==='Where is my data stored?'&&d.querySelector('[data-coverage=sync]').textContent==='If synced'&&w.scrollWidth<=w.clientWidth+2&&document.documentElement.scrollWidth<=document.documentElement.clientWidth+2})()`),'English backup matrix fits '+width);
  }
  await evaluate(`document.querySelector('#backup-scope-details').open=false;GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  console.log('PASS backup scope browser: native keyboard disclosure, real JSON and ZIP keys, Danish and English responsive comparison, unchanged voyages');
  assert.deepEqual((await stage4Read()).entries,stage6Before.entries,'Stage 6 preserves voyages');
  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS Stage 6: GPS denial and manual fix, themed offline map, print, real JSON and ZIP downloads and independent confirmations, cancelled restore, mirrored sync status, seven sizes and three modes, English labels and unchanged voyages');

  // Stage 7: verify real section navigation, shared draft and validation, and all open panels.
  await stage4Navigate('help');
  const stage7Before=await stage4Read();
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s);return q('#about-menu-settings').hidden===false&&document.querySelectorAll('#stage7-about-nav button').length===5&&document.querySelectorAll('.stage7-setting-group').length===6&&[...document.querySelectorAll('.stage7-setting-group')].every(d=>!d.open)&&q('#settings-save-all').disabled;})()`),'Settings opens in six folded groups');
  const originalMenu=await evaluate(`document.querySelector('#sidebar-preview-seconds').value`);
  const originalMenuRaw=await evaluate(`localStorage.getItem('grace-companion-sidebar-preview-seconds')`);
  const stage7NewMenu=originalMenu==='7.5'?'6.5':'7.5';
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#stage7-menu').open=true;const e=q('#sidebar-preview-seconds');e.value='-1';e.dispatchEvent(new Event('input',{bubbles:true}));q('#stage7-about-nav [data-about-jump=about-wind-masterdata]').click();})()`);
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s);return q('#about-menu-settings').hidden&&!q('#about-wind-masterdata').hidden&&!q('#settings-save-bar').hidden&&!q('#settings-save-all').disabled&&GraceSettingsDraft.dirty()&&q('#stage7-about-nav [aria-current=true]').dataset.aboutJump==='about-wind-masterdata'&&!location.hash;})()`),'Draft and save button persist while consulting master data');
  assert.equal(await evaluate(`localStorage.getItem('grace-companion-sidebar-preview-seconds')`),originalMenuRaw);
  await evaluate(`document.querySelector('#settings-save-all').click()`);
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s);return !q('#about-menu-settings').hidden&&q('#stage7-menu').open&&q('#settings-save-bar').hasAttribute('data-error')&&document.activeElement===q('#sidebar-preview-seconds');})()`),'Invalid hidden field revealed and focused');
  assert.equal(await evaluate(`localStorage.getItem('grace-companion-sidebar-preview-seconds')`),originalMenuRaw);
  await evaluate(`(()=>{const q=s=>document.querySelector(s);const e=q('#sidebar-preview-seconds');e.value='${stage7NewMenu}';e.dispatchEvent(new Event('input',{bubbles:true}));q('#stage7-colors').open=true;q('#stage7-colors [data-about-jump]').click();q('#settings-save-all').click();})()`);
  assert.equal(await evaluate(`localStorage.getItem('grace-companion-sidebar-preview-seconds')`),stage7NewMenu);
  assert.ok(await evaluate(`!GraceSettingsDraft.dirty()&&document.querySelector('#settings-save-bar').hidden&&!document.querySelector('#about-wind-masterdata').hidden`),'Save from reference view preserves current section');
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#stage7-about-nav [data-about-jump=about-menu-settings]').click();q('#stage7-menu').open=true;const e=q('#sidebar-preview-seconds');e.value='${originalMenu}';e.dispatchEvent(new Event('input',{bubbles:true}));q('#settings-save-all').click();})()`);
  // Stage B: actionable save bar; revert a colour draft; reset only colours;
  // independently explain JSON and ZIP needs without reporting unchanged fields.
  assert.ok(await evaluate(`document.querySelector('#settings-save-bar').hidden&&!GraceSettingsDraft.dirty()`),'No save bar when every setting is saved');
  const stageBColor=await evaluate(`(()=>{const q=s=>document.querySelector(s),p=q('#kpi-color-measured');q('#stage7-colors').open=true;const original=p.value;p.value=original==='#123456'?'#345678':'#123456';p.dispatchEvent(new Event('input',{bubbles:true}));return {original,changed:p.value,raw:localStorage.getItem('Grace.Companion.LogSettings.v1')};})()`);
  assert.ok(await evaluate(`!document.querySelector('#settings-save-bar').hidden&&!document.querySelector('#settings-discard-all').disabled`));
  await evaluate(`document.querySelector('#settings-discard-all').click()`);
  assert.equal(await evaluate(`document.querySelector('#kpi-color-measured').value`),stageBColor.original);
  assert.equal(await evaluate(`localStorage.getItem('Grace.Companion.LogSettings.v1')`),stageBColor.raw);
  assert.ok(await evaluate(`document.querySelector('#settings-save-bar').hidden&&!GraceSettingsDraft.dirty()`));
  await evaluate(`(()=>{const p=document.querySelector('#kpi-color-measured');p.value=${JSON.stringify(stageBColor.changed)};p.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#settings-save-all').click()})()`);
  await stage4Navigate('data');
  await eventually(()=>evaluate(`!document.querySelector('#backup-reminder-zip').hidden&&document.querySelector('#stage6-storage-warning-message').textContent.includes('ZIP')`),'Saved colour change identifies ZIP backup need');
  await evaluate(`document.querySelector('#backup-change-details').open=true`);
  await eventually(()=>evaluate(`document.querySelector('#backup-change-list').textContent.includes('Farver')&&document.querySelector('#backup-change-list').textContent.includes('JSON')&&document.querySelector('#backup-change-list').textContent.includes('notater')`),'Single change list distinguishes actual JSON and ZIP changes');
  await evaluate(`document.querySelector('#backup-change-details').open=false`);
  await stage4Navigate('help');
  await evaluate(`document.querySelector('#stage7-colors').open=true;document.querySelector('#kpi-colors-reset').click()`);
  assert.equal(await evaluate(`document.querySelector('#kpi-color-measured').value`),'#237084');
  await evaluate(`document.querySelector('#settings-discard-all').click()`);
  assert.equal(await evaluate(`document.querySelector('#kpi-color-measured').value`),stageBColor.changed);
  await evaluate(`(()=>{const p=document.querySelector('#kpi-color-measured');p.value=${JSON.stringify(stageBColor.original)};p.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#settings-save-all').click()})()`);
  // Check setting offset and direction, and a real evening prompt using a
  // fictional device position and date. No physical GPS is read by this test.
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#stage7-display').open=true;q('#auto-night-offset').value='20';q('#auto-night-relative').value='after';q('#auto-night-relative').dispatchEvent(new Event('change',{bubbles:true}));q('#settings-save-all').click()})()`);
  assert.deepEqual(await evaluate(`JSON.parse(localStorage.getItem('Grace.Companion.AutoNight.v1'))`),{enabled:true,offset:20});
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#auto-night-offset').value='30';q('#auto-night-relative').value='before';q('#auto-night-relative').dispatchEvent(new Event('change',{bubbles:true}));q('#settings-save-all').click();window.stageBNativeNow=Date.now;window.stageBGeo=Object.getOwnPropertyDescriptor(navigator,'geolocation');window.stageBSavedDisplay=localStorage.getItem('Grace.Companion.Display.v1');window.stageBSession=localStorage.getItem('Grace.Companion.AutoNightSession.v1');Date.now=()=>Date.parse('2027-01-05T16:00:00Z');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){ok({coords:{latitude:55.72,longitude:11.76,accuracy:10},timestamp:Date.now()});}}});q('#auto-night-position').click()})()`);
  await eventually(()=>evaluate(`!document.querySelector('#auto-night-prompt').hidden`),'Evening prompt displayed at the selected offset');
  assert.equal(await evaluate(`document.documentElement.dataset.display`),'normal','No night display before explicit consent');
  await evaluate(`document.querySelector('#auto-night-no').click();GraceAutoNight.check()`);
  assert.ok(await evaluate(`document.querySelector('#auto-night-prompt').hidden&&document.documentElement.dataset.display==='normal'`),'Declining prevents another prompt that evening');
  await evaluate(`Date.now=()=>Date.parse('2027-01-06T16:00:00Z');document.querySelector('#auto-night-position').click()`);
  await eventually(()=>evaluate(`!document.querySelector('#auto-night-prompt').hidden`),'Next evening may ask again');
  await evaluate(`document.querySelector('#auto-night-yes').click()`);
  assert.ok(await evaluate(`document.documentElement.dataset.display==='night'&&GracePreferences.get().display==='normal'&&localStorage.getItem('Grace.Companion.Display.v1')===window.stageBSavedDisplay`),'Automatic night display is temporary and does not change saved preferences');
  await evaluate(`Date.now=()=>Date.parse('2027-01-07T09:00:00Z');GraceAutoNight.check()`);
  assert.ok(await evaluate(`document.documentElement.dataset.display==='normal'&&document.querySelector('#auto-night-prompt').hidden`),'Wake after sunrise restores preferred display');
  await call('Emulation.setTimezoneOverride',{timezoneId:'America/New_York'});
  await evaluate(`(()=>{window.stageBPermissions=Object.getOwnPropertyDescriptor(navigator,'permissions');Object.defineProperty(navigator,'permissions',{configurable:true,value:undefined});window.stageBAutoGpsCalls=0;window.stageBAutoGpsError=3;Date.now=()=>Date.parse('2027-01-07T10:00:00Z');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok,fail){window.stageBAutoGpsCalls++;if(window.stageBAutoGpsError)fail({code:window.stageBAutoGpsError});else ok({coords:{latitude:40.7,longitude:-74,accuracy:20},timestamp:Date.now()});}}});return GraceAutoNight.check(true)})()`);
  assert.equal(await evaluate('window.stageBAutoGpsCalls'),1,'Automatic GPS attempted without Permissions API');
  await evaluate(`window.stageBAutoGpsError=0;Date.now=()=>Date.parse('2027-01-07T10:11:00Z');GraceAutoNight.check(true)`);
  await eventually(()=>evaluate(`window.stageBAutoGpsCalls===2&&document.querySelector('#auto-night-status').textContent.includes('America/New_York')`),'Automatic GPS retries after a temporary failure and displays device time zone');
  await evaluate(`window.stageBAutoGpsError=1;Date.now=()=>Date.parse('2027-01-07T10:31:00Z');GraceAutoNight.check(true)`);
  await evaluate(`Date.now=()=>Date.parse('2027-01-07T10:42:00Z');GraceAutoNight.check(true)`);
  assert.equal(await evaluate('window.stageBAutoGpsCalls'),3,'Permission denial does not repeat prompts');
  await evaluate(`window.stageBAutoGpsError=0;document.querySelector('#auto-night-position').click()`);
  await eventually(()=>evaluate('window.stageBAutoGpsCalls===4'),'Explicit retry can restore GPS');
  await evaluate(`if(window.stageBPermissions)Object.defineProperty(navigator,'permissions',window.stageBPermissions);else delete navigator.permissions`);
  await call('Emulation.setTimezoneOverride',{timezoneId:''});
  await evaluate(`(()=>{Date.now=window.stageBNativeNow;if(window.stageBGeo)Object.defineProperty(navigator,'geolocation',window.stageBGeo);else delete navigator.geolocation;if(window.stageBSession===null)localStorage.removeItem('Grace.Companion.AutoNightSession.v1');else localStorage.setItem('Grace.Companion.AutoNightSession.v1',window.stageBSession);})()`);
  console.log('PASS Stage B: save bar only for drafts, discard and restore colours, concrete independent backup changes, automatic night consent, next evening and sunrise without preference writes');

  await stage4Navigate('safety');
  await evaluate(`document.querySelector('#safety-settings-link').click()`);
  assert.ok(await evaluate(`!document.querySelector('#view-help').hidden&&!document.querySelector('#about-menu-settings').hidden&&document.querySelector('#vessel-profile').open`),'Safety link opens vessel settings directly');
  // P57/P58: actual guide checklist, navigation and grouped technical reference.
  const guide=await evaluate(`(()=>{const q=s=>document.querySelector(s),go=id=>q('#stage7-about-nav [data-about-jump='+id+']').click();go('about-guide');const guide=q('#about-getting-started'),tick=guide.querySelector('[data-guide-task=boat]');tick.click();const saved=JSON.parse(localStorage.getItem('Grace.Companion.GuideChecklist.v1')).boat===true;tick.click();guide.querySelector('[data-guide-view=help]').click();const settings=!q('#about-menu-settings').hidden;go('about-guide');const checklist=guide.querySelectorAll('[data-guide-task]').length,icons=q('#about-guide').querySelectorAll('.guide-topic-icon').length;go('about-technical');const groups=q('#about-technical .tech-group-grid'),security=groups.querySelector('#firebase-rule-example'),titles=[...groups.querySelectorAll(':scope>h3')].map(e=>e.textContent);return {saved,settings,checklist,icons,security:!!security,titles};})()`);
  assert.deepEqual(guide,{saved:true,settings:true,checklist:7,icons:8,security:true,titles:['Appen og dine data','Eksterne datakilder','Udvikling, udgivelse og kvalitet']});
  console.log('PASS P57/P58 real checklist, settings navigation, eight original guide icons and three technical groups with security details');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   for(const [width,height,mobile] of [[390,844,true],[1440,900,false]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
    await evaluate(`document.querySelector('#stage7-about-nav [data-about-jump=about-guide]').click()`);
    await visualViewport('p58-checklist-'+width,'#about-getting-started');
    await visualViewport('p58-guide-cards-'+width,'#about-guide');
    await evaluate(`document.querySelector('#stage7-about-nav [data-about-jump=about-technical]').click()`);
    await visualViewport('p57-technical-groups-'+width,'#about-technical');
   }
  }
  const stage7Failures=[];
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   const result=await evaluate(`(async()=>{const failures=[],q=s=>document.querySelector(s),root=q('#view-help'),old=GracePreferences.get(),frame=()=>new Promise(r=>requestAnimationFrame(r)),go=id=>q('#stage7-about-nav [data-about-jump="'+id+'"]').click();
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&(!e.closest('details:not([open])')||e===e.closest('details:not([open])').querySelector(':scope>summary'));
    for(const mode of ['normal','contrast','night']){
     GracePreferences.apply({language:'da',display:mode},{save:false});
     for(const id of ['about-menu-settings','about-wind-masterdata','about-updates','about-guide','about-technical']){
      go(id);for(const d of root.querySelectorAll('details'))d.open=true;await frame();
      const w=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;
      const panels=[...root.querySelectorAll('[data-about-section]')].filter(visible);
      const controls=[...root.querySelectorAll('button:not([disabled]),summary,select,input:not([type=hidden],[type=radio],[type=checkbox],[disabled]),textarea,a.button,label:has(>input[type=radio]),label:has(>input[type=checkbox])')].filter(visible);
      const small=controls.map(e=>{const r=e.getBoundingClientRect();return {text:e.id||e.textContent.trim().slice(0,40),w:r.width,h:r.height}}).filter(r=>r.w<43.5||r.h<43.5);
      const out=controls.filter(e=>{const r=e.getBoundingClientRect();return r.left<-2||r.right>w+2;}).map(e=>e.id||e.textContent.trim().slice(0,30));
      const overflow=[...root.querySelectorAll('table,.table-responsive,.wind-color-grid,.guide-card,.guide-detail-content,pre,.architecture-scroll')].filter(visible).filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.id||e.className);
      const wrongPanels=panels.length!==(id==='about-guide'?2:1)||panels.some(e=>e.dataset.aboutSection!==id);
      const diagram=id==='about-technical'&&[q('.architecture-scroll'),q('.stage7-architecture-list')].filter(visible).length!==1;
      if(sw>w+2||small.length||out.length||overflow.length||wrongPanels||diagram)failures.push({id,mode,w,sw,small,out,overflow,wrongPanels,diagram});
     }
    }
    GracePreferences.apply(old,{save:false});go('about-menu-settings');return failures;})()`);
   stage7Failures.push(...result.map(f=>({...f,width,height})));
  }
  for(const f of stage7Failures)console.log('STAGE7 layout '+JSON.stringify(f));
  assert.equal(stage7Failures.length,0,'Stage 7 five sections at seven sizes and three modes, touch targets, responsive tables and diagrams');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false});document.querySelector('#stage7-about-nav [data-about-jump=about-wind-masterdata]').click()`);
  assert.ok(await evaluate(`(()=>{const p=[...document.querySelectorAll('[data-wind-masterdata]')].map(e=>[...e.querySelectorAll('tbody tr')].map(r=>[r.dataset.windKey,r.textContent]));return p.length===3&&p.every(x=>JSON.stringify(x)===JSON.stringify(p[0]))&&document.querySelector('#stage7-about-nav [aria-current=true]').textContent==='Wind master data'&&document.querySelector('#about-alert-heading').textContent==='Weather alerts';})()`),'Master data and new navigation labels in English');
  await evaluate(`document.querySelector('#stage7-about-nav [data-about-jump=about-technical]').click();document.querySelector('.stage7-code-counts').open=true`);
  const visibleSourceCounts=await evaluate(`(()=>{const q=s=>document.querySelector(s),cells=[...q('#code-counts').querySelectorAll('[data-source-count]')];return {version:q('#code-count-version').textContent.trim(),visible:q('#code-count-version').getClientRects().length>0,counts:cells.map(e=>Number(e.querySelector('strong').textContent.replaceAll('.',''))),labels:cells.map(e=>e.querySelector('span').textContent.trim())}})()`);
  assert.equal(visibleSourceCounts.version,'Counted for version '+version);assert.ok(visibleSourceCounts.visible);
  assert.deepEqual(visibleSourceCounts.labels,['Total lines','HTML and CSS','JavaScript · app and calculations','Sync and offline','Automated tests','Geographical data']);
  assert.ok(visibleSourceCounts.counts.every(n=>Number.isSafeInteger(n)&&n>0));assert.equal(visibleSourceCounts.counts[0],visibleSourceCounts.counts.slice(1).reduce((a,b)=>a+b,0));
  assert.deepEqual(await evaluate(`(()=>[...document.querySelectorAll('#archive-history-counts strong')].map(e=>e.textContent))()`),['907','10','22.12.2026 – 31.12.2026'],'P63 distinct archive history summary, not GitHub issue counts');
  const expectedIssues=require('../tools/issue-audit-count.cjs').count(require('../docs/issue-audit-snapshot.json'));
  const visibleIssues=()=>evaluate(`(()=>[...document.querySelectorAll('#issue-counts [data-issue-count]')].map(e=>({key:e.dataset.issueCount,value:Number(e.querySelector('strong').textContent),label:e.querySelector('span').textContent.trim(),visible:e.getClientRects().length>0})))()`);
  const issueKeys=['issues','closed','open','merged'];
  const enIssues=await visibleIssues();
  assert.deepEqual(enIssues.map(r=>r.key),issueKeys);
  assert.deepEqual(enIssues.map(r=>r.value),issueKeys.map(k=>expectedIssues[k]));
  assert.deepEqual(enIssues.map(r=>r.label),['Registered issues','Closed issues','Open issues','Merged pull requests']);
  assert.ok(enIssues.every(r=>r.visible));
  const issueScope=()=>evaluate(`(()=>{const c=document.querySelector('#issue-counts'),notes=['scope','date','method'].map(k=>document.querySelector('#issue-snapshot-'+k));return {repository:c.dataset.repository,through:Number(c.dataset.through),version:c.dataset.baseVersion,scope:notes[0]?.textContent??'',date:notes[1]?.textContent??'',method:notes[2]?.textContent??'',visible:notes.every(n=>n?.getClientRects().length>0&&getComputedStyle(n).visibility!=='hidden')}})()`);
  const snapshot=require('../docs/issue-audit-snapshot.json');
  const enScope=await issueScope();
  assert.equal(enScope.repository,snapshot.repository);assert.equal(enScope.through,snapshot.through);assert.equal(enScope.version,snapshot.baseVersion);
  assert.ok(enScope.visible,'English source, date and method must be visible beside the count cards');assert.match(enScope.scope,/Public code repository: grace-logbog/);assert.match(enScope.scope,/not the current backlog/);assert.ok(enScope.date.includes(snapshot.baseVersion));assert.match(enScope.date,/not live/);assert.match(enScope.method,/Closed issues include all closure reasons/);
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  assert.equal(await evaluate(`document.querySelector('#code-count-version').textContent.trim()`),'Optalt for version '+version);
  const daIssues=await visibleIssues();
  assert.deepEqual(daIssues.map(r=>r.value),issueKeys.map(k=>expectedIssues[k]));
  assert.deepEqual(daIssues.map(r=>r.label),['Registrerede issues','Lukkede issues','Åbne issues','Sammenflettede pull requests']);
  const daScope=await issueScope();
  assert.equal(daScope.repository,enScope.repository);assert.equal(daScope.version,enScope.version);assert.equal(daScope.through,enScope.through);
  assert.ok(daScope.visible,'Danish source, date and method must be visible beside the count cards');assert.match(daScope.scope,/Offentligt koderepository: grace-logbog/);assert.match(daScope.scope,/ikke de aktuelle åbne opgaver/);assert.ok(daScope.date.includes(snapshot.baseVersion));assert.match(daScope.date,/ikke live/);assert.match(daScope.method,/Lukkede issues omfatter alle lukkeårsager/);
  await visualViewport('p63-archive-history-mobile','#archive-history-counts');
  await visualViewport('p63-github-snapshot-mobile','#issue-counts');
  console.log('PASS distinct GitHub issue and pull request counts visible in Danish and English');
  // The new snapshot must remain compact, dated, and explicitly separate from owner approval.
  const principleTools=require('../tools/principle-review.cjs'),principleData=principleTools.read();
  const principleCounts=principleTools.validate(principleData.catalog,principleData.review,principleData.release);
  const principleKeys=['verified','partial','not-tested','deviation'];
  const principleState=()=>evaluate(`(()=>{const d=document.querySelector('#principle-status'),c=document.querySelector('#principle-counts');return {open:d.open,review:d.dataset.review,version:c.dataset.evidenceVersion,cards:[...c.querySelectorAll('[data-principle-count]')].map(e=>({key:e.dataset.principleCount,value:Number(e.querySelector('strong').textContent),label:e.querySelector('span').textContent.trim(),visible:e.getClientRects().length>0})),note:document.querySelector('#principle-evidence-note').textContent,decision:document.querySelector('#principle-review-status').textContent,links:[...d.querySelectorAll('a')].map(e=>e.href)}})()`);
  await evaluate(`document.querySelector('#principle-status').open=false`);
  assert.equal((await principleState()).open,false);
  await evaluate(`document.querySelector('#principle-status > summary').click()`);
  const daPrinciples=await principleState();
  assert.ok(daPrinciples.open);
  assert.equal(daPrinciples.review,principleData.catalog.review);
  assert.equal(daPrinciples.version,principleData.review.baseline.version);
  assert.deepEqual(daPrinciples.cards.map(c=>c.key),principleKeys);
  assert.deepEqual(daPrinciples.cards.map(c=>c.value),principleKeys.map(k=>principleCounts[k]));
  assert.deepEqual(daPrinciples.cards.map(c=>c.label),['Verificeret afgrænset','Delvist verificeret','Ikke testet','Registrerede afvigelser']);
  assert.ok(daPrinciples.cards.every(c=>c.visible));
  assert.ok(daPrinciples.note.includes(principleData.review.baseline.version)&&daPrinciples.note.includes('ikke en fuld efterlevelsesprocent'));
  assert.ok(daPrinciples.decision.includes(principleData.catalog.review==='pending'?'afventer godkendelse':'Kataloget er godkendt'));
  assert.deepEqual(daPrinciples.links,['https://github.com/frederiksen-b/grace-logbog/blob/main/docs/principkatalog.md',principleData.review.baseline.runUrl]);
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  const enPrinciples=await principleState();
  assert.deepEqual(enPrinciples.cards.map(c=>c.label),['Verified within scope','Partly verified','Not tested','Recorded deviations']);
  assert.deepEqual(enPrinciples.cards.map(c=>c.value),principleKeys.map(k=>principleCounts[k]));
  assert.ok(enPrinciples.note.includes('not a full compliance percentage'));
  assert.ok(enPrinciples.decision.includes(principleData.catalog.review==='pending'?'awaits approval':'Catalogue approved'));
  console.log('PASS principle snapshot and review status visible in Danish and English');

  console.log('PASS automatically generated source-count cards and current version visible in both languages');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});document.querySelector('#stage7-about-nav [data-about-jump=about-menu-settings]').click();document.querySelectorAll('#view-help details').forEach(d=>d.open=false)`);
  await stage4Navigate('log');
  assert.deepEqual((await stage4Read()).entries,stage7Before.entries,'Stage 7 preserves voyages');
  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS Stage 7: five independently selected sections, six folded settings groups, shared drafts, validation from reference, direct vessel settings, 105 size/mode/section combinations, English master data and unchanged voyages');

  // Dedicated origin with a normally migrated test logbook, including observed and forecast wind.
  await new Promise(resolve=>drillServer.listen(0,'127.0.0.1',resolve));
  const fixture=(id,date,mean,forecast)=>{
    const depart=date+'T10:00',arrive=date+'T12:00',at=Date.parse(date+'T08:00:00Z'),pos={lat:55.72,lon:11.76};
    return {id,from:'Holbæk Marina',to:'Roskilde Marina',depart,arrive,harbourPosition:pos,crew:'Testperson',distance:12,underway:2,speedObservations:[{at:date+'T11:00',knots:mean/2+2}],
      createdAt:new Date(at).toISOString(),updatedAt:new Date(at).toISOString(),
      windHistory:{source:'DMI Climate Data',stationId:'A',stationName:'Teststation',depart,arrive,points:[0,1].map(i=>({from:new Date(at+i*3600000).toISOString(),to:new Date(at+(i+1)*3600000).toISOString(),mean,peak:mean+1,gust:mean+2}))},
      departureForecast:{model:'dmi_harmonie_arome_europe',port:'Holbæk Marina',requested:pos,capturedAt:at-60000,rows:Array.from({length:8},(_,i)=>({at:at+i*3600000,wind:forecast,gust:forecast+2,direction:180,temperature:7,rain:0,weather:1}))}
    };
  };
  const boundaryTrip=fixture('chart-c','2026-08-14',7.4,5.5);
  boundaryTrip.depart='2026-08-14T09:30';boundaryTrip.arrive='2026-08-14T12:30';boundaryTrip.underway=3;boundaryTrip.windHistory.depart=boundaryTrip.depart;boundaryTrip.windHistory.arrive=boundaryTrip.arrive;boundaryTrip.departureForecast.capturedAt=Date.parse('2026-08-14T07:29:00Z');
  boundaryTrip.windHistory.points.unshift({from:'2026-08-14T07:00:00Z',to:'2026-08-14T08:00:00Z',mean:5,peak:6,gust:10});boundaryTrip.windHistory.points.push({from:'2026-08-14T10:00:00Z',to:'2026-08-14T11:00:00Z',mean:5,peak:6,gust:21});
  const pressure=(value,observedAt)=>({value,observedAt,stationId:'TEST',stationName:'Teststation',distanceKm:1});
  boundaryTrip.departureWeather={source:'DMI Open Data',from:boundaryTrip.from,depart:boundaryTrip.depart,pressure:pressure(1028.5,'2026-08-14T07:30:00Z')};
  boundaryTrip.arrivalWeather={source:'DMI Open Data',from:boundaryTrip.from,depart:boundaryTrip.arrive,pressure:pressure(1027.1,'2026-08-14T10:00:00Z')};
  const coverageTrip=fixture('chart-old','2025-07-12',2.2,3.1);
  coverageTrip.depart='2025-07-12T09:30';coverageTrip.arrive='2025-07-12T12:30';coverageTrip.underway=3;
  coverageTrip.windHistory.depart=coverageTrip.depart;coverageTrip.windHistory.arrive=coverageTrip.arrive;coverageTrip.departureForecast.capturedAt=Date.parse('2025-07-12T07:29:00Z');
  coverageTrip.windHistory.points.unshift({from:'2025-07-12T07:00:00Z',to:'2025-07-12T08:00:00Z',mean:2.2,peak:3.2,gust:4.2});
  coverageTrip.windHistory.points.push({from:'2025-07-12T10:00:00Z',to:'2025-07-12T11:00:00Z',mean:2.2,peak:3.2,gust:4.2});
  coverageTrip.departureForecast.rows[2].gust=null;
  const drillSeed={...qualitySeed,crewNames:['Testperson','Anna','Bente','Clara','Dora','Øse'],portChanges:[{id:'custom-gps-test',name:'GPS-position · 55° 27,000′ N 11° 36,000′ Ø',area:'',aliases:[],lat:55.45,lon:11.6,deleted:false}],entries:[fixture('chart-a','2026-07-12',3.2,5.1),fixture('chart-b','2026-07-13',3.7,7.2),{...boundaryTrip,ownWindSample:4.2,ownWindUnit:'ms',ownWindAt:'2026-08-14T11:00',gust:7},coverageTrip]};
  const drillScript=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?wind-drilldown=1")localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(JSON.stringify(drillSeed))+')'});
  await call('Page.navigate',{url:'http://127.0.0.1:'+drillServer.address().port+'/?wind-drilldown=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?wind-drilldown=1" && !document.querySelector("#app-shell").inert && document.querySelectorAll("#trip-rows>tr").length>=3'),'Wind drilldown fixture failed to initialize');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:drillScript.identifier});
  const missingMetrics=await evaluate(`(()=>{const q=s=>document.querySelector(s),row=q('[data-trip-id=chart-c]'),status=row.querySelector('.log-weather-status').textContent;return {status,more:!!row.querySelector('[data-action=quick-weather]'),maps:!q('.log-map-preview figcaption')&&q('.log-map-help').textContent.includes('Natural Earth')};})()`);
  assert.ok(missingMetrics.more&&missingMetrics.maps&&missingMetrics.status.includes('middelvind')&&missingMetrics.status.includes('vindstød')&&missingMetrics.status.includes('temperatur')&&!missingMetrics.status.includes('lufttryk'),'P56 only missing endpoint metrics; P59 common map attribution');
  for(const [width,height] of [[390,844],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:1});
   if(width<600)await visualViewport('p56-missing-weather-detail-mobile','[data-trip-id=chart-c] .log-weather-status');
   const menu=width<600?'.log-card-menu':'.log-table-actions details.secondary-actions',row='[data-trip-id=chart-c]';
   assert.ok(await evaluate(`(()=>{const r=document.querySelector('${row}'),m=r.querySelector('${menu}');return ['view','quick-weather'].every(a=>m.querySelectorAll('[data-action='+a+']').length===1&&[...r.querySelectorAll('[data-action='+a+']')].every(b=>!!b.closest('.log-card-menu,.log-table-actions')));})()`),'P55 details and fetch in the relevant three-dot menu '+width);
   await evaluate(`(async()=>{const m=document.querySelector('${row} ${menu}'),t=m.querySelector('summary');t.scrollIntoView({block:'center',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));t.click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));})()`);
   if(width<600)assert.ok(await evaluate(`(()=>{const m=document.querySelector('${row} ${menu}'),panel=m.querySelector('.secondary-actions-panel'),h=document.querySelector('.shell>aside'),r=panel.getBoundingClientRect(),first=panel.querySelector('button').getBoundingClientRect(),hit=document.elementFromPoint(first.left+first.width/2,first.top+first.height/2);return r.top>=h.getBoundingClientRect().bottom-1&&r.bottom<=innerHeight+1&&panel.contains(hit);})()`),'P55 open menu stays entirely below sticky navigation, first action receives pointer');
   await sourceAuditViewport('p55-details-weather-menu-'+width);
   await evaluate(`document.querySelector('${row} ${menu} summary').click()`);
  }

  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate(`(()=>{const original=window.fetch;window.fetch=async (input,init)=>{if(String(input).startsWith('https://api.open-meteo.com/v1/forecast?')){
    const first=Math.floor(Date.now()/3600000)*3600+3600,time=Array.from({length:Number(new URL(String(input)).searchParams.get('forecast_hours'))-2},(_,i)=>first+3600*i);
    return new Response(JSON.stringify({latitude:55.72,longitude:11.76,hourly_units:{wind_speed_10m:'m/s',wind_gusts_10m:'m/s',wind_direction_10m:'°',temperature_2m:'°C',precipitation:'mm',weather_code:'wmo code',pressure_msl:'hPa'},hourly:{time,wind_speed_10m:time.map(()=>6),wind_gusts_10m:time.map(()=>8),wind_direction_10m:time.map(()=>180),temperature_2m:time.map(()=>7),precipitation:time.map(()=>0),weather_code:time.map(()=>1),pressure_msl:time.map(()=>1015)}}));
  }return original(input,init);};startWindYear=()=>2027;})()`);
  // The standalone graph uses the chosen port, not a fictional voyage.
  await evaluate(`(()=>{window.previewObservedBefore=GraceDmi.observeCurrentWind;window.previewPressureBefore=GraceDmi.observePressureTendency;GraceDmi.observeCurrentWind=async()=>({speed:4.7,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:5,gust:{value:8.6,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:5}});GraceDmi.observePressureTendency=async()=>null;document.querySelector('#weather-preview-open').click();})()`);
  await eventually(()=>evaluate(`!document.querySelector('#preview-weather-refresh').disabled&&document.querySelectorAll('#preview-wind-chart-svg rect[data-weather-kind=forecast]').length===8&&document.querySelectorAll('#preview-wind-chart-svg circle[data-station-id]').length===1`),'Selected-port overview chart did not show live forecast and actual observations');
  assert.ok(await evaluate(`(()=>{const root=document.querySelector('#preview-wind-chart'),note=root.querySelector('.cockpit-chart-context'),plot=root.querySelector('svg[role=group]');return !note.open&&!!(note.compareDocumentPosition(plot)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(root.querySelector('#preview-weather-status').compareDocumentPosition(note)&Node.DOCUMENT_POSITION_FOLLOWING);})()`),'P50 preview chart help is after status, before graph');
  assert.ok(await evaluate(`!document.querySelector('#preview-series-key [data-series-key=departure]')&&!!document.querySelector('#preview-series-key [data-series-key=updated]')&&!document.querySelector('#trip-dialog').open`),'Preview must not fabricate a departure or start a voyage');
  await visualViewport('p76-preview-weather-manual-desktop','#start-wind-alert .start-weather-manual');
  await visualViewport('p76-preview-weather-chart-desktop','#preview-wind-chart');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  await visualViewport('p76-p77-preview-mobile','#start-wind-alert .start-weather-manual');
  await visualViewport('p76-preview-chart-mobile','#preview-wind-chart');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await evaluate(`document.querySelector('#preview-series-key [data-series-key=measured]').focus()`);
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
  assert.ok(await evaluate(`document.querySelector('#preview-chart-sources-details').open&&document.querySelector('#preview-wind-chart-sources').textContent.includes('Teststation')&&document.activeElement.id==='preview-series-dialog-title'`),'Keyboard source dialog and heading focus');
  const sourceAX=await call('Accessibility.getFullAXTree');
  assert.ok(sourceAX.nodes.some(n=>n.role?.value==='dialog'&&n.name?.value.includes('DMI')&&!n.ignored),'Named source dialog in accessibility tree');
  await evaluate(`document.querySelector('#preview-series-dismiss').click()`);
  await eventually(()=>evaluate(`document.activeElement.dataset.seriesKey==='measured'`),'Focus returns to chosen measurement legend');
  await evaluate(`(()=>{document.querySelector('#preview-series-dismiss').click();const h=document.querySelector('#preview-wind-chart-horizon');h.value='24';h.dispatchEvent(new Event('change'));})()`);
  await eventually(()=>evaluate(`!document.querySelector('#preview-weather-refresh').disabled&&document.querySelectorAll('#preview-wind-chart-svg rect[data-weather-kind=forecast]').length>16`),'24 hour forecast requested for selected place');
  await evaluate(`(()=>{const q=s=>document.querySelector(s),select=q('#weather-preview-port');window.previewOldPort=q('#forecast-port').textContent;select.selectedIndex=(select.selectedIndex+1)%select.options.length;select.dispatchEvent(new Event('change'));})()`);
  await eventually(()=>evaluate(`!document.querySelector('#preview-weather-refresh').disabled&&document.querySelector('#forecast-port').textContent!==window.previewOldPort&&document.querySelector('#preview-series-key [data-series-key=updated]').textContent.includes(document.querySelector('#forecast-port').textContent)`),'Port change must replace forecast source');
  await evaluate(`(()=>{const m=document.querySelector('#preview-wind-chart-metric');m.value='gust';m.dispatchEvent(new Event('change'));})()`);
  assert.ok(await evaluate(`document.querySelectorAll('#preview-wind-chart-svg [data-alarm-limit]').length===0&&document.querySelector('#preview-series-key').textContent.includes('Ingen alarmgrænse')`),'No invented gust threshold in standalone chart');
  for(const [width,height] of [[390,844],[844,390],[1440,900]]){await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:1});assert.ok(await evaluate(`(()=>{const chart=document.querySelector('#preview-wind-chart'),plot=chart.querySelector('svg'),r=plot.getBoundingClientRect();return r.width>0&&r.right<=innerWidth+1&&chart.scrollWidth<=chart.clientWidth+1;})()`),'Preview plot fits '+width+'×'+height);}
  // Separate 200% text-size and equivalent desktop browser-zoom reflow.
  await call('Emulation.setDeviceMetricsOverride',{width:844,height:650,mobile:false,deviceScaleFactor:1});
  await evaluate(`document.documentElement.style.fontSize='30px'`);
  await eventually(()=>evaluate(`(()=>{const c=document.querySelector('#preview-wind-chart');return c.scrollWidth<=c.clientWidth+1&&[...c.querySelectorAll('select, .cockpit-history-toggle, .cockpit-series-key-item')].every(e=>e.getBoundingClientRect().right<=c.getBoundingClientRect().right+1&&e.getBoundingClientRect().height>=43.5);})()`),'Preview controls reflow at 200% text size');
  await evaluate(`document.documentElement.style.removeProperty('font-size')`);
  await call('Emulation.setDeviceMetricsOverride',{width:640,height:450,mobile:false,deviceScaleFactor:2});
  await eventually(()=>evaluate(`(()=>{const c=document.querySelector('#preview-wind-chart'),d=document.querySelector('#weather-preview-dialog');return c.scrollWidth<=c.clientWidth+1&&d.scrollWidth<=d.clientWidth+1;})()`),'Preview reflow at half desktop CSS viewport');
  await call('Emulation.setEmulatedVisionDeficiency',{type:'achromatopsia'});
  assert.ok(await evaluate(`(()=>{const c=document.querySelector('#preview-wind-chart'),m=c.querySelector('circle[data-station-id]'),f=c.querySelector('rect[data-weather-kind=forecast]');return !!m&&!!f&&f.hasAttribute('transform')&&c.textContent.includes('Ingen alarmgrænse')&&c.querySelector('[data-series-key=measured]').getAttribute('aria-label')&&c.querySelector('[data-series-key=updated]').getAttribute('aria-label');})()`),'Forecast and measurement remain distinct by shape and text without color');
  await call('Emulation.setEmulatedVisionDeficiency',{type:'none'});
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  console.log('PASS preview source keyboard and accessibility tree, 200% text and desktop reflow, color-independent signs');
  await evaluate(`Object.defineProperty(navigator,'onLine',{configurable:true,value:false});document.querySelector('#preview-weather-refresh').click()`);
  await eventually(()=>evaluate(`document.querySelector('#forecast-status').textContent.includes('Ingen internetforbindelse')&&!document.querySelector('#preview-wind-chart-svg [data-weather-kind=forecast]')`),'Offline preview clears stale forecast rather than implying a known condition');
  await evaluate(`delete navigator.onLine;GraceDmi.observeCurrentWind=window.previewObservedBefore;GraceDmi.observePressureTendency=window.previewPressureBefore;document.querySelector('#weather-preview-dialog .modal-foot button').click()`);
  await eventually(()=>evaluate(`!document.querySelector('#weather-preview-dialog').open&&!!document.querySelector('#trip-dialog #start-wind-alert')`),'Preview closes without changing voyage form');
  console.log('PASS selected-place weather chart, 24-hour horizon, source details, location change, gust limits, three screen sizes, offline and no voyage creation');
  await evaluate(`document.querySelector('#quick-trip-btn').click()`);
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelectorAll("#start-wind-history button.start-wind-bin").length===4 && !document.querySelector("#start-wind-verdict")'),'Historical wind graph or forecast missing');
  assert.equal(await evaluate('document.querySelector("#departure-forecast-detail").open'),true,'Desktop forecast details open initially');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),source=q('#forecast-source'),wind=q('#start-wind-alert [data-weather-icon=wind]'),model=q('#start-wind-alert [data-alarm-key=forecast]'),gust=q('#forecast-table [data-weather-icon=gust]'),mean=q('#forecast-table [data-weather-icon=wind]');return !!wind&&!!model&&!!gust&&!!mean&&getComputedStyle(gust,'::before').maskImage!==getComputedStyle(mean,'::before').maskImage&&source.textContent.includes('DMI HARMONIE AROME')&&source.parentElement===q('#departure-forecast-detail')&&source.compareDocumentPosition(q('#forecast-scroll'))&Node.DOCUMENT_POSITION_FOLLOWING;})()`),'Distinct weather type icons and source adjacent to model forecast');
  // P37: the marked refresh button must stay at the same screen position
  // through actual asynchronous loading and results. Do not trap user scroll.
  await evaluate(`(()=>{window.p37Fetch=window.fetch;window.fetch=async (input,init)=>{if(String(input).startsWith('https://api.open-meteo.com/v1/forecast?'))await new Promise(r=>setTimeout(r,700));return window.p37Fetch(input,init);};})()`);
  const refreshPosition=()=>evaluate(`(()=>{const b=document.querySelector('#forecast-refresh'),d=b.closest('dialog'),body=d.querySelector('.modal-body'),s=/auto|scroll/.test(getComputedStyle(body).overflowY)?body:d;return {top:b.getBoundingClientRect().top,scroll:s.scrollTop,busy:b.getAttribute('aria-busy')==='true',focus:document.activeElement===b,table:!document.querySelector('#forecast-scroll').hidden&&document.querySelector('#forecast-table tbody')?.children.length>0};})()`);
  for(const [width,height] of [[390,844],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   await evaluate(`(()=>{const q=s=>document.querySelector(s),b=q('#forecast-refresh');q('#departure-forecast-detail').open=true;b.scrollIntoView({block:'center',behavior:'instant'});b.focus({preventScroll:true});})()`);
   await delay(80);
   const started=await refreshPosition();
   await sourceAuditViewport('p37-before-'+width);
   await evaluate("document.querySelector('#forecast-refresh').click()");
   await eventually(async()=>{const p=await refreshPosition();return p.busy&&p.table;},'P37 old table retained while forecast loads');
   await delay(100);
   const pending=await refreshPosition();
   await sourceAuditViewport('p37-pending-'+width);
   assert.ok(pending.focus&&Math.abs(started.top-pending.top)<=3,'P37 pending refresh retains visual anchor and focus: '+JSON.stringify({started,pending}));
   await eventually(async()=>!(await refreshPosition()).busy,'P37 refresh complete');
   await delay(180);
   const finished=await refreshPosition();
   await sourceAuditViewport('p37-finished-'+width);
   assert.ok(finished.table&&finished.focus&&Math.abs(started.top-finished.top)<=3,'P37 completed refresh retains visual anchor and focus: '+JSON.stringify({started,finished}));
  }
  await evaluate("document.querySelector('#forecast-refresh').click()");
  await eventually(async()=>(await refreshPosition()).busy,'P37 second asynchronous refresh');
  const beforeScroll=await refreshPosition();
  await call('Input.dispatchMouseEvent',{type:'mouseWheel',x:700,y:400,deltaX:0,deltaY:-350});
  await eventually(async()=>Math.abs((await refreshPosition()).scroll-beforeScroll.scroll)>30,'P37 user can scroll while refreshing');
  await eventually(async()=>!(await refreshPosition()).busy,'P37 refresh after user scroll');
  assert.ok(Math.abs((await refreshPosition()).scroll-beforeScroll.scroll)>30,'P37 does not snap back after the user scrolls');
  await evaluate('window.fetch=window.p37Fetch;delete window.p37Fetch');
  console.log('PASS P37 delayed refresh keeps button and keyboard focus at the same viewport position, does not remove table, and respects user scrolling');
  // Exercise the real departure form using temporary fictional roster entries.
  assert.ok(await evaluate(`(()=>{const crew=document.querySelector('#crew'),selected=crew.value,set=value=>{crew.value=value;crew.dispatchEvent(new Event('change',{bubbles:true}));};try{set('Øse');const choices=()=>[...document.querySelectorAll('#crew-choices input')].map(n=>n.value),toggle=document.querySelector('#crew-expand');const first=choices(),before=first.includes('Testperson')&&first.includes('Øse')&&first.length===5&&document.querySelector('#crew-choices input[value="Øse"]').checked;toggle.click();const all=choices().length===6;toggle.click();return before&&all&&choices().length===5&&crew.value==='Øse';}finally{set(selected);}})()`),'Four frequent crew plus explicitly selected participants, expansion does not change selection');

  await evaluate(`(()=>{Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){ok({timestamp:Date.now(),coords:{latitude:55.45,longitude:11.6,accuracy:198}});}}});document.querySelector('#port-gps-from').click();})()`);
  await eventually(()=>evaluate('document.querySelector("#port-gps-status-from").textContent.includes("Ingen navngiven havn")'),'GPS position with no named harbour should be explained');
  assert.match(await evaluate('document.querySelector("#port-gps-options-from").textContent'),/Nærmeste registrerede sted:.*km væk/);
  const gpsText=await evaluate('document.querySelector("#port-gps-options-from").textContent');
  assert.match(gpsText,/Søg efter havnen i feltet ovenfor/);
  assert.doesNotMatch(gpsText,/Din GPS-position:|En GPS-position er ikke i sig selv en havn/);
  assert.equal(await evaluate('document.querySelectorAll("#port-gps-options-from .port-option").length'),0);
  assert.match(await evaluate('document.querySelector("#port-gps-options-from .port-new-option").textContent'),/Opret sted ved GPS-positionen/);
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  assert.ok(await evaluate(`(()=>{const p=document.querySelector('#port-gps-options-from');return p.clientWidth>0&&p.scrollWidth<=p.clientWidth+1&&[...p.children].every(c=>c.getBoundingClientRect().right<=p.getBoundingClientRect().right+1);})()`),'GPS explanations overflow at mobile width');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  assert.equal(await evaluate('document.querySelector("#from").value'),'Holbæk Marina');
  console.log('PASS GPS harbour search ignores raw coordinate placeholders, explains no nearby harbour and fits mobile width');

  // Selecting a non-harbour GPS result, a text match or a recent port must
  // not automatically focus a native iOS date field (and open its picker).
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate(`(()=>{window.originalCalendarPlaces=GracePorts.getChanges();GracePorts.applyChanges([...window.originalCalendarPlaces,{id:'custom-calendar-test',name:'Teststed uden havn',aliases:[],area:'',lat:55.45,lon:11.6,deleted:false}]);window.calendarFocusCount=0;window.originalDepartureTime=document.querySelector('#depart').value;window.calendarFocusListener=()=>window.calendarFocusCount++;for(const id of ['depart-date','arrive-date'])document.querySelector('#'+id).addEventListener('focus',window.calendarFocusListener);document.querySelector('#port-gps-from').click();})()`);
  await eventually(()=>evaluate(`[...document.querySelectorAll('#port-gps-options-from .port-option')].some(b=>b.textContent.includes('Teststed uden havn'))`),'Named GPS place suggestion did not appear');
  const gpsSelection=await evaluate(`(()=>{const q=s=>document.querySelector(s),button=[...q('#port-gps-options-from').querySelectorAll('button')].find(b=>b.textContent.includes('Teststed uden havn'));button.focus();button.click();return {place:q('#from').value,focus:document.activeElement.id,closed:q('#port-gps-options-from').hidden,time:q('#depart').value,pickerFocus:window.calendarFocusCount};})()`);
  assert.equal(gpsSelection.place,'Teststed uden havn');assert.equal(gpsSelection.focus,'port-gps-from');assert.equal(gpsSelection.closed,true);assert.equal(gpsSelection.time,await evaluate('window.originalDepartureTime'));assert.equal(gpsSelection.pickerFocus,0);
  await evaluate(`(()=>{const from=document.querySelector('#from');from.focus();from.value='Holbæk Mari';from.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`[...document.querySelectorAll('#port-options-from .port-option')].some(b=>b.textContent.includes('Holbæk Marina'))`),'Typed port suggestion did not appear');
  assert.ok(await evaluate(`(()=>{const b=[...document.querySelectorAll('#port-options-from .port-option')].find(b=>b.textContent.includes('Holbæk Marina'));b.focus();b.click();return document.querySelector('#from').value==='Holbæk Marina'&&document.activeElement.id==='port-gps-from'&&window.calendarFocusCount===0&&document.querySelector('#depart').value===window.originalDepartureTime;})()`),'Text suggestion must not open the calendar');
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('#recent-from-wrap');d.open=true;const b=[...d.querySelectorAll('.recent-list button')].find(b=>b.textContent==='Holbæk Marina');if(!b)return false;b.focus();b.click();return !d.open&&document.activeElement===d.querySelector('summary')&&window.calendarFocusCount===0&&document.querySelector('#from').value==='Holbæk Marina';})()`),'Recent place must restore focus without opening the calendar');
  await evaluate(`(()=>{GracePorts.applyChanges(window.originalCalendarPlaces);for(const id of ['depart-date','arrive-date'])document.querySelector('#'+id).removeEventListener('focus',window.calendarFocusListener);})()`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelectorAll("#start-wind-history button.start-wind-bin").length===4'),'Return to original port after selection regression test');
  console.log('PASS GPS, typed and recent place choices restore focus without focusing date picker or changing departure time');

  const windBarAppearance=(selector)=>evaluate(`(()=>[...document.querySelectorAll('${selector} button.start-wind-bin')].map(b=>{
    const v=b.querySelector('.start-wind-bin-value'),r=b.getBoundingClientRect(),t=v?.getBoundingClientRect();
    const texts=[...(v?.children??[])];
    return {forecast:b.classList.contains('historical-forecast'),color:getComputedStyle(b).backgroundColor,values:texts.map(n=>n.textContent),
     height:r.height,width:r.width,labelFits:!!t&&texts.every(n=>{const box=n.getBoundingClientRect();return box.left>=r.left-1&&box.right<=r.right+1&&box.top>=r.top-1&&box.bottom<=r.bottom+1})};
   }))()`);
  const checkWindBars=(bars,night=false)=>{
    assert.equal(bars.length,4);
    for(const b of bars){
     assert.equal(b.color,b.forecast?(night?'rgb(239, 156, 114)':'rgb(171, 72, 36)'):(night?'rgb(115, 199, 215)':'rgb(35, 112, 132)'));
     assert.ok(b.height>0&&b.width>0&&b.labelFits,JSON.stringify(b));
    }
    assert.deepEqual(bars.filter(b=>!b.forecast).map(b=>b.values),[['4,7','4,2'],['8,4']]);
    assert.deepEqual(bars.filter(b=>b.forecast).map(b=>b.values),[['5,5','5,1'],['7,2']]);
  };
  checkWindBars(await windBarAppearance('#start-wind-history'));
  const drilldown=await evaluate(`(()=>{
    const from=document.querySelector('#from').value,getIds=()=>[...document.querySelectorAll('#start-wind-trips-list button')].map(b=>b.dataset.tripId);
    const bars=[...document.querySelectorAll('#start-wind-history button.start-wind-bin:not(.historical-forecast)')];
    const forecasts=[...document.querySelectorAll('#start-wind-history button.historical-forecast')];
    bars[0].click();const measured=getIds(),crew=document.querySelector('#start-wind-trips-list button').textContent.includes('Testperson');
    document.querySelector('#start-wind-trips-list button').click();
    const nested=document.querySelector('#detail-dialog').open&&document.querySelector('#trip-dialog').open&&document.querySelector('#start-wind-trips-dialog').open&&document.querySelector('#edit-detail').hidden&&document.querySelector('#detail-subtitle').textContent.includes('13.07.2026');
    if(document.activeElement.id!=='detail-title')throw new Error('Trip detail does not start at its heading');
    const detail=document.querySelector('#detail-dialog'),names=detail.querySelector('#detail-crew'),graph=detail.querySelector('.detail-wind-section'),notes=graph.querySelector('.graph-notes');
    const perf=detail.querySelector('.detail-performance'),motor=perf.querySelector('.detail-motor-stack'),gauge=perf.querySelector('.detail-speed-tile');if(!gauge||motor.children.length!==2||!motor.textContent.includes('Motortid')||!motor.textContent.includes('Motortæller'))throw Error('P28 missing performance card');
    const crewHeading=!names.hidden&&names.textContent==='Besætning: Testperson'&&names.closest('.modal-head')!==null&&![...detail.querySelectorAll('.detail-item>span')].some(n=>n.textContent==='Besætning');
    const graphOrder=!!(graph.querySelector('.wind-chart-options').compareDocumentPosition(graph.querySelector('canvas'))&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(graph.querySelector('.wind-style-key').compareDocumentPosition(notes)&Node.DOCUMENT_POSITION_FOLLOWING)&&!notes.open;
    const summary=notes.firstElementChild,closedArrow=getComputedStyle(summary,'::after').transform;
    const mergedGuide=graph.querySelectorAll('[data-measurement-guide]').length===1&&notes.matches('[data-measurement-guide]')&&notes.textContent.includes('Datadækning');
    const key=graph.querySelector('.wind-comparison-key'),tokens=[...key.querySelectorAll(':is(.wind-key-over,.wind-key-under)>span')];
    const compactKey=tokens.length===2&&tokens.every(n=>getComputedStyle(n).whiteSpace==='nowrap'&&n.scrollWidth<=n.clientWidth+1);
    summary.click();const usableDisclosure=notes.open&&closedArrow!==getComputedStyle(summary,'::after').transform&&getComputedStyle(summary,'::before').content==='none'&&!graph.querySelector('.wind-chart-options').open;summary.click();
    const recap=graph.querySelector('.wind-graph-interpretation'),recapOK=!!recap&&recap.textContent.includes('Hvad fortæller grafen?')&&recap.querySelectorAll('li').length<=3&&!!(graph.querySelector('canvas').compareDocumentPosition(recap)&Node.DOCUMENT_POSITION_FOLLOWING);
    document.querySelector('#finish-detail').click();document.querySelector('#start-wind-trips-done').click();
    forecasts[0].click();const forecast=getIds();document.querySelector('#start-wind-trips-list button').click();const ownLegend=!!document.querySelector('#detail-dialog .wind-key-own');document.querySelector('#finish-detail').click();document.querySelector('#start-wind-trips-done').click();
    return {measured,forecast,ownLegend,nested,crew,crewHeading,graphOrder,mergedGuide,compactKey,usableDisclosure,recapOK,formPreserved:document.querySelector('#trip-dialog').open&&document.querySelector('#from').value===from};
  })()`);
  assert.deepEqual(drilldown,{measured:['chart-b','chart-a'],forecast:['chart-c','chart-a'],ownLegend:true,nested:true,crew:true,crewHeading:true,graphOrder:true,mergedGuide:true,compactKey:true,usableDisclosure:true,recapOK:true,formPreserved:true});
  // The actual logbook graph is laid out at narrow phone widths, not just desktop.
  await evaluate(`document.querySelector('#start-wind-history button.start-wind-bin:not(.historical-forecast)').click();document.querySelector('#start-wind-trips-list button').click()`);
  for(const [width,height] of [[320,568],[375,667],[390,844],[844,390],[768,1024],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<900,deviceScaleFactor:1});
   const performance=await evaluate(`(()=>{const q=s=>document.querySelector('#detail-dialog '+s),p=q('.detail-performance'),m=q('.detail-motor-stack'),g=q('.detail-speed-tile'),r=p.getBoundingClientRect(),a=g.getBoundingClientRect(),b=m.getBoundingClientRect();return {fits:a.left>=r.left-1&&b.right<=r.right+1&&a.width>0&&b.width>0,sideBySide:b.left>=a.right-1,stacked:b.top>=a.bottom-1};})()`);
   assert.ok(performance.fits&&(width>580?performance.sideBySide:performance.stacked),'P28 performance card responsive arrangement '+width+' '+JSON.stringify(performance));
   if((width===390||width===1440)&&process.env.GRACE_VISUAL_EVIDENCE_DIR){
    await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
    await visualViewport('p28-performance-'+width,'#detail-dialog .detail-performance');
   }
   for(const display of ['normal','contrast','night'])for(const language of ['da','en']){
    await evaluate(`GracePreferences.apply({language:'${language}',display:'${display}'},{save:false})`);
    assert.ok(await evaluate(`(()=>{
     const graph=document.querySelector('#detail-dialog .detail-wind-section'),key=graph.querySelector('.wind-comparison-key'),r=key.getBoundingClientRect(),styles=graph.querySelector('.wind-style-key');
     const items=[...key.querySelectorAll('.wind-legend-series')].filter(n=>!n.hidden);
     const fits=(n,container)=>{const a=n.getBoundingClientRect(),b=container.getBoundingClientRect();return a.right<=b.right+1&&a.left>=b.left-1&&n.scrollWidth<=n.clientWidth+1;};
     const matching=items.every(item=>{const symbol=item.querySelector('svg'),control=graph.querySelector('.wind-chart-options [data-series-key='+item.dataset.seriesKey+'] svg');return control&&symbol.outerHTML===control.outerHTML&&getComputedStyle(symbol).color===getComputedStyle(control).color&&fits(item,key)&&fits(item.lastElementChild,item);});
     const rows=[...key.querySelectorAll('.wind-comparison-key-row')],spaced=rows.every(row=>{const boxes=[...row.children].filter(n=>!n.hidden).map(n=>n.getBoundingClientRect());return boxes.every((b,i)=>!i||b.top>=boxes[i-1].bottom+5||b.left>=boxes[i-1].right+19);});
     return items.length>0&&matching&&spaced&&key.querySelector('.wind-key-over').parentElement===key.querySelector('.wind-key-under').parentElement&&!key.querySelector('.wind-key-own')&&[...styles.children].filter(n=>!n.hidden).every(n=>fits(n,styles))&&styles.querySelector('.wind-source-measured').textContent.includes('${language==='en'?'Filled circle':'Fyldt cirkel'}')&&styles.querySelector('.wind-source-forecast').textContent.includes('${language==='en'?'Open circle':'Åben cirkel'}')&&r.width>0;
    })()`),'Identical wind signatures and readable legend at '+width+'×'+height+' '+language+' '+display);
   }
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await evaluate(`document.querySelector('#finish-detail').click();document.querySelector('#start-wind-trips-done').click()`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  const inlineValidation=await evaluate(`(()=>{const host=document.querySelector('#trip-dialog .modal-body'),wrapper=document.createElement('div'),label=document.createElement('label'),input=document.createElement('input'),hint=document.createElement('span');wrapper.className='field';input.id='test-inline-validation';input.required=true;label.htmlFor=input.id;label.textContent='Test';hint.id='test-inline-hint';input.setAttribute('aria-describedby',hint.id);wrapper.append(label,input,hint);host.prepend(wrapper);input.checkValidity();const error=wrapper.querySelector('.field-validation-message'),shown=!!error&&error.textContent===input.validationMessage&&input.getAttribute('aria-invalid')==='true'&&input.getAttribute('aria-describedby').split(' ').includes(error.id);input.value='Test';input.dispatchEvent(new Event('input',{bubbles:true}));const cleared=!wrapper.querySelector('.field-validation-message')&&!input.hasAttribute('aria-invalid')&&input.getAttribute('aria-describedby')===hint.id;wrapper.remove();return shown&&cleared;})()`);
  assert.ok(inlineValidation,'Inline error is connected to its field and removed on correction without removing other descriptions');

  assert.ok(await evaluate(`!document.querySelector('#start-wind-history .start-wind-counts') && !document.querySelector('#start-wind-history .start-wind-distribution .stage3-period-picker') && document.querySelector('#start-wind-history .info-box').textContent.includes('højeste målte 10-min middelvind') && document.querySelector('#start-wind-history .info-box').textContent.includes('næste 8 timer')`));
  const verdictSnapshot=()=>evaluate(`(()=>{const q=k=>document.querySelector('#start-wind-alert [data-alarm-key='+k+']');return ['forecast','measured'].map(k=>({status:q(k).dataset.windStatus,value:q(k).cells[1].textContent,limit:q(k).cells[2].textContent}));})()`);
  const initialVerdict=await verdictSnapshot();assert.equal(initialVerdict[0].status,'clear');assert.match(initialVerdict[0].value,/6,0 m\/s/);
  await evaluate(`(()=>{const key='Grace.Companion.LogSettings.v1',old=localStorage.getItem(key);window.verdictSettingsBefore=old;window.verdictObservationBefore=GraceDmi.observeCurrentWind;const settings=JSON.parse(old)||{capacity:100,rate:1.44,home:'Holbæk Marina',windUnit:'ms'};localStorage.setItem(key,JSON.stringify({...settings,windAlertForecast:5,windAlertMeasured:9,gustAlertForecast:7,gustAlertMeasured:10}));GraceDmi.observeCurrentWind=async()=>({speed:8,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4,gust:{value:10,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4}});document.querySelector('#forecast-refresh').click();})()`);
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&document.querySelector('#start-wind-alert [data-alarm-key=forecast]').dataset.windStatus==='exceeded'&&document.querySelector('#start-wind-alert [data-alarm-key=measured]').dataset.windStatus==='clear'&&document.querySelector('#start-wind-alert [data-alarm-key=forecastGust]').dataset.windStatus==='exceeded'`),'Independent wind and gust limits updated');
  const tableLimitColors=await evaluate(`(()=>{const q=s=>document.querySelector(s),table=q('#forecast-table'),status=table.querySelector('[data-limit-direction=above] .forecast-limit-status'),probe=document.createElement('span');probe.style.color='var(--red)';table.parentElement.append(probe);const correct=!!status&&getComputedStyle(status).color===getComputedStyle(probe).color;probe.remove();return correct&&table.caption.textContent.includes('rød over grænsen');})()`);
  assert.ok(tableLimitColors,'P44 above-limit status is red, with explicit color explanation');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await visualViewport('p39-independent-wind-gust-limits','#start-wind-alert');
   await visualViewport('p44-forecast-threshold-red-desktop','#forecast-scroll');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
   await visualViewport('p44-forecast-threshold-red-mobile','#forecast-scroll');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  }
  const limitChange=await verdictSnapshot();assert.match(limitChange[0].value,/1,0 m\/s over grænsen/);assert.match(limitChange[1].value,/1,0 m\/s under grænsen/);
  assert.match(await evaluate(`document.querySelector('#start-wind-alert [data-alarm-key=measuredGust]').textContent`),/På grænsen/);
  await evaluate(`(()=>{const key='Grace.Companion.LogSettings.v1';if(window.verdictSettingsBefore===null)localStorage.removeItem(key);else localStorage.setItem(key,window.verdictSettingsBefore);GraceDmi.observeCurrentWind=window.verdictObservationBefore;document.querySelector('#forecast-refresh').click();})()`);
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&document.querySelector('#start-wind-alert [data-alarm-key=forecast]').dataset.windStatus==='clear'`),'Restore real wind limits');
  let distributionChecks=0;
  for(const [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390],[768,1024],[1194,834],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   for(const display of ['normal','contrast','night']){
    for(const language of ['da','en']){
     await evaluate(`GracePreferences.apply({language:'${language}',display:'${display}'},{save:false})`);
     await eventually(()=>evaluate(`document.documentElement.lang==='${language}' && document.querySelector('#start-wind-alert [data-alarm-key=forecast]').textContent.includes('${language==='en'?'below the limit':'under grænsen'}')`),'Wind limit language not applied');
     assert.ok(await evaluate(`!document.querySelector('#start-wind-verdict')&&!document.querySelector('.start-wind-overview')&&Boolean(document.querySelector('#start-wind-history'))`),'Duplicate summary removed, history retained');
     distributionChecks++;
    }
   }
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  console.log('PASS '+distributionChecks+' personal wind-limit layouts (8 screens, three display modes, two languages), separate configured limits and no duplicate summary');
  const oldYear=await evaluate(`(()=>{const q=s=>document.querySelector(s),year=q('.start-wind-history-toolbar select'),initial=year.value,before=q('#start-wind-alert [data-alarm-key=forecast]').textContent;year.value='2025';year.dispatchEvent(new Event('change'));q('#start-wind-history button.start-wind-bin:not(.historical-forecast)').click();const id=q('#start-wind-trips-list button').dataset.tripId;q('#start-wind-trips-done').click();const same=q('#start-wind-alert [data-alarm-key=forecast]').textContent===before,next=q('.start-wind-history-toolbar select');next.value='2027';next.dispatchEvent(new Event('change'));const emptySame=q('#start-wind-alert [data-alarm-key=forecast]').textContent===before;q('.start-wind-history-toolbar select').value=initial;q('.start-wind-history-toolbar select').dispatchEvent(new Event('change'));return {initial,id,same,emptySame};})()`);
  assert.deepEqual(oldYear,{initial:'2026',id:'chart-old',same:true,emptySame:true});
  console.log('PASS historical chart year filter and drilldown do not change personal wind limits');
  // P38: no long repeated prose, but retain the data and safety distinctions.
  const historyNotes=await evaluate(`(()=>{const n=document.querySelector('#start-wind-history details.info-box');return {text:n.textContent,paragraphs:n.querySelectorAll('p').length};})()`);
  for(const phrase of ['10-min middelvind','hele klokketimer','Manglende data udelades','Dækning: målinger','prognoser','Markører (m/s)','næste 8 timer','Ikke en sikkerhedsvurdering','vindstød','sø og forhold langs ruten'])assert.ok(historyNotes.text.includes(phrase),phrase);
  assert.ok(historyNotes.text.trim().split(/\s+/).length<110&&historyNotes.paragraphs===5,'Historical chart notes must remain short and structured');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`(()=>{const n=document.querySelector('#start-wind-history details.info-box');n.open=true;n.scrollIntoView({block:'center',behavior:'instant'});})()`);
   await sourceAuditViewport('p38-start-history-notes-mobile');
   await evaluate(`document.querySelector('#start-wind-history details.info-box').open=false`);
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  }

  await visualEvidence('p36-start-history-desktop','#start-wind-history');
  await evaluate(`(()=>{
    window.beforeWindWarningFetch=window.fetch;window.beforeWindWarningObservation=GraceDmi.observeCurrentWind;
    GraceDmi.observeCurrentWind=async()=>({speed:7.2,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4,direction:180});
    window.fetch=async(input,init)=>{const response=await window.beforeWindWarningFetch(input,init);
     if(String(input).startsWith('https://api.open-meteo.com/v1/forecast?')){const json=await response.json();json.hourly.wind_speed_10m=json.hourly.time.map(()=>7.3);return new Response(JSON.stringify(json));}return response;
    };document.querySelector('#forecast-refresh').click();
  })()`);
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelector("#start-wind-alert").classList.contains("wind-limit-exceeded")'),'Departure warnings not shown');
  assert.doesNotMatch(await evaluate('document.querySelector("#start-wind-alert").textContent'),/Start sejlads kvitterer|Dine personlige grænser · ikke en vurdering/);
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await evaluate('document.querySelector("#departure-forecast-detail").open=true');
  await eventually(()=>evaluate(`(()=>{const c=document.querySelector('#start-wind-history figure'),m=[...c.querySelectorAll('.start-wind-x-marker')],plot=c.querySelector('.start-wind-plot'),band=c.querySelector('.start-wind-marker-band');if(m.length!==2||!c.clientWidth)return false;const p=plot.getBoundingClientRect(),r=band.getBoundingClientRect();return c.classList.contains('portrait-wind')&&c.scrollWidth<=c.clientWidth+1&&Math.abs(p.top-r.top)<2&&Math.abs(p.height-r.height)<2&&m.every(pin=>Math.abs(pin.getBoundingClientRect().top+pin.getBoundingClientRect().height/2-(r.top+parseFloat(pin.style.getPropertyValue('--axis-pos'))/100*r.height))<2);})()`),'Portrait wind chart fits the viewport and current markers follow the transposed wind axis');
  const target=await evaluate(`(()=>{const b=document.querySelector('#start-wind-history button.start-wind-bin'),c=b.closest('figure');b.scrollIntoView({block:'center',inline:'center',behavior:'instant'});const r=b.getBoundingClientRect(),clip=c.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,width:r.width,height:r.height,visible:r.left>=clip.left-1&&r.right<=clip.right+1,pointer:getComputedStyle(b).pointerEvents};})()`);
  assert.ok(target.width>=43.5&&target.height>=43.5&&target.visible&&target.pointer!=='none',JSON.stringify(target));
  await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:target.x,y:target.y}]});
  await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await eventually(()=>evaluate('document.querySelector("#start-wind-trips-dialog").open'),'Tap on phone histogram should open voyage list');
  assert.equal(await evaluate('document.activeElement.id'),'start-wind-trips-title','Reading list starts at the heading');
  await evaluate('document.querySelector("#start-wind-trips-done").click()');
  // P32: the same historical comparison is also used at departure.
  const startGust=await evaluate(`(()=>{const q=s=>document.querySelector(s),host=q('#start-wind-history'),picker=q('#start-wind-history .historic-wind-metric select'),alarm=q('#start-wind-alert').textContent;picker.value='gust';picker.dispatchEvent(new Event('change'));const measured=[...host.querySelectorAll('button.start-wind-bin:not(.historical-forecast)')],forecast=[...host.querySelectorAll('button.start-wind-bin.historical-forecast')];return {measured:measured.length>0&&measured.every(b=>b.title.includes('vindstød')),forecast:forecast.length>0&&forecast.every(b=>b.title.includes('vindstød')),alarmSame:q('#start-wind-alert').textContent===alarm,metric:q('#start-wind-history .historic-wind-metric select').value};})()`);
  assert.deepEqual(startGust,{measured:true,forecast:true,alarmSame:true,metric:'gust'});
  await visualViewport('p32-start-gust-mobile-toolbar','#start-wind-history .start-wind-history-toolbar');
  await visualViewport('p32-start-gust-mobile-plot','#start-wind-history figure');
  await evaluate(`(()=>{const p=document.querySelector('#start-wind-history .historic-wind-metric select');p.value='mean';p.dispatchEvent(new Event('change'));})()`);
  await call('Emulation.setTouchEmulationEnabled',{enabled:false});
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  const warning=await evaluate('document.querySelector("#start-wind-alert").textContent');
  assert.ok(await evaluate('document.querySelector("#start-safety").hidden && !!document.querySelector("#start-wind-alert .start-weather-manual")'));
  assert.ok(await evaluate(`(()=>{const manual=document.querySelector('#start-wind-alert .start-weather-manual');return !manual.textContent.includes('Søgningen efter registrerede lyn')&&manual.querySelectorAll('a').length>=4})()`),'Manual sources remain available without automatic lightning explanation');
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('#start-wind-alert > details.start-weather-manual');return !!d&&!d.open&&d.querySelector('summary').textContent==='Manuel kontrol af farvandet'&&!d.querySelector('details');})()`),'Departure manual checks use one closed disclosure');
  assert.ok(await evaluate('!document.querySelector("#start-about-forecast").hidden && document.querySelector("#departure-forecast-detail").contains(document.querySelector("#start-about-forecast"))'));

  assert.match(warning,/7,2 m\/s.*7,1 m\/s/);assert.match(warning,/7,3 m\/s.*7,0 m\/s/);
  const cols=await evaluate(`(()=>{const t=document.querySelector('#start-wind-alert .start-wind-alert-table');return [...t.querySelectorAll('tbody tr')].map(tr=>[...tr.cells].map(td=>td.textContent));})()`);
  assert.equal(cols.length,2);assert.equal(cols[0].length,3);assert.equal(cols[1].length,3);
  assert.equal(await evaluate('document.querySelectorAll("#start-wind-alert tr[data-wind-status=exceeded]").length'),2);
  assert.match(await evaluate('document.querySelector("#start-wind-alert .start-wind-alert-heading").textContent'),/måling og vejrudsigt/);

  assert.equal(cols[0][0],'DMI-måling · 10-min middelvind');assert.ok(cols[0][1].includes('7,2 m/s'));assert.equal(cols[0][2],'7,1 m/s');
  assert.match(cols[1][0],/DMI-vejrudsigt/);assert.ok(cols[1][1].includes('Maks. næste 8 timer: 7,3 m/s ·'));assert.equal(cols[1][2],'7,0 m/s');
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  assert.ok(await evaluate(`(()=>{const t=document.querySelector('#start-wind-alert .start-wind-alert-table'),box=t.closest('.start-wind-alert');return t.getBoundingClientRect().right<=box.getBoundingClientRect().right+1&&[...t.querySelectorAll('th,td')].every(c=>c.scrollWidth<=c.clientWidth+1);})()`),'Wind warning columns overflow mobile viewport');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  console.log('PASS independent departure alerts in three columns with mobile wrapping');
  // The shared layout is measured with the actual departure form, including
  // a visible warning. The full page-by-page matrix is a later release gate.
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
   const result=await evaluate(`(()=>{
    const d=document.querySelector('#trip-dialog'),r=d.getBoundingClientRect(),
     parts=['#depart-date','#depart-hour','#depart-minute','#depart-now'].map(id=>document.querySelector(id)).filter(e=>e&&e.getClientRects().length).map(e=>{const b=e.getBoundingClientRect();return {id:e.id,left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height};}),
     shell=[...document.querySelectorAll('dialog.app-dialog')].every(e=>{const c=e.querySelector(':scope>.app-dialog-form')||e;return ['.modal-head','.modal-body','.modal-foot'].every(sel=>c.querySelector(':scope>'+sel));}),
     overlap=parts.some((a,i)=>parts.slice(i+1).some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)),
     controls=[...d.querySelectorAll('.modal-head .button,.modal-foot .button')].filter(e=>e.getClientRects().length).map(e=>({id:e.id,height:e.getBoundingClientRect().height,width:e.getBoundingClientRect().width})),
     head=d.querySelector('.modal-head').getBoundingClientRect(),body=d.querySelector('.modal-body'),br=body.getBoundingClientRect(),foot=d.querySelector('.modal-foot').getBoundingClientRect(),single=getComputedStyle(body).overflowY==='visible';
    return {shell,parts,overlap,controls,bounds:r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1,rows:head.bottom<=br.top+1&&br.bottom<=foot.top+1,scroll:single?d.scrollHeight>=d.clientHeight-1:body.clientHeight>0};
   })()`);
   assert.ok(result.shell&&result.bounds&&result.rows&&result.scroll&&!result.overlap&&result.parts.length>=3&&result.parts.every(r=>r.height>=43&&r.width>=43)&&result.controls.every(r=>r.height>=43&&r.width>=43),'Shared dialog layout '+width+'x'+height+': '+JSON.stringify(result));
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  assert.ok(await evaluate(`(()=>{const root=document.documentElement,d=document.querySelector('#trip-dialog'),old=root.getAttribute('data-display'),colors=[];try{for(const mode of ['normal','contrast','night']){root.dataset.display=mode;const head=getComputedStyle(d.querySelector('.modal-head')),foot=getComputedStyle(d.querySelector('.modal-foot'));colors.push(head.backgroundColor);if(head.backgroundColor!==foot.backgroundColor)return false;}return colors[0]!==colors[2]&&colors[1]!==colors[2];}finally{if(old===null)root.removeAttribute('data-display');else root.setAttribute('data-display',old);}})()`),'Shared modal surfaces must follow the display theme');
  console.log('PASS shared dialog structure, responsive date/time controls, touch targets and modal layout across seven viewport sizes and three display modes');

  await evaluate(`(()=>{GraceDmi.observeCurrentWind=async()=>({speed:4.7,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4});document.querySelector('#forecast-refresh').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelector("#start-wind-alert [data-alarm-key=measured]").textContent.includes("4,7 m/s") && !document.querySelector("#start-wind-alert > table").textContent.includes("4,7 m/s") && document.querySelector("#start-wind-alert .start-weather-clear").textContent.includes("4,7 m/s")'),'Below-limit wind reading must be excluded from the alarm, but retained in current weather');
  assert.match(await evaluate('document.querySelector("#start-wind-alert .start-wind-alert-heading").textContent'),/i vejrudsigten/);
  const statuses=await evaluate(`[...document.querySelectorAll('#start-wind-alert > table tbody tr')].map(r=>({status:r.dataset.windStatus,color:getComputedStyle(r).backgroundColor,source:r.cells[0].textContent}))`);
  assert.equal(statuses.length,1);assert.equal(statuses[0].status,'exceeded');

  await evaluate(`(()=>{GraceDmi.observeCurrentWind=async()=>({speed:null,gust:null,meanReason:'Ingen gyldig DMI-måling · 10-min middelvind inden for 40 km i de seneste 60 minutter.'});document.querySelector('#forecast-refresh').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelector("#start-wind-alert").textContent.includes("40 km") && document.querySelector("#start-wind-alert").textContent.includes("60 minutter")'),'Missing mean wind must explain the search radius and measurement age in the warning');
  assert.ok(await evaluate('document.querySelector("#start-wind-alert [data-alarm-key=measured]").textContent.includes("40 km")'));
  assert.equal(await evaluate('document.querySelector("#start-wind-alert .alarm-missing-panel tbody tr").dataset.windStatus'),'unknown');

  // Check all alert types together, before departure, including delayed
  // loading, changing values, atomic publication, short dates and touch targets.
  await evaluate(`(()=>{
   window.departurePressureBefore=GraceDmi.observePressureTendency;window.releaseWeather=null;
   const now=Date.now()-1000;
   GraceDmi.observeCurrentWind=async()=>{await new Promise(r=>window.releaseWeather=r);return {speed:10,observedAt:new Date(now).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4};};
   GraceDmi.observePressureTendency=async()=>({stationId:'A',stationName:'Teststation',from:{at:now-10800000,pressure:1020},to:{at:now,pressure:1013}});
   window.fetch=async (input,init)=>{const response=await window.beforeWindWarningFetch(input,init);if(!String(input).startsWith('https://api.open-meteo.com/v1/forecast?'))return response;const json=await response.json();json.hourly_units.visibility='m';json.hourly.wind_speed_10m=json.hourly.time.map(()=>9.7);json.hourly.visibility=json.hourly.time.map(()=>1880);json.hourly.weather_code=json.hourly.time.map(()=>95);json.hourly.pressure_msl=json.hourly.time.map((_,i)=>1020-i*2);return new Response(JSON.stringify(json));};
   document.querySelector('#forecast-refresh').click();
  })()`);
  await eventually(()=>evaluate('typeof window.releaseWeather==="function"'),'Delayed departure measurement request');
  assert.match(await evaluate('document.querySelector("#start-wind-alert").textContent'),/Henter vejrdata/);
  assert.equal(await evaluate('document.querySelectorAll("#start-wind-alert tr[data-wind-status=exceeded]").length'),0);
  await evaluate('window.releaseWeather()');
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelectorAll("#start-wind-alert tr[data-wind-status=exceeded]").length===6'),'All six departure warnings should be visible in the same list');
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('#start-wind-alert tr[data-wind-status=exceeded]')].map(r=>r.dataset.alarmKey)`),['measured','forecast','visibility','thunder','pressureForecast','pressureMeasured']);
  assert.ok(await evaluate('document.querySelector("#start-visibility-alert").hidden&&document.querySelector("#start-storm-alert").hidden'),'No duplicate start forecast alarms');
  const shortDates=await evaluate(`(()=>[...document.querySelectorAll('#start-wind-alert .alarm-token')].map(e=>e.textContent))()`);
  assert.ok(shortDates.some(t=>/\d{1,2}\. [a-z]{3} kl\. \d{2}[.:]\d{2}/.test(t))&&shortDates.every(t=>!/20\d{2}/.test(t)));
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:1});
   for(const mode of ['normal','contrast','night']){
    await evaluate(`GracePreferences.apply({language:'da',display:${JSON.stringify(mode)}},{save:false})`);
    const appearance=await evaluate(`(()=>{const q=s=>document.querySelector(s),host=q('#start-wind-alert'),head=host.querySelector('.start-wind-alert-heading'),table=host.querySelector('table'),tokens=[...table.querySelectorAll('.alarm-token')],count=[...document.querySelectorAll('#start-wind-alert details > summary')].filter(e=>e.getClientRects().length),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),rgb=s=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=s;ctx.fillRect(0,0,1,1);return Array.from(ctx.getImageData(0,0,1,1).data).slice(0,3);},lum=c=>c.map(x=>(x/=255)<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0),contrast=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
     return {foreground:getComputedStyle(head).color,background:getComputedStyle(host).backgroundColor,contrast:contrast(lum(rgb(getComputedStyle(head).color)),lum(rgb(getComputedStyle(host).backgroundColor))),tokens:tokens.every(e=>getComputedStyle(e).whiteSpace==='nowrap'&&e.getClientRects().length===1),fit:table.scrollWidth<=table.clientWidth+1&&host.scrollWidth<=host.clientWidth+1,targets:count.length>0&&count.every(e=>e.getBoundingClientRect().height>=43.5&&e.getBoundingClientRect().width>=43.5)};
    })()`);
    assert.ok(await evaluate(`(()=>[...document.querySelectorAll('#start-wind-alert tbody tr')].filter(row=>getComputedStyle(row).display==='grid'&&row.getBoundingClientRect().height>0).every(row=>row.cells[0].getBoundingClientRect().width>=row.clientWidth-30))()`),'Mobile alert source uses whole card width');
    assert.ok(appearance.contrast>=4.5&&appearance.tokens&&appearance.fit&&appearance.targets,'Departure alert layout '+width+'x'+height+' '+mode+': '+JSON.stringify(appearance));
   }
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  assert.match(await evaluate('document.querySelector("#start-wind-alert").textContent'),/6 active alerts/);
  assert.match(await evaluate('document.querySelector("#start-wind-alert").textContent'),/Thunderstorms forecast/);
  assert.doesNotMatch(await evaluate('document.querySelector("#start-wind-alert > table").textContent'),/Torden varslet|Meget hurtigt trykfald|middelvind/);
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});GraceDmi.observePressureTendency=window.departurePressureBefore`);
  console.log('PASS unified six departure checks, no transient alarm during loading, no duplicate warning, readable alarm colors and 44px count controls in 21 device/theme states, reversible English');
  await evaluate('window.fetch=window.beforeWindWarningFetch;GraceDmi.observeCurrentWind=window.beforeWindWarningObservation');
  console.log('PASS departure warning distinguishes actual below-limit reading and unavailable mean wind with explanation');
  // Green checks start collapsed, including alongside warnings or missing data.
  // Use real forecast/measurement rendering with controlled external responses.
  await evaluate(`(()=>{
   GraceDmi.observeCurrentWind=async()=>({speed:4.7,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:4});
   GraceDmi.observePressureTendency=async()=>{const now=Date.now()-1000;return {stationId:'A',stationName:'Teststation',from:{at:now-10800000,pressure:1016},to:{at:now,pressure:1015}};};
   window.clearWeatherLightning='clear';window.clearWeatherForecastMean=6;
   window.fetch=async (input,init)=>{
    if(String(input).includes('/lightningdata/collections/observation/items?')){
     if(window.clearWeatherLightning==='unknown')return new Response('{}',{status:503});
     const bbox=new URL(String(input)).searchParams.get('bbox').split(',').map(Number),point=[(bbox[0]+bbox[2])/2,(bbox[1]+bbox[3])/2];
     const features=window.clearWeatherLightning==='exceeded'?[{geometry:{coordinates:point},properties:{observed:new Date(Date.now()-1000).toISOString()}}]:[];
     return new Response(JSON.stringify({features,links:[]}));
    }
    const response=await window.beforeWindWarningFetch(input,init);if(!String(input).startsWith('https://api.open-meteo.com/v1/forecast?'))return response;
    const json=await response.json();json.hourly_units.visibility='m';json.hourly.wind_speed_10m=json.hourly.time.map(()=>window.clearWeatherForecastMean);json.hourly.visibility=json.hourly.time.map(()=>20000);json.hourly.weather_code=json.hourly.time.map(()=>1);json.hourly.pressure_msl=json.hourly.time.map(()=>1015);return new Response(JSON.stringify(json));
   };document.querySelector('#forecast-refresh').click();
  })()`);
  const allClearSelector='#start-wind-alert details.start-weather-clear';
  await eventually(()=>evaluate(`(()=>{const d=document.querySelector('${allClearSelector}');return !document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&!!d&&d.querySelectorAll('tr[data-wind-status=clear]').length===7;})()`),'Complete weather must show the all-clear disclosure');
  assert.equal(await evaluate(`document.querySelector('${allClearSelector}').open`),false);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('${allClearSelector} tbody tr')].map(r=>r.dataset.alarmKey)`),['measured','forecast','visibility','thunder','lightning','pressureForecast','pressureMeasured']);
  let clearLayoutChecks=0;
  for(const [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390],[768,1024],[1194,834],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:1});
   for(const display of ['normal','contrast','night']){
    for(const language of ['da','en']){
     await evaluate(`GracePreferences.apply({language:'${language}',display:'${display}'},{save:false})`);
     await eventually(()=>evaluate(`document.querySelector('${allClearSelector} summary').textContent.includes('${language==='en'?'7 of 9 weather checks':'7 af 9 vejrkontroller'}')`),'All-clear translation');
     assert.ok(await evaluate(`(()=>{const d=document.querySelector('${allClearSelector}'),s=d.firstElementChild,dr=d.getBoundingClientRect(),sr=s.getBoundingClientRect(),host=d.closest('.start-wind-alert').getBoundingClientRect();return !d.open&&dr.height<=sr.height+3&&sr.height>=43.5&&dr.right<=host.right+1&&s.scrollWidth<=s.clientWidth+1;})()`),'Compact clear weather layout '+width+'×'+height+' '+display+' '+language);
     assert.ok(await evaluate(`(()=>{const d=document.querySelector('${allClearSelector}'),s=d.firstElementChild;s.click();const t=d.querySelector('table'),dr=d.getBoundingClientRect(),tr=t.getBoundingClientRect(),opened=d.open&&dr.height>s.getBoundingClientRect().height&&tr.left>=dr.left-1&&tr.right<=dr.right+1&&t.scrollWidth<=t.clientWidth+1&&[...t.querySelectorAll('tbody tr')].every(r=>r.dataset.windStatus==='clear'&&r.getBoundingClientRect().height>0);s.click();return opened&&!d.open;})()`),'Expand and collapse all seven weather checks '+width+'×'+height+' '+display+' '+language);
     clearLayoutChecks++;
    }
   }
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});document.querySelector('${allClearSelector} summary').click()`);
  assert.equal(await evaluate(`document.querySelector('${allClearSelector}').open`),true,'Manual expansion works');
  await evaluate('document.querySelector("#forecast-refresh").click()');
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&document.querySelector('${allClearSelector}')?.open===true`),'User-open state survives weather refresh');
  await evaluate(`document.querySelector('${allClearSelector} summary').click();window.clearWeatherLightning='unknown';document.querySelector('#forecast-refresh').click()`);
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&!!document.querySelector('#start-wind-alert .alarm-missing-panel tr[data-alarm-key=lightning]')&&document.querySelector('${allClearSelector}')?.open===false&&document.querySelector('${allClearSelector} summary').textContent.includes('6 af 9 vejrkontroller')`),'Missing lightning is separate from the compact six-clear summary');
  assert.ok(await evaluate(`document.querySelector('#start-wind-alert .start-weather-manual').getBoundingClientRect().height>0`),'Manual checks remain visible');
  await evaluate(`window.clearWeatherLightning='exceeded';document.querySelector('#forecast-refresh').click()`);
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&!!document.querySelector('#start-wind-alert > table tr[data-alarm-key=lightning][data-wind-status=exceeded]')&&document.querySelector('${allClearSelector}')?.open===false&&document.querySelector('${allClearSelector} summary').textContent.includes('6 af 9 vejrkontroller')`),'Lightning warning remains expanded alongside the compact six-clear summary');
  // The user's mixed forecast scenario: one visible yellow alert and six concealed green checks.
  await evaluate(`window.clearWeatherLightning='clear';window.clearWeatherForecastMean=7.3;document.querySelector('#forecast-refresh').click()`);
  await eventually(()=>evaluate(`(()=>{const d=document.querySelector('${allClearSelector}'),a=document.querySelector('#start-wind-alert > table tr[data-alarm-key=forecast][data-wind-status=exceeded]');return !document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&!!a&&a.getBoundingClientRect().height>0&&d?.open===false&&d.querySelector('summary').textContent.includes('6 af 9 vejrkontroller')&&d.querySelectorAll('tr[data-wind-status=clear]').length===6;})()`),'One forecast warning and six compact green checks');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  assert.ok(await evaluate(`(()=>{const d=document.querySelector('${allClearSelector}'),s=d.firstElementChild,rows=[...d.querySelectorAll('tbody tr')];if(d.open||d.getBoundingClientRect().height>s.getBoundingClientRect().height+3)return false;s.click();return d.open&&rows.every(r=>r.dataset.windStatus==='clear'&&r.getBoundingClientRect().height>0)&&!d.querySelector('[data-alarm-key=forecast]');})()`),'Mixed green status expands only the six clear checks on a phone');
  await evaluate('document.querySelector("#forecast-refresh").click()');
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&document.querySelector('${allClearSelector}')?.open===true`),'Mixed green disclosure preserves manual expansion on refresh');
  await evaluate(`document.querySelector('${allClearSelector} summary').click();window.clearWeatherForecastMean=6;document.querySelector('#forecast-refresh').click()`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&document.querySelector('${allClearSelector}')?.open===false`),'All-clear after recovering from warning is collapsed');
  await evaluate(`(()=>{document.querySelector('${allClearSelector} summary').click();window.clearDialogClosed=false;document.querySelector('#trip-dialog').addEventListener('close',()=>window.clearDialogClosed=true,{once:true});const confirmBefore=window.confirm;try{window.confirm=()=>true;document.querySelector('#cancel-form').click();}finally{window.confirm=confirmBefore;}})()`);
  await eventually(()=>evaluate('window.clearDialogClosed && !document.querySelector("#trip-dialog").open'),'Departure dialog must finish closing before reopening');
  await evaluate('document.querySelector("#quick-trip-btn").click()');
  await eventually(()=>evaluate(`!document.querySelector('#forecast-refresh').disabled && document.querySelector('#forecast-refresh').getAttribute('aria-busy')!=='true'&&document.querySelector('${allClearSelector}')?.open===false`),'New departure dialog restores collapsed all-clear default');
  await evaluate('window.fetch=window.beforeWindWarningFetch;GraceDmi.observeCurrentWind=window.beforeWindWarningObservation;GraceDmi.observePressureTendency=window.departurePressureBefore');
  console.log('PASS '+clearLayoutChecks+' all-clear weather disclosure layouts (8 screens, three display modes, two languages), all seven checks, mixed warnings and clear checks, manual expansion, refresh, missing data and new dialog reset');

  await evaluate('document.querySelector("#cancel-form").click()');
  await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open'),'Wind comparison fixture start form did not close');
  await evaluate('document.querySelector("#analysis-btn").click()');
  await eventually(()=>evaluate('document.querySelectorAll("#view-analysis .analysis-wind-metrics .analysis-kpi").length===9'),'Wind analysis cards missing');
  const endpointInfo=await evaluate(`(()=>{const host=document.querySelector('#analysis-weather-content .analysis-endpoint-summary'),q=s=>host.querySelector(s),row=q('[data-weather-type=pressure-change]'),types=[...host.querySelectorAll('[data-weather-type]')].map(e=>e.dataset.weatherType),t=q('[data-weather-type=temperature] .endpoint-info-trigger'),p=q('[data-weather-type=pressure] .endpoint-info-trigger'),detail=b=>host.querySelector('#'+b.getAttribute('aria-controls'));const initial=detail(t).hidden&&detail(p).hidden;t.click();const temperature=!detail(t).hidden&&detail(t).textContent.includes('modelprognose');t.click();p.click();const calculation=!detail(p).hidden&&detail(p).textContent.includes('180 min / 150 min')&&(detail(p).textContent.match(/[0-9]{2}:[0-9]{2}/g)||[]).length>=2;const accessible=t.getAttribute('aria-expanded')==='false'&&p.getAttribute('aria-expanded')==='true';p.click();return {placement:types.indexOf('pressure-change')===types.indexOf('pressure-reading')+1&&types.indexOf('pressure')===types.indexOf('pressure-change')+1,delta:row.textContent.includes('-1,4 hPa')||row.textContent.includes('−1,4 hPa'),initial,temperature,calculation,accessible,noDuplication:!q('.temperature-comparison-note')&&!q('.analysis-pressure-delta'),allRows:[...host.querySelectorAll('[data-weather-type]:not([data-weather-type=pressure-change])')].every(r=>r.querySelector('.endpoint-info-trigger'))};})()`);
  assert.ok(Object.values(endpointInfo).every(Boolean),'Weather endpoint context and pressure difference: '+JSON.stringify(endpointInfo));
  // Capture the real weather analysis table on the normally loaded fictional voyage.
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`document.querySelector('#analysis-weather-content .analysis-endpoint-summary').scrollIntoView({block:'start',behavior:'instant'})`);
   await sourceAuditViewport('p72-p74-endpoint-table-desktop');
   await evaluate(`document.querySelector('#analysis-weather-content [data-weather-type=pressure] .endpoint-info-trigger').click();document.querySelector('#analysis-weather-content [data-weather-type=pressure]').scrollIntoView({block:'center',behavior:'instant'})`);
   await sourceAuditViewport('p73-pressure-calculation-desktop');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`document.querySelector('#analysis-weather-content [data-weather-type=pressure] .endpoint-info-trigger').click();document.querySelector('#analysis-weather-content .analysis-endpoint-summary').scrollIntoView({block:'start',behavior:'instant'})`);
   await sourceAuditViewport('p72-p74-endpoint-table-mobile');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  }
  assert.ok(await evaluate(`(()=>{const a=document.querySelector('.metric-explanation summary');return a&&getComputedStyle(a,'::after').content.includes('i')&&getComputedStyle(a,'::after').borderTopStyle==='solid';})()`),'Shared info symbol is drawn independently of Unicode icon fonts');
  console.log('PASS weather endpoint row context help and pressure difference inside the table');

  for(const display of ['normal','contrast','night']){
   await evaluate(`GracePreferences.apply({language:'da',display:'${display}'},{save:false})`);
   assert.ok(await evaluate(`(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const banner=document.querySelector('#view-analysis .section-banner'),copy=banner.querySelector('.section-heading-copy p'),hasBannerHighlight=globalThis.CSS?.highlights&&[...CSS.highlights.values()].some(h=>[...h].some(range=>banner.contains(range.startContainer)));return !!copy&&!hasBannerHighlight&&getComputedStyle(copy).color==='rgb(255, 255, 255)';})()`),'Wind banner text is white and excluded from semantic highlights in '+display);
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);

  assert.ok(await evaluate(`['DMI-måling · time-middelvind','DMI-måling · 10-min middelvind (maks.)','DMI-vejrudsigt · middelvind','DMI-måling · vindstød (time-maks.)','DMI-vejrudsigt · vindstød (time-maks.)','Grace · sand vindhastighed','Grace · højeste egne vindstød'].every(label=>[...document.querySelectorAll('#view-analysis .analysis-chart .graph-series-copy')].some(copy=>[...copy.children].map(c=>c.textContent).join(' · ')===label))`));
  const master=await evaluate(`(()=>{const d=document.querySelector('#analysis-wind-masterdata');return {open:d.open,rows:[...d.querySelectorAll('tbody tr')].map(r=>[r.dataset.windKey,r.cells.length,r.cells[0].textContent,r.cells[2].textContent]),copies:[...document.querySelectorAll('[data-wind-masterdata]')].map(x=>x.querySelectorAll('tbody tr').length)};})()`);
  assert.equal(master.open,false);assert.deepEqual(master.copies,[8,8,8]);assert.equal(master.rows.length,8);assert.ok(master.rows.every(row=>row[1]===3&&row[2]===({current:'DMI-måling · 10-min middelvind',hourly:'DMI-måling · time-middelvind',peak:'DMI-måling · 10-min middelvind (maks.)',gust:'DMI-måling · vindstød (time-maks.)',forecastMean:'DMI-vejrudsigt · middelvind',forecastGust:'DMI-vejrudsigt · vindstød (time-maks.)',ownWind:'Grace · sand vindhastighed',ownGust:'Grace · højeste egne vindstød'})[row[0]]&&row[3].length>40));
  await evaluate(`document.querySelector('#analysis-wind-masterdata').open=true;GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#analysis-wind-masterdata tbody tr[data-wind-key=forecastMean] td:last-child').textContent.includes('predicted wind speed')&&document.querySelector('#analysis-wind-masterdata summary').textContent.includes('Wind master data')`),'English master-data definitions');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  for(const width of [320,768,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<800});
   assert.ok(await evaluate(`(()=>{const d=document.querySelector('#analysis-wind-masterdata'),t=d.querySelector('table'),r=d.getBoundingClientRect();return t.getBoundingClientRect().right<=r.right+1&&t.scrollWidth<=t.clientWidth+1&&[...t.querySelectorAll('tbody th,tbody td')].every(c=>c.scrollWidth<=c.clientWidth+1);})()`),'Wind master-data table must fit '+width+'px');
  }
  await evaluate(`document.querySelector('#analysis-wind-masterdata').open=false`);
  console.log('PASS eight shared wind master-data definitions, English and responsive layout');
  const recapSelector='#view-analysis .wind-graph-interpretation';
  const recapText=await evaluate(`document.querySelector('${recapSelector}').textContent`);
  assert.match(recapText,/Hvad fortæller grafen/);assert.match(recapText,/Middelvind/);assert.match(recapText,/Vindstød/);
  assert.match(recapText,/9,4\s*m\/s/);assert.doesNotMatch(recapText,/21\s*m\/s/);assert.match(recapText,/2 timer/);
  // P25, P26, P27: inspect the actual interpretation and disclosure together.
  const sourceCopy=await evaluate(`(()=>{const box=document.querySelector('${recapSelector}'),n=document.querySelector('#analysis-forecast-content .graph-notes');return {source:box.querySelector('.wind-interpretation-context').textContent,icons:[...box.querySelectorAll('strong[data-weather-icon]')].map(e=>e.dataset.weatherIcon),notes:n.textContent,headings:n.querySelectorAll('summary').length,redundant:[...n.querySelectorAll('h3,h4')].some(h=>h.textContent==='Datagrundlag og målinger')};})()`);
  assert.match(sourceCopy.source,/Hele klokketimer i sejladsen.*Teststation.*Holbæk Marina/);
  assert.deepEqual(sourceCopy.icons,['wind','gust']);
  assert.equal(sourceCopy.headings,1);assert.equal(sourceCopy.redundant,false);
  for(const phrase of ['3-sekunders','Blågrønt','Delvise timer','1 m/s','1,5 m/s','ikke alarmgrænser'])assert.ok(sourceCopy.notes.includes(phrase),phrase);
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`document.querySelector('${recapSelector}').scrollIntoView({block:'center',behavior:'instant'})`);
   await sourceAuditViewport('p25-p27-interpretation-mobile');
   await evaluate(`(()=>{const n=document.querySelector('#analysis-forecast-content .graph-notes');n.open=true;n.scrollIntoView({block:'start',behavior:'instant'});})()`);
   await sourceAuditViewport('p26-graph-notes-mobile');
   await evaluate(`document.querySelector('#analysis-forecast-content .graph-notes').open=false`);
  }
  const recapStable=await evaluate(`(()=>{const q=s=>document.querySelector(s),box=q('${recapSelector}'),canvas=q('#view-analysis .analysis-chart canvas'),partial=q('#view-analysis [data-wind-partial-hours]'),before=box.textContent;partial.click();canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));const stable=before===box.textContent;canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));partial.click();return stable&&before===box.textContent;})()`);
  assert.ok(recapStable,'Whole-voyage interpretation must not change with selected or partial hours');
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('${recapSelector}').textContent.includes('What does the graph tell us?')&&document.querySelector('${recapSelector}').textContent.includes('9.4')`),'English interpretation and formatted values');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  let recapLayouts=0;
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1440,900,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
   for(const display of ['normal','contrast','night']){
    await evaluate(`GracePreferences.apply({language:'da',display:'${display}'},{save:false})`);
    assert.ok(await evaluate(`(()=>{const box=document.querySelector('${recapSelector}'),r=box.getBoundingClientRect();return r.width>0&&box.scrollWidth<=box.clientWidth+1&&[...box.querySelectorAll('li,p,h4')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=r.right+1);})()`),'Wind interpretation layout '+width+' '+display);
    recapLayouts++;
   }
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  console.log('PASS wind interpretation in detail and weather view, 15 responsive layouts, English, and stable full-hour interpretation');
  const stageCReading=await evaluate(`(()=>{const host=document.querySelector('#analysis-forecast-content'),canvas=host.querySelector('.analysis-chart canvas'),cards=host.querySelector('.wind-comparison-cards'),source=host.querySelector('.wind-comparison-sources');return {source:source.textContent,sourceCount:host.querySelectorAll('.wind-comparison-sources').length,noDuplicate:!host.querySelector('.stage3-wind-summary'),labels:canvas.windLabelSeries.map(s=>s[0]),stems:canvas.windGustStems,shades:canvas.windShadedSegments,groups:[...cards.querySelectorAll('.analysis-kpis')].map(e=>e.dataset.metric),values:['dmi','dmi-peak','own'].map(k=>cards.querySelector('.analysis-kpis[data-metric=wind] [data-kind='+k+']>strong')?.textContent),gust:cards.querySelector('.analysis-kpis[data-metric=gust] [data-kind=dmi]>strong').textContent,oldFolded:!host.querySelector('.wind-error-details').open,rects:[...cards.querySelectorAll('.analysis-wind-metric-group')].map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height,r.top]})};})()`);
  assert.equal(stageCReading.sourceCount,1);assert.match(stageCReading.source,/Teststation/);assert.match(stageCReading.source,/HARMONIE AROME/);assert.ok(stageCReading.noDuplicate&&stageCReading.oldFolded);assert.deepEqual(stageCReading.labels,[]);assert.ok(stageCReading.stems>0&&stageCReading.shades>0);assert.deepEqual(stageCReading.groups,['wind','gust']);assert.deepEqual(stageCReading.values,['7,4 m/s','8,4 m/s','4,2 m/s']);assert.equal(stageCReading.gust,'9,4 m/s');
  assert.ok(stageCReading.rects[0].every((v,i)=>Math.abs(v-stageCReading.rects[1][i])<2),'Two cards must have equal dimensions and be aligned on PC');
  const graphAxis=await evaluate(`(()=>{const c=document.querySelector('#analysis-forecast-content .analysis-chart canvas'),values=c.windCurveData.points.flatMap(p=>c.windCurveSeries.map(([k])=>p[k]).filter(Number.isFinite)),max=Math.max(0,...values),order=c.windDrawOrder;return {step:c.windAxisStep,top:c.windAxisTop,max,spacing:c.windPlot.height/c.windAxisTop,forecastLast:order.indexOf('forecastWind')>order.indexOf('mean')&&order.indexOf('forecastGust')>order.indexOf('gust')};})()`);
  assert.equal(graphAxis.step,1);assert.ok(graphAxis.top>graphAxis.max&&graphAxis.spacing>=14.9&&graphAxis.forecastLast,'Whole m/s ticks, headroom and forecast drawn above observations: '+JSON.stringify(graphAxis));
  const labelSwitch=await evaluate(`(()=>{const root=document.querySelector('#view-analysis .analysis-chart'),canvas=root.querySelector('canvas'),forecast=root.querySelector('[data-wind-label=labelForecastWind]'),mean=root.querySelector('[data-wind-label=labelMean]'),initial=canvas.windCurveSeries.length;forecast.click();mean.click();const labels=canvas.windLabelSeries.map(s=>s[0]);forecast.click();mean.click();return {labels,series:canvas.windCurveSeries.length,initial};})()`);
  assert.deepEqual(labelSwitch.labels,['mean','forecastWind']);assert.equal(labelSwitch.series,labelSwitch.initial);
  const pairedControls=await evaluate(`(()=>{const root=document.querySelector('#view-analysis .analysis-chart'),canvas=root.querySelector('canvas'),peak=root.querySelector('[data-wind-metric=peak]'),label=root.querySelector('[data-wind-label=labelPeak]'),pred=root.querySelector('[data-wind-metric=forecastWind]'),mean=root.querySelector('[data-wind-metric=mean]');const initial=!peak.checked&&mean.checked&&pred.checked&&label.disabled&&canvas.windLabelSeries.length===0&&root.querySelectorAll('.graph-series-row').length===5&&peak.closest('.graph-series-row')===label.closest('.graph-series-row');peak.click();label.click();const enabled=canvas.windCurveSeries.some(s=>s[0]==='peak')&&canvas.windLabelSeries.some(s=>s[0]==='peak');pred.click();const independent=canvas.windCurveSeries.some(s=>s[0]==='mean')&&!canvas.windCurveSeries.some(s=>s[0]==='forecastWind')&&root.querySelector('.wind-legend-series[data-series-key=forecastWind]').hidden&&!root.querySelector('.wind-legend-series[data-series-key=mean]').hidden;pred.click();label.click();peak.click();return {initial,enabled,independent,legend:[...root.querySelectorAll('.wind-style-key span')].slice(0,2).map(e=>e.textContent).join('|')==='● Fyldt cirkel: DMI-måling|○ Åben cirkel: DMI-vejrudsigt'};})()`);
  assert.deepEqual(pairedControls,{initial:true,enabled:true,independent:true,legend:true});
  const visibleLegend=await evaluate(`(()=>{
   const root=document.querySelector('#view-analysis .analysis-chart'),q=s=>root.querySelector(s),source=k=>q('[data-wind-source='+k+']'),metric=k=>q('[data-wind-metric='+k+']');
   const m=source('measured'),f=source('forecast');
   m.click();const measuredOff=q('.wind-source-measured').hidden&&!q('.wind-source-forecast').hidden&&q('.wind-key-over').hidden&&q('.wind-key-under').hidden;m.click();
   f.click();const forecastOff=q('.wind-source-forecast').hidden&&!q('.wind-source-measured').hidden&&q('.wind-key-over').hidden;f.click();
   const own=source('own');own.click();const ownOff=q('.wind-key-own').hidden;own.click();
   const styles=['gust','forecastGust'].map(k=>{const el=metric(k).closest('label').querySelector('.wind-series-symbol');return [el.dataset.line,el.dataset.marker,el.dataset.dashed]});
   const signatures=[...root.querySelectorAll('.wind-legend-series:not([hidden])')].every(item=>item.querySelector('svg').outerHTML===q('.wind-chart-options [data-series-key='+item.dataset.seriesKey+'] svg').outerHTML);
   return {measuredOff,forecastOff,ownOff,styles,signatures};
  })()`);
  assert.deepEqual(visibleLegend,{measuredOff:true,forecastOff:true,ownOff:true,styles:[['vertical','filled','false'],['vertical','open','true']],signatures:true});
  // P23: source and metric are deliberately separate lines in BOTH legends.
  for(const width of [320,390,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
   const labels=await evaluate(`(()=>{const root=document.querySelector('#view-analysis .analysis-chart'),details=root.querySelector('.wind-chart-options');details.open=true;const get=n=>[...n.querySelectorAll('.graph-series-source,.graph-series-metric')].map(e=>({text:e.textContent,top:e.getBoundingClientRect().top,right:e.getBoundingClientRect().right}));return [...root.querySelectorAll('.wind-legend-series:not([hidden])')].filter(n=>n.querySelector('.graph-series-source')).every(n=>{const a=get(n),b=get(details.querySelector('[data-series-key='+n.dataset.seriesKey+']'));return a.length===2&&b.length===2&&a[0].text===b[0].text&&a[1].text===b[1].text&&a[1].top>a[0].top&&b[1].top>b[0].top&&a.every(v=>v.right<=innerWidth+1)&&b.every(v=>v.right<=innerWidth+1);});})()`);
   assert.ok(labels,'P23 shared source/metric line structure at '+width);
   if(width===390&&process.env.GRACE_VISUAL_EVIDENCE_DIR){await evaluate(`document.querySelector('.wind-chart-options').scrollIntoView({block:'start',behavior:'instant'})`);await sourceAuditViewport('p23-series-chooser-mobile');await evaluate(`document.querySelector('.wind-comparison-key').scrollIntoView({block:'start',behavior:'instant'})`);await sourceAuditViewport('p23-legend-mobile');}
  }
  await evaluate(`document.querySelector('#view-analysis .wind-chart-options').open=false`);
  await visualEvidence('p41-p75-wind-desktop','#analysis-forecast-content .analysis-chart');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   // Exact coincident measured/forecast series, using only the synthetic test profile.
   await evaluate(`(()=>{const c=document.querySelector('#analysis-forecast-content .analysis-chart canvas');c.evidenceOriginalWind=c.windCurveData;c.evidenceOriginalWidth=c.style.width;const w={...c.windCurveData,points:c.windCurveData.points.map(p=>({...p,forecastWind:p.mean,forecastGust:p.gust}))};c.windCurveData=w;c.style.width='97%';})()`);
   await eventually(()=>evaluate(`(()=>{const c=document.querySelector('#analysis-forecast-content .analysis-chart canvas');return c.historyDrawnWidth===Math.round(c.clientWidth)&&c.windShadedSegments===0;})()`),'Exact overlap redrawn');
   await visualEvidence('p75-exact-overlap-desktop','#analysis-forecast-content .analysis-chart canvas');
   await evaluate(`(()=>{const c=document.querySelector('#analysis-forecast-content .analysis-chart canvas');c.windCurveData=c.evidenceOriginalWind;c.style.width=c.evidenceOriginalWidth;delete c.evidenceOriginalWind;delete c.evidenceOriginalWidth;})()`);
   await eventually(()=>evaluate(`(()=>{const c=document.querySelector('#analysis-forecast-content .analysis-chart canvas');return c.historyDrawnWidth===Math.round(c.clientWidth)&&c.windShadedSegments>0;})()`),'Original comparison restored');
  }

  console.log('PASS conditional wind-source, own and comparison legends, vertical gust symbols');
  const peakColours=await evaluate(`(()=>{const q=s=>document.querySelector(s),peak=q('#analysis-forecast-content [data-kind=dmi-peak]>strong'),gust=q('#analysis-forecast-content .analysis-kpis[data-metric=gust] [data-kind=dmi]>strong'),swatch=q('[data-wind-metric=peak]').closest('.graph-row-control').querySelector('.wind-series-symbol');return {value:getComputedStyle(peak).color,swatch:getComputedStyle(swatch).color,gust:getComputedStyle(gust).color};})()`);
  assert.equal(peakColours.value,peakColours.swatch,'10-min maximum uses the same colour in its KPI and curve');assert.notEqual(peakColours.value,peakColours.gust,'Peak mean and gust must have different colours');

  const mainPicker=await evaluate(`(()=>{const q=s=>document.querySelector(s),canvas=q('.analysis-chart canvas');canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));const selected=q('.analysis-hourly-kpis .analysis-selected-scope').textContent.includes('Valgt time:')&&[...document.querySelectorAll('.analysis-hourly-kpis [data-kind=comparison]')].every(c=>/1 af 1 time sammenlignet/.test(c.textContent))&&!q('.analysis-hourly-kpis .analysis-comparison-coverage');canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));const controls=q('.analysis-chart .wind-graph-disclosures'),legend=q('.analysis-chart .wind-comparison-key');return selected&&!q('.analysis-hourly-kpis .analysis-selected-scope')&&!q('.analysis-chart .stage3-period-picker')&&controls.children.length===1&&controls.firstElementChild.matches('.wind-chart-options')&&!!(canvas.compareDocumentPosition(legend)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(legend.compareDocumentPosition(q('.analysis-chart .graph-notes'))&Node.DOCUMENT_POSITION_FOLLOWING);})()`);
  assert.ok(mainPicker,'Main graph keyboard selection controls the same comparable hour as the cards; no duplicate picker; legend below graph');
  // P24: the highlighted gust-hour box communicates what actually happened.
  const selectedGustCopy=await evaluate(`(()=>{const c=document.querySelector('#analysis-forecast-content .analysis-chart canvas');c.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));const p=c.windCurveData.points.find(p=>p.from===c.windSelection);return {text:c.getAttribute('aria-label'),difference:p.gust-p.forecastGust};})()`);
  const gustMagnitude=Math.abs(selectedGustCopy.difference).toLocaleString('da-DK',{minimumFractionDigits:1,maximumFractionDigits:1});
  assert.ok(selectedGustCopy.text.includes(gustMagnitude+' m/s '+(selectedGustCopy.difference>0?'kraftigere':'svagere')+' end ventet')&&!selectedGustCopy.text.includes('minus'),'Selected hour reports observed direction: '+selectedGustCopy.text);
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`document.querySelector('#analysis-forecast-content .analysis-chart canvas').scrollIntoView({block:'start',behavior:'instant'})`);
   await sourceAuditViewport('p24-selected-gust-hour-mobile');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  }
  await evaluate(`document.querySelector('#analysis-forecast-content .analysis-chart canvas').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);
  const partialGraph=await evaluate(`(()=>{const root=document.querySelector('#view-analysis .analysis-chart'),canvas=root.querySelector('canvas'),check=root.querySelector('[data-wind-partial-hours]'),initial=canvas.windCurveData.points.map(p=>p.gust),own=canvas.windCurveData.ownObservations.length,initiallyOff=!check.checked&&root.querySelector('.wind-source-partial').hidden;check.click();const expanded=canvas.windCurveData.points.map(p=>p.gust),partialLegend=!root.querySelector('.wind-source-partial').hidden&&root.querySelector('.wind-source-partial').textContent.includes('Målepunkter kan også være åbne');canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}));const selected=canvas.windSelection;check.click();const reset=!canvas.windSelection&&canvas.windCurveData.points.length===2&&root.querySelector('.wind-source-partial').hidden;return {initial,initiallyOff,expanded,selected,reset,partialLegend,own,preserved:canvas.windCurveData.ownObservations.length};})()`);
  assert.equal(partialGraph.initiallyOff,true);assert.equal(partialGraph.initial.length,2);assert.equal(Math.max(...partialGraph.initial),9.4);assert.equal(partialGraph.expanded.length,4);assert.equal(Math.max(...partialGraph.expanded),21);assert.ok(partialGraph.selected&&partialGraph.reset&&partialGraph.partialLegend);assert.equal(partialGraph.own,partialGraph.preserved);
  console.log('PASS partial boundary hours hidden, optionally shown, scale excludes post-arrival extreme by default and selection resets');

  console.log('PASS Stage C one source bar, equal cards in mean/gust order, original maxima, optional numeric labels, gust stems, shading and folded detailed chart');
  const responsiveStage3=[];
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
   const check=await evaluate(`(async()=>{
    const results=[],old=document.documentElement.dataset.display;const go=v=>document.querySelector('nav [data-view='+v+']').click();
    for(const v of ['log','stats','analysis']){go(v);await new Promise(r=>requestAnimationFrame(r));const host=document.querySelector('#view-'+v),rect=host.getBoundingClientRect();
     for(const mode of ['normal','contrast','night']){document.documentElement.dataset.display=mode;
      const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
      const options=host.querySelector('.wind-chart-options');if(options)options.open=true;
      const panels=[...host.querySelectorAll(':scope > .panel,:scope > .stat-grid,:scope > .topline')].filter(visible);
      const outside=panels.filter(e=>{const r=e.getBoundingClientRect();return r.left<rect.left-2||r.right>rect.right+2;}).map(e=>e.id||e.className);
      const targets=[...host.querySelectorAll('.stage3-period-picker select,.log-cell-actions button,.annual-kpi-details>summary,.graph-series-controls label,.own-wind-controls label,.wind-label-options label')].filter(visible);
      const small=targets.filter(e=>{const r=e.getBoundingClientRect();return r.width<43||r.height<43;}).map(e=>e.className||e.tagName);
      const w=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth,viewport=sw<=w+2;
      const escaped=viewport?[]:[...document.querySelectorAll('body *')].filter(e=>{if(!visible(e)||e.closest('[hidden],svg,canvas,script,style'))return false;const r=e.getBoundingClientRect();if(r.right<=w+2)return false;for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const x=getComputedStyle(p);if(['auto','scroll','hidden','clip'].includes(x.overflowX)&&p.getBoundingClientRect().right<=w+2)return false;}return true;}).slice(0,12).map(e=>({node:e.tagName,id:e.id,cls:String(e.className).slice(0,100),right:Math.round(e.getBoundingClientRect().right),width:Math.round(e.getBoundingClientRect().width)}));
      results.push({v,mode,outside,small,viewport,w,sw,escaped});
     }
    }
    document.documentElement.dataset.display=old;const options=document.querySelector('.wind-chart-options');if(options)options.open=false;return results;
   })()`);
   responsiveStage3.push(...check.map(c=>({...c,width,height})));
  }
  const stage3Failures=responsiveStage3.filter(c=>!c.viewport||c.outside.length||c.small.length);
  for(const c of stage3Failures)console.log('STAGE3 layout failure '+JSON.stringify(c));
  assert.equal(stage3Failures.length,0,'Stage 3 layout: '+stage3Failures.length+' failed combinations (see individual diagnostics above)');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  const pickerSelection=await evaluate(`(()=>{const section=document.querySelector('#view-analysis .hourly-error-panel'),picker=section.querySelector('.stage3-period-picker select');picker.value='0';picker.dispatchEvent(new Event('change',{bubbles:true}));const selected=section.querySelector('.hourly-error-hour').getAttribute('aria-pressed')==='true'&&document.querySelector('.analysis-hourly-kpis').textContent.includes('Valgt time:');picker.value='';picker.dispatchEvent(new Event('change',{bubbles:true}));return selected&&!section.querySelector('.hourly-error-hour[aria-pressed=true]');})()`);
  assert.ok(pickerSelection,'Touch hour selection must share the exact same comparison detail as chart interaction');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  console.log('PASS Stage 3 reading summary, three views at seven screen sizes and three display modes, full-size actions, no page overflow and equivalent time selection');

  const ownControls=await evaluate(`(()=>{
   const own=document.querySelector('#view-analysis [data-wind-source=own]'),root=own.closest('.analysis-chart'),canvas=root.querySelector('canvas'),mean=root.querySelector('[data-wind-own-metric=ownMean]'),gust=root.querySelector('[data-wind-own-metric=ownGust]'),dmi=root.querySelector('[data-wind-metric=mean]');
   const before=canvas.windCurveData.ownObservations.length,series=canvas.windCurveSeries.length;
   own.click();const off=canvas.windCurveData.ownObservations.length,stillVisible=!own.closest('.analysis-legend').hidden,unchangedDmi=canvas.windCurveSeries.length===series;
   own.click();mean.click();const gustOnly=canvas.windCurveData.ownObservations.every(o=>o.speed===null&&o.gust===7);
   gust.click();const noPoints=canvas.windCurveData.ownObservations.length===0;mean.click();gust.click();
   dmi.click();const independent=canvas.windCurveData.ownObservations[0]?.speed===4.2;dmi.click();
   return {before,off,stillVisible,unchangedDmi,gustOnly,noPoints,independent};
  })()`);
  assert.deepEqual(ownControls,{before:1,off:0,stillVisible:true,unchangedDmi:true,gustOnly:true,noPoints:true,independent:true});
  console.log('PASS own wind source and individual metric toggles, independent of DMI curves');

  const metrics=await evaluate(`(()=>{
    const get=(metric,kind)=>document.querySelector('#view-analysis .analysis-kpis[data-metric="'+metric+'"] [data-kind="'+kind+'"]')?.textContent??'';
    const first=document.querySelector('.hourly-error-hour');const graphAbove=Boolean(document.querySelector('.analysis-hourly-kpis').compareDocumentPosition(document.querySelector('.hourly-error-panel'))&Node.DOCUMENT_POSITION_FOLLOWING);const all={dmiWind:get('wind','dmi'),dmiPeak:get('wind','dmi-peak'),ownWind:get('wind','own'),comparisonWind:get('wind','comparison'),maxWind:get('wind','max-error'),dmiGust:get('gust','dmi'),ownGust:get('gust','own'),comparisonGust:get('gust','comparison'),maxGust:get('gust','max-error'),redundantSummary:document.querySelectorAll('.hourly-error-summary-card').length};first.click();const graph=document.querySelector('.hourly-error-detail')?.innerText??'',scoped=document.querySelector('.analysis-hourly-kpis').textContent.includes('Valgt time:');return {...all,graph,graphAbove,scoped,selectedDmiWind:get("wind","dmi"),selectedComparisonWind:get("wind","comparison"),selectedComparisonGust:get("gust","comparison")};
  })()`);
  assert.match(metrics.dmiWind,/7,4 m\/s/,'Two distinct hourly measurements retain the maximum card even if their values are identical');assert.equal(metrics.selectedDmiWind,'','Single compared hourly measurement should not have a redundant maximum-mean card');assert.match(metrics.dmiPeak,/8,4 m\/s/);assert.match(metrics.dmiPeak,/10-min middelvind \(maks\.\)/);
  assert.match(metrics.ownWind,/Egne målinger/);assert.match(metrics.ownGust,/Egne målinger/);
  assert.match(metrics.comparisonWind,/DMI-vejrudsigt · middelvind \(gns\.\): 5,5 m\/s/);assert.match(metrics.comparisonWind,/DMI-måling · time-middelvind \(gns\.\): 7,4 m\/s/);assert.match(metrics.selectedComparisonWind,/DMI-måling · time-middelvind: 7,4 m\/s/);assert.match(metrics.selectedComparisonWind,/DMI-vejrudsigt · middelvind: 5,5 m\/s/);assert.match(metrics.selectedComparisonWind,/Fejlens størrelse i én hel klokketime/);assert.match(metrics.selectedComparisonWind,/Afvigelse med fortegn: −1,9 m\/s/);assert.match(metrics.selectedComparisonGust,/DMI-måling · vindstød \(time-maks\.\): 9,4 m\/s/);
  assert.match(metrics.comparisonGust,/DMI-vejrudsigt · vindstød \(time-maks\.\) \(gns\.\): 7,5 m\/s/);assert.match(metrics.comparisonGust,/DMI-måling · vindstød \(time-maks\.\) \(gns\.\): 9,4 m\/s/);
  assert.match(metrics.maxWind,/DMI-vejrudsigt · middelvind: 5,5 m\/s/);assert.match(metrics.maxWind,/DMI-måling · time-middelvind: 7,4 m\/s/);
  assert.match(metrics.maxGust,/DMI-vejrudsigt · vindstød \(time-maks\.\): 7,5 m\/s/);assert.match(metrics.maxGust,/DMI-måling · vindstød \(time-maks\.\): 9,4 m\/s/);
  assert.equal(metrics.graph,'','Redundant hourly table must be removed');
  assert.match(metrics.comparisonWind,/Gns\. absolut afvigelse: 1,9 m\/s/);assert.match(metrics.comparisonWind,/Gns\. afvigelse med fortegn: −1,9 m\/s/);assert.match(metrics.comparisonWind,/DMI-vejrudsigten var i gns\. for lav/);
  assert.match(metrics.comparisonGust,/Gns\. afvigelse med fortegn: −1,9 m\/s/);assert.match(metrics.comparisonGust,/DMI-vejrudsigten var i gns\. for lav/);
  assert.match(metrics.comparisonWind,/Fejlens gennemsnitlige størrelse, uanset fortegn/);assert.match(metrics.comparisonWind,/Over- og undervurderinger kan udligne hinanden/);assert.match(metrics.comparisonWind,/Gennemsnittene er afrundet hver for sig/);
  for(const kind of ['Wind','Gust']){
   assert.match(metrics['comparison'+kind],/2 af 2 timer sammenlignet/);
   assert.match(metrics['max'+kind],/DMI-vejrudsigten var \d+,\d m\/s for (høj|lav)/);assert.ok(metrics['max'+kind].indexOf('DMI-vejrudsigten var')<metrics['max'+kind].indexOf(kind==='Gust'?'DMI-vejrudsigt · vindstød (time-maks.):':'DMI-vejrudsigt · middelvind:'),'Direction of maximum error belongs immediately below the KPI');
  }
  assert.ok(await evaluate(`!document.querySelector('.analysis-comparison-coverage') && [...document.querySelectorAll('.analysis-hourly-kpis [data-kind=comparison]')].every(c=>c.textContent.includes('1 af 1 time sammenlignet'))`));
  assert.equal(metrics.redundantSummary,0);assert.ok(await evaluate(`!document.querySelector('#view-analysis .analysis-hourly-kpis').textContent.includes('Målestation: Teststation')`));assert.ok(metrics.graphAbove&&metrics.scoped);assert.ok(await evaluate('!document.querySelector(".hourly-error-panel .hourly-source-pairs") && !document.querySelector(".analysis-comparison-coverage") && document.querySelector("[data-measurement-guide]").textContent.includes("Grafen viser afvigelser, ikke årsager") && !document.querySelector("[data-measurement-guide]").open'));assert.ok(await evaluate('!document.querySelector(".graph-notes").open'));assert.ok(await evaluate('document.querySelector("#view-analysis .graph-notes")===document.querySelector("#view-analysis [data-measurement-guide]")'));assert.ok(await evaluate(`(()=>{const notes=document.querySelector('#view-analysis .graph-notes'),graph=notes.parentElement;return !!(graph.querySelector('canvas').compareDocumentPosition(notes)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(graph.querySelector('.wind-style-key').compareDocumentPosition(notes)&Node.DOCUMENT_POSITION_FOLLOWING);})()`),'Graph help must follow the graph and legend in Weather Analysis');
  // P30: independently count each pair of data series, including a missing gust.
  const scopedCoverage=await evaluate(`(()=>{const q=s=>document.querySelector(s),pick=id=>{q('#analysis-trip-current').click();q('#analysis-trip-options [data-id='+id+']').click();},read=()=>['wind','gust'].map(k=>q('.analysis-hourly-kpis [data-metric='+k+'] [data-kind=comparison]').textContent),arrow=key=>q('.analysis-chart canvas').dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));pick('chart-old');const all=read();arrow('ArrowRight');arrow('ArrowRight');const chosen=read();q('[data-wind-partial-hours]').click();arrow('ArrowRight');const partial=read();arrow('Escape');q('[data-wind-partial-hours]').click();pick('chart-c');q('.hourly-error-hour').click();return {all,chosen,partial};})()`);
  assert.match(scopedCoverage.all[0],/2 af 2 timer sammenlignet/);assert.match(scopedCoverage.all[1],/1 af 2 timer sammenlignet/);
  assert.match(scopedCoverage.chosen[0],/1 af 1 time sammenlignet/);assert.match(scopedCoverage.chosen[1],/0 af 1 time sammenlignet/);
  assert.ok(scopedCoverage.partial.every(c=>c.includes('Delvis time · ikke med i statistikken')));
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`document.querySelector('.analysis-hourly-kpis [data-metric=wind] [data-kind=comparison]').scrollIntoView({block:'center',behavior:'instant'})`);
   await sourceAuditViewport('p30-comparison-card-mobile');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  }
  console.log('PASS wind analysis cards and hourly error detail identify measurement source and actual versus forecast values');
  assert.ok(await evaluate(`(()=>{const panel=document.querySelector('.hourly-error-panel'),intro=panel.querySelector(':scope > p.small');return intro.textContent.includes('kortene ovenfor')&&!intro.textContent.includes('nedenfor')&&intro.dataset.en.includes('cards above');})()`),'P31 explains the actual direction to selected cards in both languages');
  const hourlyModes=await evaluate(`(()=>{
   const panel=document.querySelector('.hourly-error-panel'),q=s=>panel.querySelector(s),snapshot=()=>({mode:panel.dataset.errorMode,pressed:q('.hourly-error-hour[aria-pressed=true]').textContent,refs:[...panel.querySelectorAll('.hourly-error-ref')].map(r=>[r.dataset.reference,Number(r.dataset.value)]),negative:panel.querySelectorAll('.hourly-error-bar[data-sign=negative]').length,detail:document.querySelector('.analysis-hourly-kpis').textContent,bars:[...panel.querySelectorAll('.hourly-error-bar')].map(b=>[b.dataset.sign,b.style.getPropertyValue('--height')])});
   const signed=snapshot();q('[data-hourly-error-mode=absolute]').click();const abs=snapshot();
   q('[data-hourly-error-mode=max-signed]').click();const max=snapshot();q('[data-hourly-error-mode=signed]').click();
   return {signed,abs,max};
  })()`);
  assert.equal(hourlyModes.signed.mode,'signed');assert.equal(hourlyModes.abs.mode,'absolute');assert.equal(hourlyModes.max.mode,'max-signed');
  assert.ok(hourlyModes.signed.negative>0&&hourlyModes.max.negative>0);assert.equal(hourlyModes.abs.negative,0);assert.deepEqual(hourlyModes.signed.bars,hourlyModes.max.bars,'Both signed modes must retain the same hourly bar data');
  assert.equal(hourlyModes.abs.pressed,hourlyModes.signed.pressed);assert.equal(hourlyModes.max.pressed,hourlyModes.signed.pressed);
  for(const mode of [hourlyModes.signed,hourlyModes.abs,hourlyModes.max])assert.equal(mode.refs.length,2);
  assert.ok(hourlyModes.signed.refs.every(r=>r[1]<0));assert.ok(hourlyModes.abs.refs.every(r=>r[1]>0));assert.ok(hourlyModes.max.refs.every(r=>r[1]<0));
  assert.match(hourlyModes.abs.detail,/Valgt time:/);assert.ok(hourlyModes.max.detail.includes('−1,9 m/s')||hourlyModes.max.detail.includes('-1,9 m/s'));
  assert.ok(await evaluate(`(()=>{const panel=document.querySelector('.hourly-error-panel'),b=panel.querySelector('.hourly-error-hour[aria-pressed=true]');b.click();const cleared=!panel.querySelector('.hourly-error-hour[aria-pressed=true]')&&!document.querySelector('.analysis-hourly-kpis .analysis-selected-scope');panel.querySelector('[data-hourly-error-mode=absolute]').click();const stayed=!panel.querySelector('.hourly-error-hour[aria-pressed=true]');b.click();return cleared&&stayed&&document.querySelector('.analysis-hourly-kpis').textContent.includes('Valgt time:');})()`));
  console.log('PASS individual voyage error modes use matching signed or absolute bars and reference values while retaining the selected hour');
  const annualLinks=await evaluate(`(()=>{
   const q=s=>document.querySelector(s),chart=q('#annual-forecast-chart'),bars=q('#annual-forecast-chart-bars'),snapshot=()=>({year:q('#stats-year').value,mode:chart.dataset.errorMode,month:chart.dataset.periodId,trip:chart.dataset.tripId,hour:bars.dataset.selectedPeriod,metric:chart.dataset.contextMetric,visible:!q('#view-stats').hidden,duplicateHidden:!q('#annual-wind-metrics .analysis-kpis[data-metric=wind] [data-kind=dmi]'),detail:q('#annual-forecast-chart-detail').textContent,legend:q('#annual-forecast-chart-legend').textContent,negative:!!bars.querySelector('.annual-forecast-chart-pair [data-negative]')});
   q('#stats-year').value='all';
   q('.hourly-error-panel [data-hourly-error-mode=signed]').click();
   q('#view-analysis .analysis-kpis[data-metric=wind] [data-kind=comparison] [data-annual-forecast-link]').click();const average=snapshot();
   q('nav [data-view=analysis]').click();
   q('#view-analysis .analysis-kpis[data-metric=gust] [data-kind=max-error] [data-annual-forecast-link]').click();const maximum=snapshot();
   q('#annual-forecast-back').click();q('#annual-forecast-back').click();chart.querySelector('[data-error-mode=absolute]').click();
   return {average,maximum};
  })()`);
  for(const result of [annualLinks.average,annualLinks.maximum]){assert.equal(result.year,'2026');assert.equal(result.month,'08');assert.ok(result.visible&&result.negative&&result.trip&&result.hour&&result.duplicateHidden);assert.match(result.detail,/[-−]1,9 m\/s/);}
  assert.ok(await evaluate('Boolean(document.querySelector("#annual-forecast-details").compareDocumentPosition(document.querySelector("#annual-wind-metrics"))&Node.DOCUMENT_POSITION_FOLLOWING)'),'Ranking panels must precede the annual KPI cards');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),legend=[...q('#annual-forecast-chart-legend').children],titles=['gust','wind'].map(metric=>q('#annual-forecast-details [data-metric='+metric+'] summary strong'));return legend.length===2&&titles.every((t,i)=>t&&getComputedStyle(t).color===getComputedStyle(legend[i],'::before').backgroundColor);})()`),'Wind ranking headings must match the series colors');

  assert.equal(annualLinks.average.mode,'signed');assert.equal(annualLinks.average.metric,'wind');assert.equal(annualLinks.maximum.mode,'max-signed');assert.equal(annualLinks.maximum.metric,'gust');
  console.log('PASS analysis links select voyage year, month and signed mean or signed maximum, retaining the direction of the largest error');
  const rankings=await evaluate(`(()=>{
   const chart=document.querySelector('#annual-forecast-chart'),host=document.querySelector('#annual-forecast-details');
   const snap=()=>[...host.querySelectorAll('details')].map(d=>({title:d.querySelector('summary').textContent,open:d.open,ids:[...d.querySelectorAll('button.annual-forecast-trip')].map(b=>b.dataset.tripId),scores:[...d.querySelectorAll('.forecast-trip-score strong')].map(s=>s.textContent)}));
   host.querySelector('details[data-metric=gust]').open=true;
   const absolute=snap();chart.querySelector('[data-error-mode=signed]').click();const signed=snap();
   chart.querySelector('[data-error-mode=max-signed]').click();const max=snap();
   chart.querySelector('[data-error-mode=absolute]').click();const restored=snap();
   return {absolute,signed,max,restored};
  })()`);
  for(let i=0;i<2;i++){
   const absolute=rankings.absolute[i],signed=rankings.signed[i],max=rankings.max[i];
   assert.match(absolute.title,/Gns\. absolut afvigelse/);assert.match(signed.title,/Gns\. afvigelse med fortegn/);assert.match(max.title,/Største absolutte afvigelse med fortegn/);
   assert.equal(absolute.ids[0],'chart-b');assert.equal(signed.ids[0],'chart-b');assert.equal(max.ids[0],'chart-b');
   assert.ok(absolute.scores.every(v=>!v.startsWith('+')&&!/^[-−]/.test(v)));assert.ok(signed.scores.some(v=>v.startsWith('+'))&&signed.scores.some(v=>/^[-−]/.test(v)));assert.ok(max.scores.some(v=>v.startsWith('+'))&&max.scores.some(v=>/^[-−]/.test(v)));
   assert.equal(signed.open,i===0);assert.equal(max.open,i===0);
   assert.deepEqual(rankings.restored[i],absolute);
  }
  console.log('PASS all three annual error modes also update both voyage rankings, signs, sorting and expanded state');
  await evaluate('document.querySelector("nav [data-view=stats]").click()');
  await eventually(()=>evaluate('document.querySelectorAll("#annual-wind-history button.start-wind-bin").length===4 && !!document.querySelector("#month-chart [data-activity-month]")'),'Annual wind or activity chart missing');
  checkWindBars(await windBarAppearance('#annual-wind-history'));
  const histogramGust=await evaluate(`(()=>{const host=document.querySelector('#annual-wind-history');let picker=host.querySelector('.historic-wind-metric select');picker.value='gust';picker.dispatchEvent(new Event('change'));const gust=host.textContent.includes('Vindstød')&&!host.querySelector('.wind-limit-transfer')&&!!host.querySelector('.historic-wind-metric select');picker=host.querySelector('.historic-wind-metric select');picker.value='mean';picker.dispatchEvent(new Event('change'));return gust&&!!host.querySelector('.wind-limit-transfer')&&host.querySelector('.wind-key-count')?.textContent.includes('perioden');})()`);
  assert.ok(histogramGust,'Gust histogram uses real gust data without transferring mean-wind alert limits, restores mean view');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`(()=>{const p=document.querySelector('#annual-wind-history .historic-wind-metric select');p.value='gust';p.dispatchEvent(new Event('change'));})()`);
   await visualEvidence('p32-p62-histogram-gust','#annual-wind-history');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
   await visualEvidence('p32-p62-histogram-gust-mobile','#annual-wind-history');
   await visualViewport('p32-annual-gust-mobile-toolbar','#annual-wind-history .historic-wind-metric');
   await visualViewport('p62-annual-gust-mobile-legend','#annual-wind-history .wind-key-count');

   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});

   await evaluate(`(()=>{const p=document.querySelector('#annual-wind-history .historic-wind-metric select');p.value='mean';p.dispatchEvent(new Event('change'));})()`);
  }
  const transfer=await evaluate(`(()=>{const before=localStorage.getItem('Grace.Companion.LogSettings.v1'),button=document.querySelector('#annual-wind-history .wind-limit-transfer button');button.click();const fields=[document.querySelector('#settings-wind-alert-measured').valueAsNumber,document.querySelector('#settings-wind-alert-forecast').valueAsNumber],dirty=GraceSettingsDraft.dirty(),unchanged=localStorage.getItem('Grace.Companion.LogSettings.v1')===before;document.querySelector('#settings-discard-all').click();return {fields,dirty,unchanged,discarded:!GraceSettingsDraft.dirty()&&localStorage.getItem('Grace.Companion.LogSettings.v1')===before};})()`);
  assert.deepEqual(transfer.fields,[8.4,7.2]);assert.ok(transfer.dirty&&transfer.unchanged&&transfer.discarded);await evaluate('document.querySelector("nav [data-view=stats]").click()');
  const chosenLimits=await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#annual-wind-history .wind-proposal-check.measured[aria-pressed=false]').click();q('#annual-wind-history .wind-proposal-check.forecast[aria-pressed=false]').click();const checked=document.querySelectorAll('#annual-wind-history .wind-proposal-check[aria-pressed=true]').length;q('#annual-wind-history .wind-limit-transfer button').click();const values=[q('#settings-wind-alert-measured').valueAsNumber,q('#settings-wind-alert-forecast').valueAsNumber];q('#settings-discard-all').click();return {checked,values};})()`);
  assert.deepEqual(chosenLimits,{checked:2,values:[4.7,5.5]});await evaluate('document.querySelector("nav [data-view=stats]").click()');
  await evaluate('document.querySelector("#annual-sailing-summary summary").click()');
  await eventually(()=>evaluate('document.querySelector("#annual-engine-summary").open&&document.querySelector("#annual-sailing-summary").open'),'Side-by-side annual panels open together');
  await evaluate('document.querySelector("#annual-engine-summary summary").click()');
  await eventually(()=>evaluate('!document.querySelector("#annual-engine-summary").open&&!document.querySelector("#annual-sailing-summary").open'),'Side-by-side annual panels close together');
  // The detailed explanation is opt-in and follows the chart, while
  // a narrow plot reveals its first nonempty period without vertical scrolling.
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:false,deviceScaleFactor:1});
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),info=q('#annual-forecast-chart-info');return !info.open&&info.contains(q('#annual-forecast-chart-explanation'))&&!!(q('#annual-forecast-chart-bars').compareDocumentPosition(info)&Node.DOCUMENT_POSITION_FOLLOWING)})()`),'Annual graph explanation is folded below the plot');
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#annual-forecast-chart [data-error-mode=signed]').click();q('#annual-forecast-chart [data-error-mode=absolute]').click()})()`);
  await eventually(()=>evaluate(`(()=>{const q=s=>document.querySelector(s),scroll=q('#annual-forecast-chart .annual-forecast-chart-scroll'),bar=[...q('#annual-forecast-chart-bars').children].find(b=>b.querySelector('[data-value]'));if(!bar)return false;const b=bar.getBoundingClientRect(),r=scroll.getBoundingClientRect();return b.left>=r.left-2&&b.right<=r.right+2})()`),'First populated forecast period is visible on the phone');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await visualEvidence('p33-forecast-deviation-desktop','#annual-forecast-chart');
  await visualViewport('p33-forecast-deviation-viewport','#annual-forecast-chart');
  await visualEvidence('p34-speed-desktop','#annual-speed');
  const averageChart=await evaluate(`(()=>{const q=s=>document.querySelector(s),line=q('#annual-speed-hull-label').getBoundingClientRect(),bars=q('#annual-speed-bars').getBoundingClientRect();return {rail:line.left>=bars.right-1&&line.top>=bars.top-1&&line.bottom<=bars.bottom+1,averageDots:document.querySelectorAll('#annual-speed-average-line .annual-speed-average-dot').length,stat:q('#year-stats .stat-average-speed')?.textContent}})()`);assert.ok(averageChart.rail&&averageChart.averageDots===2&&averageChart.stat?.includes('km/t'),JSON.stringify(averageChart));
  // Every curve and column shares the same horizontal scale even when
  // twelve minimum-width months do not fit on a phone.
  for(const width of [320,390,768,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:844,mobile:false,deviceScaleFactor:1});
   const align=await evaluate(`(()=>{const q=s=>document.querySelector(s),bars=q('#annual-speed-bars'),rect=bars.getBoundingClientRect(),scroll=q('#annual-speed .annual-forecast-chart-scroll'),dots=[...document.querySelectorAll('#annual-speed-wind-line .annual-speed-wind-dot,#annual-speed-average-line .annual-speed-average-dot')];const axis=['#annual-speed-wind-line','#annual-speed-average-line'].filter(s=>!q(s).hidden).every(s=>Math.abs(q(s).getBoundingClientRect().width-rect.width)<1.5);return {axis,tracks:Math.abs(bars.lastElementChild.getBoundingClientRect().right-rect.right)<1.5,dots:dots.length>0&&dots.every(dot=>{const b=bars.children[Number(dot.dataset.periodIndex)].getBoundingClientRect(),r=dot.getBoundingClientRect();return Math.abs(b.left+b.width/2-(r.left+r.width/2))<1.5}),scrollable:scroll.scrollWidth>=scroll.clientWidth};})()`);
   assert.ok(Object.values(align).every(Boolean),JSON.stringify({width,...align}));
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  const hoverTarget=await evaluate(`(()=>{const b=document.querySelector('#annual-speed-bars button:nth-child(7)');b.scrollIntoView({block:'center'});b.blur();const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,pressed:b.getAttribute('aria-pressed'),hover:matchMedia('(any-hover: hover) and (any-pointer: fine)').matches}})()`);
  if(hoverTarget.hover){
   await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:hoverTarget.x,y:hoverTarget.y});
   await eventually(()=>evaluate(`!!document.querySelector('.chart-preview:popover-open')`),'Speed chart preview on desktop hover');
   assert.ok(await evaluate(`(()=>{const p=document.querySelector('.chart-preview:popover-open').getBoundingClientRect(),b=document.querySelector('#annual-speed-bars').getBoundingClientRect();return (p.bottom<=b.top+1||p.top>=b.bottom-1)&&document.querySelector('#annual-speed-bars button:nth-child(7)').getAttribute('aria-pressed')===${JSON.stringify(hoverTarget.pressed)}})()`),'Preview keeps graph and selection unobscured');
   await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);
   assert.ok(await evaluate(`!document.querySelector('.chart-preview:popover-open')`),'Escape closes preview');
  }
  await evaluate('document.querySelector("#annual-speed-metrics .speed-coverage summary").click()');
  assert.ok(await evaluate(`document.querySelector('#annual-speed-metrics .speed-coverage').open&&document.querySelectorAll('#annual-speed-metrics .speed-coverage .annual-trip-link').length===3`),'Coverage lists include all three voyages');
  console.log('PASS Stage C historic maxima transfer as unsaved alert-limit draft and cancel without changing any saved settings');
  assert.equal(await evaluate('document.querySelectorAll("#annual-speed-metrics .stat").length'),2);
  assert.ok(await evaluate('!!document.querySelector("#annual-speed-ranking details") && !document.querySelector("#annual-speed-ranking details").open'),'Speed ranking must be collapsed initially');
  await evaluate('document.querySelector("#annual-speed-ranking summary").click()');
  assert.ok(await evaluate('document.querySelector("#annual-speed-ranking details").open'),'Speed ranking must open on demand');
  await evaluate('document.querySelector("#annual-speed-bars button:nth-child(7)").click()');
  assert.ok(await evaluate('document.querySelector("#annual-speed-ranking details").open'),'Manual expansion should persist when changing period');
  await evaluate('document.querySelector("#annual-speed-ranking summary").click();document.querySelector("#annual-speed-bars button:nth-child(7)").click()');
  assert.ok(await evaluate('!document.querySelector("#annual-speed-ranking details").open'),'Speed ranking must remain closed when switching period after collapsing');
  assert.ok(await evaluate('!document.querySelector("#annual-speed-metrics").textContent.includes("Gns. af sejladsernes højeste registrerede fart")'));
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  checkWindBars(await windBarAppearance('#annual-wind-history'));
  await evaluate('document.documentElement.setAttribute("data-display","night")');
  checkWindBars(await windBarAppearance('#annual-wind-history'),true);
  await evaluate('document.documentElement.removeAttribute("data-display")');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  const annual=await evaluate(`(()=>{
   const q=s=>document.querySelector(s),ids=s=>[...document.querySelectorAll(s)].map(b=>b.dataset.tripId);
   q('#month-chart [data-activity-month="6"]').click();const july=ids('.weekday-trip-list button');
   q('.weekday-select').click();const monday=ids('.weekday-trip-list button');
   q('#annual-weekdays .annual-activity-header button').click();const all=ids('.weekday-trip-list button');
   q('#year-stats [data-kpi-month="6"]').click();const kpi=q('#annual-kpi-count button.annual-trip-link');kpi.click();const link=q('#detail-dialog').open;q('#finish-detail').click();
   const julyBar=q('#annual-forecast-chart-bars button[value="07"]');if(julyBar.getAttribute('aria-pressed')!=='true')julyBar.click();if(!q('#annual-forecast-chart-explanation').textContent.toLowerCase().includes('juli 2026')||q('#annual-wind-metrics').querySelector('[data-trip-id="chart-c"]'))throw Error('Annual KPI month filter failed');julyBar.click();if(q('#annual-forecast-chart-bars [aria-pressed=true]')||!q('#annual-forecast-chart-detail').hidden||!q('#annual-forecast-chart-explanation').textContent.includes('Hele 2026'))throw Error('Annual selection not cleared');julyBar.click();const period=q('#annual-forecast-chart-detail').textContent,removed=!q('#forecast-breakdown');
   q('#annual-forecast-drill').click();(()=>{const b=q('#annual-forecast-chart-bars button[value="chart-a"]');if(b.getAttribute('aria-pressed')!=='true')b.click();})();q('#annual-forecast-drill').click();const hours=q('#annual-forecast-chart-detail .hourly-error-table')!==null;
   const windDots=document.querySelectorAll('#annual-speed-wind-line .annual-speed-wind-dot').length;
   q('#annual-speed-bars button:nth-child(7)').click();const windDetail=q('#annual-speed-detail').textContent;
   return {july,monday,all,link,period,removed,hours,windDots,windDetail};
  })()`);
  assert.deepEqual(annual.july,['chart-b','chart-a']);assert.deepEqual(annual.monday,['chart-b']);assert.deepEqual(annual.all,['chart-c','chart-b','chart-a']);assert.equal(annual.link,true);
  assert.match(annual.period,/juli 2026/i);assert.ok(annual.removed);assert.equal(annual.hours,true);assert.equal(annual.windDots,2);assert.match(annual.windDetail,/4,7 m\/s/);assert.match(annual.windDetail,/Teststation/);
  console.log('PASS annual historical wind, monthly weekday selection, trip links, forecast drilldown and measured 10-minute wind line');
  await evaluate('document.querySelector("#annual-forecast-back").click();document.querySelector("#annual-forecast-back").click()');
  assert.ok(await evaluate('Boolean(document.querySelector("#annual-forecast-chart").compareDocumentPosition(document.querySelector("#annual-wind-metrics")) & Node.DOCUMENT_POSITION_FOLLOWING)'));
  const periodWind=await evaluate(`(()=>{
    const host=document.querySelector('#annual-wind-metrics'),get=(metric,kind)=>host.querySelector('.analysis-kpis[data-metric="'+metric+'"] [data-kind="'+kind+'"]').textContent;
    return {count:host.querySelectorAll('.analysis-kpi').length,gust:get('gust','dmi'),wind:get('wind','dmi'),peak:get('wind','dmi-peak'),windTrip:host.querySelector('.analysis-kpis[data-metric="wind"] [data-kind="dmi"] .annual-wind-trip-link').dataset.tripId,peakTrip:host.querySelector('.analysis-kpis[data-metric="wind"] [data-kind="dmi-peak"] .annual-wind-trip-link').dataset.tripId,compare:get('wind','comparison'),maximum:get('wind','max-error'),own:get('wind','own'),source:host.querySelector('.analysis-kpis[data-metric="wind"] [data-kind="max-error"] .annual-wind-trip-link').dataset.tripId};
  })()`);
  assert.equal(periodWind.count,9);assert.match(periodWind.gust,/9,4 m\/s/);assert.match(periodWind.wind,/7,4 m\/s/);assert.match(periodWind.wind,/DMI-måling · time-middelvind · højeste/);assert.match(periodWind.peak,/8,4 m\/s/);assert.equal(periodWind.windTrip,'chart-c');assert.equal(periodWind.peakTrip,'chart-c');
  for(const field of ['gust','wind','peak'])assert.equal((periodWind[field].match(/14\.08\.2026/g)||[]).length,1,'Record date should appear just once: '+field);
  assert.equal((periodWind.maximum.match(/13\.07\.2026/g)||[]).length,1,'Largest deviation date should appear just once');
  assert.match(periodWind.wind,/Testperson · Holbæk Marina/);
  assert.match(periodWind.compare,/Gns\. absolut afvigelse: 2,4 m\/s/);assert.match(periodWind.compare,/Gns\. afvigelse med fortegn: \+1,2 m\/s/);assert.match(periodWind.compare,/Gennemsnittene er afrundet hver for sig/);assert.ok(periodWind.compare.indexOf('Gns. afvigelse med fortegn')<periodWind.compare.indexOf('DMI-vejrudsigt · middelvind (gns.)'));assert.match(periodWind.compare,/DMI-vejrudsigt · middelvind \(gns\.\): 5,9 m\/s/);assert.match(periodWind.compare,/DMI-måling · time-middelvind \(gns\.\): 4,8 m\/s/);
  assert.match(periodWind.maximum,/3,5 m\/s/);assert.match(periodWind.own,/4,2 m\/s/);assert.equal(periodWind.source,'chart-b');
  await evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})');
  assert.ok(await evaluate('window.scrollY>100'), 'Annual overview must be scrolled before testing analysis navigation');
  await evaluate('document.querySelector("#annual-wind-metrics .analysis-kpis[data-metric=wind] [data-kind=max-error] .annual-wind-trip-link").click()');
  await eventually(()=>evaluate('!document.querySelector("#view-analysis").hidden && document.querySelector("#view-analysis .analysis-wind-metrics")'),'Annual wind record link did not open voyage analysis');
  await eventually(()=>evaluate('document.activeElement===document.querySelector("#analysis-comparison h2") && document.querySelector("#analysis-trip-options [aria-current=true]")?.dataset.id==="chart-b"'), 'Annual wind record did not open the correct voyage at the relevant Weather Analysis section');
  await evaluate('document.querySelector("nav [data-view=stats]").click()');
  const annualWindLink=await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#annual-wind-history button.start-wind-bin:not(.historical-forecast)').click();const button=q('#start-wind-trips-list button'),expected=button.dataset.tripId;button.click();return {expected,closed:!q('#start-wind-trips-dialog').open&&!q('#detail-dialog').open,analysis:!q('#view-analysis').hidden,selected:q('#analysis-trip-options [aria-current=true]')?.dataset.id,atTarget:document.activeElement===q('#analysis-comparison h2')};})()`);
  assert.ok(annualWindLink.closed&&annualWindLink.analysis&&annualWindLink.atTarget&&annualWindLink.expected===annualWindLink.selected);
  const searchTrips=await evaluate(`(()=>{const q=s=>document.querySelector(s),search=q('#analysis-trip-search'),ids=()=>[...document.querySelectorAll('#analysis-trip-results button[data-id]')].map(b=>b.dataset.id);q('#analysis-trip').open=true;search.value='13.07.2026';search.dispatchEvent(new Event('input',{bubbles:true}));const date=ids();search.value='Testperson';search.dispatchEvent(new Event('input',{bubbles:true}));const crew=ids();search.value='__ingen_match__';search.dispatchEvent(new Event('input',{bubbles:true}));const empty=!q('#analysis-trip-results button[data-id]')&&!!q('.analysis-trip-no-results');const selected=q('#analysis-trip-value').textContent;q('.analysis-trip-no-results .filter-reset').click();const restored=ids();if(q('#analysis-trip-value').textContent!==selected||document.activeElement!==search||q('#analysis-trip-count').getAttribute('role')!=='status')throw Error('Search reset must preserve selected voyage and return focus');q('#analysis-trip').open=false;return {date,crew,empty,restored};})()`);
  assert.deepEqual(searchTrips.date,['chart-b']);assert.ok(searchTrips.crew.includes('chart-b')&&searchTrips.empty&&searchTrips.restored.length>=3,JSON.stringify(searchTrips));
  await evaluate('document.querySelector("nav [data-view=stats]").click()');
  console.log('PASS annual wind KPI cards use all selected-year voyages, matched values and source voyage links');
  assert.ok(await evaluate('document.querySelector("#year-stats").nextElementSibling.id==="annual-summary-duo" && document.querySelector("#annual-summary-duo").firstElementChild.id==="annual-sailing-summary" && !document.querySelector("#annual-engine-summary").open && !document.querySelector("#annual-sailing-summary").open'));
  await evaluate('document.querySelector("nav [data-view=help]").click()');
  await eventually(()=>evaluate('document.querySelectorAll("#kpi-settings-rows [data-kpi-key]").length===Object.keys(GraceLog.kpiCatalog).length-GraceLog.fixedWindKpiKeys.length'),'KPI settings not rendered');
  // Compact radio fields must contain the entire value without wasting width or restricting longer call signs.
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#vessel-profile').open=true;window.profileFitBefore=[q('#profile-call').value,q('#profile-mmsi').value];window.setProfileFit=(call,mmsi)=>{for(const [id,value] of [['#profile-call',call],['#profile-mmsi',mmsi]]){const e=q(id);e.value=value;e.dispatchEvent(new Event('input',{bubbles:true}));}};window.setProfileFit('ABC1234','123456789');})()`);
  for(const width of [320,768,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<800});
   const fit=await evaluate(`(()=>{const a=document.querySelector('#profile-call'),b=document.querySelector('#profile-mmsi'),measure=document.createElement('canvas').getContext('2d'),inspect=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();measure.font=c.font||[c.fontStyle,c.fontWeight,c.fontSize,c.fontFamily].join(' ');const text=measure.measureText(e.value).width;return {value:e.value,width:r.width,extra:r.width-text,visible:r.right<=innerWidth+1};};return [inspect(a),inspect(b)];})()`);
   assert.equal(fit[0].value,'ABC1234');assert.equal(fit[1].value,'123 456 789');assert.ok(fit.every(x=>x.visible&&x.extra>=18&&x.extra<45&&x.width<180),'Radio fields should fit their characters without excess width at '+width+'px: '+JSON.stringify(fit));
  }
  const grown=await evaluate(`(()=>{const e=document.querySelector('#profile-call'),before=e.getBoundingClientRect().width;window.setProfileFit('WWWW12345678','123456789');return {before,after:e.getBoundingClientRect().width,value:e.value,maxLength:e.maxLength};})()`);
  assert.equal(grown.value,'WWWW12345678');assert.equal(grown.maxLength,12);assert.ok(grown.after>grown.before+30);
  await evaluate(`window.setProfileFit(...window.profileFitBefore)`);
  assert.ok(await evaluate('document.querySelector("#settings-save-all").disabled'),'Restoring the original profile values must leave settings clean');
  console.log('PASS compact callsign and MMSI fields at phone, tablet and desktop widths; longer callsigns expand');

  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),host=q('#kpi-settings-rows'),colors=q('#kpi-source-rows'),general=q('#kpi-general-settings');return GraceLog.fixedWindKpiKeys.every(k=>!q('#kpi-term-'+k))&&['measured','forecast','own','mean','gust','dmiPeak','mae','over','under'].every(k=>colors.contains(q('#kpi-color-'+k)))&&['boatMax','fuelUsed'].every(k=>general.contains(q('#kpi-term-'+k)))&&!host.querySelector('.kpi-settings-scroll')&&!host.querySelector('input[readonly]');})()`),'Wind labels must be fixed; colour controls and other KPI settings remain editable');
  assert.ok(await evaluate(`(()=>{const p=[...document.querySelectorAll('[data-wind-masterdata]')].map(e=>[...e.querySelectorAll('tbody tr')].map(r=>[r.dataset.windKey,r.textContent]));return p.length===3&&p.every(x=>JSON.stringify(x)===JSON.stringify(p[0]))&&document.querySelectorAll('#about-wind-calculations tbody tr').length===14;})()`),'Both contextual tables must match About master data exactly');
  for(const width of [320,768,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<800});
   assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),h=q('#view-help'),p=q('#about-wind-masterdata'),t=p.querySelector('table'),c=q('#kpi-source-rows');q('#stage7-about-nav [data-about-jump=about-wind-masterdata]').click();const master=t.clientWidth>0&&t.getBoundingClientRect().right<=p.getBoundingClientRect().right+1&&t.scrollWidth<=t.clientWidth+1;q('#stage7-about-nav [data-about-jump=about-menu-settings]').click();q('#stage7-colors').open=true;return master&&c.clientWidth>0&&c.scrollWidth<=c.clientWidth+1&&h.scrollWidth<=h.clientWidth+1;})()`),'About must fit '+width+'px');
  }
  await evaluate(`document.querySelector('[data-about-jump="about-wind-masterdata"]').click()`);
  assert.ok(await evaluate(`document.activeElement===document.querySelector('#about-wind-masterdata h2')&&!location.hash`),'About section navigation should focus the destination without URL hash');
  await evaluate(`(()=>{document.querySelector('#stage7-about-nav [data-about-jump=about-menu-settings]').click();document.querySelector('#stage7-colors').open=true;document.querySelector('.about-other-kpis').open=true;document.querySelector('#kpi-term-boatMax').value='Min højeste fart';document.querySelector('#kpi-color-measured').value='#123456';document.querySelector('#log-settings-form').requestSubmit();})()`);
  await eventually(()=>evaluate('document.querySelector("#settings-save-status").textContent.includes("Gemt.")'),'KPI settings not saved');
  const terminology=await evaluate(`(()=>{const s=JSON.parse(localStorage.getItem('Grace.Companion.LogSettings.v1'));return {label:GraceLog.kpiLabel('boatMax',s),color:getComputedStyle(document.documentElement).getPropertyValue('--start-wind-measured').trim(),terms:s.kpiTerms,colors:s.kpiColors};})()`);
  assert.equal(terminology.label,'Min højeste fart');assert.equal(terminology.color,'#123456');assert.equal(terminology.terms.boatMax,'Min højeste fart');assert.equal(terminology.colors.measured,'#123456');
  await evaluate('document.querySelector("#kpi-settings-reset").click();document.querySelector("#log-settings-form").requestSubmit()');
  console.log('PASS About master data, separate colour controls, fixed terminology and responsive navigation');
  // Settings commit is shared across the four sections and navigation cannot discard an edit silently.
  const beforeSettings=await evaluate(`(()=>{window.settingsTestKeys=['Grace.Companion.LogSettings.v1','Grace.Companion.VesselProfile.v1','Grace.Companion.Display.v1','grace-companion-sidebar-preview-seconds','grace-companion-sidebar-idle-seconds'];window.settingsTestBefore=window.settingsTestKeys.map(k=>localStorage.getItem(k));return window.settingsTestBefore;})()`);
  await evaluate(`(()=>{const q=s=>document.querySelector(s),set=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
   window.settingsTestValues={wind:q('#settings-wind-alert-forecast').value,menu:q('#sidebar-idle-seconds').value};
   set('#settings-wind-alert-forecast','8');set('#profile-vessel','Grace');set('#sidebar-idle-seconds','0');set('#app-display','contrast');
   q('nav [data-view=stats]').click();
  })()`);
  assert.ok(await evaluate('document.querySelector("#settings-unsaved-dialog").open && !document.querySelector("#view-help").hidden'));
  assert.ok(await evaluate('!!GraceTripSyncStore.pauseReason()'));
  assert.deepEqual(await evaluate('window.settingsTestKeys.map(k=>localStorage.getItem(k))'),beforeSettings,'No section may save before the common save action');
  await evaluate('document.querySelector("#settings-stay").click()');
  assert.ok(await evaluate('!document.querySelector("#settings-unsaved-dialog").open && !document.querySelector("#settings-save-all").disabled && document.querySelector("#settings-wind-alert-forecast").value==="8"'));
  await evaluate(`(()=>{const e=document.querySelector('#settings-wind-alert-forecast');e.value='-1';e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#settings-save-all').click();})()`);
  assert.ok(await evaluate('document.querySelector("#settings-save-bar").hasAttribute("data-error")'));
  assert.deepEqual(await evaluate('window.settingsTestKeys.map(k=>localStorage.getItem(k))'),beforeSettings,'Invalid section must prevent all writes');
  await evaluate(`(()=>{const e=document.querySelector('#settings-wind-alert-forecast');e.value='8';e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('nav [data-view=stats]').click();document.querySelector('#settings-save-leave').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#view-stats").hidden && !document.querySelector("#settings-unsaved-dialog").open'),'Save and continue should navigate');
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("Grace.Companion.LogSettings.v1")).windAlertForecast'),8);
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("Grace.Companion.VesselProfile.v1")).vessel'),'Grace');
  assert.equal(await evaluate('localStorage.getItem("grace-companion-sidebar-idle-seconds")'),'0');
  assert.equal(await evaluate('document.documentElement.dataset.display'),'contrast');
  await evaluate('document.querySelector("nav [data-view=help]").click()');
  assert.ok(await evaluate('document.querySelector("#settings-save-all").disabled'));
  await evaluate(`(()=>{const e=document.querySelector('#settings-wind-alert-forecast');e.value='9';e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('nav [data-view=log]').click();document.querySelector('#settings-discard-leave').click();})()`);
  assert.ok(await evaluate('!document.querySelector("#view-log").hidden'));
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("Grace.Companion.LogSettings.v1")).windAlertForecast'),8);
  await evaluate('document.querySelector("nav [data-view=help]").click()');
  assert.equal(await evaluate('document.querySelector("#settings-wind-alert-forecast").value'),'8');
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#settings-wind-alert-forecast').value=window.settingsTestValues.wind;q('#sidebar-idle-seconds').value=window.settingsTestValues.menu;q('#app-display').value='normal';q('#app-display').dispatchEvent(new Event('change',{bubbles:true}));q('#settings-save-all').click();})()`);
  assert.ok(await evaluate('document.querySelector("#settings-save-all").disabled && document.documentElement.dataset.display==="normal"'));
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate('document.querySelectorAll("#about-menu-settings details").forEach(d=>d.open=true);document.querySelector("#sidebar-idle-seconds").scrollIntoView({block:"center"})');
  assert.ok(await evaluate(`(()=>{const b=document.querySelector('#settings-save-all').getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight+1&&b.right<=innerWidth+1;})()`),'Sticky common save button must remain visible on mobile');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('document.querySelector("nav [data-view=log]").click()');
  assert.ok(await evaluate('!document.querySelector("#view-log").hidden && !document.querySelector("#settings-unsaved-dialog").open'));
  console.log('PASS common settings save, pending edit warning, stay, discard, validation before writes, save and continue, mobile sticky action');
  await evaluate(`(()=>{window.gpsWeatherCalls=0;window.stationWeatherCalls=0;window.pressureDrop=0;GraceDmi.observePressureTendency=async()=>{const at=Date.now()-1000;return {stationId:"A",stationName:"Teststation",distanceKm:5,from:{at:at-10800000,pressure:1015},to:{at,pressure:1015-window.pressureDrop}};};Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){window.gpsWeatherCalls++;ok({timestamp:Date.now(),coords:{latitude:55.72,longitude:11.76}});}}});const stamp=new Date(Date.now()-1000).toISOString();GraceDmi.observeCurrentWind=async()=>{window.stationWeatherCalls++;return {speed:4.7,observedAt:stamp,stationName:'Teststation',stationId:'A',distanceKm:5,direction:180,gust:{value:8.6,observedAt:new Date(Math.floor(Date.now()/3600000)*3600000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:5}};};document.querySelector('#quick-trip-btn').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelector("#start-wind-alert [data-alarm-key=measured]").textContent.includes("4,7 m/s") && document.querySelector("#start-wind-alert [data-alarm-key=forecast]").textContent.includes("6,0 m/s")'),'Live cockpit fixture did not load');
  assert.match(await evaluate('document.querySelector("#start-wind-alert [data-alarm-key=measuredGust]").textContent'),/8,6 m\/s/);
  assert.match(await evaluate('document.querySelector("#start-wind-alert [data-alarm-key=measuredGust]").textContent'),/DMI-måling · vindstød/);
  assert.match(await evaluate('document.querySelector("#start-wind-alert [data-alarm-key=measuredGust]").textContent'),/Teststation · 5 km/);
  assert.match(await evaluate('document.querySelector("#start-wind-alert [data-alarm-key=measured]").textContent'),/Teststation · 5 km/);
  await evaluate(`document.querySelector('#start-wind-alert .start-weather-clear').open=true;document.querySelector('#start-wind-alert .alarm-missing-panel').open=true`);
  await visualViewport('p29-gust-separate-from-mean-desktop','#start-wind-alert .start-weather-clear');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
  await visualViewport('p29-gust-separate-from-mean-mobile','#start-wind-alert .start-weather-clear');
  await visualViewport('p29-gust-missing-limit-mobile','#start-wind-alert .alarm-missing-panel');
  await evaluate(`document.querySelector('#start-wind-alert .start-weather-clear').open=false;document.querySelector('#start-wind-alert .alarm-missing-panel').open=false`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  assert.ok(await evaluate(`[...document.querySelectorAll('#forecast-table td.forecast-gust')].every(c=>c.dataset.limitDirection==='missing'&&c.textContent.includes('Ingen grænse'))`),'Unset gust limit remains neutral in hourly table');
  assert.ok(await evaluate('!document.querySelector(".start-wind-overview")&&!document.querySelector("#start-wind-verdict")'));
  await evaluate(`(()=>{const lookup=GraceDmi.observeCurrentWind;window.startWindLookup=lookup;GraceDmi.observeCurrentWind=async(...args)=>{const w=await lookup(...args);return {...w,gust:{...w.gust,stationId:'B',stationName:'Anden station',distanceKm:8}};};document.querySelector('#forecast-refresh').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelector("#start-wind-alert [data-alarm-key=measuredGust]").textContent.includes("Anden station")'),'Different measurement sources must remain visible');
  await evaluate('GraceDmi.observeCurrentWind=window.startWindLookup;document.querySelector("#forecast-refresh").click()');
  await eventually(()=>evaluate('!document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true" && document.querySelector("#start-wind-alert [data-alarm-key=measuredGust]").textContent.includes("Teststation")'),'Original station fixture must be restored');

  await evaluate('window.startFixtureConfirm=window.confirm;window.confirm=()=>true;document.querySelector("#trip-save").click()');
  await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open && !document.querySelector("#view-sailing").hidden'),'Live cockpit fixture did not start');
  await evaluate('window.confirm=window.startFixtureConfirm;delete window.startFixtureConfirm');
  assert.ok(await evaluate('!document.querySelector("#cockpit-chart-sources-details").open'),'Source information must not occupy a permanent section');
  assert.ok(await evaluate('document.querySelectorAll("#cockpit-wind-chart-svg rect[data-weather-kind=forecast]").length>=8'));
  await evaluate('document.querySelector("#cockpit-series-key [data-series-key=measured]").click()');
  assert.ok(await evaluate('document.querySelector("#cockpit-chart-sources-details").open'));
  assert.match(await evaluate('document.querySelector("#cockpit-series-dialog-title").textContent'),/DMI-måling/);
  assert.equal(await evaluate('document.activeElement.id'),'cockpit-series-dialog-title','Read-only source dialog begins at its title');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/4,7 m\/s.*Teststation/);
  assert.doesNotMatch(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/Model hver 3. time/);
  await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  await evaluate('document.querySelector("#cockpit-series-key [data-series-key=departure]").click()');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/Gemt ved afgang/);
  await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  await evaluate(`(()=>{const field=document.querySelector('#cockpit-wind-chart-metric');field.value='gust';field.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await evaluate('document.querySelector("#cockpit-series-key [data-series-key=measured]").click()');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/8,6 m\/s.*Teststation/);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/Hver time/);
  await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  assert.ok(await evaluate(`(()=>{const ticks=[...document.querySelectorAll('#cockpit-wind-chart-svg [data-weather-hour]')];return ticks.length>=2&&ticks.every(t=>Number(t.dataset.weatherHour)%3600000===0&&t.textContent.endsWith(':00'));})()`),'Cockpit x-axis must display whole hours');
  assert.ok(await evaluate(`(()=>{const root=document.querySelector('#cockpit-wind-chart'),note=root.querySelector('.cockpit-chart-context'),plot=root.querySelector('#cockpit-wind-chart-svg');return !note.open&&!!(note.compareDocumentPosition(plot)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(root.querySelector('#cockpit-phone-brief').compareDocumentPosition(note)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(root.querySelector('#cockpit-alarm-missing').compareDocumentPosition(note)&Node.DOCUMENT_POSITION_FOLLOWING);})()`),'P50 cockpit chart help follows alerts and precedes graph');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`document.querySelector('#cockpit-wind-chart .cockpit-chart-context').scrollIntoView({block:'center',behavior:'instant'})`);
   await sourceAuditViewport('p50-cockpit-chart-help-mobile');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
   await evaluate(`document.querySelector('#cockpit-wind-chart .cockpit-chart-context').scrollIntoView({block:'center',behavior:'instant'})`);
   await sourceAuditViewport('p50-cockpit-chart-help-desktop');
  }
  assert.ok(await evaluate('!document.querySelector(".cockpit-chart-explanation").open && document.querySelectorAll(".cockpit-chart-explanation h4").length>=5'),'Chart help must be closed and divided into topics');
  assert.ok(await evaluate('(()=>{const ticks=[...document.querySelectorAll("#cockpit-wind-chart-svg [data-weather-y]")].map(e=>Number(e.dataset.weatherY));return ticks.length>4&&ticks.every((v,i)=>v===i)})()'),'Wind chart ticks must be 1 m/s apart');
  assert.ok(await evaluate('(()=>{const q=s=>[...document.querySelectorAll("#cockpit-wind-chart-svg "+s)],ticks=q("[data-weather-y]").map(e=>Number(e.getAttribute("y"))-4),ys=[...q("rect[data-weather-kind=forecast]").map(e=>Number(e.getAttribute("y"))+3),...q("circle[data-weather-kind=measurement]").map(e=>Number(e.getAttribute("cy"))),...q("[data-alarm-limit]").map(e=>Number(e.getAttribute("y1")))];return ys.length>0&&Math.min(...ys)>=ticks.at(-1)+Math.abs(ticks.at(-2)-ticks.at(-1))-.01})()'),'Wind chart must leave at least one full m/s above its highest value');
  assert.ok(await evaluate('(()=>{const q=s=>[...document.querySelectorAll("#cockpit-wind-chart-svg "+s)],labels=q("[data-wind-class]"),ticks=q("[data-weather-y]");return labels.length>3&&new Set(labels.map(e=>e.dataset.windClass)).size===labels.length&&labels.every(e=>{const tick=ticks.find(t=>t.getAttribute("y")===e.getAttribute("y"));return tick&&GraceLog.windClass(Number(tick.dataset.weatherY)).label===e.textContent;})})()'),'Show Danish Beaufort names once per class alongside 1 m/s tick marks');
  await eventually(()=>evaluate('window.gpsWeatherCalls>=1 && window.stationWeatherCalls>=2 && !document.querySelector("#cockpit-weather-now").disabled'),'Automatic local weather lookup did not complete');
  await evaluate(`(()=>{const field=document.querySelector('#cockpit-wind-chart-metric');field.value='wind';field.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  for(const [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390],[768,1024],[834,1194],[1194,834],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   await delay(80);
   await evaluate('document.querySelector("#cockpit-series-key [data-series-key=measured]").click()');
   const layout=await evaluate(`(()=>{const d=document.querySelector('#cockpit-chart-sources-details'),r=d.getBoundingClientRect(),body=document.querySelector('#cockpit-wind-chart-sources');return {open:d.open,fit:r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1,overflow:body.scrollWidth>body.clientWidth+1};})()`);
   assert.ok(layout.open&&layout.fit&&!layout.overflow,'Weather-source dialog at '+width+'px: '+JSON.stringify(layout));
   await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('document.querySelector("#cockpit-series-key [data-series-key=limit-0]").click()');
  assert.match(await evaluate('document.querySelector("#cockpit-series-dialog-title").textContent'),/Alarmgrænse/);
  assert.equal(await evaluate('document.activeElement.id'),'cockpit-series-dialog-title','Alarm-limit details begin at the title, not a close button');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/Din alarmgrænse/);
  assert.ok(await evaluate('!!document.querySelector("#cockpit-wind-chart-sources .cockpit-settings-link")'));
  await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  await evaluate(`(()=>{const item=document.querySelector('#cockpit-wind-chart-svg circle[data-weather-kind=measurement]');item.dispatchEvent(new MouseEvent('click',{bubbles:true}));})()`);
  assert.ok(await evaluate('document.querySelector("#cockpit-chart-sources-details").open'));
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/Valgt tidspunkt/);
  await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  console.log('PASS contextual source and alarm dialogs, source/point selection, no permanent table, nine viewport sizes');
  await evaluate(`(()=>{const field=document.querySelector('#cockpit-wind-chart-metric');field.value='gust';field.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  const beforeReturn=await evaluate('window.gpsWeatherCalls');
  await evaluate(`document.querySelector('nav [data-view=log]').click();document.querySelector('nav [data-view=sailing]').click();`);
  await eventually(()=>evaluate('window.gpsWeatherCalls>'+beforeReturn+' && !document.querySelector("#cockpit-weather-now").disabled'),'Returning to active voyage must refresh immediately');
  const beforeVisibility=await evaluate('window.gpsWeatherCalls');
  await evaluate(`(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});document.dispatchEvent(new Event('visibilitychange'));delete document.visibilityState;document.dispatchEvent(new Event('visibilitychange'));})()`);
  await eventually(()=>evaluate('window.gpsWeatherCalls>'+beforeVisibility+' && !document.querySelector("#cockpit-weather-now").disabled'),'Returning to the visible app must refresh immediately');
  const weatherStamp=await evaluate(`(()=>({text:document.querySelector('#cockpit-weather-last-update').textContent,stored:JSON.parse(localStorage.getItem('Grace.Companion.CockpitWeatherLastSuccess.v1'))}))()`);
  assert.ok(weatherStamp.stored?.at>0);assert.ok(Date.now()-weatherStamp.stored.at<60000);assert.match(weatherStamp.text,/Senest opdateret: [0-9]/);
  await evaluate('document.querySelector("#cockpit-forecast-btn").click()');
  await eventually(()=>evaluate(`(()=>{const p=document.querySelector('#cockpit-forecast-panel'),h=document.querySelector('#cockpit-forecast-title').getBoundingClientRect();return !p.hidden&&document.querySelector('#cockpit-forecast-btn').getAttribute('aria-expanded')==='true'&&h.top>=-1&&h.bottom<=innerHeight&&document.querySelectorAll('#cockpit-forecast-table thead th').length>1;})()`),'Weather data button must reveal and scroll to the forecast table');
  assert.ok(await evaluate('!document.querySelector("#cockpit-forecast-refresh")'));
  assert.ok(await evaluate('!document.querySelector("#cockpit-forecast-place")'));
  assert.equal(await evaluate('document.querySelector("#cockpit-forecast-position-label").textContent'),'Opdatér for aktuel position');
  assert.ok(await evaluate('document.querySelector("#cockpit-forecast-title-place").textContent.trim().length>0 && document.querySelector("#cockpit-forecast-time-status").textContent.length>0 && document.querySelector("#cockpit-forecast-position-status").textContent.length>0'));
  assert.ok(await evaluate('document.querySelectorAll("#cockpit-series-key .cockpit-series-key-item").length>0&&!document.querySelector("#cockpit-wind-chart-svg [data-graph-series-place]")'),"Source labels belong outside the graph plot");
  assert.equal(await evaluate('document.querySelector("#cockpit-safety").textContent'),'MAYDAY');
  assert.ok(await evaluate('document.querySelector("#cockpit-more #cockpit-edit")!==null'));
  assert.match(await evaluate('document.querySelector("#cockpit-forecast-last-update").textContent'),/Senest opdateret: [0-9]/);
  assert.equal(await evaluate('document.querySelector("#cockpit-forecast-last-update").textContent'),weatherStamp.text);
  assert.ok(await evaluate('!document.querySelector("#cockpit-wind-alarm-dialog").open'),'Gusts must not trigger mean-wind limits');

  assert.match(await evaluate('document.querySelector("#cockpit-forecast-btn").textContent'),/Skjul vejrudsigt/);
  // Dynamic cockpit texts, including rerendered graphs, switch both ways.
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-chart-title").textContent'),'Wind and visibility underway');
  assert.match(await evaluate('document.querySelector("#cockpit-weather-last-update").textContent'),/^Last updated: /);
  assert.match(await evaluate('document.querySelector("#cockpit-weather-auto-status").textContent'),/Automatic updates every 10 minutes/);
  assert.equal(await evaluate('document.querySelector("#cockpit-forecast-position-label").textContent'),'Refresh for current position');
  assert.equal(await evaluate('document.querySelector("#cockpit-forecast-table thead th").textContent'),'Danish time');
  await evaluate(`(()=>{const sel=document.querySelector('#cockpit-wind-chart-metric');sel.value='wind';sel.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await evaluate('document.querySelector("#cockpit-series-key [data-series-key=measured]").click()');
  await eventually(()=>evaluate(`document.querySelector('#cockpit-series-dialog-title').textContent.includes('DMI observation · 10-min mean wind') && [...document.querySelectorAll('#cockpit-wind-chart-svg text')].some(n=>n.textContent==='Now')`),'English dynamic weather chart');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-chart-sources").textContent'),/Every 10 minutes/);
  await evaluate('document.querySelector("#cockpit-series-dismiss").click()');
  assert.equal(await evaluate('[...document.querySelectorAll("#cockpit-wind-chart-svg [data-wind-class]")].find(n=>n.getAttribute("data-wind-class")==="0").textContent'),'Calm');
  await evaluate(`(()=>{const sel=document.querySelector('#cockpit-wind-chart-metric');sel.value='gust';sel.dispatchEvent(new Event('change',{bubbles:true}));GracePreferences.apply({language:'da',display:'normal'},{save:false});})()`);
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-chart-title").textContent'),'Vind og sigtbarhed under sejladsen');
  assert.equal(await evaluate('document.querySelector("#cockpit-weather-last-update").textContent'),weatherStamp.text);
  console.log('PASS cockpit English translations including live weather, chart and forecast table; Danish restored');

  await evaluate('document.querySelector("#cockpit-forecast-btn").click()');
  assert.ok(await evaluate('document.querySelector("#cockpit-forecast-panel").hidden&&document.querySelector("#cockpit-forecast-btn").getAttribute("aria-expanded")==="false"&&document.querySelector("#cockpit-forecast-btn").textContent==="Vis vejrudsigt"&&!document.querySelector("#cockpit-wind-chart").hidden'));
  await evaluate('document.querySelector("#cockpit-forecast-btn").click()');assert.ok(await evaluate('!document.querySelector("#cockpit-forecast-panel").hidden'));
  await evaluate('document.querySelector("#cockpit-forecast-close").click()');assert.ok(await evaluate('document.querySelector("#cockpit-forecast-panel").hidden&&document.querySelector("#cockpit-forecast-btn").getAttribute("aria-expanded")==="false"&&document.querySelector("#cockpit-forecast-btn").textContent==="Vis vejrudsigt"'));
  assert.ok(await evaluate('!document.querySelector("#cockpit-weather-auto") && /Startede for/.test(document.querySelector("#cockpit-subtitle").textContent)'));
  // Freeze automatic retrieval only in the synthetic test harness while
  // individually testing failure and alarm responses to manual refreshes.
  await evaluate('cockpitAutoEnabled=false');
  // The test can cross a real clock hour: a new gust measurement is legitimate.
  // Check that every already visible point survives the failed lookup, not an
  // arbitrary fixed count of observations.
  const gustPointKeys=()=>evaluate(`[...document.querySelectorAll('#cockpit-wind-chart-svg circle[data-weather-kind=measurement]')].map(e=>[e.dataset.stationId,e.dataset.observedAt])`);
  const gustBeforeFailure=await gustPointKeys();
  assert.ok(gustBeforeFailure.length>0,'Expected at least one saved gust point before the failed lookup');

  await evaluate(`(()=>{window.originalWeatherLookup=GraceDmi.observeCurrentWind;window.originalPressureLookup=GraceDmi.observePressureTendency;GraceDmi.observePressureTendency=async()=>null;window.originalWeatherFetch=window.fetch;GraceDmi.observeCurrentWind=async()=>{throw Error('DMI unavailable');};window.fetch=async (input,init)=>String(input).startsWith('https://api.open-meteo.com/v1/forecast?')?new Response('{}',{status:500}):window.originalWeatherFetch(input,init);document.querySelector('#cockpit-weather-now').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-weather-auto-status").textContent.includes("Vejrudsigt kunne ikke opdateres")'),'Failed manual weather lookup not reported');
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("Grace.Companion.CockpitWeatherLastSuccess.v1")).at'),weatherStamp.stored.at);
  assert.equal(await evaluate('document.querySelector("#cockpit-weather-last-update").textContent'),weatherStamp.text);
  await evaluate('document.querySelector("#cockpit-alarm-test").click()');
  await eventually(()=>evaluate('document.querySelector("#cockpit-wind-alarm-dialog").open && !document.querySelector("#cockpit-weather-now").disabled'),'Missing weather dialog must open');
  const absent=await evaluate(`(()=>{const host=document.querySelector('#cockpit-wind-alarm-rows'),summary=document.querySelector('#cockpit-wind-alarm-summary');const result={status:host.dataset.alertStatus,rows:[...host.querySelectorAll('tbody tr')].map(row=>[...row.cells].map(cell=>cell.textContent)),summary:summary.textContent};document.querySelector('#cockpit-wind-alarm-dismiss').click();return result;})()`);
  assert.equal(absent.status,'unknown');assert.equal(absent.rows.length,8);assert.ok(absent.rows.every(row=>row.length===3&&row[0]&&row[1]&&row[2]));
  assert.match(absent.rows[0][0],/middelvind/);assert.match(absent.rows[0][1],/Ingen brugbar prognose/);
  assert.equal(absent.rows[1][0],'DMI-måling · 10-min middelvind');assert.match(absent.rows[1][1],/Ingen brugbar måling/);
  assert.match(absent.rows[2][0],/DMI-måling · vindstød/);assert.match(absent.rows[3][0],/DMI-vejrudsigt · vindstød/);
  assert.ok(absent.rows.slice(2,4).every(row=>row[1].includes('Ingen personlig grænse indstillet')&&row[2]==='Ikke indstillet'));
  assert.match(absent.rows[4][1],/Sigtbarhed/);assert.match(absent.rows[5][1],/Torden/);assert.match(absent.summary,/Manglende data er ikke en godkendelse/);
  await evaluate('GraceDmi.observeCurrentWind=window.originalWeatherLookup;GraceDmi.observePressureTendency=window.originalPressureLookup;window.fetch=window.originalWeatherFetch');
  const gustAfterFailure=await gustPointKeys();
  for(const key of gustBeforeFailure)assert.ok(gustAfterFailure.some(next=>next[0]===key[0]&&next[1]===key[1]),'Failed lookup removed a previously saved gust measurement: '+JSON.stringify(key));
  await evaluate(`(()=>{
   const q=s=>document.querySelector(s),geo=navigator.geolocation,lookup=GraceDmi.observeCurrentWind,fetchBefore=window.fetch;
   window.gpsButtonForecast=null;window.gpsButtonMeasurement=null;window.gpsButtonCalls=0;
   window.restoreGpsButtonFixture=()=>{Object.defineProperty(navigator,'geolocation',{configurable:true,value:geo});GraceDmi.observeCurrentWind=lookup;window.fetch=fetchBefore;};
   Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){window.gpsButtonCalls++;ok({timestamp:Date.now(),coords:{latitude:55.51,longitude:11.49}});}}});
   GraceDmi.observeCurrentWind=async(pos,...args)=>{window.gpsButtonMeasurement=pos;return lookup(pos,...args);};
   window.fetch=async(input,init)=>{if(String(input).startsWith('https://api.open-meteo.com/v1/forecast?')){const u=new URL(String(input));window.gpsButtonForecast={lat:Number(u.searchParams.get('latitude')),lon:Number(u.searchParams.get('longitude'))};}return fetchBefore(input,init);};
   q('#cockpit-forecast-btn').click();q('#cockpit-forecast-position').click();
  })()`);
  await eventually(()=>evaluate('window.gpsButtonCalls===1 && !!window.gpsButtonForecast && !!window.gpsButtonMeasurement && !document.querySelector("#cockpit-forecast-position").disabled'),'Current position button must request both forecasts and measurements');
  assert.deepEqual(await evaluate('window.gpsButtonForecast'),{lat:55.51,lon:11.49});assert.deepEqual(await evaluate('window.gpsButtonMeasurement'),{lat:55.51,lon:11.49});
  assert.ok(await evaluate(`(()=>{const place=document.querySelector('#cockpit-forecast-title-place').textContent.replace(/^ · /,'').trim();return !!place&&place!=='Aktuel GPS-position'&&document.querySelector('#cockpit-forecast-source').textContent.includes(place);})()`),'GPS forecast must identify the same actual lookup place in chart heading and table');
  assert.equal(await evaluate('document.querySelector("#cockpit-forecast-last-update").textContent'),await evaluate('document.querySelector("#cockpit-weather-last-update").textContent'));
  await evaluate('window.restoreGpsButtonFixture();document.querySelector("#cockpit-forecast-close").click()');
  // The actual cockpit GPS retry message must name the visible control, not the
  // emergency communication page's separate position controls.
  const weatherStampBeforeGpsError=await evaluate('document.querySelector("#cockpit-weather-last-update").textContent');
  for(const [code,expected] of [[1,'Tillad placering'],[2,'placeringstjenester'],[3,'Der kom ikke en position i tide']]){
   await evaluate(`(()=>{window.savedGps=navigator.geolocation;Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok,fail){fail({code:${code}});}}});document.querySelector('#cockpit-weather-now').click();})()`);
   await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-weather-auto-status").textContent.includes('+JSON.stringify(expected)+')'),'GPS failure feedback is missing');
   const message=await evaluate('document.querySelector("#cockpit-weather-auto-status").textContent');
   assert.match(message,/Hent vejrdata/);assert.match(message,/Gemte vejrdata bevares/);
   assert.doesNotMatch(message,/Opdatér position|indtast koordinater/);
   assert.equal(await evaluate('document.querySelector("#cockpit-weather-last-update").textContent'),weatherStampBeforeGpsError);
   await evaluate('Object.defineProperty(navigator,"geolocation",{configurable:true,value:window.savedGps})');
  }
  console.log('PASS cockpit GPS permission, unavailable position and timeout: accurate retry guidance and preserved weather data');
  console.log('PASS current position button independently refreshes forecast and station observations at the new GPS coordinates');
  await evaluate(`(()=>{const el=document.querySelector('#cockpit-wind-chart-horizon');el.value='24';el.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled'),'Expanded weather request did not complete');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-chart-horizon").value'),'24');
  assert.ok(await evaluate('document.querySelectorAll("#cockpit-wind-chart-svg rect[data-weather-kind=forecast]").length>16'),'Extended forecast should have real additional forecast points');
  assert.ok(await evaluate(`(()=>{const tick=[...document.querySelectorAll('#cockpit-wind-chart-svg [data-weather-hour]')].at(-1);return Number(tick.dataset.weatherHour)>Date.now()+12*3600000;})()`),'Expanded chart should extend beyond 12 hours');
  await evaluate(`(()=>{const el=document.querySelector('#cockpit-wind-chart-horizon');el.value='8';el.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  // Verify new crossings, acknowledgement, persistent latch, re-arm and matching timestamps.
  await evaluate(`(()=>{window.capturedWeatherNotifications=[];window.savedNotification=window.Notification;window.savedGetRegistration=navigator.serviceWorker.getRegistration;Object.defineProperty(window,'Notification',{configurable:true,value:{permission:'granted'}});navigator.serviceWorker.getRegistration=async()=>({showNotification:async(title,options)=>window.capturedWeatherNotifications.push({title,body:options.body,renotify:options.renotify})});})()`);

  await evaluate(`(()=>{window.alarmSpeed=9;window.alarmLookups=0;GraceDmi.observeCurrentWind=async()=>({speed:window.alarmSpeed,observedAt:new Date(Date.now()-1000).toISOString(),stationName:'Teststation',stationId:'A',distanceKm:5});const original=window.fetch;window.fetch=async(input,init)=>{const response=await original(input,init);if(!String(input).startsWith('https://api.open-meteo.com/v1/forecast?'))return response;window.alarmLookups++;const json=await response.json();json.hourly.wind_speed_10m=json.hourly.time.map(()=>window.alarmSpeed);return new Response(JSON.stringify(json));};document.querySelector('#cockpit-weather-now').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'New threshold crossings must open an alarm');
  // The dialog opens at its title rather than placing an oversized focus ring
  // on the manual marine disclosure below the actual warnings.
  assert.equal(await evaluate('document.activeElement.id'),'cockpit-wind-alarm-title','Alarm initial focus stays at the heading');
  const manualSelector='#cockpit-wind-alarm-manual > details.start-weather-manual';
  const manualLayout=async (language,display,width,height)=>evaluate(`(()=>{const d=document.querySelector('${manualSelector}'),s=d.firstElementChild,host=d.parentElement,missing=document.querySelector('#cockpit-wind-alarm-missing'),alarm=document.querySelector('#cockpit-wind-alarm-rows'),body=d.closest('.modal-body'),dr=d.getBoundingClientRect(),sr=s.getBoundingClientRect(),br=body.getBoundingClientRect(),styles=getComputedStyle(d),hostStyles=getComputedStyle(host);return {closed:!d.open,oneBox:!d.querySelector('details')&&!missing.contains(d)&&parseFloat(hostStyles.borderTopWidth)===0&&parseFloat(styles.borderTopWidth)===1,missing:missing.hidden===!missing.querySelector('tbody tr'),neutral:styles.backgroundColor!==getComputedStyle(alarm).backgroundColor,compact:dr.height<=sr.height+3&&sr.height>=43.5&&dr.right<=br.right+1&&dr.left>=br.left-1&&s.scrollWidth<=s.clientWidth+1,label:s.textContent==='${language==='en'?'Manual checks of the sailing area':'Manuel kontrol af farvandet'}',summaryFocus:document.activeElement!==s,links:d.querySelectorAll('a[href]').length>=4};})()`);
  let manualLayouts=0;
  for(const [width,height] of [[320,568],[390,844],[844,390],[768,1024],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,mobile:width<600,deviceScaleFactor:1});
   for(const display of ['normal','contrast','night'])for(const language of ['da','en']){
    await evaluate(`GracePreferences.apply({language:'${language}',display:'${display}'},{save:false})`);
    await eventually(()=>evaluate(`document.querySelector('${manualSelector} summary').textContent==='${language==='en'?'Manual checks of the sailing area':'Manuel kontrol af farvandet'}'`),'Manual marine summary translation');
    const result=await manualLayout(language,display,width,height);
    assert.ok(Object.values(result).every(Boolean),'Single manual disclosure '+width+'×'+height+' '+display+' '+language+': '+JSON.stringify(result));
    assert.ok(await evaluate(`(()=>{const d=document.querySelector('${manualSelector}'),s=d.firstElementChild;s.click();const content=d.querySelector('.start-weather-manual-content'),ok=d.open&&content.getBoundingClientRect().height>0&&content.scrollWidth<=content.clientWidth+1&&d.scrollWidth<=d.clientWidth+1&&[...d.querySelectorAll('a:not([hidden])')].every(a=>a.getBoundingClientRect().height>=43.5);s.click();return ok&&!d.open;})()`),'Manual links expand and fit '+width+'×'+height+' '+display+' '+language);
    manualLayouts++;
   }
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});document.querySelector('#cockpit-wind-alarm-title').focus()`);
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
  assert.ok(await evaluate(`(()=>{const s=document.querySelector('${manualSelector} summary'),style=getComputedStyle(s);return document.activeElement===s&&s.matches(':focus-visible')&&style.outlineWidth==='2px'&&style.outlineOffset==='-3px';})()`),'Keyboard focus on the disclosure remains visible and restrained');
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
  await eventually(()=>evaluate(`document.querySelector('${manualSelector}').open`),'Keyboard can expand the disclosure');
  await evaluate(`document.querySelector('${manualSelector} summary').click();document.querySelector('#cockpit-wind-alarm-title').focus()`);
  console.log('PASS '+manualLayouts+' compact marine-check layouts, initial title focus, keyboard expansion and separate missing-data panel');

  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/DMI-vejrudsigt · middelvind.*9,0 m\/s.*Aktuel GPS-position.*DMI-måling.*9,0 m\/s/);
  assert.ok(await evaluate(`(()=>{const row=document.querySelector('#cockpit-wind-alarm-rows tr[data-alarm-key=forecast]');return row&&!row.cells[0].textContent.includes('Aktuel GPS-position')&&row.cells[1].textContent.includes('Aktuel GPS-position')&&row.cells[1].textContent.match(/Aktuel GPS-position/g).length===1;})()`),'GPS location must occur once, at the end of the value column');
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#cockpit-wind-alarm-rows tr[data-alarm-key=forecast] th').textContent.includes('DMI forecast · mean wind')&&document.querySelector('#cockpit-wind-alarm-rows tr[data-alarm-key=forecast] td').textContent.includes('Current GPS position')`),'English GPS alarm label');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.alarmLookups>=2 && !document.querySelector("#cockpit-weather-now").disabled'),'Second high reading not checked');
  assert.ok(await evaluate('!document.querySelector("#cockpit-wind-alarm-dialog").open'),'An acknowledged continuous overshoot must not repeat');
  assert.equal(await evaluate('document.querySelector("#cockpit-alert-count").textContent'),'2');
  assert.equal(await evaluate('window.capturedWeatherNotifications.length'),1,'No repeated notification for unchanged conditions');

  await evaluate('window.alarmSpeed=4;document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.alarmLookups>=3 && !document.querySelector("#cockpit-weather-now").disabled'),'Below-limit reading not checked');
  assert.equal(await evaluate('document.querySelector("#cockpit-alert-count").textContent'),'0');
  assert.ok(await evaluate('Number(document.querySelector("#cockpit-clear-count").textContent)>=2'));
  assert.ok(await evaluate('window.capturedWeatherNotifications.some(n=>n.title.includes("forbedret")&&n.body.includes("Inden for grænsen"))'),'A recovered threshold must notify');

  await evaluate('window.alarmSpeed=9;document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.alarmLookups>=4 && !document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'New crossing after falling below limit must alarm again');
  assert.equal(await evaluate('window.capturedWeatherNotifications.length'),3,'High, recovered and new high each produce exactly one phone notification');
  assert.ok(await evaluate('window.capturedWeatherNotifications.every(n=>n.renotify===true)'), 'A changed condition should request a fresh notification alert even with the same tag');
  assert.equal(await evaluate(`document.querySelector('${manualSelector}').open`),false,'New alarm starts with manual checks collapsed');
  await evaluate(`document.querySelector('${manualSelector} summary').click();`);
  await evaluate('window.alarmSpeed=14;document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.alarmLookups>=5&&!document.querySelector("#cockpit-weather-now").disabled&&document.querySelector("#cockpit-wind-alarm-dialog").open'),'Open alarm updated after worsening');
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-alarm-rows tr[data-wind-status=exceeded]").length'),2);
  assert.equal(await evaluate(`document.querySelector('${manualSelector}').open`),true,'Manual checks remain expanded during an alarm refresh');
  assert.ok(await evaluate(`[...document.querySelectorAll('#cockpit-wind-alarm-rows tbody tr')].every(r=>r.cells[1].textContent.includes('14,0 m/s')&&!r.cells[1].textContent.includes('9,0 m/s'))`),'Open alarm must display fresh measurements, never stale values');
  assert.equal(await evaluate('window.capturedWeatherNotifications.length'),4,'One additional notification for significant worsening');
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-alarm-rows tr[data-new-alarm=true]").length'),2);
  await evaluate('document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.alarmLookups>=6&&!document.querySelector("#cockpit-weather-now").disabled'),'Repeated identical update checked');
  assert.equal(await evaluate('window.capturedWeatherNotifications.length'),4);
  console.log('PASS open active alarm refreshes numerically with worsening, without repeated notifications');
  console.log('PASS persistent counts and exactly one phone notification for new, recovered and rearmed thresholds');
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();window.Notification=window.savedNotification;navigator.serviceWorker.getRegistration=window.savedGetRegistration');
  // Forecast visibility, fog without numeric data, graph thresholds and forced alarm checks.
  await evaluate(`(()=>{window.alarmSpeed=4;window.visibilityValue=800;window.fogCode=0;window.visCalls=0;const original=window.fetch;window.fetch=async(input,init)=>{const response=await original(input,init);if(!String(input).startsWith('https://api.open-meteo.com/v1/forecast?'))return response;window.visCalls++;const json=await response.json();json.hourly_units.visibility='m';json.hourly.visibility=json.hourly.time.map(()=>window.visibilityValue);json.hourly.weather_code=json.hourly.time.map(()=>window.fogCode);return new Response(JSON.stringify(json));};document.querySelector('#cockpit-forecast-btn').click();document.querySelector('#cockpit-weather-now').click();})()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Low visibility alarm');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertMode'),'automatic');
  assert.equal(await evaluate('getComputedStyle(document.querySelector("#cockpit-wind-alarm-rows")).backgroundColor'),'rgb(255, 237, 171)');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-title").textContent'),/lav sigtbarhed/);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/800 m/);
  assert.ok(await evaluate('document.querySelector("#cockpit-forecast-table [data-visibility-warning]")!==null'));
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-chart-svg [data-alarm-limit]").length'),0,'Wind gust has no defined alarm threshold');
  const configuredGustLines=await evaluate(`(()=>{const key='Grace.Companion.LogSettings.v1',saved=localStorage.getItem(key),settings=JSON.parse(saved)||{},sel=document.querySelector('#cockpit-wind-chart-metric');localStorage.setItem(key,JSON.stringify({...settings,gustAlertForecast:12,gustAlertMeasured:15}));sel.value='gust';sel.dispatchEvent(new Event('change',{bubbles:true}));const actual=[...document.querySelectorAll('#cockpit-wind-chart-svg [data-alarm-limit]')].map(e=>Number(e.dataset.alarmLimit)).sort((a,b)=>a-b),keyIcons=[...document.querySelectorAll('#cockpit-series-key [data-series-key^=limit-] [data-weather-icon]')].map(e=>e.dataset.weatherIcon);if(saved===null)localStorage.removeItem(key);else localStorage.setItem(key,saved);sel.dispatchEvent(new Event('change',{bubbles:true}));return {actual,keyIcons};})()`);
  assert.deepEqual(configuredGustLines,{actual:[12,15],keyIcons:['gust','gust']},'P40 configured distinct gust lines and matching legend');

  await evaluate(`(()=>{const sel=document.querySelector('#cockpit-wind-chart-metric');sel.value='wind';sel.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-chart-svg [data-alarm-limit]").length'),2);
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`(()=>{const q=s=>document.querySelector(s),key='Grace.Companion.LogSettings.v1',sel=q('#cockpit-wind-chart-metric');q('#cockpit-wind-alarm-dismiss').click();window.auditGustSettings=localStorage.getItem(key);localStorage.setItem(key,JSON.stringify({...JSON.parse(window.auditGustSettings),gustAlertForecast:12,gustAlertMeasured:15}));sel.value='gust';sel.dispatchEvent(new Event('change',{bubbles:true}));})()`);
   await visualViewport('p40-configured-gust-lines-desktop','#cockpit-wind-chart');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,mobile:true,deviceScaleFactor:1});
   await visualViewport('p40-configured-gust-lines-mobile','#cockpit-wind-chart');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,mobile:false,deviceScaleFactor:1});
   await evaluate(`(()=>{const key='Grace.Companion.LogSettings.v1';if(window.auditGustSettings===null)localStorage.removeItem(key);else localStorage.setItem(key,window.auditGustSettings);delete window.auditGustSettings;})()`);
  }
  await evaluate(`(()=>{const dialog=document.querySelector('#cockpit-wind-alarm-dialog');if(dialog.open)document.querySelector('#cockpit-wind-alarm-dismiss').click();const sel=document.querySelector('#cockpit-wind-chart-metric');sel.value='visibility';sel.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-chart-svg [data-alarm-limit]").getAttribute("data-alarm-limit")'),'2000');
  await evaluate('document.querySelector("#cockpit-alarm-test").click()');
  await eventually(()=>evaluate('window.visCalls>=2 && !document.querySelector("#cockpit-alarm-test").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Forced test must show even during continuous low visibility');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertMode'),'manual');
  assert.equal(await evaluate('getComputedStyle(document.querySelector("#cockpit-wind-alarm-rows")).backgroundColor'),'rgb(255, 237, 171)');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertStatus'),'exceeded');
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-alarm-rows tbody tr").length'),1,'Only the active visibility alarm should be shown');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/800 m/);
  assert.doesNotMatch(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/Ingen torden|middelvind/);
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();window.visibilityValue=5000;document.querySelector("#cockpit-alarm-test").click()');
  await eventually(()=>evaluate('window.visCalls>=3 && !document.querySelector("#cockpit-alarm-test").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Forced clear test');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertStatus'),'unknown','Unconfigured gust limits remain explicitly unknown');
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();window.visibilityValue=null;document.querySelector("#cockpit-alarm-test").click()');
  await eventually(()=>evaluate('window.visCalls>=4 && !document.querySelector("#cockpit-alarm-test").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Missing data test');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertStatus'),'unknown');
  assert.ok(await evaluate(`(()=>{const m=document.querySelector('#cockpit-wind-alarm-missing'),d=document.querySelector('${manualSelector}');return !!d&&!d.open&&!m.contains(d)&&m.hidden===!m.querySelector('tbody tr');})()`),'Unknown data stays separate from the closed manual checks');
  assert.ok(await evaluate(`(()=>{const rows=[...document.querySelectorAll('#cockpit-wind-alarm-rows tbody tr,#cockpit-wind-alarm-missing tbody tr')];return rows.length>0&&rows.every((r,i)=>r.classList.contains('alarm-group-start')===(i>0&&r.parentNode===rows[i-1].parentNode&&r.dataset.weatherGroup!==rows[i-1].dataset.weatherGroup))})()`),'Missing weather table uses the same category separator rule');
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();window.fogCode=45;document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.visCalls>=5 && !document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Fog code must alarm without visibility data');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-title").textContent'),/tåge/);
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();window.fogCode=95;window.visibilityValue=5000;document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('window.visCalls>=6 && !document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Thunderstorm forecast must alarm');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-title").textContent'),/torden/);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/Torden varslet/);
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-title").textContent'),/thunderstorm/i);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/Thunderstorms forecast/);
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});document.querySelector('#cockpit-wind-alarm-dismiss').click();window.fogCode=0;window.pressureDrop=6.1;document.querySelector('#cockpit-weather-now').click()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Measured pressure drop must trigger an alarm');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/Meget hurtigt trykfald: 6,1 hPa/);
  assert.match(await evaluate('document.querySelector("#cockpit-forecast-table").textContent'),/Lufttryk \(hPa\)/);
  assert.match(await evaluate('document.querySelector("#cockpit-weather-auto-status").textContent'),/Opdateret: vejrudsigt, DMI-måling · 10-min middelvind/);
  await evaluate(`document.querySelector('#cockpit-wind-alarm-dismiss').click();window.pressureDrop=0;window.fogCode=95;document.querySelector('#cockpit-weather-now').click()`);
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Restore thunderstorm fixture');
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);

  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/Torden varslet/);

  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();window.fogCode=0;window.alarmSpeed=9;document.querySelector("#cockpit-alarm-test").click()');
  await eventually(()=>evaluate('window.visCalls>=7 && !document.querySelector("#cockpit-alarm-test").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Manual wind-only alarm');
  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertStatus'),'exceeded');
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-alarm-rows tbody tr").length'),2,'Only the two exceeded wind readings should appear (departure forecast remains below threshold)');
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-alarm-rows tbody tr.alarm-group-start").length'),0,'Do not split two wind rows in the warning panel');
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/Maks\. næste 8 timer/);
  assert.doesNotMatch(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent'),/sigtbarhed|torden|5\.000 m/);
  await evaluate('document.querySelector("#cockpit-wind-alarm-dismiss").click();document.querySelector("#cockpit-alarm-clear").click()');
  await eventually(()=>evaluate('window.visCalls>=8 && !document.querySelector("#cockpit-alarm-clear").disabled && document.querySelector("#cockpit-wind-alarm-dialog").open'),'Green status check');
  assert.ok(await evaluate(`(()=>{const table=document.querySelector('#cockpit-wind-alarm-rows table'),rows=[...table.querySelectorAll('tbody tr')];return rows.length>1&&rows.every((r,i)=>r.classList.contains('alarm-group-start')===(i>0&&r.dataset.weatherGroup!==rows[i-1].dataset.weatherGroup))})()`),'Green weather panel divides distinct weather categories only');

  assert.equal(await evaluate('document.querySelector("#cockpit-wind-alarm-rows").dataset.alertStatus'),'clear');
  const green=await evaluate('document.querySelector("#cockpit-wind-alarm-rows").textContent');
  assert.match(green,/5\.000 m/);assert.match(green,/Ingen torden/);assert.doesNotMatch(green,/9,0 m\/s/);
  assert.match(await evaluate('document.querySelector("#cockpit-wind-alarm-summary").textContent'),/2 aktive alarmer/);

  await evaluate(`(()=>{document.querySelector('#cockpit-wind-alarm-dismiss').click();document.querySelector('#cockpit-forecast-close').click();const sel=document.querySelector('#cockpit-wind-chart-metric');sel.value='wind';sel.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  console.log('PASS visibility thresholds, fog codes, forced green/yellow/unknown alarms, and threshold chart lines');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#cockpit-log').click();if(q('#sidebar-toggle').getAttribute('aria-expanded')==='true')q('#sidebar-toggle').click();window.scrollTo(0,800);})()`);
  await eventually(()=>evaluate(`(()=>{const b=document.querySelector('#mobile-sailing-nav'),r=b.getBoundingClientRect();return !b.hidden&&r.width>0&&r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth+1;})()`),'Active voyage shortcut must remain in the visible collapsed mobile header');
  await evaluate('document.querySelector("#mobile-sailing-nav").click()');
  assert.ok(await evaluate('!document.querySelector("#view-sailing").hidden&&document.querySelector("#mobile-sailing-nav").getAttribute("aria-current")==="page"'));
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  assert.ok(await evaluate('!document.querySelector("#cockpit-analysis")'),'Do not show post-voyage weather analysis as a cockpit action');
  console.log('PASS forecast disclosure toggles, visible mobile active voyage shortcut and removal of post-voyage analysis button');
  console.log('PASS shared configurable labels and palette; collapsed annual panels; cockpit forecast and timestamped DMI observations with separate gust display; simultaneous updates and wind alarm crossings');


  // Separate origin: a real persisted active voyage, three hours of missing
  // observations, and a restoration after the app has been reopened.
  await new Promise(resolve=>sleepServer.listen(0,'127.0.0.1',resolve));
  const sleepSeed=await evaluate(`(async()=>{const old=JSON.parse((await GracePrimary.create(indexedDB).read()).raw),end=Math.floor(Date.now()/600000)*600000,start=end-18*600000,active=old.entries.find(e=>e.quickActive),first={stationId:'A',stationName:'Teststation',distanceKm:5,value:4.5,observedAt:new Date(start).toISOString(),fetchedAt:new Date(start+1000).toISOString()};return {raw:JSON.stringify({...old,entries:[{...active,depart:GraceLog.danishLocalTime(start),departureWeather:null,underwayDmiWind:[first],underwayDmiGust:[]}]}),id:active.id,end,first};})()`);
  // Test simultaneous station observations through a persisted voyage, not private app functions.
  const stationBackup=JSON.parse(sleepSeed.raw),stationTrip=stationBackup.entries[0],a={...sleepSeed.first,value:4.8,stationName:'Station A'},b={...a,stationId:'B',stationName:'Station B',value:5.8};
  stationTrip.departureWeather={...a,speed:a.value,source:'DMI Open Data',from:stationTrip.from,depart:stationTrip.depart};
  stationTrip.underwayDmiWind=[b,b];stationTrip.manualMeasurements=[];
  await new Promise(resolve=>stationServer.listen(0,'127.0.0.1',resolve));
  const stationInit=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?stations=1"){localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(JSON.stringify(stationBackup))+');Object.defineProperty(navigator,"onLine",{configurable:true,value:false});}'});
  await call('Page.navigate',{url:'http://127.0.0.1:'+stationServer.address().port+'/?stations=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !document.querySelector("#app-shell").inert && !document.querySelector("#view-sailing").hidden && document.querySelectorAll("#cockpit-wind-chart-svg circle[data-station-id]").length===2'),'Simultaneous station fixture did not initialize');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:stationInit.identifier});
  const simultaneous=await evaluate(`(()=>{const nodes=[...document.querySelectorAll('#cockpit-wind-chart-svg circle[data-station-id]')];nodes[0].dispatchEvent(new MouseEvent('click',{bubbles:true}));return {distinct:nodes.map(n=>[n.dataset.stationId,n.dataset.weatherOrigin,n.getAttribute('cx')]),open:document.querySelector('#cockpit-chart-sources-details').open,rows:[...document.querySelectorAll('#cockpit-wind-chart-sources .series-detail-row')].map(r=>r.textContent)};})()`);
  assert.equal(simultaneous.distinct.length,2);assert.deepEqual(simultaneous.distinct.map(r=>r.slice(0,2)),[['A','departure'],['B','underway']]);assert.equal(simultaneous.distinct[0][2],simultaneous.distinct[1][2]);assert.ok(simultaneous.open);assert.ok(simultaneous.rows.some(r=>/4,8 m\/s.*Station A/.test(r)));assert.ok(simultaneous.rows.some(r=>/5,8 m\/s.*Station B/.test(r)));
  await evaluate('document.querySelector("#cockpit-series-close").click()');
  console.log('PASS cockpit distinguishes simultaneous different stations from true duplicates without deleting observations');
  const seed=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?sleep=1"){localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(sleepSeed.raw)+');Object.defineProperty(navigator,"onLine",{configurable:true,value:false});}'});
  await call('Page.navigate',{url:'http://127.0.0.1:'+sleepServer.address().port+'/?sleep=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !document.querySelector("#app-shell").inert && !document.querySelector("#view-sailing").hidden'),'Sleep fixture did not initialize');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:seed.identifier});
  await evaluate(`(()=>{const first=${JSON.stringify(sleepSeed.first)},end=${sleepSeed.end};Object.defineProperty(navigator,'onLine',{configurable:true,value:true});window.recoveryCalls=0;
   Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){ok({timestamp:Date.now(),coords:{latitude:55.72,longitude:11.76}});}}});
   GraceDmi.observePressureTendency=async()=>null;
   GraceDmi.observeCurrentWind=async()=>({...first,speed:4.5,observedAt:new Date(end).toISOString()});
   GraceDmi.observeWindSeries=async(group,parameter)=>{window.recoveryCalls++;return group.slots.map(at=>({...group.station,value:4.5,observedAt:new Date(at).toISOString(),fetchedAt:new Date().toISOString()}));};
   document.querySelector('#cockpit-weather-now').click();})()`);
  const readSleep='(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries.find(e=>e.id==='+JSON.stringify(sleepSeed.id)+').underwayDmiWind.length)()';
  await eventually(async()=>await evaluate('!document.querySelector("#cockpit-weather-now").disabled')&&await evaluate(readSleep)===19,'Three-hour recovery not persisted to active voyage');
  assert.equal(await evaluate('document.querySelectorAll("#cockpit-wind-chart-svg circle[data-weather-kind=measurement]").length'),19);
  assert.ok(await evaluate('window.recoveryCalls>=1'));
  await evaluate('document.querySelector("#cockpit-weather-now").click()');
  await eventually(()=>evaluate('!document.querySelector("#cockpit-weather-now").disabled'),'Repeated recovery must finish');
  assert.equal(await evaluate(readSleep),19,'No duplicate measurements after repeating same retrieval');
  console.log('PASS real active-voyage refresh recovers and stores every missing ten-minute observation and redraws the graph without duplicating points');
  await call('Page.navigate',{url:origin+'/?browser-audit-return=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?browser-audit-return=1" && !document.querySelector("#app-shell").inert'),'Return to isolated empty test profile failed');
  // Forecast requests with simulated HTTP failure and valid model data, via the real start form.
  if(version!=='3.9.1'){
    await evaluate(`(()=>{window.originalTestFetch=window.fetch;window.graceTestForecast='rate';window.fetch=async (input,init)=>{if(String(input).startsWith('https://api.open-meteo.com/v1/forecast?')){
      if(window.graceTestForecast==='rate')return new Response('{}',{status:429});
      if(window.graceTestForecast==='network')throw new TypeError('Network unavailable');
      if(window.graceTestForecast==='empty')return new Response(JSON.stringify({hourly:{time:[]}}));
      const first=Math.floor(Date.now()/3600000)*3600+3600,time=Array.from({length:8},(_,i)=>first+3600*i);
      return new Response(JSON.stringify({latitude:55.72,longitude:11.76,hourly_units:{wind_speed_10m:'m/s',wind_gusts_10m:'m/s',wind_direction_10m:'°',temperature_2m:'°C',precipitation:'mm',weather_code:'wmo code',pressure_msl:'hPa'},hourly:{time,wind_speed_10m:time.map(()=>6),wind_gusts_10m:time.map(()=>8),wind_direction_10m:time.map(()=>180),temperature_2m:time.map(()=>7),precipitation:time.map(()=>0),weather_code:time.map(()=>1),pressure_msl:time.map(()=>1015)}}));
    }return window.originalTestFetch(input,init);};document.querySelector('#quick-trip-btn').click();})()`);
    await eventually(()=>evaluate('document.querySelector("#forecast-status").textContent.includes("HTTP 429") && !document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true"'),'Rate limit error was not visible');
    await evaluate('window.graceTestForecast="network";document.querySelector("#forecast-refresh").click()');
    await eventually(()=>evaluate('document.querySelector("#forecast-status").textContent.includes("oprette forbindelse") && !document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true"'),'Network error was not distinguished');
    await evaluate('window.graceTestForecast="empty";document.querySelector("#forecast-refresh").click()');
    await eventually(()=>evaluate('document.querySelector("#forecast-status").textContent.includes("brugbare vinddata") && !document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true"'),'Empty model data was not distinguished');
    await evaluate('window.graceTestForecast="valid";document.querySelector("#forecast-refresh").click()');
    await eventually(()=>evaluate('!document.querySelector("#forecast-scroll").hidden && document.querySelector("#forecast-source").textContent.includes("Hentet") && !document.querySelector("#forecast-refresh").disabled && document.querySelector("#forecast-refresh").getAttribute("aria-busy")!=="true"'),'Valid retry did not display forecast');
    assert.match(await evaluate('document.querySelector("#start-wind-alert [data-alarm-key=forecast]").textContent'),/6,0 m\/s|6 m\/s/);
    await evaluate('window.fetch=window.originalTestFetch;document.querySelector("#cancel-form").click()');
    await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open'),'Forecast test did not cancel');
    console.log('PASS live forecast rate limit, connection error, missing model data and successful retry; no voyage saved');
  }
  // All assets must be in the actual worker cache, before disabling network.
  await eventually(()=>evaluate('!!navigator.serviceWorker.controller'),'Service worker did not claim app',30000);
  const expected=fs.readFileSync(path.join(root,'sw.js'),'utf8').match(/const assets = (\[[^\n]+\])/)[1];
  const count=eval(expected).length;
  const cached=await evaluate('(async()=>{const keys=await caches.keys();const c=await caches.open(keys.find(k=>k.startsWith("grace-logbog:")));return (await c.keys()).length})()');
  assert.equal(cached,count,'Incomplete offline cache');
  await call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  await call('Page.navigate',{url:origin+'/?offline-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?offline-smoke=1" && typeof GraceLog!=="undefined" && document.querySelector("#view-log .section-photo")?.naturalWidth>0 && !document.querySelector("#app-shell").inert'),'Offline query navigation did not reload',20000);
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  // Exercise actual form workflows on the isolated, offline test profile.
  const key='Grace.Companion.Logbog.v1',read=()=>evaluate('JSON.parse(localStorage.getItem('+JSON.stringify(key)+')||"null")');
  const click=id=>evaluate('document.getElementById('+JSON.stringify(id)+').click()');
  const checkCockpitPopup=async id=>{
   for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
    const result=await evaluate(`(()=>{const d=document.getElementById('${id}'),r=d.getBoundingClientRect(),body=d.querySelector('.modal-body'),head=d.querySelector('.modal-head'),foot=d.querySelector('.modal-foot'),hr=head.getBoundingClientRect(),br=body.getBoundingClientRect(),fr=foot.getBoundingClientRect(),controls=[...d.querySelectorAll('.modal-head .button,.modal-foot .button')].filter(e=>e.getClientRects().length).map(e=>{const b=e.getBoundingClientRect();return b.height>=43&&b.width>=43;});const root=document.documentElement,old=root.getAttribute('data-display'),colors=[];try{for(const mode of ['normal','contrast','night']){root.dataset.display=mode;colors.push(getComputedStyle(head).backgroundColor===getComputedStyle(foot).backgroundColor);} }finally{if(old===null)root.removeAttribute('data-display');else root.setAttribute('data-display',old);}return {bounds:r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1,rows:hr.bottom<=br.top+1&&br.bottom<=fr.top+1,controls:controls.every(Boolean),themes:colors.every(Boolean),body:br.width>0};})()`);
    assert.ok(Object.values(result).every(Boolean),id+' layout at '+width+'x'+height+': '+JSON.stringify(result));
   }
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  };

  // No changes from one-click cancellation.
  await click('quick-trip-btn');assert.equal(await evaluate('document.querySelector("#trip-dialog").open'),true);
  assert.notEqual(await evaluate('document.activeElement.id'),'from','Start must not focus departure port');
  await click('cancel-form');assert.equal(await evaluate('document.querySelector("#trip-dialog").open'),false);
  assert.equal((await read())?.entries?.length||0,0,'Cancel must not create a trip');
  // A standalone refuel is a real ledger record, not a synthetic trip.
  await click('refuel-add');
  await checkCockpitPopup('refuel-dialog');
  await evaluate(`(()=>{const v={at:'2025-01-15T12:00',litres:'10',meter:'100',capacity:'100',place:'Holbæk Marina'};
    for(const [k,value] of Object.entries(v))document.getElementById('refuel-'+k).value=value;
    document.getElementById('refuel-full').checked=true;
    document.getElementById('refuel-form').requestSubmit();
  })()`);
  await eventually(async()=>{return (await read())?.refuels?.length===1;},'Refuel save failed: '+await evaluate('document.querySelector("#refuel-error").textContent'));
  await eventually(()=>evaluate('!document.querySelector("#refuel-dialog").open && !document.querySelector("#app-shell").inert'),'Refuel commit did not finish');
  assert.equal((await read()).entries.length,0);
  assert.ok(await evaluate(`(()=>{const card=[...document.querySelectorAll('#log-stats .stat')].find(n=>n.querySelector('.label').textContent==='Diesel tanket');return card&&card.querySelector('.value').textContent.includes('10,0')&&card.querySelector('.description').textContent.includes('1 optankning');})()`),'Standalone refuelling counted once in logbook statistics');
  // Start and complete a voyage using the standard cockpit workflow.
  const dialogs=[];
  socket.addEventListener('message',evt=>{
   const m=JSON.parse(evt.data);
   if(m.method==='Page.javascriptDialogOpening'){
    const message=m.params.message;dialogs.push(message);
    const approved=/Motortiden er 0 timer|Som ved start|Kontrollér turens data|Gendan logbogen fra den gyldige lokale kopi|Du har ændringer, der ikke er gemt/.test(message);
    void call('Page.handleJavaScriptDialog',{accept:approved}).catch(error=>exceptions.push(error.message));
   }
  });
  // Local draft is explicitly restored after a real offline reload; no new
  // voyage is saved until the user commits the form.
  await click('quick-trip-btn');
  await evaluate(`(()=>{const e=document.getElementById('from');e.value='Roskilde Marina';e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate('!!JSON.parse(localStorage.getItem("Grace.Companion.Work.v1.drafts")||"[]").find(r=>r.key==="start:new")'),'Draft not captured');
  await call('Page.navigate',{url:origin+'/?draft-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?draft-smoke=1" && !document.querySelector("#view-log").hidden && !document.querySelector("#app-shell").inert'),'Draft reload failed');
  await click('quick-trip-btn');
  await eventually(()=>evaluate('!document.querySelector("#trip-draft-box").hidden && !document.querySelector("#trip-draft-restore").disabled'),'Draft restore not offered');
  await click('trip-draft-restore');
  assert.equal(await evaluate('document.querySelector("#from").value'),'Roskilde Marina');
  assert.equal((await read()).entries.length,0);
  await click('cancel-form');
  await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open'),'Draft cancel did not close');
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("Grace.Companion.Work.v1.drafts")||"[]").length'),0);
  console.log('PASS local draft recovery across an actual offline reload, cancellation and no implicit data write');
  await click('quick-trip-btn');
  await click('trip-save');
  await eventually(async()=>{const data=await read();return data?.entries?.length===1&&data.entries[0].quickActive;},'Start voyage was not saved: '+await evaluate('document.querySelector("#form-error").textContent'),5000);
  await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open && !document.querySelector("#app-shell").inert && !document.querySelector("#view-sailing").hidden'),'Start commit did not finish');
  assert.ok(await evaluate('!!document.querySelector("#cockpit-wind-chart-svg") && document.querySelector("#cockpit-series-key").textContent.includes("Ingen gemte vinddata")'));
  assert.ok(await evaluate('document.querySelector("#cockpit-distance-help").hidden && !document.querySelector("#cockpit-observations").children.length && getComputedStyle(document.querySelector(".cockpit-wind-panel")).display==="none"'));
  for(const width of [320,375,390]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:true});
   const emergency=await evaluate('(()=>{const b=document.querySelector("#cockpit-safety"),r=b.getBoundingClientRect();return {width:r.width,scroll:b.scrollWidth,client:b.clientWidth,right:r.right,viewport:document.documentElement.clientWidth}})()');
   assert.equal(emergency.width,0);assert.ok(await evaluate('document.querySelector("[data-mobile-view=safety]").getBoundingClientRect().width>=44 && !document.querySelector("[data-mobile-view=safety]").hasAttribute("aria-current") && getComputedStyle(document.querySelector("#mobile-sailing-nav")).backgroundColor==="rgb(227, 240, 243)"'));assert.ok(emergency.scroll<=emergency.client+1 && emergency.right<=emergency.viewport+1,'Emergency button clips at '+width+': '+JSON.stringify(emergency));
  }
  await evaluate('document.querySelector("[data-mobile-view=safety]").click()');
  await eventually(()=>evaluate('!document.querySelector("#view-safety").hidden&&!document.querySelector("[data-mobile-view=safety]").hasAttribute("aria-current")'),'MAYDAY is a fixed shortcut, not a selected tab');
  for(const id of ['safety-mayday','safety-panpan','safety-assist']){
   await evaluate(`document.querySelector('a[href="#'+${JSON.stringify(id)}+'"]').click()`);
   await eventually(()=>evaluate(`(()=>{const target=document.getElementById(${JSON.stringify(id)}),r=target.getBoundingClientRect(),aside=document.querySelector('.shell>aside').getBoundingClientRect();return r.top>=Math.max(0,aside.bottom)-2&&r.top<innerHeight-60;})()`),'Safety section heading should not scroll behind the phone navigation: '+id);
  }
  await evaluate('document.querySelector("#mobile-sailing-nav").click()');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  assert.ok(await evaluate('(()=>{const a=document.querySelector("#cockpit-safety").getBoundingClientRect(),b=document.querySelector("#cockpit-note-add").getBoundingClientRect();return Math.abs(a.top-b.top)<2&&a.left>b.left})()'),'Desktop safety action should be beside Notes');
  for(const [width,height,mobile] of [[320,740,true],[390,844,true],[844,390,true],[768,1024,true],[1024,768,true],[1440,900,false],[1920,1080,false]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
   const box=await evaluate(`(()=>{const q=s=>document.querySelector(s),bar=q('.cockpit-quick-actions'),r=bar.getBoundingClientRect(),buttons=[q('#cockpit-wind-add'),q('#cockpit-point-add')].map(e=>{const b=e.getBoundingClientRect();return {width:b.width,height:b.height,right:b.right,left:b.left};});return {fixed:getComputedStyle(bar).position==='fixed',bottom:r.bottom,view:innerHeight,buttons,weatherFirst:!!(q('#cockpit-wind-chart').compareDocumentPosition(q('.cockpit-actions'))&Node.DOCUMENT_POSITION_FOLLOWING)};})()`);
   assert.ok(box.weatherFirst&&box.buttons.every(b=>b.height>=44&&b.width>=44&&b.left>=-1&&b.right<=width+1),'Cockpit geometry '+width+': '+JSON.stringify(box));
   if(width<=760)assert.ok(box.fixed&&Math.abs(box.bottom-box.view)<2,'Cockpit quick actions must remain reachable on a phone');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});

  await call('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate(`document.documentElement.style.fontSize='30px'`);
  await eventually(()=>evaluate(`(()=>{const viewport=document.documentElement.clientWidth;return document.documentElement.scrollWidth<=viewport+2&&['#cockpit-wind-add','#cockpit-point-add','#cockpit-note-add','#cockpit-alarm-test'].every(sel=>{const el=document.querySelector(sel),r=el.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.left>=0&&r.right<=viewport+1&&el.scrollWidth<=el.clientWidth+2;});})()`),'Active voyage primary controls fit at 200% text size');
  await evaluate(`document.documentElement.style.removeProperty('font-size')`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  console.log('PASS active voyage controls at 200 percent text');
  await click('cockpit-note-add');await checkCockpitPopup('cockpit-entry-dialog');
  await evaluate(`(()=>{const n=document.querySelector('#cockpit-entry-note');n.value='Syntetisk note under sejlads';n.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#cockpit-entry-form').requestSubmit();})()`);
  await eventually(()=>evaluate(`!document.querySelector('#cockpit-entry-dialog').open&&document.querySelector('#cockpit-saved-notes').textContent.includes('Syntetisk note under sejlads')&&document.querySelector('#cockpit-saved-notes').textContent.includes('Senest gemt:')`),'Saved cockpit note immediately visible with actual save time');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await visualViewport('p51-saved-underway-notes-desktop','#cockpit-notes-panel');
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await visualViewport('p51-saved-underway-notes-mobile','#cockpit-notes-panel');
   await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  }
  await click('cockpit-note-add');await eventually(()=>evaluate(`document.querySelector('#cockpit-entry-note').value==='Syntetisk note under sejlads'`),'Saved note available for editing');
  await click('cockpit-entry-cancel');
  console.log('PASS saved cockpit note appears under underway records and remains editable');
  await evaluate(`(()=>{window.previousOwnWindGeo=navigator.geolocation;const p=GracePorts.resolve('Holbæk Marina');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){ok({timestamp:Date.now(),coords:{latitude:p.lat,longitude:p.lon,accuracy:9}})}}});})()`);
  await click('cockpit-wind-add');
  await checkCockpitPopup('quick-wind-dialog');
  assert.ok(await evaluate(`(()=>{const f=document.querySelector('#quick-wind-time-field'),q=s=>f.querySelector(s),date=q('input[type=date]'),[hour,minute]=f.querySelectorAll('select'),[now,clear,copy]=f.querySelectorAll('.trip-time-buttons button'),combined=()=>date.value+'T'+hour.value+':'+minute.value;const initial=combined();clear.click();const cleared=!date.value&&!hour.value&&!minute.value;now.click();return /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}$/.test(initial)&&cleared&&date.value&&hour.value&&minute.value&&copy.disabled})()`),'Quick observation uses the same date, 24-hour time, Now and Clear controls');
  await eventually(()=>evaluate('document.querySelector("#quick-wind-place").value==="Holbæk Marina"'),'Nearby place automatically fills');
  assert.ok(await evaluate('!document.querySelector("#quick-wind-recent-place").open'),'Nearby place automatically folds recent places');
  await evaluate(`(()=>{const field=document.querySelector('#quick-wind-place');field.value='Teststed manuelt';field.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#quick-wind-use-gps').click();})()`);
  assert.equal(await evaluate('document.querySelector("#quick-wind-place").value'),'Teststed manuelt','Explicit GPS lookup must not overwrite manual place');
  await evaluate(`(()=>{const field=document.querySelector('#quick-wind-place');field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#quick-wind-clear-gps').click();Object.defineProperty(navigator,'geolocation',{configurable:true,value:window.previousOwnWindGeo});delete window.previousOwnWindGeo;})()`);
  for(const [width,height,language,display] of [[320,568,'da','normal'],[375,667,'en','normal'],[390,844,'da','night'],[430,932,'en','normal'],[844,390,'da','normal'],[768,1024,'en','normal'],[1194,834,'da','normal'],[1440,900,'da','normal']]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   await evaluate(`GracePreferences.apply({language:'${language}',display:'${display}'},{save:false})`);await delay(50);
   assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),field=q('#quick-wind-time-field .waypoint-at-field'),wrap=field.getBoundingClientRect(),value=q('#quick-wind-speed').getBoundingClientRect(),unit=q('#quick-wind-unit').getBoundingClientRect();return Math.abs(value.top-unit.top)<2&&unit.width>=43&&[...field.querySelectorAll('button,input,select')].every(b=>{const x=b.getBoundingClientRect();return x.left>=wrap.left-1&&x.right<=wrap.right+1&&x.width>=44&&x.height>=44;});})()`),'Compact own wind date/unit at '+width+'x'+height+' '+language);
   assert.equal(await evaluate(`document.querySelector('#quick-wind-time-field .trip-time-buttons button:last-child').textContent`),language==='en'?'Copy previous':'Kopiér forrige');
   if(width===390||width===430)await visualViewport('72-quick-'+language+'-'+width,'#quick-wind-time-field');
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});

  const compass=await evaluate(`(()=>{const q=s=>document.querySelector(s),fold=q('#quick-wind-dialog .compact-wind-compass'),select=q('#quick-wind-direction');const beganClosed=!fold.open;fold.querySelector('summary').click();const buttons=[...fold.querySelectorAll('.compass-choice')];const large=buttons.length===8&&buttons.every(b=>b.getBoundingClientRect().width>=44&&b.getBoundingClientRect().height>=44);const fits=fold.getBoundingClientRect().right<=innerWidth+1;buttons.find(b=>b.dataset.directionValue==='NØ').click();const selected=select.value==='NØ'&&!fold.open&&fold.querySelector('summary').textContent.includes('NØ');fold.querySelector('summary').click();fold.querySelector('[data-direction-value=""]').click();return {beganClosed,large,fits,selected,cleared:select.value===''&&!fold.open}})()`);
  assert.ok(Object.values(compass).every(Boolean),'Compact direction rose opens on demand, fits a phone, retains 44px targets, saves and clears exact value');

  await evaluate(`(()=>{const wind=document.querySelector('#quick-wind-speed'),gust=document.querySelector('#quick-wind-gust');wind.value='6';gust.value='5';document.querySelector('#quick-wind-unit').value='ms';gust.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  assert.equal(await evaluate('document.querySelector("#quick-gust-validation").hidden'),false);
  await evaluate('document.querySelector("#quick-wind-form").requestSubmit()');
  assert.equal(await evaluate('document.querySelector("#quick-wind-dialog").open'),true);
  assert.match(await evaluate('document.querySelector("#quick-wind-error").textContent'),/Vindstødet må ikke/);
  assert.equal((await read()).entries[0].manualMeasurements?.length||0,0);
  await evaluate(`(()=>{const unit=document.querySelector('#quick-wind-unit');unit.value='kn';unit.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  assert.equal(await evaluate('document.querySelector("#quick-gust-validation").hidden'),true,'6 knots is less than a 5 m/s gust');
  await click('quick-wind-cancel');
  assert.equal(await evaluate('document.querySelector("#quick-wind-dialog").open'),false);
  assert.ok(await evaluate('document.querySelector("#cockpit-points .route-step").textContent.includes("°")'),'Departure should show coordinates');
  console.log('PASS gust validation and conversion, departure coordinates, current release metadata and blank sidebar expansion');
  // A registered waypoint produces a real recent-place candidate. It must remain
  // in the completion editor, without the redundant legacy via shortcuts.
  await click('cockpit-point-add');
  await checkCockpitPopup('cockpit-entry-dialog');
  assert.equal(await evaluate('document.activeElement.id'),'cockpit-entry-title');
  await evaluate(`(()=>{const e=document.querySelector('#cockpit-entry-place');e.value='Holbæk Havn';e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#cockpit-entry-form').requestSubmit();})()`);
  await eventually(async()=>{const data=await read();return data?.entries?.[0]?.routePoints?.length===1;},'Underway waypoint did not save');
  await eventually(()=>evaluate('!document.querySelector("#cockpit-entry-dialog").open'),'Underway waypoint editor did not close');
  await click('cockpit-finish');
  await checkCockpitPopup('trip-dialog');
  assert.equal(await evaluate('document.activeElement.id'),'form-title','Completion editor should focus the heading, not arrival port');
  assert.ok(await evaluate('document.querySelector("#dmi-arr-mode").value'),'Completion editor keeps the suggested destination');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),planned=q('#trip-planned-destination'),selected=q('#dmi-arr-mode').value,lat=q('#dmi-arr-lat').value,lon=q('#dmi-arr-lon').value,hidden=!planned.getClientRects().length;q('#quick-trip-expand').click();const expanded=planned.getClientRects().length>0;q('#quick-trip-expand').click();return hidden&&expanded&&!planned.getClientRects().length&&q('#dmi-arr-mode').value===selected&&q('#dmi-arr-lat').value===lat&&q('#dmi-arr-lon').value===lon;})()`),'Planned destination is secondary at finish and expanding preserves the arrival choice and coordinates');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await visualViewport('p52-finish-arrival-choice-mobile','#trip-arrival-place');await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});}
  const finishWaypoint=await evaluate(`(()=>{const q=s=>document.querySelector(s),recent=q('#recent-via-wrap'),rows=q('#waypoint-rows');return {legacyHidden:recent.hidden&&!recent.open&&!recent.querySelector('.recent-list').children.length&&recent.getClientRects().length===0,rows:rows.children.length,name:rows.querySelector('.waypoint-row input[type=text]')?.value,addVisible:q('#waypoint-add').getClientRects().length>0};})()`);
  assert.ok(finishWaypoint.legacyHidden&&finishWaypoint.addVisible);assert.equal(finishWaypoint.rows,1);assert.match(finishWaypoint.name,/Holbæk Havn/);
  // P54: the zero-measurement action must reuse the actual existing Add place
  // button's visual treatment; compare rendered styles, not just class names.
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1440,900]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   await delay(50);
   const comparison=await evaluate(`(()=>{const q=s=>document.querySelector(s),a=q('#finish-first-measurement'),b=q('#waypoint-add'),d=q('#edit-trip-measurements'),properties=['color','backgroundColor','borderTopWidth','borderTopStyle','borderTopColor','borderRadius','fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','minHeight','minWidth','display','alignItems','justifyContent','gap'],sa=getComputedStyle(a),sb=getComputedStyle(b);return {visible:!a.hidden&&a.getClientRects().length>0&&b.getClientRects().length>0,emptyDisclosureHidden:d.hidden,plus:a.textContent.trim().startsWith('+')&&b.textContent.trim().startsWith('+'),height:a.getBoundingClientRect().height>=44&&b.getBoundingClientRect().height>=44,styles:properties.filter(p=>sa[p]!==sb[p])};})()`);
   assert.deepEqual(comparison,{visible:true,emptyDisclosureHidden:true,plus:true,height:true,styles:[]},'P54: consistent Add controls at '+width+'x'+height);
   if(process.env.GRACE_VISUAL_EVIDENCE_DIR&&width===390){
    await evaluate(`document.querySelector('#waypoint-add').scrollIntoView({block:'center',behavior:'instant'})`);
    await sourceAuditViewport('p54-existing-add-place-mobile');
    await evaluate(`document.querySelector('#finish-first-measurement').scrollIntoView({block:'center',behavior:'instant'})`);
    await sourceAuditViewport('p54-add-measurement-mobile');
   }
  }
  await click('finish-first-measurement');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s),d=q('#edit-trip-measurements'),r=q('#edit-trip-measurement-rows');return !d.hidden&&d.open&&q('#finish-first-measurement').hidden&&r.children.length===1&&r.contains(document.activeElement);})()`),'First measurement opens and focuses the actual editor');
  // #72: copy the preceding actual date/time in the shared voyage editor.
  assert.ok(await evaluate(`(()=>{const b=document.querySelector('#edit-trip-add-measurement');return !b.hidden&&b.getClientRects().length>0&&!b.disabled})()`),'Actual add measurement action is visible in the open editor');
  await evaluate(`document.querySelector('#edit-trip-measurement-rows .trip-time-buttons button').click()`);
  await click('edit-trip-add-measurement');
  assert.ok(await evaluate(`(()=>{const [a,b]=document.querySelector('#edit-trip-measurement-rows').children;return a.measurement.at.value&&a.querySelector('.trip-time-buttons button:last-child').disabled&&!b.querySelector('.trip-time-buttons button:last-child').disabled})()`),'First row has no preceding time; second copy enabled');
  await evaluate(`(()=>{const b=document.querySelector('#edit-trip-measurement-rows').lastElementChild;b.querySelector('.trip-time-buttons button:nth-child(2)').click();b.querySelector('.trip-time-buttons button:last-child').click();})()`);
  assert.ok(await evaluate(`(()=>{const [a,b]=document.querySelector('#edit-trip-measurement-rows').children;return a.measurement.at.value===b.measurement.at.value})()`),'Copy fills exact previous date and time');
  for(const [width,height,language,display] of [[320,568,'da','normal'],[375,667,'da','normal'],[390,844,'da','night'],[430,932,'en','normal'],[844,390,'da','normal'],[768,1024,'en','normal'],[1440,900,'da','normal']]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});await evaluate(`GracePreferences.apply({language:'${language}',display:'${display}'},{save:false})`);
   const layout=await evaluate(`(()=>{const r=document.querySelector('#edit-trip-measurement-rows').lastElementChild,b=r.querySelector('.trip-time-buttons'),p=r.querySelector('.waypoint-at-field').getBoundingClientRect(),buttons=[...b.querySelectorAll('button')],inputs=[...r.querySelectorAll('.datetime-parts input,.datetime-parts select')],names=inputs.map(x=>x.getAttribute('aria-labelledby').split(' ').map(id=>document.getElementById(id).textContent).join(' '));return {fit:[...buttons,...inputs].every(x=>{const d=x.getBoundingClientRect();return d.left>=p.left-1&&d.right<=p.right+1&&d.height>=44&&d.width>=44}),copy:buttons[2].textContent,names}})()`);
   assert.ok(layout.fit,JSON.stringify({width,height,layout}));assert.equal(layout.copy,language==='en'?'Copy previous':'Kopiér forrige');assert.deepEqual(layout.names,language==='en'?['Observation time (optional) Date','Observation time (optional) Hour','Observation time (optional) Minute']:['Måletidspunkt (valgfrit) Dato','Måletidspunkt (valgfrit) Time','Måletidspunkt (valgfrit) Minut']);
   if(width===390||width===430)await visualViewport('72-copy-'+language+'-'+width,'#edit-trip-measurement-rows .edit-measurement-record:last-child .trip-time-buttons');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false});document.documentElement.style.fontSize='30px';`);
  await evaluate(`(()=>{const b=document.querySelector('#edit-trip-measurement-rows .edit-measurement-record:last-child .trip-time-buttons button:last-child');b.scrollIntoView({block:'center',behavior:'instant'});b.focus()})()`);
  assert.ok(await evaluate(`(()=>{const b=document.querySelector('#edit-trip-measurement-rows .edit-measurement-record:last-child .trip-time-buttons button:last-child'),r=b.getBoundingClientRect();return document.activeElement===b&&r.left>=-1&&r.right<=innerWidth+1&&r.height>=44})()`));
  for(const language of ['da','en']){
   await evaluate(`GracePreferences.apply({language:'${language}',display:'normal'},{save:false})`);
   const footer=await evaluate(`(()=>{const f=document.querySelector('#trip-form-foot'),p=f.getBoundingClientRect(),ctx=document.createElement('canvas').getContext('2d');return [...f.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>{const s=getComputedStyle(b),r=b.getBoundingClientRect();ctx.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;const word=Math.max(...b.textContent.trim().split(/\\s+/).map(w=>ctx.measureText(w).width));return {label:b.textContent,fit:r.left>=p.left-1&&r.right<=p.right+1&&r.width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-2>=word-1&&r.height>=44}})})()`);
   assert.ok(footer.length>=3&&footer.every(b=>b.fit),JSON.stringify({language,footer}));
   await sourceAuditViewport('72-copy-enlarged-'+language+'-footer');
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  const enlargedTime=await evaluate(`(()=>{const field=document.querySelector('#edit-trip-measurement-rows .edit-measurement-record:last-child .waypoint-at-field');return [...field.querySelectorAll('input[type=date],select')].map(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {height:r.height,contentHeight:r.height-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom)-parseFloat(s.borderTopWidth)-parseFloat(s.borderBottomWidth),fontSize:parseFloat(s.fontSize)}})})()`);
  assert.equal(enlargedTime.length,3);assert.ok(enlargedTime.every(e=>e.height>=44&&e.contentHeight>=e.fontSize*1.2),JSON.stringify(enlargedTime));
  await visualViewport('72-copy-enlarged-date-time','#edit-trip-measurement-rows .edit-measurement-record:last-child .waypoint-at-field .datetime-parts');
  await sourceAuditViewport('72-copy-enlarged-mobile');await evaluate(`document.documentElement.style.fontSize='';document.querySelector('#edit-trip-measurement-rows .edit-measurement-record:last-child > button').click()`);
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  console.log('PASS actual unified measurement previous time copy, 7 responsive localized layouts and enlarged focus');
  await evaluate(`(()=>{const r=document.querySelector('#edit-trip-measurement-rows').firstElementChild;r.measurement.sample.value='5';r.measurement.sample.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  assert.match(await evaluate("document.querySelector('#edit-trip-measurement-count').textContent"),/1 måling/);
  await evaluate(`document.querySelector('#edit-trip-measurement-rows .edit-measurement-record > button').click();document.querySelector('#edit-trip-measurements').open=false;`);
  await eventually(()=>evaluate(`!document.querySelector('#finish-first-measurement').hidden&&document.querySelector('#edit-trip-measurements').hidden&&document.querySelector('#edit-trip-measurement-rows').children.length===0`),'Zero measurements restore the Add action without a redundant disclosure');
  console.log('PASS P54 matched existing Add place button rendered style, full-size targets, first observation and return to empty state');
  await click('waypoint-add');
  for(const width of [320,390,768,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<600});
   const sizes=await evaluate(`(()=>{const field=document.querySelector('#waypoint-rows .waypoint-at-field'),date=field.querySelector('input[type=date]'),time=[...field.querySelectorAll('select')],r=date.getBoundingClientRect();return {height:r.height,width:r.width,available:field.getBoundingClientRect().width,time:time.map(n=>n.getBoundingClientRect().height),fits:r.width<=field.getBoundingClientRect().width+1};})()`);
   assert.ok(sizes.height>=43&&sizes.height<=48&&sizes.width<=177&&sizes.fits&&sizes.time.every(h=>h>=43&&h<=48),JSON.stringify({width,sizes}));
  }
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  assert.ok(await evaluate(`(()=>{const rows=document.querySelector('#waypoint-rows'),recent=document.querySelector('#recent-via-wrap');return rows.children.length===2&&recent.hidden&&rows.lastElementChild.querySelector('.recent-list button')?.textContent.includes('Holbæk Havn');})()`),'New waypoint editor must retain its own recent place suggestions');
  await evaluate('document.querySelector("#waypoint-rows").lastElementChild.querySelector(":scope > button").click()');
  assert.equal(await evaluate('document.querySelector("#waypoint-rows").children.length'),1);
  console.log('PASS voyage completion hides legacy via shortcuts and preserves registered waypoints and Add place');
  assert.equal(await evaluate('document.querySelector("#meter-end-same")'),null);assert.equal(await evaluate('document.querySelector("#meterEnd").readOnly'),false);
  await click('trip-save');
  await eventually(async()=>{const data=await read();return data?.entries?.length===1&&!data.entries[0].quickActive&&!!data.entries[0].arrive;},'Finish voyage was not saved: '+await evaluate('document.querySelector("#form-error").textContent'),5000);
  await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open && !document.querySelector("#app-shell").inert'),'Finish commit did not finish');
  const completed=await read(),tripId=completed.entries[0].id;
  assert.equal(completed.entries[0].routePoints?.length,1);assert.equal(completed.entries[0].routePoints[0].name,'Holbæk Havn');
  // Actual backup archive must contain both kinds of records before corruption.
  const inspectArchive='(async()=>await GraceStorageRecovery.create(indexedDB,()=>localStorage.getItem('+JSON.stringify(key)+')).read())()';
  await eventually(async()=>{const archived=await evaluate(inspectArchive);const data=archived.current&&JSON.parse(archived.current.raw);return data?.entries?.[0]?.id===tripId&&!data.entries[0].quickActive&&data.refuels.length===1;},'A complete recovery copy was not committed');
  // Simulate a broken primary only in this temporary profile; no real user data.
  const corrupt='{"incomplete":';
  assert.equal(JSON.parse((await evaluate('GracePrimary.create(indexedDB).read()')).raw).entries[0].id,tripId);
  await evaluate('(async()=>{const p=GracePrimary.create(indexedDB),r=await p.read();await p.replace(r.revision,'+JSON.stringify(corrupt)+',r.raw,r.revision);localStorage.setItem('+JSON.stringify(key)+','+JSON.stringify(corrupt)+')})()');
  await call('Page.navigate',{url:origin+'/?repair-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !document.querySelector("#recovery-repair").hidden'),'Corrupt primary not recognized');
  assert.match(await evaluate('GraceTripSyncStore.pauseReason()'),/pause|gendannelseskopi/);
  assert.equal(await evaluate('localStorage.getItem('+JSON.stringify(key)+')'),corrupt,'Corrupt original must not be overwritten automatically');
  await eventually(()=>evaluate(`(()=>{const a=document.querySelector('#app-storage-live'),w=document.querySelector('#storage-warning');return a.getAttribute('role')==='alert'&&a.textContent===w.textContent&&a.textContent.length>0&&!w.hasAttribute('role')})()`),'Single connected urgent alert for real storage corruption');
  const storageStatusResult=await evaluate(`(async()=>{const a=document.querySelector('#app-storage-live'),controls=[...document.querySelectorAll('#recovery-open,#search,.mobile-navigation-bar button')];let focus=null;for(const c of controls){if(c.disabled||c.closest('[hidden],[inert]')||!c.getClientRects().length)continue;c.focus();if(document.activeElement===c){focus=c;break;}}const changes=[];const o=new MutationObserver(r=>changes.push(...r));o.observe(a,{childList:true,characterData:true,subtree:true});GraceUX.announceStatus('storage',a.textContent);await new Promise(r=>setTimeout(r,30));o.disconnect();return {focused:!!focus,unchanged:document.activeElement===focus,mutations:changes.length}})()`);assert.deepEqual(storageStatusResult,{focused:true,unchanged:true,mutations:0},'Storage warning does not repeat or steal focus');

  await evaluate('document.querySelector("nav [data-view=data]").click()');
  await click('recovery-repair');
  await eventually(async()=>{const data=await read();return data?.entries?.[0]?.id===tripId&&data.refuels.length===1&&!data.pendingTripDeletions;},'Recovery did not restore both records: '+await evaluate('document.querySelector("#recovery-result").textContent'));
  await eventually(()=>evaluate('document.querySelector("#storage-warning").hidden'),'Recovery did not finish');
  await eventually(()=>evaluate(`document.querySelector('#app-storage-live').textContent===''`),'Successful recovery clears the urgent status');
  console.log('PASS VIS-005 status browser: persistent accessible regions, single urgent storage alert, duplicate suppression, Danish and English, unchanged focus, maintenance results and field error association');

  assert.equal((await evaluate(inspectArchive)).damaged.raw,corrupt,'Damaged original preserved');
  assert.equal(JSON.parse((await evaluate('GracePrimary.create(indexedDB).read()')).raw).entries[0].id,tripId,'Recovery committed to primary');
  assert.equal(await evaluate('GraceTripSyncStore.pauseReason()'),'','Sync should be unpaused after repair');
  assert.ok(dialogs.some(message=>message.includes('Gendan logbogen fra den gyldige lokale kopi')),'Repair must require user confirmation');
  console.log('PASS real Chromium: cancel/start/complete trip, standalone refuel, corrupt primary detection, explicit recovery, original preserved and synchronization resumed');
  // Manual backup preparation must reveal and navigate to the confirmation, without confirming it.
  await evaluate('window.scrollTo({top:0,behavior:"instant"});document.querySelector("#backup-reminder-button").click()');
  await eventually(()=>evaluate('(()=>{const b=document.querySelector("#backup-confirm-json"),r=b.getBoundingClientRect();return !b.hidden&&document.activeElement===b&&r.top>=0&&r.bottom<=innerHeight})()'),'Backup reminder failed to reveal and scroll to JSON confirmation');
  assert.match(await evaluate('document.querySelector("#backup-confirm-json-status").textContent'),/Kontrollér/);
  console.log('PASS backup reminder prepares JSON and focuses visible confirmation button without confirming automatically');

  // Map preview retains the existing selected record and must never carry
  // an old name/area/aliases into a point on another island. The actual
  // UI and synthetic GPS fix establish the map centre at each zoom.
  await evaluate(`(()=>{window.mapPreviewGeo=Object.getOwnPropertyDescriptor(navigator,'geolocation');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok){ok({coords:{latitude:55.18,longitude:14.94,accuracy:10},timestamp:Date.now()});}}});document.querySelector('nav [data-view=ports]').click();})()`);
  for(const [width,height,zoomClicks] of [[390,844,0],[844,390,2],[1440,900,4]]){
   await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
   await evaluate(`(()=>{const q=s=>document.querySelector(s),search=q('#port-search');search.value='Kerteminde';search.dispatchEvent(new Event('input',{bubbles:true}));q('#port-list .port-record').click();q('#port-map-reset').click();for(let i=0;i<${zoomClicks};i++)q('#port-zoom-in').click();q('#port-map-position').click();})()`);
   await eventually(()=>evaluate(`(()=>{const c=document.querySelector('#port-map'),d=c.getContext('2d').getImageData(Math.floor(c.width/2),Math.floor(c.height/2),1,1).data;return d[0]===8&&d[1]===120&&d[2]===241;})()`),'Synthetic Bornholm GPS fix centred at each zoom');
   const result=await evaluate(`(async()=>{const q=s=>document.querySelector(s),c=q('#port-map'),oldName=q('#port-edit-name').value,oldLon=Number(q('#port-edit-lon').value),before=JSON.stringify(GracePorts.getChanges());
    q('#port-map-pick').click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const r=c.getBoundingClientRect();
    c.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'mouse'}));c.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2}));
    const preview=q('#port-map-candidate').textContent,oldUnchanged=q('#port-edit-name').value===oldName,noWrite=before===JSON.stringify(GracePorts.getChanges()),visible=!q('#port-map-create-position').hidden;
    q('#port-map-cancel-candidate').click();const cancelled=q('#port-map-candidate').hidden&&q('#port-edit-name').value===oldName&&q('#port-map-create-position').hidden;
    return {preview,oldName,oldLon,oldUnchanged,noWrite,visible,cancelled};})()`);
   assert.ok(result.oldName&&result.oldLon>9&&result.oldLon<11&&result.oldUnchanged&&result.noWrite&&result.visible&&result.cancelled&&result.preview.includes('Ny position'),JSON.stringify(result));
   const parts=result.preview.match(/(\d+)° (\d+),(\d+)′ N\s+(\d+)° (\d+),(\d+)′ Ø/);
   assert.ok(parts,JSON.stringify(result));const lat=Number(parts[1])+Number(parts[2]+'.'+parts[3])/60,lon=Number(parts[4])+Number(parts[5]+'.'+parts[6])/60;
   assert.ok(Math.abs(lat-55.18)<.02&&Math.abs(lon-14.94)<.03,JSON.stringify(result));
  }
  await evaluate(`(async()=>{const q=s=>document.querySelector(s),c=q('#port-map');q('#port-map-pick').click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const r=c.getBoundingClientRect();c.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'mouse'}));c.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2}));})()`);
  await visualViewport('p69-p70-Bornholm-candidate-desktop','#port-map-candidate');
  await click('port-map-create-position');
  assert.ok(await evaluate(`(()=>{const q=s=>document.querySelector(s);return q('#port-editor-title').textContent==='Opret sted'&&q('#port-edit-name').value==='Ny position'&&q('#port-edit-aliases').value===''&&Math.abs(Number(q('#port-edit-lon').value)-14.94)<.03&&Math.abs(Number(q('#port-edit-lat').value)-55.18)<.02&&!q('#port-editor').hidden;})()`),'Explicit creation uses the preview position and a new identity, not Fyn');
  await visualViewport('p67-p70-new-position-draft-desktop','#port-editor');
  assert.ok(await evaluate(`(()=>{const n=document.querySelector('#port-dmm-fields');return !n.textContent.includes('Eksempel:')&&n.textContent.includes('Minutter skal være 0–59');})()`),'P68 no redundant coordinates example, preserve validation');
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){const switched=await evaluate(`(()=>{const n=document.querySelector('#port-dmm-fields');if(n.hidden){document.querySelector('#port-coordinate-switch').click();return true;}return false;})()`);await visualViewport('p68-coordinate-help-desktop','#port-dmm-fields');if(switched)await evaluate(`document.querySelector('#port-coordinate-switch').click()`);}
  await evaluate(`(()=>{document.querySelector('#port-cancel').click();document.querySelector('nav [data-view=log]').click();if(window.mapPreviewGeo)Object.defineProperty(navigator,'geolocation',window.mapPreviewGeo);else delete navigator.geolocation;})()`);
  console.log('PASS Stage 109 map preview and cancellation: Bornholm after Fyn, three viewport/zoom levels, explicit draft creation without data mutation');
  // Default current-position overlay: use an isolated fake device location.
  await evaluate(`(()=>{window.originalPortGeo=Object.getOwnPropertyDescriptor(navigator,'geolocation');window.portPositionRequests=0;window.portPositionDenied=false;Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition(ok,fail){window.portPositionRequests++;if(window.portPositionDenied)fail({code:1});else if(window.portPositionTimeout)fail({code:3});else ok({coords:{latitude:57.1,longitude:10.05,accuracy:12},timestamp:Date.now()});}}});document.querySelector('nav [data-view=ports]').click();document.querySelector('#port-map-reset').click();})()`);
  const gpsBlueCenter=()=>evaluate(`(()=>{const canvas=document.querySelector('#port-map'),d=canvas.getContext('2d').getImageData(Math.floor(canvas.width/2),Math.floor(canvas.height/2),1,1).data;return d[0]===8&&d[1]===120&&d[2]===241;})()`);
  await eventually(()=>evaluate('document.querySelector("#port-map-gps-status").dataset.state==="visible"'),'Default GPS dot is not visible');
  assert.equal(await gpsBlueCenter(),false,'Automatic lookup must not move the map');
  assert.ok(await evaluate(`(()=>{const c=document.querySelector('#port-map'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=0;i<d.length;i+=4)if(d[i]===8&&d[i+1]===120&&d[i+2]===241)return true;return false;})()`),'Blue current-position marker not drawn');
  await evaluate('document.querySelector("#port-map-position").click()');
  await eventually(()=>gpsBlueCenter(),'My position must center the GPS dot on demand');
  assert.ok(await evaluate('!document.querySelector("#port-map-create-position").hidden'),'Explicit GPS lookup must offer creation');
  const gpsDraft=await evaluate(`(()=>{document.querySelector('#port-map-create-position').click();return {lat:Number(document.querySelector('#port-edit-lat').value),lon:Number(document.querySelector('#port-edit-lon').value),name:document.querySelector('#port-edit-name').value,visible:!document.querySelector('#port-editor').hidden,canSave:!document.querySelector('#port-save').disabled};})()`);
  assert.deepEqual(gpsDraft,{lat:57.1,lon:10.05,name:'',visible:true,canSave:true});
  await evaluate('document.querySelector("#port-cancel").click()');
  assert.ok(await evaluate('document.querySelector("#port-editor").hidden'),'Cancelling GPS place creation discards the draft');
  console.log('PASS Stage D GPS place creation requires explicit action, preserves coordinates, and can be cancelled');
  await evaluate('window.portPositionTimeout=true;document.querySelector("#port-map-position").click()');
  await eventually(()=>evaluate('document.querySelector("#port-map-gps-status").dataset.state==="retained"'),'Previously fresh GPS fix retained on timeout');
  await evaluate('window.portPositionTimeout=false;window.portPositionDenied=true;document.querySelector("#port-map-position").click()');
  await eventually(()=>evaluate('document.querySelector("#port-map-gps-status").dataset.state==="denied"'),'Permission denial removes retained GPS fix');
  assert.ok(await evaluate('document.querySelector("#port-map-create-position").hidden'),'Denied GPS must not allow creation from a stale location');
  assert.equal(await gpsBlueCenter(),false,'Denied location must remove the old marker');
  await evaluate(`(()=>{document.querySelector('nav [data-view=log]').click();if(window.originalPortGeo)Object.defineProperty(navigator,'geolocation',window.originalPortGeo);else delete navigator.geolocation;})()`);
  assert.ok(await evaluate('document.querySelector("#port-map-gps-status").hidden'),'GPS session must end when leaving map');
  console.log('PASS default GPS dot, stable map, explicit centering, permission denial and map exit');
  // Map/list wind filter must exclude other station sources and preserve the
  // independent historical toggle. Force catalogue network failure to test offline data.
  await evaluate(`(()=>{window.originalStationFetch=window.fetch;window.fetch=(input,init)=>String(input).includes('opendataapi.dmi.dk/v2/')&&String(input).includes('/station/items')?Promise.reject(new Error('offline test')):window.originalStationFetch(input,init);document.querySelector('nav [data-view=ports]').click();const filter=document.querySelector('#port-filter');filter.value='';filter.dispatchEvent(new Event('change',{bubbles:true}));if(document.querySelector('#port-stations-toggle').getAttribute('aria-pressed')!=='true')document.querySelector('#port-stations-toggle').click();})()`);
  await eventually(()=>evaluate(`!document.querySelector('#port-stations-wind-label').hidden && !document.querySelector('#port-stations-status').textContent.includes('Opdaterer fra DMI')`),'Station filter did not appear');
  const stationCount=()=>evaluate('parseInt(document.querySelector("#port-stations-status").textContent,10)');
  const stationSearch=async text=>evaluate(`(()=>{const q=document.querySelector('#port-search');q.value=${JSON.stringify(text)};q.dispatchEvent(new Event('input',{bubbles:true}));return {count:parseInt(document.querySelector('#port-list-count').textContent,10),text:document.querySelector('#port-list').textContent};})()`);
  assert.ok(await evaluate('!document.querySelector("#port-stations-history").checked'),'Historical stations must be disabled initially');
  assert.ok(await evaluate('document.querySelector("#port-stations-wind").checked'),'Only wind stations must be enabled initially');
  const defaultWindPositions=await stationCount();assert.ok(defaultWindPositions>0);
  assert.ok(await evaluate(`document.querySelector('#port-filter').value==='dmi' && Number(document.querySelector('#port-map').dataset.portMarkers)===0 && Number(document.querySelector('#port-map').dataset.stationMarkers)>0`),'Wind-only map must have only DMI wind station pins, not ordinary port pins');
  await evaluate('document.querySelector("#port-stations-wind").click()');
  const activePositions=await stationCount();
  assert.ok(activePositions>defaultWindPositions);
  await evaluate('document.querySelector("#port-stations-history").click()');
  const allPositions=await stationCount();
  assert.ok(allPositions>1000&&allPositions>activePositions);
  assert.match((await stationSearch('Holbæk Havn I')).text,/Holbæk Havn I/);
  await stationSearch('');
  await evaluate('document.querySelector("#port-stations-wind").click()');
  const windPositions=await stationCount();
  assert.ok(windPositions>0&&windPositions<allPositions/2,'Wind-only filter must reduce clutter');
  assert.equal((await stationSearch('Holbæk Havn I')).count,0,'Ocean-only station must be excluded');
  assert.ok((await stationSearch('Holbæk Flyveplads')).count>0);
  assert.ok((await stationSearch('Roskilde Lufthavn')).count>0);
  await stationSearch('');
  assert.equal(await evaluate('parseInt(document.querySelector("#port-list-count").textContent,10)'),windPositions);
  await evaluate('document.querySelector("#port-stations-history").click()');
  const activeWindPositions=await stationCount();
  assert.ok(activeWindPositions>0&&activeWindPositions<windPositions);
  await evaluate('document.querySelector("#port-stations-history").click()');
  assert.equal(await stationCount(),windPositions);
  await evaluate('document.querySelector("#port-stations-wind").click()');
  assert.equal(await stationCount(),allPositions);
  await evaluate('document.querySelector("#port-stations-toggle").click()');
  assert.ok(await evaluate(`document.querySelector('#port-filter').value!=='dmi'&&Number(document.querySelector('#port-map').dataset.stationMarkers)===0&&Number(document.querySelector('#port-map').dataset.portMarkers)>0`),'Leaving station mode must restore ordinary harbour pins');
  await evaluate('window.fetch=window.originalStationFetch');
  console.log('PASS map and list wind station filter, historical toggle and offline station data, with no ordinary harbour markers in station mode');
  // Test an actual service-worker update, including a change made during activation.
  // Never update with an uncommitted settings edit, and keep saved device settings after reload.
  await call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await eventually(()=>evaluate('navigator.onLine && !document.querySelector("#app-shell").inert && !GraceTripSyncStore.pauseReason()'),'Browser did not return online and become ready');
  await evaluate(`(()=>{document.querySelector('nav [data-view=help]').click();const field=document.querySelector('#sidebar-preview-seconds');field.value='7.5';field.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate('!document.querySelector("#app-shell").inert && !document.querySelector("#settings-save-all").disabled'),'Settings save control not ready');
  const previousPreview=await evaluate('localStorage.getItem("grace-companion-sidebar-preview-seconds")');
  await click('sidebar-update');
  assert.match(await evaluate('document.querySelector("#settings-save-status").textContent'),/Gem dine ændrede indstillinger/);
  await eventually(()=>evaluate('document.activeElement.id==="settings-save-all"'),'Update warning must focus the save button after the shell is ready');
  assert.equal(await evaluate('localStorage.getItem("grace-companion-sidebar-preview-seconds")'),previousPreview);
  testUpdateVersion='99.0.0';
  await evaluate(`document.querySelector('#stage7-about-nav [data-about-jump=about-updates]').click()`);
  await click('app-update-check');
  await eventually(()=>evaluate('!document.querySelector("#app-update-apply").hidden && !document.querySelector("#app-update-apply").disabled'),'Synthetic next version not ready',35000);
  await click('app-update-apply');
  assert.match(await evaluate('document.querySelector("#settings-save-status").textContent'),/Gem dine ændrede indstillinger/);
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  assert.ok(await evaluate('(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting)()'));
  assert.equal(await evaluate('document.querySelector("#sidebar-preview-seconds").value'),'7.5');
  await click('settings-save-all');
  assert.equal(await evaluate('localStorage.getItem("grace-companion-sidebar-preview-seconds")'),'7.5');
  // Simulate an edit starting after the user requested update but before the worker activated.
  await evaluate(`(()=>{const post=ServiceWorker.prototype.postMessage;ServiceWorker.prototype.postMessage=function(message,...args){if(message?.type==='GRACE_ACTIVATE_UPDATE'){const field=document.querySelector('#sidebar-preview-seconds');field.value='8.5';field.dispatchEvent(new Event('input',{bubbles:true}));}return post.call(this,message,...args);};})()`);
  await click('app-update-apply');
  await eventually(()=>evaluate('document.querySelector("#settings-save-status").textContent.includes("Ny version klar") && !document.querySelector("#app-update-apply").disabled'),'Activation must not reload over an edit',30000);
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  assert.equal(await evaluate('document.querySelector("#sidebar-preview-seconds").value'),'8.5');
  assert.equal(await evaluate('localStorage.getItem("grace-companion-sidebar-preview-seconds")'),'7.5');
  await click('settings-save-all');
  await eventually(()=>evaluate('localStorage.getItem("grace-companion-sidebar-preview-seconds")==="8.5"'),'Updated menu preference not saved');
  await click('app-update-apply');
  await eventually(()=>evaluate('document.readyState==="complete" && document.querySelector("#app-version")?.textContent.trim()==="99.0.0" && !document.querySelector("#app-shell").inert'),'New version did not reload',30000);
  await eventually(()=>evaluate('!document.querySelector("#app-shell").inert && !!navigator.serviceWorker.controller'),'New app not ready');
  await evaluate('(()=>{const d=document.querySelector("#update-completed");if(d.open)d.close();document.querySelector("nav [data-view=help]").click()})()');
  assert.equal(await evaluate('document.querySelector("#sidebar-preview-seconds").value'),'8.5');
  assert.equal(await evaluate('localStorage.getItem("grace-companion-sidebar-preview-seconds")'),'8.5');
  assert.equal((await read()).entries[0].id,tripId,'App update must preserve the recovered voyage');
  console.log('PASS explicit update guard, late edits during worker activation, and saved menu seconds surviving a real service-worker update');
  // P53: exercise actual prior-voyage edit, cancel and commit on a separate
  // synthetic logbook. Neither a read-only dialog nor an implicit write passes.
  testUpdateVersion=null;
  await new Promise(resolve=>meterServer.listen(0,'127.0.0.1',resolve));
  const prior={...fixture('meter-prior','2026-07-12',3.2,5.1),meterStart:100,meterEnd:null,meterStartMode:'manual',engineHours:null,windHistory:null,departureForecast:null};
  const started=new Date(Date.now()-3600000),meterDepart=started.toISOString().slice(0,16);
  const active={id:'meter-active',from:'Holbæk Marina',to:'Holbæk Marina',depart:meterDepart,arrive:'',crew:'Testperson',quickActive:true,meterStart:null,meterEnd:null,meterStartMode:'auto',createdAt:started.toISOString(),updatedAt:started.toISOString(),fuelRate:1.44};
  const meterSeed={type:'grace-logbook',version:1,exportedAt:new Date().toISOString(),crewNames:['Testperson'],entries:[prior,active]};
  const meterInit=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?meter-edit=1"){localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(JSON.stringify(meterSeed))+');Object.defineProperty(navigator,"onLine",{configurable:true,value:false});}'});
  await call('Page.navigate',{url:'http://127.0.0.1:'+meterServer.address().port+'/?meter-edit=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !document.querySelector("#app-shell").inert && !document.querySelector("#view-sailing").hidden'),'P53 fixture active voyage ready');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:meterInit.identifier});
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await click('cockpit-finish');
  await eventually(()=>evaluate('!document.querySelector("#meter-previous-voyage").hidden'),'P53 missing previous meter shows inline edit link');
  assert.ok(await evaluate(`(()=>{const a=document.querySelector('#meter-previous-voyage');return a.parentElement.id==='meter-start-help'&&a.textContent.includes('Redigér')&&a.dataset.tripId==='meter-prior'&&a.getBoundingClientRect().height>=44;})()`));
  await evaluate(`(()=>{for(const [id,value] of [['distance','3.7'],['notes','Fiktiv kladde P53'],['meterEnd','102']]){const e=document.getElementById(id);e.value=value;e.dispatchEvent(new Event('input',{bubbles:true}));}})()`);
  await visualViewport('p53-previous-voyage-action-mobile','#meter-start-help');
  const originalDraft=await evaluate(`(()=>['distance','notes','meterEnd','arrive'].map(id=>document.getElementById(id).value))()`);
  const expectReturn=async()=>{
   await eventually(()=>evaluate('document.querySelector("#trip-dialog").open && document.querySelector("#form-title").textContent==="Afslut sejlads" && !document.querySelector("#app-shell").inert'),'P53 automatic return to active completion form');
   assert.deepEqual(await evaluate(`(()=>['distance','notes','meterEnd','arrive'].map(id=>document.getElementById(id).value))()`),originalDraft,'P53 original unsaved fields preserved');
  };
  const openPrevious=async()=>{
   await click('meter-previous-voyage');
   await eventually(()=>evaluate('document.querySelector("#form-title").textContent==="Redigér sejlads" && !document.querySelector("#detail-dialog").open && document.querySelector("#trip-motor-section").dataset.tripFolded==="false"'),'P53 opens actual edit form, not VIS');
   assert.equal(await evaluate('document.querySelector("#meterStart").value'),'100','P53 edits the correct older voyage');
   await sourceAuditViewport('p53-actual-edit-form-mobile');
  };
  await openPrevious();
  await evaluate(`(()=>{const e=document.querySelector('#meterEnd');e.value='101.5';e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await click('cancel-form');await expectReturn();
  assert.equal((await read()).entries.find(x=>x.id==='meter-prior').meterEnd,null,'Cancel must not change earlier voyage');
  await openPrevious();
  await evaluate(`(()=>{const e=document.querySelector('#meterEnd');e.value='101.5';e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await eventually(()=>evaluate(`(()=>{const q=s=>document.querySelector(s),save=q('#trip-save'),now=q('#trip-save-now');return !save.disabled||!now.hidden&&!now.disabled;})()`),'P53 save controls available');
  const invalidFields=await evaluate(`([...document.querySelectorAll('#trip-form input,#trip-form select,#trip-form textarea')].filter(e=>e.willValidate&&!e.validity.valid).map(e=>({id:e.id,message:e.validationMessage})))`);
  assert.deepEqual(invalidFields,[],'P53 valid fixture for former voyage');
  const saveButton=await evaluate(`document.querySelector('#trip-save').disabled?'trip-save-now':'trip-save'`);
  await click(saveButton);
  try{await expectReturn();}catch(error){const state=await evaluate(`(()=>{const q=s=>document.querySelector(s);return {title:q('#form-title').textContent,err:q('#form-error').textContent,open:q('#trip-dialog').open,saveDisabled:q('#trip-save').disabled,invalid:[...q('#trip-form').querySelectorAll('input,select,textarea')].filter(e=>e.willValidate&&!e.validity.valid).map(e=>({id:e.id,message:e.validationMessage}))};})()`);throw Error(error.message+' · '+JSON.stringify(state)+' · '+JSON.stringify(dialogs.slice(-3)));}

  assert.equal((await read()).entries.find(x=>x.id==='meter-prior').meterEnd,101.5,'Save changes the real earlier voyage');
  assert.equal(await evaluate('Number(document.querySelector("#meterStart").value.replace(",","."))'),101.5,'Automatic carry refreshed on return');
  assert.ok(await evaluate('document.querySelector("#meter-previous-voyage").hidden && document.querySelector("#auto-meter-start").checked'));
  assert.ok((await read()).entries.find(x=>x.id==='meter-active').quickActive,'Original voyage must not be completed implicitly');
  await click('cancel-form');await eventually(()=>evaluate('!document.querySelector("#trip-dialog").open'),'Cancel original completion');
  console.log('PASS P53 inline edit of earlier voyage, actual save/cancel, exact active draft fields and refreshed automatic motor counter');
  // P21: render actual annual motor cards in an isolated synthetic logbook.
  // Never invoke private app coordinator functions from browser evaluation.
  await new Promise(resolve=>copyServer.listen(0,'127.0.0.1',resolve));
  const engineCases=[
   Array.from({length:13},(_,i)=>({engineHours:i<11?3.4:null,underway:10})),
   [{engineHours:2,underway:10},{engineHours:0,underway:10},{engineHours:3,underway:null},{engineHours:null,underway:10}],
   [{engineHours:0,underway:5}],
   [{engineHours:2,underway:null}]
  ];
  const copyEntries=engineCases.flatMap((rows,c)=>rows.map((row,i)=>{
   const date=(2026-c)+'-01-'+String(i+1).padStart(2,'0');
   return {id:'engine-copy-'+c+'-'+i,from:'Holbæk Marina',to:'Roskilde Marina',depart:date+'T08:00',arrive:date+'T18:00',underwayMode:'manual',crew:'Testperson',...row,createdAt:date+'T19:00:00Z',updatedAt:date+'T19:00:00Z'};
  }));
  const waypointDate='2026-01-01T10:00',waypointObserved='2026-01-01T09:00:00Z';
  copyEntries[0].routePoints=[{id:'182-test',name:'Fiktivt sted',at:waypointDate,position:{lat:55,lon:11},weather:{source:'DMI Open Data',from:'Fiktivt sted',depart:waypointDate,speed:5.5,direction:240,stationId:'wind-a',stationName:'Teststation',distanceKm:0,observedAt:waypointObserved}}];
  for(const [index,height,source] of [[1,0,'DMI WAM · danske farvande'],[2,1.5,'Open-Meteo Marine · DWD EWAM']]){
   const trip=copyEntries[index],pos={lat:55,lon:11};trip.harbourPosition=pos;
   trip.departureWave={source,port:trip.from,date:trip.depart,height,distanceKm:0,validAt:trip.depart.slice(0,10)+'T07:00:00Z',grid:pos,requested:pos};
  }
  const copySeed={...qualitySeed,entries:copyEntries};
  const copyInit=await call('Page.addScriptToEvaluateOnNewDocument',{source:'if(location.search==="?engine-copy=1")localStorage.setItem("Grace.Companion.Logbog.v1",'+JSON.stringify(JSON.stringify(copySeed))+')'});
  await call('Page.navigate',{url:'http://127.0.0.1:'+copyServer.address().port+'/?engine-copy=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?engine-copy=1" && !document.querySelector("#app-shell").inert && document.querySelectorAll("#trip-rows>tr").length===19'),'P21 synthetic logbook ready');
  await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:copyInit.identifier});
  await evaluate(`document.querySelector('nav [data-view=stats]').click()`);
  const motorCopy=[];
  for(const year of ['2026','2025','2024','2023']){
   motorCopy.push(await evaluate(`(()=>{const y=document.querySelector('#stats-year');y.value=${JSON.stringify(year)};y.dispatchEvent(new Event('change',{bubbles:true}));const card=document.querySelector('#year-stats').children[3];return [...card.querySelectorAll('.annual-stat-heading > .description')].map(e=>[e.textContent,e.dataset.en??null]);})()`));
  }
  if(process.env.GRACE_VISUAL_EVIDENCE_DIR){
   await evaluate(`(()=>{const y=document.querySelector('#stats-year');y.value='2026';y.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#year-stats').children[3].scrollIntoView({block:'center',behavior:'instant'});})()`);
   await sourceAuditViewport('p21-engine-share-11-of-13-mobile');
  }
  assert.deepEqual(motorCopy[0],[['34 % af sejltiden · Beregnet for de 11 af 13 sejladser med motortid','34% of time underway · Based on 11 of 13 voyages with engine hours']]);
  assert.deepEqual(motorCopy[1],[['3 sejladser med motortid · 10 % af sejltiden · Beregnet for de 2 af 4 sejladser med begge tider','3 voyages with engine hours · 10% of time underway · Based on 2 of 4 voyages with both times']]);
  assert.deepEqual(motorCopy[2],[['0 % af samlet sejltid · Beregnet for den ene sejlads','0% of total time underway · Based on the one voyage']]);
  assert.deepEqual(motorCopy[3],[['1 sejlads med motortid',null]]);
  console.log('PASS P21 actual rendered annual engine-share cards, distinct coverage, zero and missing time');

  // #182: exercise the actual waypoint button and DMI adapter in the isolated copy profile.
  await evaluate(`(()=>{const q=s=>document.querySelector(s);q('nav [data-view=analysis]').click();q('#analysis-trip-current').click();q('#analysis-trip-options [data-id=engine-copy-0-0]').click();window.waypointFetchBefore=window.fetch;window.waypointQueries=[];window.fetch=async(input,init)=>{const u=new URL(String(input),location.href);if(!u.hostname.includes('opendataapi.dmi.dk'))return window.waypointFetchBefore(input,init);const k=u.searchParams.get('parameterId'),id=u.searchParams.get('stationId');window.waypointQueries.push(k);const features=u.pathname.includes('/station/')?[{properties:{stationId:id,name:'Test pressure station'}}]:k==='pressure_at_sea'?[{geometry:{coordinates:[11,55]},properties:{parameterId:k,stationId:'pressure-b',value:1012,observed:${JSON.stringify(waypointObserved)}}}]:[];return new Response(JSON.stringify({features}),{status:200});};})()`);
  const waypointButton=lang=>`[...document.querySelectorAll('#analysis-weather-content button')].find(b=>b.textContent.trim()===${JSON.stringify(lang==='en'?'Retrieve DMI observations at the places':'Hent DMI-målinger ved stederne')})`;
  await eventually(()=>evaluate(`!!(${waypointButton('da')})`),'Waypoint retrieval button present');
  await evaluate(`${waypointButton('da')}.click()`);
  const readWaypoint=()=>evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries.find(e=>e.id==='engine-copy-0-0').routePoints[0].weather)()`);
  await eventually(async()=>{const w=await readWaypoint();return w.pressure?.value===1012;},'Waypoint pressure committed');
  let waypointWeather=await readWaypoint();assert.equal(waypointWeather.speed,5.5);assert.equal(waypointWeather.direction,240);assert.equal(waypointWeather.stationId,'wind-a');assert.equal(waypointWeather.observedAt,waypointObserved);assert.equal(waypointWeather.pressure.stationId,'pressure-b');
  assert.match(await evaluate(`document.querySelector('#analysis-weather-content').textContent`),/5,5 m\/s/);
  assert.equal(await evaluate(`document.querySelector('#toast').textContent`),'1 sted med nye DMI-målinger.');
  await visualViewport('182-waypoint-da-mobile','#analysis-weather-content .panel:has(.route-step)');
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`!!(${waypointButton('en')})`),'English waypoint retrieval button');
  await eventually(()=>evaluate(`document.querySelector('#analysis-weather-content').textContent.includes('Teststation · DMI observation · 10-min mean wind: 5,5 m/s')`),'English station and canonical wind label');
  await evaluate(`window.waypointQueries=[];${waypointButton('en')}.click()`);
  await eventually(()=>evaluate(`document.querySelector('#toast').textContent.includes('No new DMI observations.')`),'English no-new-observations status');
  assert.ok(!(await evaluate('window.waypointQueries')).includes('pressure_at_sea'),'Do not fetch saved pressure again');
  assert.deepEqual(await readWaypoint(),waypointWeather);
  await visualViewport('182-waypoint-en-mobile','#analysis-weather-content .panel:has(.route-step)');
  await evaluate(`document.documentElement.style.fontSize='30px';${waypointButton('en')}.scrollIntoView({block:'center',behavior:'instant'});${waypointButton('en')}.focus()`);
  assert.ok(await evaluate(`(()=>{const b=${waypointButton('en')},r=b.getBoundingClientRect();return b===document.activeElement&&r.width>0&&r.left>=-1&&r.right<=innerWidth+1&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('button')===b})()`),'Enlarged waypoint control is visible and focusable');
  await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  await eventually(()=>evaluate(`document.querySelector('#toast').textContent.includes('No new DMI observations.')`),'Enlarged keyboard retrieval status');
  await sourceAuditViewport('182-waypoint-en-enlarged');
  await evaluate(`document.documentElement.style.fontSize=''`);
  await call('Emulation.setEmulatedVisionDeficiency',{type:'achromatopsia'});
  await evaluate(`${waypointButton('en')}.click()`);
  await eventually(()=>evaluate(`(()=>{const t=document.querySelector('#toast'),live=document.querySelector('#app-toast-live');return !t.hidden&&t.textContent.includes('No new DMI observations.')&&live.getAttribute('role')==='status'&&live.textContent.includes('No new DMI observations.')})()`),'Status text and live region independent of color');
  await visualViewport('182-waypoint-en-no-color','#analysis-weather-content .panel:has(.route-step)');
  await call('Emulation.setEmulatedVisionDeficiency',{type:'none'});
  const waypointAX=await call('Accessibility.getFullAXTree');
  assert.ok(waypointAX.nodes.some(n=>!n.ignored&&n.role?.value==='button'&&n.name?.value==='Retrieve DMI observations at the places'),'Named waypoint action in AX tree');
  await call('Emulation.setDeviceMetricsOverride',{width:640,height:450,deviceScaleFactor:2,mobile:false});
  await evaluate(`${waypointButton('en')}.scrollIntoView({block:'center',behavior:'instant'});${waypointButton('en')}.focus()`);
  assert.ok(await evaluate(`(()=>{const b=${waypointButton('en')},r=b.getBoundingClientRect();return b===document.activeElement&&r.width>0&&r.left>=-1&&r.right<=innerWidth+1&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('button')===b})()`),'Separate 2x reflow preserves focus and hit target');
  await sourceAuditViewport('182-waypoint-en-zoom-reflow');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await evaluate(`window.fetch=window.waypointFetchBefore;GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await call('Page.navigate',{url:'http://127.0.0.1:'+copyServer.address().port+'/?waypoint-reload=1'});
  await eventually(()=>evaluate(`document.readyState==='complete'&&location.search==='?waypoint-reload=1'&&!document.querySelector('#app-shell').inert`),'Waypoint persisted reload');
  assert.deepEqual(await readWaypoint(),waypointWeather);
  console.log('PASS waypoint button real Chromium, partial DMI source retention, no repeat pressure request, DA/EN and primary reload');

  // #183: actual endpoint rows and source information from synthetic persisted waves.
  const waveBefore=await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries.filter(e=>['engine-copy-0-0','engine-copy-0-1','engine-copy-0-2'].includes(e.id)).map(e=>[e.id,e.departureWave]))()`);
  assert.equal(waveBefore.find(e=>e[0]==='engine-copy-0-1')[1].height,0);
  assert.equal(waveBefore.find(e=>e[0]==='engine-copy-0-2')[1].height,1.5);
  await evaluate(`document.querySelector('nav [data-view=analysis]').click()`);
  for(const [i,da,en] of [[0,'Ingen modeldata','No model data'],[1,'0 m · Roligt','0 m · Calm'],[2,'1,5 m · Moderat sø','1,5 m · Moderate seas']]){
   await evaluate(`(()=>{const q=s=>document.querySelector(s);q('#analysis-trip-current').click();q('#analysis-trip-options [data-id=engine-copy-0-${i}]').click()})()`);
   for(const [language,label,value,missing] of [['da','Bølgeforhold',da,'Ingen modeldata'],['en','Wave conditions',en,'No model data']]){
    await evaluate(`GracePreferences.apply({language:'${language}',display:'normal'},{save:false})`);
    await eventually(()=>evaluate(`(()=>{const q=s=>document.querySelector('#analysis-weather-content [data-weather-type=wave] '+s);return q('th')?.textContent.trim()===${JSON.stringify(label)}&&q('[data-endpoint=dep] strong')?.textContent===${JSON.stringify(value)}&&q('[data-endpoint=arr] strong')?.textContent===${JSON.stringify(missing)};})()`),'Actual wave endpoint row '+i+' '+language);
    assert.equal(await evaluate(`document.querySelector('#analysis-weather-content [data-weather-type=wave] .endpoint-info-trigger').getAttribute('aria-label')`),language==='da'?'Forklaring: Bølgeforhold':'Explanation: Wave conditions');
    for(const width of [390,1440]){
     await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<800});
     await visualEvidence('183-wave-'+i+'-'+language+'-'+width,'#analysis-weather-content [data-weather-type=wave]');
    }
    if(i===2){
     await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
     await evaluate(`(()=>{document.documentElement.style.fontSize='30px';const b=document.querySelector('#analysis-weather-content [data-weather-type=wave] .endpoint-info-trigger');b.scrollIntoView({block:'center',behavior:'instant'});b.focus()})()`);
     assert.ok(await evaluate(`(()=>{const b=document.querySelector('#analysis-weather-content [data-weather-type=wave] .endpoint-info-trigger'),r=b.getBoundingClientRect();return b===document.activeElement&&r.width>=44&&r.height>=44&&r.left>=0&&r.right<=innerWidth+1&&b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))})()`),'Wave explanation fits and receives unobscured focus at 200% text');
     assert.ok(await evaluate(`(()=>{const w=document.querySelector('#analysis-weather-content .analysis-endpoint-table-scroll'),r=w.getBoundingClientRect(),t=w.querySelector('table'),row=t.querySelector('[data-weather-type=wave]');return r.right<=innerWidth+1&&r.left>=0&&w.scrollWidth>w.clientWidth&&getComputedStyle(row.querySelector('td')).overflowWrap==='normal'&&row.querySelector('td').getBoundingClientRect().width>=120})()`),'Enlarged wave comparison scrolls in its own region with readable columns');
     await sourceAuditViewport('183-wave-enlarged-'+language);
     await evaluate(`(()=>{const w=document.querySelector('#analysis-weather-content .analysis-endpoint-table-scroll');w.scrollLeft=w.scrollWidth})()`);
     await sourceAuditViewport('183-wave-enlarged-'+language+'-end');
     await evaluate(`document.querySelector('#analysis-weather-content .analysis-endpoint-table-scroll').scrollLeft=0;document.documentElement.style.fontSize=''`);
    }
    if(i>0){
     await evaluate(`document.querySelector('#analysis-weather-content .analysis-endpoint-sources').open=true`);
     await eventually(()=>evaluate(`document.querySelector('#analysis-weather-content .analysis-endpoint-sources').textContent.includes(${JSON.stringify(language==='da'?'Modelpunkt 0 km fra havnen':'Model point 0 km from harbour')})`),'Wave model source translated without changing distance');
     await eventually(()=>evaluate(`[...document.querySelectorAll('#analysis-weather-content .analysis-endpoint-source-grid h3')].map(e=>e.firstElementChild.textContent).join('|')===${JSON.stringify(language==='da'?'Afgang|Ankomst':'Departure|Arrival')}`),'Endpoint source headings localize while preserving harbour names');
    }
   }
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  assert.deepEqual(await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries.filter(e=>['engine-copy-0-0','engine-copy-0-1','engine-copy-0-2'].includes(e.id)).map(e=>[e.id,e.departureWave]))()`),waveBefore,'Language switching leaves saved waves intact');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  console.log('PASS #183 real bilingual wave data and no-data cells, zero, model source, responsive layouts and unchanged saved data');

  // #180: only the isolated synthetic copyServer profile is modified.
  // Delete the primary record, NOT the database, compatibility copy or marker.
  // The missing-primary recovery must be actionable even for an identical JSON.
  await evaluate(`document.querySelector('nav [data-view=log]').click()`);
  const missingPrimaryState=await evaluate(`(async()=>{const p=await GracePrimary.create(indexedDB).read(),key='Grace.Companion.Logbog.v1',raw=localStorage.getItem(key),marker=localStorage.getItem(key+'.indexeddb-revision');return {raw,marker,revision:p?.revision,primaryRaw:p?.raw}})()`);
  assert.ok(missingPrimaryState.raw&&missingPrimaryState.marker,'Isolated synthetic primary is migrated');
  assert.equal(missingPrimaryState.marker,missingPrimaryState.revision);
  assert.equal(missingPrimaryState.raw,missingPrimaryState.primaryRaw);
  await evaluate(`(async()=>{await new Promise((resolve,reject)=>{const req=indexedDB.open(GracePrimary.dbName,1);req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction(GracePrimary.storeName,'readwrite');tx.oncomplete=()=>{db.close();resolve();};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error);};tx.objectStore(GracePrimary.storeName).delete('primary');};});return true;})()`);
  assert.equal(await evaluate('GracePrimary.create(indexedDB).read()'),null);
  const missingUrl='http://127.0.0.1:'+copyServer.address().port+'/?missing-primary=1';
  await call('Page.navigate',{url:missingUrl});
  await eventually(()=>evaluate(`document.readyState==='complete'&&location.search==='?missing-primary=1'&&!document.querySelector('#app-shell').inert&&!document.querySelector('#storage-warning').hidden&&document.querySelector('#storage-warning').textContent.includes('kunne ikke findes')`),'Missing primary is recognized, not silently recreated');
  assert.match(await evaluate('GraceTripSyncStore.pauseReason()'),/Lokal lagring/);
  await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#storage-warning').textContent.includes('primary IndexedDB logbook could not be found')`),'Missing-primary warning is readable in English');
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  await eventually(()=>evaluate(`document.querySelector('#storage-warning').textContent.includes('kunne ikke findes')`),'Danish warning restored');
  const checkMissingOriginal=async()=>{
   const state=await evaluate(`(async()=>({primary:await GracePrimary.create(indexedDB).read(),raw:localStorage.getItem('Grace.Companion.Logbog.v1'),marker:localStorage.getItem('Grace.Companion.Logbog.v1.indexeddb-revision')}))()`);
   assert.equal(state.primary,null);assert.equal(state.raw,missingPrimaryState.raw);assert.equal(state.marker,missingPrimaryState.marker);
  };
  await checkMissingOriginal();
  await evaluate(`document.querySelector('nav [data-view=data]').click()`);
  const loadIdenticalBackup=async()=>{
   await evaluate(`(()=>{const input=document.querySelector('#import-input'),files=new DataTransfer();files.items.add(new File([${JSON.stringify(missingPrimaryState.raw)}],'synthetic-missing-primary.json',{type:'application/json'}));input.files=files.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
   await eventually(()=>evaluate(`!document.querySelector('#restore-choices').hidden&&!document.querySelector('#restore-file-summary').textContent.includes('Undersøger')`),'Synthetic backup inspected');
   await checkMissingOriginal();
  };
  await loadIdenticalBackup();
  await evaluate(`window.missingPrimaryConfirmations=[];window.confirm=message=>{window.missingPrimaryConfirmations.push(message);return false;}`);
  await click('restore-review');
  await eventually(()=>evaluate(`!document.querySelector('#restore-review').disabled`),'Cancelled restoration finishes');
  assert.ok(await evaluate(`window.missingPrimaryConfirmations.length>0`),'Identical backup must still offer an explicit primary-store recovery confirmation');
  await checkMissingOriginal();
  await loadIdenticalBackup();
  await evaluate(`window.confirm=message=>{window.missingPrimaryConfirmations.push(message);return true;}`);
  await click('restore-review');
  await eventually(()=>evaluate(`(async()=>!!(await GracePrimary.create(indexedDB).read())&&document.querySelector('#storage-warning').hidden)()`),'Explicit recovery must create a durable primary record and clear warning');
  const rebuilt=await evaluate(`(async()=>({record:await GracePrimary.create(indexedDB).read(),raw:localStorage.getItem('Grace.Companion.Logbog.v1'),marker:localStorage.getItem('Grace.Companion.Logbog.v1.indexeddb-revision')}))()`);
  assert.equal(rebuilt.raw,rebuilt.record.raw);assert.equal(rebuilt.marker,rebuilt.record.revision);
  assert.deepEqual(JSON.parse(rebuilt.raw).entries.map(x=>x.id).sort(),JSON.parse(missingPrimaryState.raw).entries.map(x=>x.id).sort());
  assert.equal(await evaluate('GraceTripSyncStore.pauseReason()'),'','Sync can resume only after validated primary recovery');
  await call('Page.navigate',{url:missingUrl});
  await eventually(()=>evaluate(`document.readyState==='complete'&&!document.querySelector('#app-shell').inert&&document.querySelector('#storage-warning').hidden`),'Recovery persists after reload');
  assert.deepEqual((await evaluate('GracePrimary.create(indexedDB).read()')).raw,rebuilt.raw);
  console.log('PASS missing primary with migration marker: original preserved, explicit cancel/recovery of identical backup, durable record and reload');
  // The earlier mirror must remain retrievable even after the primary/mirror
  // are subsequently replaced. Test both absent and unreadable mirrors.
  const readOriginals=()=>evaluate('(async()=> (await GraceStorageRecovery.create(indexedDB,()=>null).read()).originals)()');
  assert.ok((await readOriginals()).some(item=>item.raw===missingPrimaryState.raw),'Exact original archived separately');
  for(const kind of ['absent','unreadable']){
   const badRaw=kind==='absent'?null:'{synthetic damaged original';
   await evaluate(`(async()=>{const key='Grace.Companion.Logbog.v1',raw=${JSON.stringify(badRaw)};await new Promise((resolve,reject)=>{const req=indexedDB.open(GracePrimary.dbName,1);req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction(GracePrimary.storeName,'readwrite');tx.oncomplete=()=>{db.close();raw===null?localStorage.removeItem(key):localStorage.setItem(key,raw);resolve();};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error);};tx.objectStore(GracePrimary.storeName).delete('primary');};});return true;})()`);
   const url='http://127.0.0.1:'+copyServer.address().port+'/?missing-primary='+kind;
   await call('Page.navigate',{url});
   await eventually(()=>evaluate(`document.readyState==='complete'&&location.search==='?missing-primary=${kind}'&&!document.querySelector('#app-shell').inert&&!document.querySelector('#storage-warning').hidden&&document.querySelector('#storage-warning').textContent.includes('kunne ikke findes')`),'Known missing primary: '+kind);
   assert.equal(await evaluate('GracePrimary.create(indexedDB).read()'),null);
   assert.equal(await evaluate(`document.querySelector('#recovery-repair').hidden`),true,'Alternate repair cannot write directly to blocked compatibility storage');
   await evaluate(`document.querySelector('nav [data-view=data]').click()`);
   await evaluate(`(()=>{const input=document.querySelector('#import-input'),files=new DataTransfer();files.items.add(new File([${JSON.stringify(missingPrimaryState.raw)}],'synthetic-recovery.json',{type:'application/json'}));input.files=files.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()`);
   await eventually(()=>evaluate(`!document.querySelector('#restore-choices').hidden&&document.querySelector('#import-mode').value==='replace'`),'Only complete replacement is offered for '+kind);
   assert.equal(await evaluate(`document.querySelector('[data-restore-mode=merge]').hidden`),true);
   for(const width of [390,1440]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:width===390?844:900,deviceScaleFactor:1,mobile:width===390});
    const layout=await evaluate(`(()=>{const e=document.querySelector('#restore-review'),r=e.getBoundingClientRect();return {width:r.width,height:r.height,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};})()`);
    assert.ok(layout.width>=44&&layout.height>=44&&layout.overflow<=1,'Accessible restore action without horizontal overflow: '+kind+' '+width);
    await visualEvidence('180-'+kind+'-restore-'+width,'#restore-choices');
   }
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   if(kind==='absent'){
    // Check the changed recovery controls, not just the central Data page.
    const recoveryLayout=()=>evaluate(`(()=>{const root=document.documentElement,q=s=>document.querySelector(s),panel=q('#restore-choices'),button=q('#restore-review'),r=button.getBoundingClientRect();return panel.getClientRects().length>0&&panel.scrollWidth<=panel.clientWidth+1&&root.scrollWidth<=root.clientWidth+1&&r.width>=44&&r.height>=44&&r.right<=root.clientWidth+1;})()`);
    await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
    await eventually(()=>evaluate(`document.querySelector('#restore-review').textContent.trim()==='Review changes'&&document.querySelector('[data-restore-mode=replace] strong').textContent==='Replace the entire logbook'`),'English replacement option and action');
    await visualEvidence('180-absent-restore-en-390','#restore-choices');
    await call('Emulation.setEmulatedVisionDeficiency',{type:'achromatopsia'});
    assert.ok(await evaluate(`document.querySelector('[data-restore-mode=replace] input').checked&&!document.querySelector('#stage6-restore-warning').hidden&&document.querySelector('#stage6-restore-warning').textContent.includes('separate confirmation')`),'Replacement risk conveyed by text and selected radio without color');
    await visualEvidence('180-absent-restore-no-color','#restore-choices');
    await call('Emulation.setEmulatedVisionDeficiency',{type:'none'});
    const recoveryAX=await call('Accessibility.getFullAXTree');
    assert.ok(recoveryAX.nodes.some(n=>!n.ignored&&n.role?.value==='radio'&&n.name?.value.includes('Replace the entire logbook')),'Named replacement radio');
    assert.ok(recoveryAX.nodes.some(n=>!n.ignored&&n.role?.value==='button'&&n.name?.value==='Review changes'),'Named review button');
    for(const [width,height,font,dpr] of [[1280,900,30,1],[640,450,15,2]]){
     await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:dpr,mobile:false});
     await evaluate(`document.documentElement.style.fontSize='${font}px'`);
     for(const language of ['da','en']){
      await evaluate(`GracePreferences.apply({language:'${language}',display:'normal'},{save:false})`);
      await eventually(recoveryLayout,'Recovery controls fit '+language+' '+width+' '+font);
      await visualEvidence('180-absent-restore-'+language+'-reflow-'+width,'#restore-choices');
      // A section taller than the viewport must be readable by scrolling.
      // Capture the heading and review button independently below sticky navigation.
      for(const [part,selector] of [['heading','#restore-choices h3'],['action','#restore-review']]){
       await evaluate(`(async()=>{const e=document.querySelector('${selector}');e.scrollIntoView({block:'center',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));})()`);
       assert.ok(await evaluate(`(()=>{const e=document.querySelector('${selector}'),r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.top>=0&&r.bottom<=innerHeight+1&&e.contains(hit);})()`),'Recovery '+part+' can be scrolled into unobscured view '+language+' '+width);
       await sourceAuditViewport('180-absent-restore-'+language+'-'+width+'-'+part);
      }
     }
    }
    await evaluate(`document.documentElement.style.removeProperty('font-size');GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
    await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await evaluate(`window.confirm=()=>false;document.querySelector('#restore-review').focus()`);
    assert.equal(await evaluate(`document.activeElement.id`),'restore-review');
    await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
    await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
    await eventually(()=>evaluate(`document.querySelector('#import-result').textContent.includes('annulleret')`),'Keyboard triggers cancellable review');
   }else{await evaluate(`window.confirm=()=>false`);await click('restore-review');}
   await eventually(()=>evaluate(`!document.querySelector('#restore-review').disabled`),'Cancel finishes: '+kind);
   assert.equal(await evaluate('GracePrimary.create(indexedDB).read()'),null);
   assert.equal(await evaluate(`localStorage.getItem('Grace.Companion.Logbog.v1')`),badRaw);
   await evaluate(`window.confirm=()=>true`);await click('restore-review');
   await eventually(()=>evaluate(`(async()=>!!(await GracePrimary.create(indexedDB).read())&&document.querySelector('#storage-warning').hidden)()`),'Selected backup creates durable record: '+kind);
   const restored=await evaluate(`(async()=>({primary:await GracePrimary.create(indexedDB).read(),raw:localStorage.getItem('Grace.Companion.Logbog.v1'),marker:localStorage.getItem('Grace.Companion.Logbog.v1.indexeddb-revision')}))()`);
   assert.equal(restored.primary.raw,restored.raw);assert.equal(restored.primary.revision,restored.marker);
   assert.deepEqual(JSON.parse(restored.raw).entries.map(x=>x.id).sort(),JSON.parse(missingPrimaryState.raw).entries.map(x=>x.id).sort());
   if(badRaw!==null)assert.ok((await readOriginals()).some(item=>item.raw===badRaw),'Unreadable bytes retained exactly');
   assert.ok((await readOriginals()).some(item=>item.raw===missingPrimaryState.raw),'Earlier original not overwritten');
   await call('Page.navigate',{url});
   await eventually(()=>evaluate(`document.readyState==='complete'&&!document.querySelector('#app-shell').inert&&document.querySelector('#storage-warning').hidden`),'Recovered '+kind+' mirror survives reload');
   assert.equal((await evaluate('GracePrimary.create(indexedDB).read()')).raw,restored.raw);
   assert.equal(await evaluate(`document.querySelector('#recovery-originals').hidden`),false);
   await evaluate(`document.querySelector('nav [data-view=data]').click();document.querySelector('#stage6-storage').open=true;document.querySelector('#recovery-details').open=true;`);
   await visualEvidence('180-'+kind+'-archive-mobile','#recovery-details');
   await evaluate(`GracePreferences.apply({language:'en',display:'normal'},{save:false})`);
   await eventually(()=>evaluate(`document.querySelector('#recovery-originals').textContent.trim()==='Download preserved original data'`),'Original export label translated');
   if(kind==='absent'){
    await visualEvidence('180-absent-archive-en-390','#recovery-details');
    await call('Emulation.setDeviceMetricsOverride',{width:640,height:450,deviceScaleFactor:2,mobile:false});
    await evaluate(`document.documentElement.style.fontSize='30px'`);
    await eventually(()=>evaluate(`(()=>{const p=document.querySelector('#recovery-details'),b=document.querySelector('#recovery-originals'),r=b.getBoundingClientRect();return p.scrollWidth<=p.clientWidth+1&&r.width>=44&&r.height>=44&&r.right<=document.documentElement.clientWidth+1;})()`),'Original download fits enlarged text');
    await visualEvidence('180-absent-archive-en-reflow','#recovery-details');
    for(const [part,selector] of [['heading','#recovery-details summary'],['action','#recovery-originals']]){
     await evaluate(`(async()=>{const e=document.querySelector('${selector}');e.scrollIntoView({block:'center',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));})()`);
     assert.ok(await evaluate(`(()=>{const e=document.querySelector('${selector}'),r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.top>=0&&r.bottom<=innerHeight+1&&e.contains(hit);})()`),'Archive '+part+' can be scrolled into unobscured view');
     await sourceAuditViewport('180-absent-archive-en-reflow-'+part);
    }
    await evaluate(`document.documentElement.style.removeProperty('font-size')`);
    await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   }
   await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  }
  console.log('PASS missing primary: absent and unreadable mirrors, selected backup, cancel, original archive retention and reload');
  console.log('PASS missing primary recovery controls: bilingual rendering, color independence, named AX controls, Enter cancellation, 200% text and 2x reflow');

  // #181: save a fictional vessel in the actual settings form, reopen, and check both languages.
  const brandingName='Fiktiv Testbåd',brandingExpected=brandingName+' Companion';
  const brandingBefore=await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries)()`);
  await evaluate(`(()=>{document.querySelector('nav [data-view=help]').click();const e=document.querySelector('#profile-vessel'),section=e.closest('[data-about-section]');if(section)document.querySelector('#stage7-about-nav [data-about-jump="'+section.id+'"]')?.click();const details=e.closest('details');if(details)details.open=true;})()`);
  await evaluate(`(()=>{const e=document.querySelector('#profile-vessel');e.value=${JSON.stringify(brandingName)};e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#settings-save-all').click()})()`);
  await eventually(()=>evaluate(`document.title===${JSON.stringify(brandingExpected)} && document.querySelector('#sidebar-companion').textContent===document.title`),'Saved fictional app name');
  await call('Page.navigate',{url:'http://127.0.0.1:'+copyServer.address().port+'/?branding=1'});
  await eventually(()=>evaluate(`document.readyState==='complete'&&!document.querySelector('#app-shell').inert&&document.title===${JSON.stringify(brandingExpected)}`),'Saved name survives reopening');
  await evaluate(`document.querySelector('nav [data-view=help]').click()`);
  for(const [language,prefix] of [['da','Om'],['en','About']]){
   await evaluate(`GracePreferences.apply({language:${JSON.stringify(language)},display:'normal'},{save:false})`);
   await eventually(()=>evaluate(`document.querySelector('#view-help h1').textContent===${JSON.stringify(prefix+' '+brandingExpected)}`),'About title agrees with saved app name in '+language);
   for(const width of [390,1440]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<800});
    assert.ok(await evaluate(`(()=>{const h=document.querySelector('#view-help h1');return h.getBoundingClientRect().width>0&&h.scrollWidth<=h.clientWidth+1&&h.querySelector('[data-app-name]').textContent===document.title&&document.querySelector('#sidebar-companion').textContent===document.title})()`),'Dynamic title fits '+width+' '+language);
    await evaluate(`document.querySelector('#view-help h1').scrollIntoView({block:'center',behavior:'instant'})`);
    await visualEvidence('181-branding-'+language+'-'+width,'#view-help h1');
    await sourceAuditViewport('181-branding-viewport-'+language+'-'+width);
   }
   await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
   await evaluate(`document.documentElement.style.fontSize='30px';document.querySelector('#view-help h1').scrollIntoView({block:'center',behavior:'instant'})`);
   assert.ok(await evaluate(`(()=>{const h=document.querySelector('#view-help h1'),r=h.getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth+1&&h.scrollWidth<=h.clientWidth+1})()`),'Dynamic heading fits 200% text in '+language);
   await visualEvidence('181-branding-enlarged-'+language,'#view-help h1');
   await evaluate(`document.documentElement.style.fontSize=''`);
  }
  await evaluate(`GracePreferences.apply({language:'da',display:'normal'},{save:false})`);
  assert.deepEqual(await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries)()`),brandingBefore,'Changing vessel name leaves voyage records unchanged');
  // The actual profile input permits 60 characters; an unbroken fictional name must fit the heading.
  const longestBrand='A'.repeat(60);
  await evaluate(`(()=>{const e=document.querySelector('#profile-vessel'),section=e.closest('[data-about-section]');if(section)document.querySelector('#stage7-about-nav [data-about-jump="'+section.id+'"]')?.click();const details=e.closest('details');if(details)details.open=true;e.value=${JSON.stringify(longestBrand)};e.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#settings-save-all').click()})()`);
  await eventually(()=>evaluate(`document.querySelector('#view-help h1 [data-app-name]').textContent===${JSON.stringify(longestBrand+' Companion')}`),'Actual maximum length name saved');
  for(const width of [320,390,1440]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<800});
   assert.ok(await evaluate(`(()=>{const h=document.querySelector('#view-help h1'),r=h.getBoundingClientRect();return r.width>0&&h.scrollWidth<=h.clientWidth+1&&r.right<=innerWidth+1})()`),'Maximum length title wraps at '+width);
   await visualEvidence('181-long-name-'+width,'#view-help h1');
  }
  assert.deepEqual(await evaluate(`(async()=>JSON.parse((await GracePrimary.create(indexedDB).read()).raw).entries)()`),brandingBefore,'Maximum-length name does not modify voyages');
  console.log('PASS #181 real settings save, reload, Danish and English app name, responsive heading and unchanged voyages');
  await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});

  assert.deepEqual(exceptions,[],'Uncaught browser errors');assert.deepEqual(localFailures,[],'Missing local assets');
  console.log('PASS real Chromium: fresh app, desktop/mobile banner, navigation, all '+count+' offline assets and offline reload');
 }finally{
  socket?.close();child?.kill();server.close();drillServer.close();sleepServer.close();stationServer.close();meterServer.close();copyServer.close();await delay(250);
  try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
 }
})().catch(err=>{console.error(err);process.exitCode=1;});

