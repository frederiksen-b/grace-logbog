'use strict';
// Real browser smoke test on a completely empty, temporary profile.
// No Firebase login, weather data or private logbook is used.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const root=__dirname,delay=ms=>new Promise(r=>setTimeout(r,ms));
const version=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<span id="app-version">([^<]+)<\/span>/)[1];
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
  await call('Page.navigate',{url:origin+'/?browser-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && !!document.querySelector("#view-log:not([hidden])") && typeof GraceLog!=="undefined"'),'App did not initialize');
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  const banner=()=>evaluate('(()=>{const b=document.querySelector("main>section:not([hidden]) .section-banner"),r=b?.getBoundingClientRect();return r&&{left:r.left,right:r.right,width:r.width,viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth}})()');
  const checkBanner=async name=>{
   const b=await banner();assert.ok(b&&b.width>0,name+' banner missing');
   assert.ok(b.left>=-1&&b.right<=b.viewport+1,name+' banner outside viewport: '+JSON.stringify(b));
  };
  await eventually(()=>evaluate('document.querySelector("#view-log .section-photo").complete && document.querySelector("#view-log .section-photo").naturalWidth>0'),'Log photo not loaded');
  await checkBanner('Logbook at 390px');
  // Exercise the real navigation events at the mobile width.
  for(const name of ['analysis','stats','ports','trim','boat','safety','data','log']){
   await evaluate('document.querySelector("nav [data-view='+name+']").click()');
   await eventually(()=>evaluate('!document.querySelector("#view-'+name+'").hidden'),name+' view did not open');
   await checkBanner(name+' at 390px');
  }
  await call('Emulation.setDeviceMetricsOverride',{width:320,height:740,deviceScaleFactor:1,mobile:true});
  await checkBanner('Logbook at 320px');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await checkBanner('Logbook at 1440px');
  // All assets must be in the actual worker cache, before disabling network.
  await eventually(()=>evaluate('!!navigator.serviceWorker.controller'),'Service worker did not claim app',30000);
  const expected=fs.readFileSync(path.join(root,'sw.js'),'utf8').match(/const assets = (\[[^\n]+\])/)[1];
  const count=eval(expected).length;
  const cached=await evaluate('(async()=>{const keys=await caches.keys();const c=await caches.open(keys.find(k=>k.startsWith("grace-logbog:")));return (await c.keys()).length})()');
  assert.equal(cached,count,'Incomplete offline cache');
  await call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  await call('Page.navigate',{url:origin+'/?offline-smoke=1'});
  await eventually(()=>evaluate('document.readyState==="complete" && location.search==="?offline-smoke=1" && typeof GraceLog!=="undefined" && document.querySelector("#view-log .section-photo")?.naturalWidth>0'),'Offline query navigation did not reload',20000);
  assert.equal(await evaluate('document.querySelector("#app-version").textContent.trim()'),version);
  assert.deepEqual(exceptions,[],'Uncaught browser errors');assert.deepEqual(localFailures,[],'Missing local assets');
  console.log('PASS real Chromium: fresh app, desktop/mobile banner, navigation, all '+count+' offline assets and offline reload');
 }finally{
  socket?.close();child?.kill();server.close();await delay(250);
  try{fs.rmSync(profile,{recursive:true,force:true});}catch{}
 }
})().catch(err=>{console.error(err);process.exitCode=1;});
