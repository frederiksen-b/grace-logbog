'use strict';
// Run with Node.js 20+ : node grace-regression-tests.cjs
// All fixtures are fictional; no browser, network, or private log data required.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{webcrypto}=require('node:crypto');
// Source counts are generated locally as part of the required release test.
// CI only verifies the committed result; it never silently rewrites a release.
const countMarker=/<!-- grace-source-counts:start -->[^\r\n]*?<!-- grace-source-counts:end -->/g;
const countLines=source=>source===''?0:source.split(/\r\n|\n|\r/).length-(/[\r\n]$/.test(source)?1:0);
const storageFiles=new Set(['grace-local-work.js','grace-primary.js','grace-storage.js','sw.js','grace-register-sync.mjs','trip-sync.mjs']);
function countCategory(file){
 const name=path.basename(file);
 if(/\.(html|css)$/i.test(name))return 'html';
 if(/\.cjs$/i.test(name)||/[-.]tests?\.(js|mjs)$/i.test(name))return 'tests';
 if(!/\.(js|mjs)$/i.test(name))return null;
 if(name==='grace-map-data.js')return 'geo';
 if(storageFiles.has(name)||/(?:^|[-.])(?:sync|storage|offline)(?:[-.]|$)/i.test(name))return 'storage';
 return 'app';
}
function countSources(dir){
 const counts={html:0,app:0,storage:0,tests:0,geo:0};
 function visit(folder){
  for(const entry of fs.readdirSync(folder,{withFileTypes:true})){
   if(entry.name.startsWith('.')||['node_modules','coverage','dist','build'].includes(entry.name)||folder===dir&&entry.name==='tools')continue;
   const file=path.join(folder,entry.name);
   if(entry.isDirectory())visit(file);
   else if(entry.isFile()){const category=countCategory(entry.name);if(category)counts[category]+=countLines(fs.readFileSync(file,'utf8'));}
  }
 }
 visit(dir);return {total:Object.values(counts).reduce((a,b)=>a+b,0),...counts};
}
function sourceCountHtml(html,version,counts){
 assert.match(version,/^\d+\.\d+\.\d+$/,'Release version must be numeric');
 assert.equal(html.match(/<span id="app-version">([^<]+)<\/span>/)?.[1],version,'Source counts and app must use the current release version');
 assert.equal([...html.matchAll(countMarker)].length,1,'Expected exactly one single-line source-count section');
 const labels=[['total','Linjer i alt','Total lines'],['html','HTML og CSS','HTML and CSS'],['app','JavaScript · app og beregninger','JavaScript · app and calculations'],['storage','Synkronisering og offline','Sync and offline'],['tests','Automatiske tests','Automated tests'],['geo','Geografiske data','Geographical data']];
 const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 const cards=labels.map(([key,da,en])=>'<div data-source-count="'+key+'"><strong>'+fmt(counts[key])+'</strong><span data-en="'+en+'">'+da+'</span></div>').join('');
 const block='<!-- grace-source-counts:start --><p id="code-count-version" class="small" data-en="Counted for version '+version+'">Optalt for version '+version+'</p><div id="code-counts" class="code-counts">'+cards+'</div><!-- grace-source-counts:end -->';
 return html.replace(countMarker,()=>block);
}
function prepareSourceCounts(root,{write=false}={}){
 const file=path.join(root,'index.html'),original=fs.readFileSync(file,'utf8'),version=JSON.parse(fs.readFileSync(path.join(root,'release.json'),'utf8')).version;
 const counts=countSources(root),expected=sourceCountHtml(original,version,counts);
 if(write&&expected!==original)fs.writeFileSync(file,expected);
 else assert.equal(original===expected,true,'Displayed source counts are stale. Run the required local release test to regenerate before uploading.');
 // The generated section must never itself change the physical line count.
 assert.deepEqual(countSources(root),counts,'Source count generation changed the line count');
 return {version,...counts};
}
function testSourceCounting(){
 assert.deepEqual(['','x','x\n','x\r\ny\r\n','\n\n','x\ry'].map(countLines),[0,1,1,2,2,2]);
 assert.equal(countCategory('trip-sync.mjs'),'storage');assert.equal(countCategory('grace-layout-tests.cjs'),'tests');assert.equal(countCategory('grace-map-data.js'),'geo');assert.equal(countCategory('new-feature.mjs'),'app');assert.equal(countCategory('photo.webp'),null);
 const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'grace-count-'));
 try{
  fs.writeFileSync(path.join(dir,'release.json'),'{"version":"1.2.3"}\n');
  const stale='<span id="app-version">1.2.3</span><!-- grace-source-counts:start -->old<!-- grace-source-counts:end -->\n';
  fs.writeFileSync(path.join(dir,'index.html'),stale);
  fs.writeFileSync(path.join(dir,'trip-sync.mjs'),'a\nb\n');
  fs.mkdirSync(path.join(dir,'features'));fs.writeFileSync(path.join(dir,'features','new.js'),'// new\n');
  fs.mkdirSync(path.join(dir,'node_modules'));fs.writeFileSync(path.join(dir,'node_modules','ignored.js'),'// ignored\n');
  fs.mkdirSync(path.join(dir,'tools'));fs.writeFileSync(path.join(dir,'tools','development.cjs'),'// development tooling is not app or test source\n');
  assert.throws(()=>prepareSourceCounts(dir),/source counts are stale/);
  assert.equal(fs.readFileSync(path.join(dir,'index.html'),'utf8'),stale,'Verification must not write');
  assert.deepEqual(prepareSourceCounts(dir,{write:true}),{version:'1.2.3',total:4,html:1,app:1,storage:2,tests:0,geo:0});
  assert.equal(prepareSourceCounts(dir).total,4);
  fs.appendFileSync(path.join(dir,'features','new.js'),'// another line\n');
  assert.throws(()=>prepareSourceCounts(dir),/source counts are stale/);
  assert.equal(prepareSourceCounts(dir,{write:true}).total,5);
  fs.writeFileSync(path.join(dir,'release.json'),'{"version":"1.2.4"}');
  assert.throws(()=>prepareSourceCounts(dir),/current release version/);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
if(!process.argv.includes('--clock')){
 testSourceCounting();
 const write=!process.env.GITHUB_ACTIONS&&!process.argv.includes('--check-source-counts');
 const counts=prepareSourceCounts(__dirname,{write});
 console.log('PASS source counts for '+counts.version+': '+JSON.stringify(counts));
 if(process.argv.includes('--check-source-counts')||process.argv.includes('--update-source-counts'))process.exit(0);
 // Use the existing test run, not a separate CI job or extra dependency.
 execFileSync(process.execPath,[path.join(__dirname,'tools','check-code.cjs')],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(__dirname,'tools','copy-audit.cjs')],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(__dirname,'tools','development-count.cjs'),'--test'],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(__dirname,'tools','development-count.cjs'),process.env.GITHUB_ACTIONS==='true'?'--check':'--check-snapshot'],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(__dirname,'tools','issue-audit-count.cjs')],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(__dirname,'tools','principle-review.cjs')],{stdio:'inherit'});

}
if(!process.argv.includes('--clock'))require('./tests/grace-branding-tests.cjs');
if(!process.argv.includes('--clock')){
 const ctx=vm.createContext({localStorage:{getItem:()=>JSON.stringify({language:'en',display:'normal'})}});
 vm.runInContext(fs.readFileSync(path.join(__dirname,'grace-preferences.js'),'utf8'),ctx);
 const t=ctx.GracePreferences.t;
 for(const [da,en] of [['Bølgeforhold','Wave conditions'],['Ingen modeldata','No model data'],['0 m · Roligt','0 m · Calm'],['0,5 m · Let sø','0,5 m · Slight seas'],['1,5 m · Moderat sø','1,5 m · Moderate seas'],['3 m · Grov sø','3 m · Rough seas'],['Forklaring: Bølgeforhold','Explanation: Wave conditions'],['DMI WAM · danske farvande · 01.01.2026 08:00 · Modelpunkt 0 km fra havnen','DMI WAM · Danish waters · 01.01.2026 08:00 · Model point 0 km from harbour'],['Open-Meteo Marine · DWD EWAM · 03.01.2026 08:00 · Modelpunkt 1,5 km fra havnen','Open-Meteo Marine · DWD EWAM · 03.01.2026 08:00 · Model point 1,5 km from harbour']])assert.equal(t(da),en);
 console.log('PASS #183 wave localization preserves missing vs zero, classification, source, timestamp and distance');
}
const root=__dirname,h=fs.readFileSync(path.join(root,'index.html'),'utf8'),read=name=>fs.readFileSync(path.join(root,name),'utf8'),core=read('grace-core.js'),app=read('grace-app.js');
const block=(a,b)=>{const start=app.indexOf(a),end=app.indexOf(b,start);assert.ok(start>=0&&end>start,a);return app.slice(start,end);};
const env={localStorage:{getItem:()=>null}};vm.createContext(env);vm.runInContext(core,env);const G=vm.runInContext('GraceLog',env);

{
 // The comparison is an informational view. Derive its rows against actual
 // payload builders and a synthetic local snapshot, not against live accounts.
 const completed={id:'completed',quickActive:false},active={id:'active',quickActive:true};
 const entries=[completed,active],crewNames=['Testperson'],standaloneNotes=[{id:'note',date:'2026-01-01',type:'notes',text:'Fiktivt notat'}];
 const synthetic={GraceLog:G,entries,crewNames,standaloneNotes,GracePorts:{getChanges:()=>[{id:'test-place'}]},hiddenRecentDestinations:['test'],boatSpecs:[{label:'test'}],BOAT_SPECS_REVISION:4,refuels:[{id:'test-refuel'}],maintenanceBook:{items:{test:{history:[]}}},maintenancePlan:{rows:[{id:'test-task'}],parts:[{id:'test-part'}],pictures:[{id:'test-picture'}]},backupMeta:{changes:0},GraceVessel:{profileKey:'profile'},logSettingsKey:'log',maintenanceKey:'intervals',projectProfileFields:['vessel','type','call','mmsi'],sidebarPreviewSeconds:3,sidebarIdleSeconds:30,readAutoNight:()=>({enabled:true,offset:15}),getLogSettings:()=>({home:'Testhavn'}),GracePreferences:{get:()=>({language:'da',display:'normal'})},maintenanceRows:()=>[{name:'test'}],GraceChecklist:{hasData:p=>p.rows.length>0},localStorage:{getItem:k=>JSON.stringify({profile:{vessel:'Testbåd',type:'',call:'',mmsi:''},log:{home:'Testhavn'},intervals:[{name:'test'}]}[k]??null)},cleanSyncRegister:(k,v)=>v,settingsDraftDirty:()=>false,startupComplete:true,storageWrites:0,recoveryReady:true,recoveryPending:false,storageOk:true,sameStorageRevision:()=>true,document:{querySelector:()=>null},lastStored:'synthetic',pendingTripDeletions:new Map()};
 vm.createContext(synthetic);
 const syncSnapshot=app.match(/  snapshot\(\)\{\n([\s\S]*?)\n  \},\n  clean\(raw\)/);
 assert.ok(syncSnapshot,'Find actual local sync snapshot');
 vm.runInContext(block('function backupPayload()','function ledgerResult(')+block('function projectBackupSettings()','function projectRecoveryGuide(')+app.match(/const syncSettingKeys=\{[^\n]+\};/)[0]+'\n'+block('function syncSettingsSnapshot()','function planFullIncoming(')+'\nconst window={GraceTripSyncStore:{snapshot(){'+syncSnapshot[1]+'}}};',synthetic);
 const json=JSON.parse(JSON.stringify(synthetic.backupPayload())),zipSettings=JSON.parse(JSON.stringify(synthetic.projectBackupSettings())),sync=JSON.parse(JSON.stringify(synthetic.fullSyncSnapshot()));
 assert.ok(app.includes('const data=JSON.parse(JSON.stringify(backupPayload()))'),'Local primary persistence uses the same saved payload');
 assert.ok(app.includes("['privat/logbog.json',JSON.stringify(backup,null,2)]")&&app.includes("['privat/indstillinger.json',JSON.stringify(settings,null,2)]")&&app.includes('backup=backupPayload()')&&app.includes('settings=projectBackupSettings()'),'ZIP includes both payloads');
 const puts=(obj,keys)=>keys.every(k=>Object.hasOwn(obj,k)),yes=b=>b?'yes':'no',synced=b=>b?'sync':'no';
 const row=(keys,settings=false)=>['yes',yes(puts(json,keys)),yes(puts(settings?zipSettings:json,keys)),synced(puts(sync.registers,keys))];
 const expected={
  completed:['yes',yes(json.entries.some(e=>e.id===completed.id)),yes(json.entries.some(e=>e.id===completed.id)),synced(sync.trips.some(e=>e.id===completed.id))],
  active:['yes',yes(json.entries.some(e=>e.id===active.id)),yes(json.entries.some(e=>e.id===active.id)),synced(sync.trips.some(e=>e.id===active.id))],
  refuels:row(['refuels']),'notes-crew':row(['standaloneNotes','crewNames']),places:row(['portChanges','hiddenRecentDestinations']),maintenance:row(['boatSpecs','maintenanceBook','maintenancePlan']),
  settings:row(['boatProfile','logSettings','maintenanceIntervals'],true),
  display:row(['displayPreferences','sidebarPreviewSeconds','sidebarIdleSeconds','autoNight'],true),
  drafts:row(['drafts','history']),session:row(['session'])
 };
 const matrix=h.match(/<details class="info-box" id="backup-scope-details">([\s\S]*?)<\/details>/);
 assert.ok(matrix,'Backup matrix must be present, closed by default');
 const actual=Object.fromEntries([...matrix[1].matchAll(/<tr role="row" data-backup-scope="([^"]+)">([\s\S]*?)<\/tr>/g)].map(([,id,markup])=>[id,[...markup.matchAll(/data-coverage="([^"]+)"/g)].map(m=>m[1])]));
 assert.deepEqual(actual,expected,'All backup matrix cells match the actual export and sync scope');
 assert.ok(!puts(json,['displayPreferences'])&&!puts(zipSettings,['session'])&&!puts(zipSettings,['drafts'])&&!puts(sync.registers,['displayPreferences']));
 assert.ok(read('grace-local-work.js').includes("write('drafts'")&&read('grace-local-work.js').includes("write('history'")&&read('trip-sync.mjs').includes('localStorage.setItem(sessionKey'),'Local-only rows really are locally stored');
 assert.match(matrix[1],/requires access to the register, sign-in and successful synchronisation/);
 assert.match(matrix[1],/not whether a copy has been saved/);
 console.log('PASS backup scope matrix: ten rows reflect saved JSON, ZIP settings, conditional sync, active voyage and local-only work and session');
}

{
 const settings={localStorage:{getItem:()=>JSON.stringify({language:'en',display:'normal'})}};
 vm.createContext(settings);vm.runInContext(read('grace-preferences.js'),settings);
 const p=settings.GracePreferences,legacy='Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang · 18.00.';
 const da='Sejladser er synkroniseret. Øvrige registre afventer Firebase-adgang · 18:00.';
 assert.equal(p.syncStatusCopy(legacy),da);assert.equal(p.syncStatusCopy(da),da);
 assert.equal(p.t(legacy,'trip-sync-status'),'Voyages are synchronised. Other registers are awaiting Firebase access · 18:00.');
 assert.equal(p.syncStatusCopy('Eget notat; behold teksten'),'Eget notat; behold teksten');
 console.log('PASS isolated sync status copy preserves the partial-access condition, timestamp and unrelated text');
}

{
 const plain=v=>JSON.parse(JSON.stringify(v));
 assert.deepEqual(plain(G.refuellingStats([{fuelAdded:12},{fuelAdded:0},{fuelAdded:null}],[{litres:5}])),{tripCount:1,standaloneCount:1,count:2,litres:17,known:true,zeroCount:1,missingCount:1});
 assert.deepEqual(plain(G.refuellingStats([{fuelAdded:null}])),{tripCount:0,standaloneCount:0,count:0,litres:0,known:false,zeroCount:0,missingCount:1});
 assert.equal(G.refuellingStats([{fuelAdded:0}]).known,true);
 const roster=['Hans','Åse','Bette','Eva','Clara','Dora'];
 const ranked=plain(G.rankedCrew(roster,[['Eva','Eva','Bette'],['Eva','Hans'],['Clara','Bette'],['Hans']],['Åse']));
 assert.deepEqual(ranked.all,['Bette','Eva','Hans','Clara','Dora','Åse']);
 assert.deepEqual(ranked.compact,['Bette','Eva','Hans','Clara','Åse']);
 assert.deepEqual(plain(G.rankedCrew([],[],['Ny'])),{all:['Ny'],compact:['Ny']});
 assert.deepEqual(plain(G.rankedCrew([],[])),{all:[],compact:[]});
 console.log('PASS actual positive refuellings, unknown vs zero, standalone fills, crew ranking and selected names');
}
{
 const context={GraceLog:G};vm.createContext(context);vm.runInContext(block('function logCardDescription','function logCompactRoute'),context);
 const describe=(e,start,end,via=[],destination='')=>JSON.parse(JSON.stringify(context.logCardDescription(e,start,end,via,destination)));
 const evening={depart:'2026-07-12T19:00',arrive:'2026-07-12T23:00'};
 assert.deepEqual(describe(evening,'Havn A','Havn A',['Havn B','Havn B','Havn A']),{da:'Aftentur via Havn B',en:'Evening trip via Havn B',routeDa:'Rundtur fra Havn A',routeEn:'Round trip from Havn A',remaining:[]});
 assert.equal(describe({depart:'2026-07-12T10:00',arrive:'2026-07-12T11:00'},'Havn A','Havn B').da,'Formiddagstur til Havn B');
 assert.deepEqual(describe(evening,'Havn A','Havn A',[],'Havn B'),{da:'Aftentur · destination Havn B',en:'Evening trip · destination Havn B',routeDa:'Rundtur fra Havn A',routeEn:'Round trip from Havn A',remaining:[]});
 assert.equal(describe({depart:'2026-07-12T23:00',arrive:'2026-07-13T01:00'},'Havn A','Havn A').da,'Nattur fra Havn A');
 assert.equal(describe({arrive:'2026-07-12T12:00'},'Havn A','').da,'Sejltur fra Havn A');
 assert.equal(describe({depart:'2026-07-12T10:00',quickActive:true},'Havn A','Havn B').da,'I gang · mod Havn B');
 assert.equal(describe(evening,'Havn A','Havn B',['Havn C']).remaining[0],'Havn C');
 console.log('PASS locally derived voyage card titles: time of day, round trip, waypoints, route, language, midnight and active trip');
}

if(process.argv.includes('--clock')){
 assert.equal(G.elapsedHours('2026-03-29T01:30','2026-03-29T04:30'),2);
 assert.equal(G.elapsedHours('2026-10-25T01:30','2026-10-25T04:30'),4);
 assert.equal(G.elapsedHours('2026-07-12T07:30','2026-07-12T18:36'),11.1);
 assert.equal(G.elapsedHours('2026-03-29T02:30','2026-03-29T04:30'),null);
 assert.equal(G.elapsedHours('2026-10-25T02:30','2026-10-25T04:30'),null);
 assert.equal(G.danishUtcChoices('2026-10-25T02:30').length,2);
 assert.equal(G.danishLocalTime(Date.parse('2026-07-12T05:30Z')),'2026-07-12T07:30');
 assert.equal(G.fullTripHourBounds('2026-07-12T07:30','2026-07-12T18:36').count,10);
 console.log('PASS clock '+process.env.TZ);process.exit(0);
}
{
 const ux=require('./grace-ux.js');let mutations=0,value='';
 const node={dataset:{},get textContent(){return value},set textContent(v){mutations++;value=v;}};
 assert.equal(ux.setStatusText(node,'To registreringer','Two records'),true);
 assert.equal(ux.setStatusText(node,'To registreringer','Two records'),false);
 assert.equal(mutations,1);assert.equal(value,'To registreringer');
 assert.equal(ux.setStatusText(node,'Ingen registreringer','No records'),true);
 assert.equal(mutations,2);assert.equal(node.dataset.en,'No records');
 assert.equal(ux.setStatusText(node,'',''),true);assert.equal(mutations,3);
 for(const id of ['app-storage-live','app-save-live','app-toast-live','latest-fuel-live','backup-scope-live','maintenance-results-live','maintenance-notice-live','form-error-live']){
  const markup=h.match(new RegExp('<[^>]*id="'+id+'"[\\s\\S]*?>'))?.[0];assert.ok(markup,id);
  assert.match(markup,/role="(?:status|alert)"/);assert.match(markup,/aria-atomic="true"/);assert.doesNotMatch(markup,/\bhidden(?:[\s=>]|$)/);
 }
 assert.match(h,/<div id="storage-warning" class="notice error" hidden>/);
 assert.doesNotMatch(h,/<span[^>]*id="cockpit-status"[^>]*role=/);
 console.log('PASS status message model: persistent named live regions, single storage alert, unchanged messages do not rewrite DOM');
}

{
 const ux=require('./grace-ux.js'),now=6000000,forecast={capturedAt:now-60000,requested:{lat:1,lon:2},rows:[{at:now+3600000}]};
 assert.deepEqual(ux.forecastFreshness(forecast,{pos:{lat:1,lon:2},at:now},now,()=>0),{age:1,expired:false,current:true,distance:0});
 assert.equal(ux.forecastFreshness(forecast,{pos:{lat:1,lon:2},at:now-660000},now,()=>0).distance,null);
 assert.equal(ux.forecastFreshness({...forecast,capturedAt:now-660000},null,now,()=>0).current,false);
 assert.equal(ux.forecastFreshness({...forecast,rows:[{at:now-1}]},null,now,()=>0).expired,true);
 assert.equal(ux.forecastFreshness(null,null,now,()=>0).age,null);
 assert.equal(ux.historyAutoPolicy(true,false,false),true);
 assert.equal(ux.historyAutoPolicy(false,false,false),false);
 assert.equal(ux.historyAutoPolicy(true,true,false),false);
 assert.equal(ux.historyAutoPolicy(false,true,true),true);
 const compare=(value,limit,status)=>ux.windLimitComparison({value,limit,status});
 assert.deepEqual(compare(6.7,7,'clear'),{direction:'below',difference:0.3});
 assert.deepEqual(compare(7.8,7,'exceeded'),{direction:'above',difference:0.8});
 assert.deepEqual(compare(7,7,'clear'),{direction:'same',difference:0});
 assert.deepEqual(compare(7.01,7,'exceeded'),{direction:'above',difference:0});
 assert.deepEqual(compare(6.7,7,'unknown'),{direction:'incomplete',difference:null});
 assert.deepEqual(compare(null,7,'unknown'),{direction:'missing',difference:null});
 assert.deepEqual(compare(6.1,8.6,'clear'),{direction:'below',difference:2.5});
 assert.deepEqual(compare(0,0,'clear'),{direction:'same',difference:0});
 assert.equal(ux.windLimitTone({value:6.2,limit:7,status:'clear'}),'clear');
 assert.equal(ux.windLimitTone({value:4.6,limit:8.6,status:'clear'}),'clear');
 assert.equal(ux.windLimitTone({value:7.01,limit:7,status:'exceeded'}),'exceeded');
 assert.equal(ux.windLimitTone({value:7,limit:7,status:'clear'}),'near');
 assert.equal(ux.windLimitTone({value:6.2,limit:7,status:'unknown'}),'unknown');
 assert.equal(ux.windLimitTone({value:6.6,limit:7,status:'clear'}),'clear');
 assert.equal(ux.weatherIconKind('DMI-måling · 10-min middelvind'),'wind');
 assert.equal(ux.weatherIconKind('DMI-vejrudsigt · vindstød'),'gust');
 assert.equal(ux.weatherIconKind('DMI-måling · registrerede lyn'),'lightning');
 assert.equal(ux.weatherIconKind('DMI-vejrudsigt · torden'),'thunder');
 assert.equal(ux.weatherIconKind('Lufttrykstendens'),'pressure');
 assert.equal(ux.weatherIconKind('Tryktendens · 3 timer'),'pressure');
 assert.equal(ux.weatherIconKind('Sigtbarhed'),'visibility');
 assert.equal(new Set(ux.weatherIcons).size,10);
 assert.deepEqual(ux.windLimitComparison(null),{direction:'missing',difference:null});
 assert.equal(ux.historicWindYear(2027,{2027:0,2026:13,2025:22}),2026);
 assert.equal(ux.historicWindYear(2027,{2027:2,2026:13}),2026);
 assert.equal(ux.historicWindYear(2027,{2027:3,2026:13}),2027);
 assert.equal(ux.historicWindYear(2027,{2027:0,2026:1,2025:5}),2025);
 assert.equal(ux.historicWindYear(2027,{2027:1,2026:2}),2027);
 assert.equal(ux.historicWindYear(2027,{2027:0,2026:1}),2026);
 assert.equal(ux.historicWindYear(2027,{2027:0,2028:99}),2027);
 console.log('PASS personal wind-limit comparison above, below, equal, limited coverage, missing data and historical chart year rollover');

 assert.deepEqual(ux.elapsedLabel(2.25),['Startede for 2 t 15 min siden','Started 2 h 15 min ago']);
 assert.deepEqual(ux.refreshLabel(now-120000,now,false),['Opdateret for 2 min siden','Updated 2 min ago']);
 assert.match(ux.briefWeather({enabled:true,online:false,status:''})[0],/Offline/);
 const changes=ux.alarmChange([{key:'measured',event:'resolved'}],[{key:'measured',kind:'wind',status:'clear',value:6.3,limit:7.1}],'19.47',String,new Map());
 assert.match(changes[0],/Målt middelvind: nu inden for grænsen 6.3 m\/s.*7.1/);
 console.log('PASS cockpit forecast freshness and compact status');
}
(async()=>{
 for(const t of ['Europe/Copenhagen','UTC','America/New_York'])process.stdout.write(execFileSync(process.execPath,[__filename,'--clock'],{env:{...process.env,TZ:t}}));
 const solarAt=Date.parse('2026-12-29T12:00:00Z'),winter=G.solarNightWindow(solarAt,55.72,11.76,-30),winterLater=G.solarNightWindow(solarAt,55.72,11.76,30);
 assert.equal(G.autoNightDefault.offset,30);assert.ok(G.autoNightDefault.enabled);
 assert.ok(G.validAutoNight({enabled:false,offset:120}));assert.ok(!G.validAutoNight({enabled:true,offset:121}));assert.ok(!G.validAutoNight({enabled:true,offset:1.5}));
 assert.ok(Math.abs(winter.sunset-Date.parse('2026-12-29T14:46:00Z'))<5*60000);
 assert.equal(winterLater.start-winter.start,3600000);
 assert.equal(G.solarNightWindow(Date.parse('2026-12-30T00:00:00Z'),55.72,11.76,-30).day,'2026-12-29');
 assert.equal(G.solarNightWindow(winter.end+1000,55.72,11.76,-30).day,'2026-12-30');
 const summer=G.solarNightWindow(Date.parse('2026-06-21T12:00:00Z'),55.72,11.76,-30);
 assert.ok(Math.abs(summer.sunset-Date.parse('2026-06-21T20:01:00Z'))<5*60000);
 assert.equal(G.solarNightWindow(solarAt,89,0,-30),null);
 assert.equal(G.solarNightWindow(solarAt,NaN,0,-30),null);
 const internationalDate=G.solarNightWindow(Date.parse('2026-12-29T20:00:00Z'),-17.5,179,-30);assert.ok(internationalDate&&internationalDate.end>internationalDate.start);
 console.log('PASS automatic night schedule: offsets, midnight, sunrise, seasons, polar regions and longitude');
 for(const m of h.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1]);
 for(const m of h.matchAll(/<script[^>]+src="\.\/([^"?]+\.js)\?v=[^"]+"/g))new vm.Script(read(m[1]),{filename:m[1]});
 console.log('PASS syntax of all classic scripts');
 assert.equal(G.dmiWindLabels.hourly,'DMI-måling · time-middelvind');
 assert.equal(G.dmiWindLabels.gust,'DMI-måling · vindstød (time-maks.)');
 assert.equal(G.dmiWindLabels.forecastGust,'DMI-vejrudsigt · vindstød (time-maks.)');
 assert.equal(G.kpiLabel('dmiGust',{kpiTerms:{dmiGust:'Højeste målte DMI-vindstød'}}),G.dmiWindLabels.gust+' · højeste');
 assert.equal(G.kpiLabel('dmiMean',{kpiTerms:{dmiMean:'Gammelt navn'}}),G.dmiWindLabels.hourly+' · gennemsnit');
 assert.ok(G.csv([]).includes(G.dmiWindLabels.gust+' ved afgang (m/s)'));
 assert.equal(Object.keys(G.windLabels).length,8);
 assert.deepEqual(Array.from(G.windMasterdata,x=>x.key),Object.keys(G.windLabels));
 for(const item of G.windMasterdata){assert.ok(item.official&&item.da&&item.en&&item.labelEn);assert.doesNotMatch(item.da,/\b(?:[01]\d|2[0-3])\.[0-5]\d\b/,'Clock examples in wind definitions use a colon');}
 assert.match(G.windMasterdata.find(x=>x.key==='peak').da,/foregående 60 minutter/);
 assert.match(G.windMasterdata.find(x=>x.key==='forecastMean').da,/ikke et gennemsnit/);
 assert.equal((h.match(/data-wind-masterdata>/g)||[]).length,4);
 const alarmRowContext={GraceLog:G,GraceUX:require("./grace-ux.js"),routeDisplayName:v=>v,unit1:(v,u)=>v+' '+u,fmt:(v,n)=>v.toFixed(n).replace('.',','),Intl};vm.createContext(alarmRowContext);
 vm.runInContext(block('const forecastClock=', 'function renderVisibilityAlert('),alarmRowContext);
 vm.runInContext(block('function weatherAlarmRow(', 'function startWindAlertTable('),alarmRowContext);
 const exampleAt=Date.parse('2026-12-31T23:15:00Z');
 for(const place of ['Aktuel GPS-position','Holbæk Marina']){
  const row=alarmRowContext.weatherAlarmRow({key:'forecast',kind:'wind',status:'exceeded',place,at:exampleAt,value:9,limit:7});
  assert.equal(row.source,G.windLabels.forecastMean);assert.ok(row.value.endsWith(' · '+place));assert.equal(row.value.split(place).length,2);
  assert.match(row.value,/1\. jan kl\. 00[.:]15/);assert.doesNotMatch(row.value,/202[67]/);
  assert.match(row.valueEn,/1 Jan at 00[.:]15/);
 }
 assert.equal(alarmRowContext.weatherAlarmRow({key:'forecast',kind:'wind',status:'exceeded',at:exampleAt,value:9,limit:7}).source,G.windLabels.forecastMean);
 assert.equal(alarmRowContext.weatherAlarmRow({key:'departure',kind:'wind',status:'exceeded',at:exampleAt,value:9,limit:7,place:'Holbæk Marina'}).source,G.windLabels.forecastMean+' · ved afgang');
 assert.equal(alarmRowContext.weatherAlarmRow({key:'measured',kind:'wind',status:'exceeded',at:exampleAt,value:9,limit:7,place:'Teststation'}).source,G.windLabels.current);
 // All states and weather sources put the location exactly once in the value.
 for(const status of ['clear','exceeded','unknown']){
  for(const [key,kind,detail] of [['forecast','wind',null],['departure','wind',null],['visibility','visibility',{minimum:{at:exampleAt,visibility:1800}}],['thunder','thunder',{active:false,complete:true}],['pressureMeasured','pressure',{active:false,drop:1,from:{at:exampleAt-10800000,pressure:1010},to:{at:exampleAt,pressure:1009}}]]){
   const place='Aktuel GPS-position',row=alarmRowContext.weatherAlarmRow({key,kind,status,detail,place,at:exampleAt,value:9,limit:7});
   assert.ok(!row.source.includes(place)&&row.value.endsWith(' · '+place),key+' '+status);assert.ok(row.valueEn.endsWith(' · Current GPS position'));assert.equal(row.value.split(place).length,2);
  }
 }
 assert.match(vm.runInContext("alarmPeriod(Date.parse('2026-12-31T21:15:00Z'),Date.parse('2027-01-01T00:15:00Z'))",alarmRowContext),/31\. dec kl\. 22[.:]15–1\. jan kl\. 01[.:]15/);
 const timestampEl=(tag,cls='',text='')=>({tag,cls,text,children:[],append(...children){this.children.push(...children);},get textContent(){return this.text+this.children.map(c=>typeof c==='string'?c:c.textContent).join('');}});
 const timestampCtx={Intl,el:timestampEl,document:{createTextNode:s=>s},bilingualElement:(tag,cls,da,en)=>Object.assign(timestampEl(tag,cls,da),{en})};vm.createContext(timestampCtx);
 vm.runInContext(block('const forecastClock=','function alarmTextNode(')+block('function startWindTimestamp(','function renderCurrentWind('),timestampCtx);
 const stampHost=timestampEl('div');timestampCtx.startWindTimestamp(stampHost,Date.parse('2026-12-29T23:20Z'));timestampCtx.startWindTimestamp(stampHost,Date.parse('2026-12-29T23:00Z'),true);timestampCtx.startWindTimestamp(stampHost,Date.parse('2026-12-30T00:00Z'),true);
 assert.match(stampHost.children[0].textContent,/^Målt 30\. dec kl\. 00:20$/);assert.match(stampHost.children[1].textContent,/^29\. dec kl\. 23:00 – 30\. dec kl\. 00:00$/);assert.match(stampHost.children[2].textContent,/^30\. dec kl\. 00:00 – 01:00$/);assert.equal(stampHost.children[1].children.filter(c=>c.cls==='alarm-token').length,2);
 console.log('PASS compact start weather date and time groups across midnight and same date');

 assert.equal(G.windLabels.peak,'DMI-måling · 10-min middelvind (maks.)');
 assert.equal(G.windLabels.forecastMean,'DMI-vejrudsigt · middelvind');
 assert.equal(G.windLabels.ownWind,'Grace · sand vindhastighed');
 assert.equal(G.windLabels.ownGust,'Grace · højeste egne vindstød');
 assert.equal(G.kpiLabel('dmiPeak',{kpiTerms:{dmiPeak:'Gammelt navn'}}),G.windLabels.peak);
 assert.equal(G.kpiLabel('forecastPeakMean',{kpiTerms:{forecastPeakMean:'Gammelt navn'}}),G.windLabels.forecastMean+' · maks. næste 8 timer');
 assert.ok(G.csv([]).includes(G.windLabels.peak+' · foregående 60 min. ved afgang (m/s)'));
 assert.ok(G.csv([]).includes(G.windLabels.peak+' · højeste i hele klokketimer (m/s)'));
 assert.ok(G.csv([]).includes(G.windLabels.ownWind+' (m/s)'));
 console.log('PASS canonical Danish DMI wind labels and CSV headings');
 const motorShare=G.aggregate([{engineHours:2,underway:4},{engineHours:0,underway:6},{engineHours:null,underway:20},{engineHours:3,underway:null}]);
 assert.equal(motorShare.engineShare,20);assert.equal(motorShare.engineShareCount,2);
 assert.equal(G.aggregate([{engineHours:0,underway:5}]).engineShare,0);
 assert.equal(G.aggregate([{engineHours:2,underway:0}]).engineShare,null);
 assert.equal(G.aggregate([{engineHours:2,underway:1}]).engineShare,200);
 console.log('PASS weighted engine-time share, known zero and missing time handling');

 // SW navigation with version query strings, but never arbitrary requests.
 const handlers={},scope='https://example.test/grace-logbog/',cache='cached document',fetches=[];
 const sw={URL,Request,Response,caches:{open:async()=>({match:async q=>{fetches.push(q);return cache;}})},self:{registration:{scope},addEventListener:(name,fn)=>handlers[name]=fn},fetch:()=>{throw Error('Unexpected network request');}};
 vm.createContext(sw);vm.runInContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),sw);
 for(const suffix of ['','?vers=3.6.0','index.html','index.html?from=home']){
  let result;handlers.fetch({request:{method:'GET',mode:'navigate',url:scope+suffix},respondWith:p=>result=p});assert.equal(await result,cache);assert.match(fetches.at(-1),/index\.html\?v=/);
 }
 for(const request of [{method:'GET',mode:'navigate',url:'https://example.test/other/'},{method:'GET',mode:'cors',url:'https://api.example.test/weather'},{method:'POST',mode:'navigate',url:scope}]){
  handlers.fetch({request,respondWith:()=>assert.fail('Unrelated request intercepted')});
 }
 console.log('PASS scoped offline navigation and query strings');
 // Real backup functions, with a fake DOM and fake local storage.
 {
 // The JSON journal records exactly which fields changed, without duplicating private values.
 const journalCtx={crypto:webcrypto,TextEncoder,backupChangeAreas:{},entries:[],pendingTripDeletions:new Map(),standaloneNotes:[],refuels:[],boatSpecs:[],crewNames:[],backupTripLabel:()=> 'Testsejlads'};
 vm.createContext(journalCtx);
 vm.runInContext(block('function cleanBackupFieldJournal(', 'function backupPayload(')+block('async function backupDigest(', '// Backup overview reports'),journalCtx);
 const original={id:'a',crew:'Testperson',notes:'Tidligere notat',engineHours:1,meterStartMode:'manual',updatedAt:'2026-01-01T10:00:00Z'},current={...original,crew:'To testpersoner',engineHours:2,updatedAt:'2026-01-02T10:00:00Z'},baseJournal={lastExportAt:'2026-01-01T10:00:00Z',lastConfirmedAt:'2026-01-01T10:00:00Z',tripChanges:[],tripFieldChanges:[],deletedTripLabels:[],otherGroups:[],otherChanges:0,changes:0};
 const track=async(before,after,meta)=>JSON.parse(JSON.stringify(await journalCtx.trackBackupChanges({entries:[before]},{entries:[after]},meta,true)));
 const tracked=await track(original,current,baseJournal);
 assert.deepEqual(tracked.tripFieldChanges[0][1].fields.map(v=>v[0]),['crew','engineHours']);assert.equal(tracked.tripFieldChanges[0][1].complete,true);assert.ok(tracked.tripFieldChanges[0][1].fields.every(v=>/^[a-f0-9]{64}$/.test(v[1])));assert.equal(tracked.changes,1);
 const restored=await track(current,{...current,crew:original.crew},tracked);assert.deepEqual(restored.tripFieldChanges[0][1].fields.map(v=>v[0]),['engineHours']);
 const fullyRestored=await track({...current,crew:original.crew},original,restored);assert.equal(fullyRestored.changes,0);assert.deepEqual(fullyRestored.tripFieldChanges,[]);
 const legacy=await track(original,current,{...baseJournal,tripChanges:[['a','saved']],changes:1});assert.equal(legacy.tripFieldChanges[0][1].complete,false);assert.equal((await track(current,original,legacy)).changes,1);
 assert.equal(JSON.parse(JSON.stringify(journalCtx.cleanBackupMeta(tracked))).tripFieldChanges[0][1].fields.length,2);
 assert.equal((await track(original,{...original,updatedAt:current.updatedAt,fuelRemaining:12},baseJournal)).changes,0);
 console.log('PASS JSON backup field journal: exact names, no original user values stored, rollback of reverted changes, legacy uncertainty and derived value exclusion');
 const graphHoursContext={GraceLog:G};vm.createContext(graphHoursContext);vm.runInContext(block('function windGraphDisplayedHours','const windGraphFilter='),graphHoursContext);
 const boundaryHistory={depart:'2026-07-12T07:30',arrive:'2026-07-12T18:36',points:Array.from({length:12},(_,i)=>({from:new Date(Date.parse('2026-07-12T05:00Z')+i*3600000).toISOString(),to:new Date(Date.parse('2026-07-12T06:00Z')+i*3600000).toISOString(),gust:i===11?21:7.7}))};
 const displayed=graphHoursContext.windGraphDisplayedHours(boundaryHistory);
 assert.equal(displayed.length,10);assert.equal(displayed[0].to,'2026-07-12T07:00:00.000Z');assert.equal(displayed.at(-1).to,'2026-07-12T16:00:00.000Z');assert.equal(Math.max(...displayed.map(p=>p.gust)),7.7);
 assert.equal(graphHoursContext.windGraphDisplayedHours(boundaryHistory,true).length,12);assert.equal(boundaryHistory.points.at(-1).gust,21);
 assert.equal(graphHoursContext.windGraphDisplayedHours({...boundaryHistory,depart:'2026-07-12T07:30',arrive:'2026-07-12T07:45'}).length,0);
 console.log('PASS combined wind graph hides partial boundary hours without changing stored measurements or full-hour statistics');

 }
 const storage=new Map(),elements=new Map([['app-version',{textContent:'3.7.1'}]]);let payload={entries:[{id:'sample'}],backupMeta:{changes:3},exportedAt:''},saved=false;
 const mock={GraceLog:G,crypto:webcrypto,TextEncoder,Uint8Array,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},$:(id)=>{if(!elements.has(id))elements.set(id,{dataset:{},addEventListener(){}});return elements.get(id)},GracePreferences:{get:()=>({language:'da'})},GraceVessel:{filename:'test'},GraceDmi:{localTime:x=>x},confirm:()=>{throw Error('Backup confirmation must not open another dialog');},download(){},toast(){},projectBackupSettings:()=>({example:true}),renderLastProjectBackup(){},renderBackupReminder(){},backupPayload:()=>({...payload,exportedAt:new Date().toISOString()}),persist:()=>{saved=true;return true}};
 vm.createContext(mock);
 vm.runInContext("let backupMeta={changes:3,lastExportAt:null,lastConfirmedAt:null};const emptyBackupMeta=(lastExportAt,lastConfirmedAt)=>({lastExportAt,lastConfirmedAt,changes:0});"+block("const backupReceiptPrefix=", "function mergeRecords("),mock);
 vm.runInContext(block('async function backupSettingDigests(', 'let settingsBackupGeneration=0;'),mock);
 const run=code=>vm.runInContext(code,mock);
 // Run real export; successful return means the receipt and button are ready.
 const receipt=await run('exportBackup()');assert.equal(receipt,run('backupReceipts.json'));assert.equal(elements.get('backup-confirm-json').hidden,false);assert.equal(run('backupMeta.changes'),3);assert.equal(run('backupMeta.lastConfirmedAt'),null);assert.equal(elements.get('stage6-json-verified').dataset.confirmed,'false');assert.equal(elements.get('stage6-json-pending').hidden,false);
 run("let view='data'");let focused=false,jumped=false;elements.get('backup-confirm-json').focus=()=>{focused=true;};elements.get('backup-confirm-json').scrollIntoView=()=>{jumped=true;};await run('prepareUserJsonBackup()');assert.ok(focused&&jumped);assert.equal(run('backupMeta.changes'),3);assert.equal(run('backupMeta.lastConfirmedAt'),null);
 assert.match(run('backupReceipts.json.name'),/^test-Companion-sikkerhedskopi-v3\.7\.1-.*\.json$/);assert.equal(run("backupFilename('test-projektbackup','zip','2026-12-28T10:00:00Z')"),'test-projektbackup-v3.7.1-2026-12-28T10-00-00.zip');assert.ok(run('backupReceipts.json.digest'));assert.ok(storage.get('grace-companion-backup-receipt-v1-json'));
 payload={...payload,entries:[{id:'sample'},{id:'new'}]};
 saved=false;await run("confirmPreparedBackup('json')");assert.equal(run('backupMeta.changes'),3);assert.equal(saved,false);
 assert.match(elements.get('backup-confirm-json-status').textContent,/ændret data/);
 await run("rememberPreparedBackup('json','new.json','2026-12-28T10:00:00Z',currentBackupContent('json'))");
 await run("confirmPreparedBackup('json')");assert.equal(run('backupMeta.changes'),0);assert.equal(run('backupMeta.lastConfirmedAt'),'2026-12-28T10:00:00Z');assert.equal(saved,true);assert.equal(elements.get('stage6-json-verified').dataset.confirmed,'true');assert.equal(elements.get('stage6-json-pending').hidden,true);assert.equal(elements.get('backup-confirm-json-status').textContent,'');
 run('backupMeta.changes=2');
 await run("rememberPreparedBackup('zip','new.zip','2026-12-28T10:00:00Z',currentBackupContent('zip'))");
 await run("confirmPreparedBackup('zip')");assert.equal(run('backupMeta.changes'),2);const confirmedZip=JSON.parse(storage.get('grace-companion-backup-receipt-v1-zip-confirmed'));assert.ok(confirmedZip.settingsDigest);assert.ok(Object.values(confirmedZip.groupDigests).every(x=>typeof x==='string'&&x.length===64));
 console.log('PASS backup preparation does not reset journal; changed content blocks confirmation; valid confirmation clears JSON journal only');
 const riskNodes=new Map(),riskContext={GraceUX:require('./grace-ux.js'),GracePreferences:{get:()=>({language:"da"})},storageOk:true,entries:[],renderBackupChanges(){},backupMeta:{changes:0},settingsBackupDirty:false,$:id=>{if(!riskNodes.has(id))riskNodes.set(id,{open:false,dataset:{}});return riskNodes.get(id)}};vm.createContext(riskContext);vm.runInContext(block('function backupNeeds','function backupChangeElement')+block('function renderLocalStorageWarning','function renderBackupReminder'),riskContext);
 vm.runInContext('renderLocalStorageWarning()',riskContext);assert.equal(riskNodes.get('backup-storage-warning').hidden,true);assert.equal(riskNodes.get('backup-risk-info').hidden,false);
 riskContext.backupMeta.changes=1;vm.runInContext('renderLocalStorageWarning()',riskContext);assert.equal(riskNodes.get('backup-storage-warning').hidden,false);assert.equal(riskNodes.get('backup-risk-info').hidden,true);
 riskContext.backupMeta.changes=0;riskContext.settingsBackupDirty=true;vm.runInContext('renderLocalStorageWarning()',riskContext);assert.equal(riskNodes.get('backup-storage-warning').hidden,false);assert.equal(riskNodes.get('stage6-storage-warning-heading').textContent,'Indstillinger bør sikkerhedskopieres');
 riskContext.settingsBackupDirty=false;riskContext.storageOk=false;vm.runInContext('renderLocalStorageWarning()',riskContext);assert.equal(riskNodes.get('backup-storage-warning').hidden,false);assert.equal(riskNodes.get('stage6-storage-warning-details').open,true);assert.match(riskNodes.get('stage6-storage-warning-message').textContent,/kan ikke gemme/);
 console.log('PASS local data warning for actual unbacked-up changes and storage failure');
 // P66: isolate two local clients and use the real backup receipt creation,
 // register planning and warning rendering. The first receipt is received
 // before device B has the backed-up data, then rechecked with no cloud write.
 {
  const {planFull,encodeRegister,decodeRegisters}=await import('./grace-register-sync.mjs');
  const uid='synthetic-shared-backup',stamp=new Date().toISOString();
  const makeClient=initial=>{
   const disk=new Map(),nodes=new Map([['app-version',{textContent:'3.9.109'}]]);
   let data=initial,revision=0;
   const ctx={crypto:webcrypto,TextEncoder,Uint8Array,GraceUX:require('./grace-ux.js'),GracePreferences:{get:()=>({language:'da'})},GraceDmi:{localTime:x=>x},GraceVessel:{filename:'test'},storageOk:true,storageWrites:0,sameStorageRevision:()=>true,pendingTripDeletions:new Map(),settingsBackupDirty:false,settingsBackupChanges:[],entries:[{}],renderBackupChanges(){},renderLastProjectBackup(){},projectBackupSettings:()=>({example:true}),backupPayload:()=>({entries:data,exportedAt:stamp}),persist:()=>true,localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},$:(id)=>{if(!nodes.has(id))nodes.set(id,{dataset:{},addEventListener(){}});return nodes.get(id)},Event:class{},window:{GraceTripSyncStore:{deletionOwner:()=>uid,pauseReason:()=>''},dispatchEvent(){}},cleanSyncRegister:(_,v)=>v};
   Object.defineProperty(ctx,'lastStored',{get:()=>revision});
   vm.createContext(ctx);
   vm.runInContext("let backupMeta={changes:1,lastExportAt:null,lastConfirmedAt:null};"+block('const backupReceiptPrefix=','function mergeRecords(')+block('function backupNeeds','function backupChangeElement')+block('function renderLocalStorageWarning','function renderBackupReminder')+block('function renderBackupReminder','function planIncomingTrips'),ctx);
   return {run:code=>vm.runInContext(code,ctx),disk,nodes,change:value=>{data=value;revision++;},ctx};
  };
  const full=[{id:'one'},{id:'two'}],a=makeClient(full),b=makeClient([{id:'one'}]);
  await a.run("recordSharedBackup('json',currentBackupContent('json'),"+JSON.stringify(stamp)+","+JSON.stringify(uid)+")");
  const receiptRows=JSON.parse(a.disk.get('grace-companion-shared-backup-v1-'+uid));
  const remoteDocs=new Map([...await encodeRegister('backupReceipts',receiptRows)].map(([key,v])=>[key,{...v,time:'t1'}]));
  const remoteRegisters=await decodeRegisters(remoteDocs,(_,v)=>v);
  const plan=local=>planFull({before:{trips:[],deletions:new Map(),registers:{backupReceipts:local},sharedReceiptsCheck:false},cloud:new Map(),documents:remoteDocs,remoteRegisters,tripBaseline:new Map(),registerBaseline:new Map(),uid,choices:new Map(),tripSignature:async()=>null,planTrip:()=>null});
  const apply=async p=>{b.ctx.rows=JSON.parse(JSON.stringify(p.backupReceipts));await b.run('acceptSharedBackupReceipts('+JSON.stringify(uid)+',rows,()=>true)');};
  await apply(await plan([]));assert.equal(b.nodes.get('backup-storage-warning').hidden,false);
  b.change(full);const second=await plan(receiptRows);assert.equal(second.writes.length,0);assert.equal(second.registerUpdates.size,0);
  await apply(second);assert.equal(b.nodes.get('backup-storage-warning').hidden,true);
  assert.equal(b.run('backupMeta.changes'),1,'Shared receipt never erases local backup journal');
  b.change([...full,{id:'three'}]);await apply(second);assert.equal(b.nodes.get('backup-storage-warning').hidden,false);
  console.log('PASS P66 two isolated clients: receipt before matching data, no-op receipt refresh, visible warning and local divergence');
 }
 const gpsContext={GracePorts:{norm:s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),records:[{name:'GPS-position · 55° 27′',label:'GPS-position · 55° 27′',lat:55.45,lon:11.6},{name:'Navngiven havn',label:'Navngiven havn',lat:55.7,lon:11.6}],nearby:(pos,places)=>places.filter(p=>Math.abs(p.lat-pos.lat)<=.09).map(p=>({...p,distance:0}))},GraceDmi:{km:(pos,p)=>Math.abs(pos.lat-p.lat)*111},rememberedPorts:()=>[]};vm.createContext(gpsContext);vm.runInContext(block('function isNamedGpsPlace','async function findNearbyPorts'),gpsContext);
 const gpsNoPort=gpsContext.gpsTripPlaces({lat:55.45,lon:11.6});assert.equal(gpsNoPort.nearby.length,0);assert.equal(gpsNoPort.closest.label,'Navngiven havn');assert.ok(gpsNoPort.closest.distance>10);assert.equal(gpsContext.gpsTripPlaces({lat:55.7,lon:11.6}).nearby.length,1);
 console.log('PASS GPS suggestions exclude unnamed saved coordinates and explain nearest registered place');
 const portEnv={GraceLog:G,portCoordinatesText:()=> '55° 43,528′ N 11° 40,349′ Ø',displayPlaceCoordinates:s=>s,GraceDmi:{km:(a,b)=>Math.hypot((a.lat-b.lat)*111,(a.lon-b.lon)*63)}};vm.createContext(portEnv);vm.runInContext(read('grace-ports.js'),portEnv);
 const ports=vm.runInContext('GracePorts',portEnv),harbour=ports.records.find(p=>p.placeType==='harbour'&&p.label.includes('Holbæk')&&p.label.includes('Marina'))??ports.records[0];
 assert.ok(G.matchesSearch('Turbøje ved Holbæk Havn · Isefjord','  HOLBAEK  Turboeje '));
 assert.ok(G.matchesSearch('motor service note','note motor'));
 assert.ok(!G.matchesSearch('motor service note','motor impeller'));
 assert.ok(G.matchesSearch('motor service note',''));
 assert.ok(G.matchesDatedSearch('Holbæk tur','12.07.2026 Holbæk','2026-07-12T10:00','2026-07-12T11:00'));
 assert.ok(ports.suggest('marina Holbæk').some(p=>p.id===harbour.id));
 console.log('PASS order-independent search, Danish characters, date and text, exact registry suggestions');
 const point={lat:harbour.lat,lon:harbour.lon};
 assert.ok(ports.harbourCandidates(point,10).some(p=>p.id===harbour.id));
 assert.equal(ports.harbourCandidates(point,151).length,0);
 assert.ok(ports.harbourCandidates(point,25).every(p=>p.placeType==='harbour'&&p.distance<=0.475));
 assert.equal(ports.harbourCandidates({lat:0,lon:0},10).length,0);
 console.log('PASS registered harbour candidates, radius and GPS accuracy');
 {
 const buoy={id:'custom-buoy-a',name:'Testturbøje ved Testhavn',area:'',aliases:['Lokalt navn'],lat:55.72546667,lon:11.67248333,deleted:false};
 const duplicate={...buoy,id:'custom-buoy-b',area:'Isefjord',aliases:['Andet navn']};
 const different={...buoy,id:'custom-buoy-c',lat:55.726},otherBuoy={...buoy,id:'custom-buoy-d',name:'Anden bøje'};
 ports.applyChanges([buoy,duplicate,different,otherBuoy]);
 assert.equal(ports.displayedRecords().filter(p=>p.name===buoy.name).length,2);
 assert.equal(ports.getChanges().length,4);
 assert.equal(ports.canonicalRecord(buoy.id).id,duplicate.id);
 assert.ok(ports.canonicalRecord(buoy.id).aliases.includes('Lokalt navn'));
 assert.equal(ports.suggest('Andet navn')[0].id,duplicate.id);
 assert.equal(ports.records.filter(p=>p.name===otherBuoy.name).length,1);
 const hidden=ports.synchronizeDuplicateEdit(ports.getChanges().map(p=>p.id===duplicate.id?{...p,deleted:true}:p),duplicate.id);
 assert.ok(hidden.filter(p=>[buoy.id,duplicate.id].includes(p.id)).every(p=>p.deleted));
 ports.applyChanges(hidden);assert.equal(ports.records.filter(p=>p.name===buoy.name).length,1);
 ports.applyChanges([]);
 console.log('PASS safe grouping of duplicate custom places with same name and DMM position, preserved source IDs and aliases, distinct locations and names, consistent hiding');
 }
 const carryAgeContext={GracePreferences:{get:()=>({language:'da'})},nowLocal:()=> '2026-12-31T12:00',dformat:x=>x.slice(0,10)};vm.createContext(carryAgeContext);vm.runInContext(block('function carryAgeText','function updateMeterCarry'),carryAgeContext);
 assert.equal(carryAgeContext.carryAgeText('2026-11-07T10:00','2026-12-31T12:00'),'for 54 dage siden');
 assert.equal(carryAgeContext.carryAgeText('2026-12-31T10:00','2026-12-31T12:00'),'i dag');
 assert.equal(carryAgeContext.carryAgeText('2026-11-07T10:00','2026-11-08T12:00'),'1 dag før afgang');
 console.log('PASS elapsed days for carried engine counter, today and historic entry');

 // Ensure comparison excludes partially overlapping hourly measurement periods.
 const d='2026-07-12T07:30',a='2026-07-12T18:36',bounds=G.windHistoryBounds(d,a),pos={lat:55.7,lon:11.7};
 const rows=Array.from({length:bounds.count},(_,i)=>({at:bounds.start+(i+1)*3600000,wind:4,gust:i===bounds.count-1?30:6}));
 const points=rows.map(r=>({from:new Date(r.at-3600000).toISOString(),to:new Date(r.at).toISOString(),mean:3,peak:4,gust:5}));
 const trip={depart:d,arrive:a,from:'Testhavn',harbourPosition:pos,departureForecast:{kind:'archive',referenceAt:G.danishUtc(d),requested:pos,port:'Testhavn',rows},windHistory:{depart:d,arrive:a,points,stationName:'Teststation',stationId:'A'}};
 const acc=G.forecastAccuracy(trip);assert.equal(acc.total,10);assert.equal(acc.gust.count,10);assert.equal(acc.gust.max,1);
 assert.equal(acc.gust.predictedMean,6);assert.equal(acc.gust.actualMean,5);assert.equal(acc.wind.predictedMean,4);assert.equal(acc.wind.actualMean,3);
 const full=G.comparableForecast(trip).rows;
 const refs=(metric,trips=[trip])=>Array.from(G.historicalWeatherReferences(trips,2026,metric),r=>r.source+':'+r.value+':'+r.count);
 assert.deepEqual(refs('wind'),['forecast:4:1','measured:4:1']);
 assert.deepEqual(refs('gust'),['forecast:6:1','measured:5:1']);
 assert.deepEqual(refs('visibility'),[]);
 const visReference={...trip,departureForecast:{...trip.departureForecast,rows:rows.map((r,i)=>({...r,visibility:i===2?1400:20000}))}};
 assert.deepEqual(refs('visibility',[visReference]),['forecast:1400:1']);
 assert.deepEqual(refs('wind',[{...trip,arrive:''},{...trip,depart:'2025-07-12T07:30'}]),[]);
 assert.deepEqual(refs('gust',[{...trip,windHistory:{...trip.windHistory,points:points.slice(0,2)},departureForecast:{...trip.departureForecast,rows:rows.slice(0,2)}}]),[]);
 console.log('PASS historical weather reference values, full-hour coverage, year, active trips and absent visibility observations');
 const oneMissing=G.forecastAccuracy(trip,full.map((r,i)=>i===0?{...r,wind:99,measuredWind:null}:r));
 assert.equal(oneMissing.wind.count,9);assert.equal(oneMissing.wind.predictedMean,4);assert.equal(oneMissing.wind.actualMean,3);
 const empty=G.forecastAccuracy(trip,[]);assert.equal(empty.wind.predictedMean,null);assert.equal(empty.wind.actualMean,null);
 const cancel=G.forecastAccuracy(trip,full.slice(0,2).map((r,i)=>({...r,wind:i?1:5,measuredWind:3})));
 assert.equal(cancel.wind.count,2);assert.equal(cancel.wind.predictedMean,3);assert.equal(cancel.wind.actualMean,3);assert.equal(cancel.wind.mean,2);assert.equal(cancel.wind.bias,0);
 const rankFixture=[
  {trip:{id:'a',depart:'2026-07-12'},count:2,mean:3,bias:-1,maxError:-4},
  {trip:{id:'b',depart:'2026-08-12'},count:2,mean:2,bias:2,maxError:2},
  {trip:{id:'c',depart:'2026-09-12'},count:2,mean:2.5,bias:0.5,maxError:5},
  {trip:{id:'missing',depart:'2026-10-12'},count:0,mean:null,bias:null,maxError:null}
 ];
 const ranking=mode=>Array.from(G.forecastRankingRows(rankFixture,mode),r=>r.trip.id+':'+r.rankingValue);
 assert.deepEqual(ranking('absolute'),['a:3','c:2.5','b:2']);
 assert.deepEqual(ranking('signed'),['b:2','a:-1','c:0.5']);
 assert.deepEqual(ranking('max-signed'),['c:5','a:-4','b:2']);
 assert.deepEqual(Array.from(rankFixture,r=>r.trip.id),['a','b','c','missing']);
 console.log('PASS only complete hours contribute to forecast statistics');
 // A summary is based on actual matched hourly points, never endpoint/partial
 // readings, own observations, or a signed average that cancels large errors.
 const recapHistory={depart:d,arrive:a,points:points.map((p,i)=>({...p,mean:i===0?90:i===points.length-1?80:6,gust:i===0?95:i===points.length-1?99:11,forecastWind:6,forecastGust:9}))};
 const recap=G.windGraphInterpretation(recapHistory);
 assert.equal(recap.total,10);assert.equal(recap.mean.min,6);assert.equal(recap.mean.max,6);
 assert.equal(recap.mean.close,10);assert.equal(recap.gust.max,11);assert.equal(recap.gust.stronger,10);assert.equal(recap.gust.maxStronger,2);
 assert.equal(recap.trend,null);
 const mixed={...recapHistory,points:recapHistory.points.map((p,i)=>({...p,mean:i%2?3:9,gust:i%2?6:14,forecastWind:6,forecastGust:10}))};
 const mixedRecap=G.windGraphInterpretation(mixed);
 assert.equal(mixedRecap.mean.stronger,5);assert.equal(mixedRecap.mean.weaker,5);assert.equal(mixedRecap.mean.close,0);
 assert.equal(mixedRecap.gust.stronger,5);assert.equal(mixedRecap.gust.weaker,5);
 const sparse={...recapHistory,points:recapHistory.points.map((p,i)=>({...p,mean:i===4?0:null,gust:null,forecastWind:6,forecastGust:null}))};
 const sparseRecap=G.windGraphInterpretation(sparse);
 assert.equal(sparseRecap.mean.count,1);assert.equal(sparseRecap.mean.min,0);assert.equal(sparseRecap.mean.weaker,1);assert.equal(sparseRecap.gust.max,null);assert.equal(sparseRecap.trend,null);
 const falling={...recapHistory,points:recapHistory.points.map((p,i)=>({...p,mean:i>=points.length-3?4:7,forecastWind:7}))};
 const fall=G.windGraphInterpretation(falling);assert.equal(fall.trend.direction,'falling');assert.equal(fall.trend.moreThanExpected,true);
 const expectedFall=G.windGraphInterpretation({...falling,points:falling.points.map(p=>({...p,forecastWind:p.mean}))});assert.equal(expectedFall.trend.moreThanExpected,false);
 const missingEnd=G.windGraphInterpretation({...falling,points:falling.points.slice(0,-2)});assert.equal(missingEnd.trend,null);
 const forecastOnly=G.windGraphInterpretation({...recapHistory,points:recapHistory.points.map(p=>({...p,mean:null,gust:null}))});assert.equal(forecastOnly.mean.count,0);assert.equal(forecastOnly.mean.forecast,10);assert.equal(forecastOnly.mean.max,null);
 const short=G.windGraphInterpretation({...recapHistory,arrive:'2026-07-12T08:20'});assert.equal(short.total,0);assert.equal(short.gust.max,null);
 const tolerance=G.windGraphInterpretation({...recapHistory,points:recapHistory.points.map(p=>({...p,mean:7,forecastWind:6,gust:10.5,forecastGust:9}))});assert.equal(tolerance.mean.close,10);assert.equal(tolerance.gust.close,10);
 console.log('PASS wind graph interpretation: complete hours, separate metrics, zero/missing values, opposite deviations, trend, coverage and descriptive tolerances');
 // Render actual application-authored graph text for all the comparison branches.
 const node=(tag,cls='',da='',en='')=>({tag,cls,da,en,children:[],append(...items){this.children.push(...items);},get childElementCount(){return this.children.length;}});
 let interpretation;
 const copyContext={GraceLog:{windGraphInterpretation:()=>interpretation},GraceUX:{weatherIcon:(n,k)=>{n.icon=k;return n;}},el:node,bilingualElement:node};
 vm.createContext(copyContext);vm.runInContext(block('function renderWindGraphInterpretation','function renderCombinedWindGraph'),copyContext);
 const collect=(n,key)=>[n[key],...n.children.flatMap(c=>collect(c,key))].join(' ');
 for(const [stronger,weaker,close,da,en] of [[2,0,3,'Nogle timer var kraftigere','Some hours were stronger'],[0,2,3,'Nogle timer var svagere','Some hours were weaker'],[1,1,3,'Der var afvigelser i begge retninger','There were errors in both directions']]){
  interpretation={total:5,mean:{count:5,observed:5,forecast:5,min:4,max:7,stronger,weaker,close,maxStronger:stronger?1.5:0,maxWeaker:weaker?1.5:0},gust:{observed:0,forecast:0},trend:null};
  const result=copyContext.renderWindGraphInterpretation({});
  assert.ok(collect(result,'da').includes(da));assert.ok(collect(result,'en').includes(en));
  assert.doesNotMatch(collect(result,'da'),/;/);assert.doesNotMatch(collect(result,'en'),/;/);
 }
 console.log('PASS Danish and English wind graph copy: opposite deviations preserved, sentences without semicolons');
 const now=Date.parse('2026-07-12T10:00Z'),reading={speed:7.2,stationId:'A',stationName:'Teststation',distanceKm:4,observedAt:new Date(now-60000).toISOString()};
 const future=Array.from({length:8},(_,i)=>({at:now+(i+1)*3600000,wind:i===2?7.1:6}));
 let alert=G.windAlertStatus(reading,future,{},now);assert.equal(alert.measuredExceeded,true);assert.equal(alert.forecastExceeded,true);assert.equal(alert.coverage,8);
 alert=G.windAlertStatus({...reading,speed:7.1},future,{windAlertForecast:7.1},now);assert.equal(alert.measuredExceeded,false);assert.equal(alert.forecastExceeded,false);
 alert=G.windAlertStatus({...reading,observedAt:new Date(now-3600001).toISOString()},[{at:now-1,wind:100}],{},now);assert.equal(alert.measured,null);assert.equal(alert.peak,null);
 const readings=G.addUnderwayDmiWind(G.addUnderwayDmiWind([],reading),reading);assert.equal(readings.length,1);assert.equal(readings[0].value,7.2);
 const gustReading={...reading,value:12.4};
 const gust=G.addUnderwayDmiGust([], {gust:gustReading});
 assert.equal(gust[0].value,12.4);assert.equal(G.addUnderwayDmiGust(gust,{gust:{...gustReading,distanceKm:9}})[0].distanceKm,4);
 assert.equal(G.addUnderwayDmiWind(readings,{speed:null,gust:gustReading})[0].value,7.2);
 const departure={port:'A',rows:[{at:now-1,wind:100},{at:now+3600000,wind:8},{at:now+9*3600000,wind:100}]};
 const updated={port:'B',rows:[{at:now+3600000,wind:9,gust:20}]};
 const checks=G.weatherAlarmAssessment({departure,snapshot:updated,actual:reading,now});
 assert.deepEqual(Array.from(checks.filter(c=>c.kind==='wind'&&c.metric!=='gust'),r=>r.key),['departure','forecast','measured']);
 assert.deepEqual(Array.from(checks.filter(c=>c.kind==='wind'&&c.metric!=='gust'),r=>r.value),[8,9,7.2]);
 let alarmState=G.advanceWeatherAlarms({},checks);
 assert.deepEqual(Array.from(alarmState.events,e=>e.key),['departure','forecast','measured']);
 alarmState=G.advanceWeatherAlarms(alarmState.states,checks);assert.equal(alarmState.events.length,0);
 const unknown=G.weatherAlarmAssessment({now,departure});alarmState=G.advanceWeatherAlarms(alarmState.states,unknown);
 assert.ok(alarmState.states.forecast.above);assert.equal(alarmState.states.forecast.status,'unknown');
 assert.equal(alarmState.events.find(e=>e.key==='forecast').event,'unavailable');
 alarmState=G.advanceWeatherAlarms(alarmState.states,checks);assert.equal(alarmState.events.find(e=>e.key==='forecast').event,'reconfirmed');
 const visRows=Array.from({length:8},(_,i)=>({at:now+(i+1)*3600000,visibility:i===2?1800:i===4?600:5000,weather:0}));
 let vis=G.visibilityAlertStatus(visRows,{},now);assert.equal(vis.limit,2000);assert.equal(vis.first.visibility,1800);assert.equal(vis.minimum.visibility,600);assert.equal(vis.complete,true);
 assert.equal(G.visibilityAlertStatus(visRows,{visibilityAlertMeters:500},now).active,false);
 assert.equal(G.visibilityAlertStatus(visRows.map(r=>({...r,visibility:2000})),{},now).active,false);
 const fog=G.visibilityAlertStatus(visRows.map((r,i)=>({...r,visibility:null,weather:i===1?45:0})),{},now);
 assert.equal(fog.active,true);assert.equal(fog.coverage,0);
 const thunder=G.thunderAlertStatus(visRows.map((r,i)=>({...r,weather:i===3?95:0})),now);
 assert.equal(thunder.active,true);assert.equal(thunder.storms.length,1);
 assert.equal(G.thunderAlertStatus(visRows.map(r=>({...r,weather:0})),now).complete,true);
 assert.equal(G.thunderAlertStatus([],now).complete,false);
 const cleanRows=visRows.map(r=>({...r,wind:5,gust:8,direction:180,temperature:5,rain:0}));
 const testForecast={model:'dmi_harmonie_arome_europe',port:'Test',requested:{lat:55,lon:11},point:null,capturedAt:now,rows:cleanRows};
 assert.equal(G.cleanDepartureForecast(testForecast).rows[2].visibility,1800);
 assert.equal(G.cleanDepartureForecast({...testForecast,rows:cleanRows.map(({visibility,...r})=>r)}).rows[0].visibility,undefined);
 assert.throws(()=>G.cleanDepartureForecast({...testForecast,rows:cleanRows.map(r=>({...r,visibility:-1}))}),/sigtbarhed/);
 const pressureRows=cleanRows.map((r,i)=>({...r,pressure:1020-i*1.2}));
 const pStatus=G.pressureForecastStatus(pressureRows,now);assert.equal(pStatus.active,true);assert.equal(pStatus.complete,true);assert.equal(pStatus.drop,3.6);assert.equal(pStatus.severe,false);
 assert.equal(G.cleanDepartureForecast({...testForecast,rows:pressureRows}).rows[0].pressure,1020);
 assert.equal(G.cleanDepartureForecast(testForecast).rows[0].pressure,undefined);
 assert.equal(G.pressureForecastStatus(pressureRows.map((r,i)=>({...r,pressure:1020-i})),now).active,false);
 assert.equal(G.pressureForecastStatus(pressureRows.map(r=>({...r,pressure:null})),now).complete,false);
 const measured={stationId:'A',from:{at:now-10800000,pressure:1018},to:{at:now,pressure:1011.9}};
 const severe=G.pressureMeasuredStatus(measured,now);assert.equal(severe.drop,6.1);assert.equal(severe.severe,true);
 assert.equal(G.pressureMeasuredStatus(measured,now+3600001).complete,false);
 assert.equal(G.pressureMeasuredStatus({...measured,from:{...measured.from,at:now-10800001}},now).complete,false);
 // Complete common assessment: six independent checks, identical before
 // departure and underway. Below/equal wind and visibility limits do not alarm.
 const badRows=pressureRows.map((r,i)=>({...r,wind:9,visibility:800,weather:i===2?95:0}));
 const dock={...testForecast,rows:badRows},startChecks=G.weatherAlarmAssessment({starting:true,snapshot:dock,actual:reading,pressure:measured,now});
 assert.equal(startChecks.length,8);assert.ok(startChecks.filter(c=>c.metric!=='gust').every(c=>c.status==='exceeded'));assert.ok(startChecks.filter(c=>c.metric==='gust').every(c=>c.status==='unknown'));
 const ack=G.acknowledgeDepartureWeather(startChecks);
 const same=G.weatherAlarmAssessment({departure:dock,snapshot:dock,actual:reading,pressure:measured,now});
 assert.equal(same.length,9);assert.equal(G.advanceWeatherAlarms(ack,same).events.length,0);
 const other=G.weatherAlarmAssessment({departure:dock,snapshot:{...dock,port:'GPS',requested:{lat:55.1,lon:11.2}},actual:reading,pressure:measured,now});
 const different=G.advanceWeatherAlarms(ack,other);
 assert.deepEqual(Array.from(different.events,e=>e.key),['forecast','visibility','thunder','pressureForecast']);
 assert.ok(!different.events.some(e=>e.key==='departure'||e.key==='measured'));
 assert.equal(G.advanceWeatherAlarms(different.states,other).events.length,0);
 const worsened=G.weatherAlarmAssessment({departure:dock,snapshot:{...dock,rows:badRows.map(r=>({...r,wind:14,visibility:500}))},actual:{...reading,speed:13},pressure:measured,now});
 const stepped=G.advanceWeatherAlarms(different.states,worsened);
 assert.deepEqual(Array.from(stepped.events.filter(e=>e.event==='worse'),e=>e.key),['forecast','measured','visibility']);
 assert.equal(G.advanceWeatherAlarms(stepped.states,worsened).events.length,0);
 const normalRows=badRows.map(r=>({...r,wind:7,visibility:2000,weather:0,pressure:1010}));
 const clearChecks=G.weatherAlarmAssessment({snapshot:{...dock,rows:normalRows},actual:{...reading,speed:7.1},pressure:{...measured,to:{at:now,pressure:1018}},now});
 assert.ok(clearChecks.filter(c=>c.metric!=='gust').every(c=>c.status==='clear'));
 const recoveredState=G.advanceWeatherAlarms(stepped.states,clearChecks);
 assert.equal(recoveredState.events.filter(e=>e.event==='resolved').length,6);
 assert.equal(recoveredState.events.filter(e=>e.event==='expired').length,1);
 assert.equal(G.advanceWeatherAlarms(recoveredState.states,startChecks).events.filter(e=>e.event==='new').length,6);
 const missingChecks=G.weatherAlarmAssessment({snapshot:{...dock,rows:normalRows.slice(1)},actual:{...reading,observedAt:new Date(now-3600001).toISOString()},now});
 assert.ok(missingChecks.every(c=>c.status==='unknown'));
 const incompleteAlert=G.weatherAlarmAssessment({snapshot:{...dock,rows:badRows.slice(0,4)},now});
 assert.equal(incompleteAlert.find(c=>c.key==='forecast').status,'exceeded');assert.equal(incompleteAlert.find(c=>c.key==='visibility').status,'exceeded');
 const gustOnly=G.weatherAlarmAssessment({snapshot:{...dock,rows:normalRows.map(r=>({...r,gust:50}))},actual:{...reading,speed:4,gust:{value:50}},now});
 assert.ok(gustOnly.every(c=>c.status!=='exceeded'));
 const gustSettings={gustAlertForecast:12,gustAlertMeasured:15};
 const gustRows=normalRows.map(r=>({...r,gust:13}));
 const gustActual={...reading,speed:4,gust:{...reading,value:15}};
 const gustChecks=G.weatherAlarmAssessment({starting:true,snapshot:{...dock,rows:gustRows},actual:gustActual,settings:gustSettings,now});
 assert.equal(gustChecks.find(c=>c.key==='forecastGust').status,'exceeded');
 assert.equal(gustChecks.find(c=>c.key==='measuredGust').status,'clear');
 assert.equal(gustChecks.find(c=>c.key==='measuredGust').value,15);
 assert.equal(gustChecks.find(c=>c.key==='measured').status,'clear');
 const partial=G.weatherAlarmAssessment({snapshot:{...dock,rows:gustRows.slice(1).map(r=>({...r,gust:11}))},actual:{...gustActual,gust:{...gustActual.gust,observedAt:new Date(now-3600001).toISOString()}},settings:gustSettings,now});
 assert.equal(partial.find(c=>c.key==='forecastGust').status,'unknown');
 assert.equal(partial.find(c=>c.key==='measuredGust').status,'unknown');
 assert.equal(gustOnly.find(c=>c.key==='forecastGust').status,'unknown');
 console.log('PASS independent optional measured and forecast gust limits, equality, partial forecast, stale and unset limits');

 const wrongHorizon=G.weatherAlarmAssessment({snapshot:{...dock,rows:[...normalRows,{at:now+9*3600000,wind:100,visibility:1,weather:95,pressure:900}]},actual:reading,now});
 assert.equal(wrongHorizon.find(c=>c.key==='forecast').status,'clear');
 assert.equal(wrongHorizon.find(c=>c.key==='thunder').status,'clear');
 const changedLimit=G.weatherAlarmAssessment({snapshot:dock,actual:reading,settings:{windAlertForecast:8},now});
 assert.equal(G.advanceWeatherAlarms(ack,changedLimit).events.find(e=>e.key==='forecast').event,'new');
 const repeated=G.advanceWeatherAlarms(ack,G.weatherAlarmAssessment({starting:true,snapshot:dock,actual:reading,pressure:{...measured,to:{at:now,pressure:1010.5}},now}));
 assert.equal(repeated.events.find(e=>e.key==='pressureMeasured').event,'worse');
 console.log('PASS unified departure/underway alarms, independent acknowledgement by place and station, all six checks, full horizon, partial data, worsening, recovery, changed limits and no duplicate alerts');
 const dmiEnv={GraceLog:G,URLSearchParams,Date,Intl,Math,Number,DOMException,fetch:async url=>{
  const u=new URL(url),parameter=u.searchParams.get('parameterId');
  if(u.pathname.includes('/station/'))return {ok:true,json:async()=>({features:[{properties:{stationId:'A',name:'Nær station'}}]})};
  const item=(stationId,coords,value,observed)=>({geometry:{coordinates:coords},properties:{parameterId:parameter,stationId,value,observed:new Date(observed).toISOString()}});
  const features=parameter==='wind_speed'?[item('A',[11.76,55.72],4.7,now-300000),item('B',[11.90,55.80],6,now-60000)]:parameter==='wind_gust_always_past1h'?[item('A',[11.76,55.72],8.6,now-3600000),item('A',[11.76,55.72],99,now-10800000)]:[];
  return {ok:true,json:async()=>({features})};
 }};
 vm.createContext(dmiEnv);vm.runInContext(read('grace-dmi.js'),dmiEnv);
 const actual=await vm.runInContext('GraceDmi',dmiEnv).observeCurrentWind({lat:55.72,lon:11.76},null,now,{direction:false});
 assert.equal(actual.speed,4.7);assert.equal(actual.gust.value,8.6);assert.equal(actual.gust.stationName,'Nær station');assert.equal(Date.parse(actual.gust.observedAt),now-3600000);
 const ordinaryDmiFetch=dmiEnv.fetch;dmiEnv.fetch=async url=>new URL(url).searchParams.get('parameterId')==='wind_speed'?{ok:true,json:async()=>({features:[]})}:ordinaryDmiFetch(url);
 const missingMean=await vm.runInContext('GraceDmi',dmiEnv).observeCurrentWind({lat:55.72,lon:11.76},null,now,{direction:false});assert.equal(missingMean.speed,null);assert.match(missingMean.meanReason,/40 km.*60 minutter/);assert.equal(missingMean.gust.value,8.6);
 dmiEnv.fetch=async url=>new URL(url).searchParams.get('parameterId')==='wind_speed'?{ok:false,status:429}:ordinaryDmiFetch(url);
 const failedMean=await vm.runInContext('GraceDmi',dmiEnv).observeCurrentWind({lat:55.72,lon:11.76},null,now,{direction:false});assert.equal(failedMean.speed,null);assert.match(failedMean.meanReason,/HTTP 429/);assert.equal(failedMean.gust.value,8.6);
 dmiEnv.fetch=async url=>({ok:true,json:async()=>({features:[]})});await assert.rejects(vm.runInContext('GraceDmi',dmiEnv).observeCurrentWind({lat:55.72,lon:11.76},null,now,{direction:false}),e=>/40 km.*60 minutter/.test(e.meanReason));
 dmiEnv.fetch=ordinaryDmiFetch;
 console.log('PASS current local DMI gust and mean measurements, distinct timestamps, duplicate prevention and forecast refresh interval');
 const t0=Math.floor(now/3600000)*3600000-3*3600000,step=600000;
 const readingAt=(at,stationId='A',value=5)=>({stationId,stationName:'Station '+stationId,distanceKm:4,value,observedAt:new Date(at).toISOString(),fetchedAt:new Date(at+1000).toISOString()});
 const g=G.underwayDmiGaps([readingAt(t0),readingAt(t0+18*step,'B')],readingAt(t0+18*step,'B'),t0,t0+18*step,step);
 assert.equal(g.length,1);assert.equal(g[0].station.stationId,'A');assert.equal(g[0].slots.length,17);
 const api=vm.runInContext('GraceDmi',dmiEnv);
 // Fill-only endpoint lookups must not query already stored fields.
 {
  const depart='2025-08-01T10:00',at=G.danishUtc(depart),observedAt=new Date(at).toISOString();
  const r={value:7,stationId:'A',stationName:'Station A',observedAt,distanceKm:1};
  const old={from:'Testhavn',depart,speed:5,direction:220,stationId:'A',stationName:'Station A',observedAt,distanceKm:1,gust:r,peakWind:{...r,sampleCount:4},pressure:r,temperature:null,weatherChecked:true};
  const calls=[];
  dmiEnv.fetch=async url=>{const u=new URL(url),parameter=u.searchParams.get('parameterId');if(u.pathname.includes('/station/'))return {ok:true,json:async()=>({features:[{properties:{stationId:'A',name:'Station A'}}]})};calls.push(parameter);return {ok:true,json:async()=>({features:[{geometry:{coordinates:[11.76,55.72]},properties:{parameterId:parameter,stationId:'A',value:17,observed:observedAt}}]})};};
  const partial=await api.observe({lat:55.72,lon:11.76},'Testhavn',depart,null,'A',old);
  assert.deepEqual(calls,['temp_dry']);assert.equal(partial.speed,5);assert.equal(partial.direction,220);assert.equal(partial.temperature.value,17);
  calls.length=0;await api.observe({lat:55.72,lon:11.76},'Testhavn',depart,null,'A',partial);assert.equal(calls.length,0);
  const arrive='2025-08-01T12:00',bounds=G.windHistoryBounds(depart,arrive),prior={stationId:'A',stationName:'Station A',depart,arrive,points:Array.from({length:bounds.count},(_,i)=>({from:new Date(bounds.start+i*3600000).toISOString(),to:new Date(bounds.start+(i+1)*3600000).toISOString(),mean:4,peak:5,gust:i===0?null:8,qc:{}}))};
  dmiEnv.fetch=async url=>{const u=new URL(url);calls.push([u.searchParams.get('parameterId'),u.searchParams.get('datetime')]);return {ok:true,json:async()=>({features:[{properties:{stationId:'A',parameterId:'max_wind_speed_3sec',timeResolution:'hour',from:prior.points[0].from,to:prior.points[0].to,value:9}}]})};};
  const filled=await api.windHistory({id:'A',name:'Station A'},depart,arrive,null,prior,true);
  assert.equal(calls.length,1);assert.equal(calls[0][0],'max_wind_speed_3sec');assert.equal(calls[0][1],prior.points[0].from+'/'+prior.points[0].to);assert.equal(filled.points[0].mean,4);assert.equal(filled.points[0].gust,9);
  calls.length=0;await api.windHistory({id:'A',name:'Station A'},depart,arrive,null,filled,true);assert.equal(calls.length,0);
  dmiEnv.fetch=ordinaryDmiFetch;console.log('PASS fill-only historical endpoint and hourly gap requests preserve saved observations');
 }

 dmiEnv.fetch=async url=>{const u=new URL(url);assert.equal(u.searchParams.get('stationId'),'A');assert.equal(u.searchParams.get('parameterId'),'wind_speed');return {ok:true,json:async()=>({features:[...g[0].slots.map(at=>({properties:{parameterId:'wind_speed',stationId:'A',value:6,observed:new Date(at).toISOString()}})),{properties:{parameterId:'wind_speed',stationId:'B',value:99,observed:new Date(g[0].slots[0]).toISOString()}}]})};};
 const recovered=await api.observeWindSeries(g[0],'wind_speed',null);
 assert.equal(recovered.length,17);assert.ok(recovered.every(r=>r.stationId==='A'&&r.value===6));
 const merged=G.mergeUnderwayDmiSeries([readingAt(t0),readingAt(t0+18*step,'B')],recovered);
 assert.equal(merged.length,19);assert.equal(G.mergeUnderwayDmiSeries(merged,recovered).length,19);
 assert.equal(G.underwayDmiGaps(merged,null,t0,t0+18*step,step).length,0);
 const missing=merged.filter(r=>Date.parse(r.observedAt)!==t0+4*step);
 assert.equal(G.underwayDmiGaps(missing,null,t0,t0+18*step,step)[0].slots[0],t0+4*step);
 const hourly=G.underwayDmiGaps([readingAt(t0),readingAt(t0+3*3600000)],null,t0,t0+3*3600000,3600000);
 assert.equal(hourly[0].slots.length,2);
 const long=Array.from({length:2200},(_,i)=>readingAt(t0+i*step));
 const kept=G.mergeUnderwayDmiSeries([],long);
 assert.equal(kept.length,2200);assert.equal(kept[0].observedAt,long[0].observedAt);
 assert.equal(G.addUnderwayDmiWind(kept,{...readingAt(t0+2200*step),speed:5}).length,2201);
 assert.equal(G.mergeUnderwayDmiSeries(kept,long).length,2200);
 const longGaps=G.underwayDmiGaps([long[0],long.at(-1)],null,t0,t0+2199*step,step);
 assert.equal(longGaps.reduce((n,g)=>n+g.slots.length,0),2198);assert.equal(longGaps[0].slots[0],t0+step);
 const longTrip=G.clean({id:'long-series',from:'Testhavn',to:'Testhavn',depart:G.danishLocalTime(t0),arrive:G.danishLocalTime(t0+2200*step),createdAt:new Date(t0).toISOString(),updatedAt:new Date(t0+2200*step).toISOString(),underwayDmiWind:kept},{imported:true});
 assert.equal(longTrip.underwayDmiWind.length,2200);
 assert.equal(G.clean(JSON.parse(JSON.stringify(longTrip)),{imported:true}).underwayDmiWind[0].observedAt,long[0].observedAt);
 const noteTime=new Date(t0).toISOString();
 const oldNote=G.clean({...longTrip,notes:'Gammel note',maintenance:'Eftersyn'},{imported:true});
 assert.equal(oldNote.notesSavedAt,undefined);assert.equal(oldNote.maintenanceSavedAt,undefined);
 const timedNote=G.clean({...oldNote,notesSavedAt:noteTime,maintenanceSavedAt:noteTime},{imported:true});
 assert.equal(timedNote.notesSavedAt,noteTime);assert.equal(timedNote.maintenanceSavedAt,noteTime);
 assert.equal(G.clean({...timedNote,notes:'',maintenanceSavedAt:'invalid'},{imported:true}).notesSavedAt,undefined);
 assert.equal(G.clean({...timedNote,maintenanceSavedAt:'invalid'},{imported:true}).maintenanceSavedAt,undefined);
 assert.equal(G.clean(JSON.parse(JSON.stringify(timedNote)),{imported:true}).notesSavedAt,noteTime);
 console.log('PASS voyage note timestamps are optional, round-trip correctly and never fabricated for legacy notes');
 console.log('PASS >15-day DMI series retained and reloadable, complete gap coverage, no rolling eviction');
 dmiEnv.fetch=ordinaryDmiFetch;
 console.log('PASS recovery of 17 missing 10-minute observations after a three-hour gap, station provenance, hourly gust gaps, late arrivals, deduplication and alarm transitions');


 assert.equal(G.clean({id:'wind-data',from:'Testhavn',to:'Testhavn',depart:d,arrive:a,createdAt:new Date(now).toISOString(),updatedAt:new Date(now).toISOString(),underwayDmiWind:readings},{imported:true}).underwayDmiWind[0].stationId,'A');
 assert.equal(G.validKpiPreferences({mae:'Afvigelse i gennemsnit'}),true);assert.equal(G.validKpiPreferences({wrong:'x'}),false);assert.equal(G.validKpiPreferences({measured:'#123456'},true),true);assert.equal(G.validKpiPreferences({measured:'url()'},true),false);
 assert.equal(G.kpiLabel('mae',{kpiTerms:{mae:'Mit KPI-navn'}}),'Gns. absolut afvigelse');
 assert.equal(G.kpiLabel('boatMax',{kpiTerms:{boatMax:'Mit KPI-navn'}}),'Mit KPI-navn');
 for(const key of G.fixedWindKpiKeys)assert.equal(G.kpiLabel(key,{kpiTerms:{[key]:'Gammelt navn'}}),G.kpiCatalog[key].label);
 assert.equal(G.kpiLabel('mae'),'Gns. absolut afvigelse');
 assert.deepEqual(Array.from(G.filterTrips([{...trip,id:'a',distance:1},{...trip,id:'b',distance:9},{...trip,id:'c',distance:null}],{sort:'distance'}),t=>t.id),['b','a','c']);
 console.log('PASS personal wind thresholds, stale and missing data, DMI measurement preservation, semantic preferences and descending distance');
 // Period aggregation uses per-hour rather than per-voyage weights, excludes active voyages
 // and preserves the actual voyage, station and hour behind the maxima.
 const firstFull=G.tripHistoryPoints(trip.windHistory)[0];
 const longer={...trip,id:'longer',ownWindSample:10,ownWindUnit:'kn',ownWindAt:d,gust:7,windHistory:{...trip.windHistory,points:points.map(p=>p===firstFull?{...p,peak:8.5,gust:9}:p)}};
 const shorter={...trip,id:'shorter',ownWindSample:4,ownWindUnit:'ms',gust:8,windHistory:{...trip.windHistory,stationName:'Anden station',points:[{...points.find(p=>G.tripHistoryPoints(trip.windHistory).includes(p)),mean:7,peak:7.5,gust:10}]}};
 const period=G.periodWindObservations([longer,shorter,{...longer,id:'active',arrive:'',gust:99}]);
 assert.equal(period.voyages,2);assert.equal(period.meanCount,11);assert.ok(Math.abs(period.mean-(10*3+7)/11)<1e-10);
 assert.equal(period.dmiMeanMax.trip.id,'shorter');assert.equal(period.dmiMeanMax.value,7);assert.equal(period.dmiPeak.trip.id,'longer');assert.equal(period.dmiPeak.value,8.5);assert.equal(period.dmiPeak.point.to,firstFull.to);
 assert.equal(period.dmiGust.trip.id,'shorter');assert.equal(period.dmiGust.value,10);assert.equal(period.ownGust.trip.id,'shorter');assert.equal(period.ownWind.trip.id,'longer');assert.ok(Math.abs(period.ownWind.value-10*1852/3600)<1e-10);
 const paired=G.periodForecastMetric([{trip:longer,...G.forecastAccuracy(longer).wind},{trip:shorter,...G.forecastAccuracy(shorter).wind}]);
 assert.equal(paired.count,11);assert.ok(Math.abs(paired.mean-(10+3)/11)<1e-10);assert.ok(Math.abs(paired.bias-(10-3)/11)<1e-10);
 assert.ok(Math.abs(paired.actualMean-(30+7)/11)<1e-10);assert.equal(paired.predictedMean,4);assert.equal(paired.maximum.trip.id,'shorter');
 const single=G.periodWindObservations([shorter]),singlePair=G.forecastAccuracy(shorter).wind;
 assert.equal(G.sameSingleHourlyMean(single,singlePair),true);
 assert.equal(G.sameSingleHourlyMean(single,{...singlePair,maxAt:singlePair.maxAt+3600000}),false);
 assert.equal(G.sameSingleHourlyMean(single,{...singlePair,actualMean:singlePair.actualMean+.1}),false);
 assert.equal(G.sameSingleHourlyMean(single,{...singlePair,count:0}),false);
 assert.equal(G.sameSingleHourlyMean(period,paired,paired.maximum),false);
 const singlePeriod=G.periodForecastMetric([{trip:shorter,...singlePair}]);
 assert.equal(G.sameSingleHourlyMean(single,singlePeriod,singlePeriod.maximum),true);
 assert.equal(G.sameSingleHourlyMean(single,singlePeriod,{...singlePeriod.maximum,trip:longer}),false);
 assert.equal(G.periodWindObservations([]).mean,null);assert.equal(G.periodWindObservations([]).dmiMeanMax,null);assert.equal(G.periodWindObservations([]).dmiPeak,null);assert.equal(G.periodForecastMetric([]).count,0);assert.equal(G.periodForecastMetric([]).maximum,null);
 console.log('PASS period wind KPIs: full hours, hour-weighted means, maxima with source voyage and no-data handling');
 const dateContext={dformat:v=>v.slice(0,10),routeText:t=>t.from+' → '+t.to,GraceLog:G};vm.createContext(dateContext);
 vm.runInContext(block('function annualWindRouteDetail','function renderPeriodWindMetrics'),dateContext);
 vm.runInContext(block('function cockpitWindAxis','// The forecast is a model series'),dateContext);
 const axisNow=Date.parse('2026-12-28T20:13:00Z'),axis=dateContext.cockpitWindAxis(axisNow-2700000,axisNow,8,1200),expanded=dateContext.cockpitWindAxis(axisNow-2700000,axisNow,24,320);
 assert.equal(axis.end,axisNow+8*3600000);assert.equal(expanded.end,axisNow+24*3600000);assert.ok(axis.ticks.length>=8);assert.ok(expanded.ticks.length<=5);assert.ok([...axis.ticks,...expanded.ticks].every(t=>t%3600000===0));
 const routeDate=dateContext.annualWindRouteDetail,dayTrip={depart:'2026-07-12T10:00',crew:'Testperson',from:'A',to:'B'};
 assert.equal(routeDate(dayTrip,['2026-07-12'])[0],'Testperson · A → B');
 assert.equal(routeDate(dayTrip,['2026-07-13'])[0],'Afgang: 2026-07-12 · Testperson · A → B');
 assert.equal(routeDate(dayTrip,[])[0],'Afgang: 2026-07-12 · Testperson · A → B');
 assert.deepEqual(Array.from(dateContext.annualWindHourDates(Date.parse('2026-07-12T22:00:00Z'))),['2026-07-12','2026-07-13']);
 assert.equal(routeDate(dayTrip,['2026-07-12','2026-07-13'])[0],'Testperson · A → B');
 console.log('PASS annual wind dates shown once, retaining distinct departure dates and midnight hours');
 const biasContext={term:key=>G.kpiLabel(key),fixed1:n=>n.toLocaleString('da-DK',{minimumFractionDigits:1,maximumFractionDigits:1})};vm.createContext(biasContext);
 vm.runInContext(block('function forecastBiasText(', 'function forecastMeanErrorText('),biasContext);
 const bias=biasContext.forecastBiasText;
 assert.equal(bias(.8),'DMI-vejrudsigten var i gns. 0,8 m/s for høj');
 assert.equal(bias(-3,false),'DMI-vejrudsigten var 3,0 m/s for lav');
 assert.equal(bias(3,false,true),'The DMI forecast was 3,0 m/s too high');
 assert.match(bias(.001,false),/hverken for høj eller for lav/);
 assert.equal(bias(NaN),'–');
 // The unchanged sync consumer's historical module URL resolves to the current offline asset.
 let dependencyResult;handlers.fetch({request:{method:'GET',mode:'cors',url:scope+'grace-register-sync.mjs?v=20261228-100'},respondWith:p=>dependencyResult=p});
 assert.equal(await dependencyResult,cache);assert.equal(fetches.at(-1),scope+'grace-register-sync.mjs?v='+h.match(/src="\.\/grace-app\.js\?v=([^"]+)"/)[1]);
 console.log('PASS consistent forecast deviation wording and retained register-module offline dependency');
 // Use identical historical records for chart counts and voyage drill-down.
 const histogramContext={GraceLog:G};vm.createContext(histogramContext);
 vm.runInContext(block('function historicWindComparison(', 'function showHistoricWindTrips('),histogramContext);
 const samples=[{...trip,id:'voyage-a'},{...trip,id:'voyage-b',windHistory:{...trip.windHistory,points:points.map(p=>({...p,mean:null,peak:4.7}))}},{...trip,id:'excluded',windHistory:{...trip.windHistory,points:[]},departureForecast:null},{...trip,id:'ongoing',arrive:''}];
 histogramContext.samples=samples;
 const histogram=JSON.parse(vm.runInContext('JSON.stringify(historicWindComparison([{wind:4.5}],samples))',histogramContext));
 assert.deepEqual(histogram.history,[{id:'voyage-a',value:4},{id:'voyage-b',value:4.7}]);
 assert.deepEqual(histogram.historicalForecasts,[{id:'voyage-a',value:4},{id:'voyage-b',value:4}]);
 assert.deepEqual([histogram.lower,histogram.similar,histogram.higher,histogram.total],[1,0,1,2]);
 const gustHistogram=JSON.parse(vm.runInContext("JSON.stringify(historicWindComparison([{gust:9,wind:2}],samples,null,'gust'))",histogramContext));
 assert.deepEqual(gustHistogram.history,[{id:'voyage-a',value:5},{id:'voyage-b',value:5}]);
 assert.ok(gustHistogram.historicalForecasts.every(x=>x.value===6));assert.equal(gustHistogram.peak,9);
 histogramContext.noGust=samples.map(t=>({...t,windHistory:{...t.windHistory,points:(t.windHistory?.points??[]).map(p=>({...p,gust:null}))},departureForecast:t.departureForecast?{...t.departureForecast,rows:t.departureForecast.rows.map(r=>({...r,gust:null}))}:null}));
 assert.equal(vm.runInContext("historicWindComparison([{wind:4}],noGust,null,'gust')",histogramContext),null);
 console.log('PASS histograms distinguish actual mean wind and gusts, exclude missing gusts and partial hours');
  const hours=Array.from({length:8},(_,i)=>({at:(i+1)*3600000,wind:4.5}));
 histogramContext.hours=hours;
 assert.equal(vm.runInContext('historicWindComparison(hours,samples).coverage',histogramContext),8);
 assert.equal(vm.runInContext('historicWindComparison([...hours.slice(0,7),hours[6]],samples).coverage',histogramContext),7);
 assert.equal(vm.runInContext('historicWindComparison([...hours.slice(0,7),{at:10*3600000,wind:4}],samples).coverage',histogramContext),7);
 histogramContext.records=histogram.history;
 assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(historicWindBins(records,6,1)[4])',histogramContext)),histogram.history);
 console.log('PASS historic wind bins use actual highest 10-minute means with peak-specific coverage, matching eligible voyage IDs, values and counts');
 // Run the same label function used by the chart, including a dense bin.
 const windLabelContext={rowHeight:36,fixed1:value=>value.toFixed(1).replace('.',',')};vm.createContext(windLabelContext);
 vm.runInContext(block(' const labelsFor=records=>{',' const allLabels='),windLabelContext);
 windLabelContext.records=[{value:3.2},{value:3.7},{value:3.2}];
 let labelResult=JSON.parse(vm.runInContext('JSON.stringify(labelsFor(records))',windLabelContext));
 assert.deepEqual(labelResult,{values:['3,7','3,2','3,2'],labels:['3,7','3,2','3,2'],compact:false});
 windLabelContext.rowHeight=9.8;windLabelContext.records=Array.from({length:20},(_,i)=>({value:i%2?7.1:7.8}));
 labelResult=JSON.parse(vm.runInContext('JSON.stringify(labelsFor(records))',windLabelContext));
 assert.equal(labelResult.values.length,20);assert.deepEqual(labelResult.labels,['7,1–7,8']);assert.equal(labelResult.compact,true);
 console.log('PASS wind labels show individual m/s values, repeated readings and an explicit dense-bin range');

 const gpxContext={};vm.createContext(gpxContext);vm.runInContext(read('grace-gpx.js'),gpxContext);
 const track=gpxContext.GraceGpx.summarise([[{lat:0,lon:0,at:0},{lat:0,lon:1,at:3600000}],[{lat:1,lon:10,at:7200000},{lat:1,lon:11,at:10800000}]]);
 assert.ok(track.distance>119&&track.distance<121);assert.equal(track.segments,2);assert.equal(track.first,0);assert.equal(track.last,10800000);assert.equal(track.estimatedMaxSpeed,null);
 assert.throws(()=>gpxContext.GraceGpx.summarise([[{lat:91,lon:0}]]),/koordinater/);
 console.log('PASS GPX segment distance, time coverage and coordinate validation');
 {
 // The three view factories must be lazy: initialization reads no shared state,
 // and selected interfaces use current state, not a stale snapshot.
 const viewContext={GraceLog:G,requestAnimationFrame:cb=>{viewContext.frame=cb;return 7;}};
 vm.createContext(viewContext);
 const viewFiles=[['grace-annual-view.js','GraceAnnualView'],['grace-port-view.js','GracePortView'],['grace-wind-charts.js','GraceWindCharts']];
 for(const [file,name] of viewFiles){
  vm.runInContext(read(file),viewContext);
  const api=viewContext[name].create(new Proxy({}, {get(){throw Error('Eager state access: '+name);}}));
  assert.ok(Object.isFrozen(api)&&Object.values(api).every(value=>typeof value==='function'));
  assert.ok(h.indexOf('./'+file+'?v=')>=0&&h.indexOf('./'+file+'?v=')<h.indexOf('./grace-app.js?v='),'View module must load before coordinator: '+file);
 }
 const annualState={view:'stats',annualRangeInput:[[],{}],annualResizeFrame:0,annualSummaryPanels:[{getBoundingClientRect:()=>({width:200,top:50,left:0})},{getBoundingClientRect:()=>({width:200,top:50,left:210})}]};
 const annualView=viewContext.GraceAnnualView.create(annualState);
 assert.equal(annualView.annualSummarySideBySide(),true);
 annualState.annualSummaryPanels[1]={getBoundingClientRect:()=>({width:200,top:280,left:0})};
 assert.equal(annualView.annualSummarySideBySide(),false,'Use current responsive layout');
 annualView.queueAnnualRange();assert.equal(annualState.annualResizeFrame,7);
 annualState.view='log';viewContext.frame();assert.equal(annualState.annualResizeFrame,0,'Reset coordinator frame when navigation changes');
 const position={lat:55.72,lon:11.76,zoom:1};
 const portsState={portView:position,mercatorY:lat=>(1-Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))/Math.PI)/2,portTouches:new Map([[1,{x:10,y:15}],[2,{x:30,y:15}]]),portGesture:{distance:20}};
 const portView=viewContext.GracePortView.create(portsState),canvas={width:800,height:500},projection=portView.portProjection(canvas);
 assert.ok(Math.abs(projection.x(position.lon)-400)<1e-8&&Math.abs(projection.y(position.lat)-250)<1e-8);
 assert.ok(Math.abs(projection.lat(projection.y(56.5))-56.5)<1e-8&&Math.abs(projection.lon(projection.x(12.5))-12.5)<1e-8);
 const moved=portView.movePortView(canvas,position,{x:400,y:250,distance:20},{x:400,y:250,distance:80},3);
 assert.equal(moved.zoom,3);assert.ok(Math.abs(moved.lat-position.lat)<1e-8&&Math.abs(moved.lon-position.lon)<1e-8);
 assert.equal(position.zoom,1,'Pinch must not mutate supplied position');
 portView.releasePortTouch({pointerId:1});assert.equal(portsState.portGesture,null);assert.equal(portsState.portTouches.size,1);
 const clock=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit'}),day=new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',day:'numeric',month:'numeric'});
 const windView=viewContext.GraceWindCharts.create({windBarClockFormat:clock,windBarDayFormat:day,windTimeRange:()=> 'full range'});
 const signatureView=viewContext.GraceWindCharts.create({termColor:key=>key});
 const expectSignature=(key,line,marker,dashed,colorKey,endpoint=false)=>{
  const v=signatureView.comparisonSignature(key,null,endpoint);
  assert.equal(v.line,line);assert.equal(v.marker,marker);assert.equal(v.dashed,dashed);assert.equal(v.colorKey,colorKey);
 };
 expectSignature('mean','horizontal','filled',false,'mean');
 expectSignature('forecastWind','horizontal','open',true,'mean');
 expectSignature('gust','vertical','filled',false,'gust');
 expectSignature('forecastGust','vertical','open',true,'gust');
 expectSignature('peak','horizontal','filled',false,'dmiPeak');
 expectSignature('ownMean','none','filled',false,'own');
 expectSignature('ownGust','none','open',false,'own');
 expectSignature('peak','none','diamond',false,'dmiPeak',true);
 console.log('PASS shared wind series signatures for DMI, forecast, own and endpoints');
 const start=Date.parse('2026-03-01T10:00:00Z'),end=start+7200000,points=[{from:new Date(start).toISOString(),to:new Date(start+3600000).toISOString()},{from:new Date(start+3600000).toISOString(),to:new Date(end).toISOString()}];
 const graph={windPlot:{left:10,top:5,width:200,height:100,start,end},historyDrawnWidth:220,style:{height:'110px'},getBoundingClientRect:()=>({left:0,top:0,width:220,height:110})};
 assert.equal(windView.windGraphPointAt(graph,points,90,30),points[0]);assert.equal(windView.windGraphPointAt(graph,points,190,30),points[1]);assert.equal(windView.windGraphPointAt(graph,points,3,30),null);
 assert.equal(windView.windBarShortPeriod(start,end,start),clock.format(start)+'–'+clock.format(end));
 const gustPair=[['gust'],['forecastGust']],fullGustHours={start,end,count:2};
 const gustPoint={...points[0],gust:6.4,forecastGust:5.9};
 const gustText=windView.selectedGustComparison(gustPoint,gustPair,fullGustHours);
 assert.deepEqual(Array.from(gustText.lines),['Vindstød · 11:00–12:00','Målt 6,4 · udsigt 5,9 m/s','0,5 m/s kraftigere end ventet']);
 assert.match(windView.selectedGustComparison({...gustPoint,gust:5.4},gustPair,fullGustHours).summary,/0,5 m\/s svagere end ventet/);
 assert.match(windView.selectedGustComparison({...gustPoint,gust:5.9},gustPair,fullGustHours).summary,/Måling og udsigt var ens/);
 assert.match(windView.selectedGustComparison({...gustPoint,gust:null},gustPair,fullGustHours).summary,/Måling eller udsigt mangler/);
 assert.match(windView.selectedGustComparison({...gustPoint,gust:5.91},gustPair,fullGustHours).summary,/Under 0,1 m\/s kraftigere/);
 assert.equal(windView.selectedGustComparison(gustPoint,[['gust']],fullGustHours),null);
 assert.equal(windView.selectedGustComparison(gustPoint,gustPair,{start:end,end:end+3600000,count:1}),null);
 const englishGustView=viewContext.GraceWindCharts.create({language:'en'});
 assert.match(englishGustView.selectedGustComparison(gustPoint,gustPair,fullGustHours).summary,/0\.5 m\/s stronger than forecast/);
 console.log('PASS P24 selected gust hour explains observed deviation in plain language, missing data, equality and English');

 assert.equal(windView.windBarShortPeriod(start,end,start-86400000),'full range');
 console.log('PASS independent annual, port and wind view factories, live coordinator state, map projection and zoom, and wind graph selection');
 }
 const insightContext={};vm.createContext(insightContext);vm.runInContext(read('grace-insights.js'),insightContext);
 const insight=insightContext.GraceInsights;
 // Baseline for extracted, side-effect-free voyage statistics. These fixtures
 // use the actual GraceLog reading functions and never load private data.
 const sampleSpeeds=[
  {id:'none',depart:'2026-03-01T10:00'},
  {id:'a',depart:'2026-03-02T10:00',speedObservations:[{knots:6.6},{knots:4}]},
  {id:'b',depart:'2026-03-03T10:00',speedObservations:[{knots:6.6}]},
  {id:'zero',depart:'2026-03-04T10:00',speedObservations:[{knots:0}]}
 ];
 const speedSnapshot=JSON.stringify(sampleSpeeds);
 assert.equal(insight.tripAverageSpeed({distance:10,underway:4}),2.5);
 assert.equal(insight.tripAverageSpeed({distance:0,underway:1}),0);
 assert.equal(insight.tripAverageSpeed({distance:10,underway:0}),null);
 assert.equal(insight.tripAverageSpeed({underway:2}),null);
 assert.equal(insight.tripAverageSpeed(null),null);
 assert.equal(insight.fastestLoggedSpeed([],G.topBoatSpeed),null);
 assert.equal(insight.fastestLoggedSpeed(sampleSpeeds,G.topBoatSpeed),6.6);
 assert.equal(insight.fastestLoggedSpeed([sampleSpeeds[0]],G.topBoatSpeed),null);
 assert.equal(insight.fastestLoggedSpeed([sampleSpeeds[3]],G.topBoatSpeed),0);
 const orderedSpeeds=insight.annualSpeedRows(sampleSpeeds,G.topBoatSpeed);
 assert.deepEqual(Array.from(orderedSpeeds,r=>r.trip.id),['b','a','zero']);
 assert.ok(Math.abs(insight.annualSpeedMean(orderedSpeeds)-4.4)<1e-10);
 assert.equal(insight.annualSpeedMean([]),null);
 assert.equal(JSON.stringify(sampleSpeeds),speedSnapshot);
 const history=(stationName,peak)=>({stationName,depart:'2026-01-03T11:00',arrive:'2026-01-03T12:00',points:[{from:'2026-01-03T10:00:00Z',to:'2026-01-03T11:00:00Z',peak}]});
 const windRows=[{trip:{windHistory:history('Teststation',7)}},{trip:{windHistory:history('Teststation',9)}},{trip:{windHistory:history('Anden station',6)}},{trip:{}}];
 const windStats=insight.annualSpeedWind(windRows,G.windHistoryMax);
 assert.equal(windStats.value,9);assert.equal(windStats.count,3);assert.deepEqual(Array.from(windStats.stations),['Teststation','Anden station']);
 assert.equal(insight.annualSpeedWind([],G.windHistoryMax).value,null);
 const syntheticTrips=[
  {id:'old',depart:'2025-12-29T10:00',arrive:'2025-12-29T12:00',fuelAdded:5,fuelFillTiming:'after',fuelCapacity:100},
  {id:'a',depart:'2026-03-01T10:00',arrive:'2026-03-01T16:00',fuelAdded:20,fuelFillTiming:'before',fuelCapacity:100},
  {id:'b',depart:'2026-12-31T23:00',arrive:'2027-01-01T04:00',fuelAdded:30,fuelFillTiming:'after',fuelCapacity:110},
  {id:'active-after',depart:'2026-12-30T12:00',arrive:null,fuelAdded:40,fuelFillTiming:'after',fuelCapacity:105},
  {id:'active-before',depart:'2026-12-30T13:00',arrive:null,fuelAdded:10,fuelFillTiming:'before',fuelCapacity:108}
 ];
 const syntheticRefuels=[{at:'2026-06-01T10:00',litres:7,capacity:103}];
 const fuelSnapshot=JSON.stringify([syntheticTrips,syntheticRefuels]),fuelYear=insight.dieselThroughput(syntheticTrips,syntheticRefuels,'2026');
 assert.equal(fuelYear.litres,37);assert.equal(fuelYear.capacity,110);
 assert.deepEqual(Array.from(fuelYear.fills,r=>r.trip?.id??'standalone'),['active-before','standalone','a']);
 assert.equal(insight.dieselThroughput(syntheticTrips,syntheticRefuels,'2027').litres,30);
 assert.equal(insight.dieselThroughput(syntheticTrips,syntheticRefuels,'2025').litres,5);
 assert.equal(insight.dieselThroughput(syntheticTrips,syntheticRefuels,'').litres,72);
 assert.equal(insight.dieselThroughput([],[],'').litres,0);
 assert.equal(insight.dieselThroughput([],[],'').capacity,null);
 assert.equal(JSON.stringify([syntheticTrips,syntheticRefuels]),fuelSnapshot);
 assert.equal(insight.monthAxisScales([]).distanceMax,4);assert.equal(insight.monthAxisScales([]).countMax,4);
 const extractedAxis=insight.monthAxisScales([{distance:123,count:7},{distance:53,count:4}]);
 assert.equal(extractedAxis.distanceStep,50);assert.equal(extractedAxis.distanceMax,200);assert.equal(extractedAxis.countStep,2);assert.equal(extractedAxis.countMax,8);
 console.log('PASS pure voyage statistics: actual GraceLog observations, ties, missing values, zero speed, mean, wind, month scales, cross-year fuel, and immutable input');
 const breakdown=insight.breakdown([{station:'A',wind:2},{station:'A',wind:-2},{station:'A',wind:null},{station:'B',wind:1}],'station','wind');
 assert.equal(breakdown[0].mae,2);assert.equal(breakdown[0].bias,0);assert.equal(breakdown[0].available,3);assert.equal(breakdown[0].count,2);
 const forecastRows=[{tripId:'a',station:'A',source:'archive',band:'0–6',force:'0–3',direction:'N',wind:2,gust:null},{tripId:'b',station:'B',source:'archive',band:'6–12',force:'0–3',direction:'N',wind:-2,gust:null}];
 const choices=insight.forecastChoices(forecastRows,{group:'band',metric:'gust',source:'live'});
 assert.equal(choices.metric,'wind');assert.equal(choices.source,'archive');assert.deepEqual(Array.from(choices.validSources),['archive']);
 const analysis=insight.forecastAssessment(forecastRows,'station','wind');assert.equal(analysis.mae,2);assert.equal(analysis.bias,0);assert.equal(analysis.trips,2);assert.equal(analysis.smallSample,true);assert.equal(analysis.highest,null);
 const pairs=insight.timedWindSpeedPairs([{id:'sample'}],()=>[{at:'2026-07-12T10:00',sample:10,unit:'kn',knots:5},{sample:8,knots:6},{at:'2026-07-12T10:01',sample:3,knots:null}]);
 assert.equal(pairs.length,1);assert.ok(Math.abs(pairs[0].wind-5.1444)<.001);
 const historyContext={};vm.createContext(historyContext);vm.runInContext(read('grace-local-work.js'),historyContext);
 const work=historyContext.GraceLocalWork.create(mock.localStorage);
 work.recordTrip({id:'example',arrive:'2026-07-12T10:00',updatedAt:'2026-07-12T11:00:00Z'},'edited');
 assert.equal(work.history().length,1);assert.equal(work.history()[0].action,'edited');assert.equal(work.recordTrip({id:'active',quickActive:true},'edited'),false);
 work.saveDraft({key:'start:new',controls:{from:{value:'Test'}}});assert.equal(work.draft('start:new').controls.from.value,'Test');work.discardDraft('start:new');assert.equal(work.draft('start:new'),null);
 const signed=insightContext.GraceInsights.hourlyErrors([{at:'a',wind:5,measuredWind:3,gust:2,measuredGust:5},{at:'b',wind:2,measuredWind:3,gust:3,measuredGust:3},{at:'c',wind:0,measuredWind:0,gust:null,measuredGust:4}]);
 const summary=insightContext.GraceInsights.errorSummary(signed,'wind');
 assert.equal(summary.count,3);assert.equal(summary.mae,1);assert.equal(summary.bias,1/3);assert.equal(summary.over,1);assert.equal(summary.under,1);assert.equal(summary.equal,1);assert.equal(summary.max.at,'a');assert.equal(signed[2].gust,null);
 console.log('PASS forecast error grouping, timed wind/speed pairs, separate bounded edit history and drafts');
 // Check release coherence: all linked assets, manifest icons, offline cache and project backup.
 const swSource=read('sw.js'),tag=h.match(/grace-storage\.js\?v=([\d-]+)/)[1];
 const assetUrls=vm.runInContext('assets',sw);
 const expected=assetUrls.map(url=>new URL(url).pathname.split('/').at(-1)).sort();
 const zipPaths=vm.runInNewContext(app.match(/const paths=(\[[^\n]+?\]);/)[1]).sort();
 assert.deepEqual([...zipPaths],[...expected]);
 const zipVersioned=vm.runInNewContext(app.match(/if\((\['index.html'[^\n]*?\])\.includes\(path\)\)/)[1]);
 for(const url of assetUrls){
  const u=new URL(url),name=u.pathname.split('/').at(-1);
  assert.ok(fs.statSync(path.join(root,name)).size>0,name);
  assert.equal(u.searchParams.get('v'),zipVersioned.includes(name)?tag:null,name);
 }
 for(const source of [h,read('grace.css')]){
  for(const m of source.matchAll(/\.\/(grace-photo-[0-9a-f]{12}\.webp)/g))assert.ok(expected.includes(m[1]),m[1]);
 }
 for(const name of expected.filter(s=>s.endsWith('.webp'))){
  const bytes=fs.readFileSync(path.join(root,name));
  assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,12),name.slice(12,24));
 }
 for(const m of h.matchAll(/(?:src|href)="\.\/([^"?]+)\?v=([\d-]+)"/g)){assert.equal(m[2],tag);assert.ok(expected.includes(m[1]),m[1]);}
 assert.match(h,/style-src 'self' 'unsafe-inline'/);
 assert.ok(h.length<350000,'HTML asset extraction regressed');
 assert.ok(swSource.includes("cachePrefix + '"+tag+"'"));
 // Local project budget, not the hosting provider's quota. Never allow accidental
 // private data exports or unbounded growth of the offline download.
 const cachedBytes=expected.reduce((sum,name)=>sum+fs.statSync(path.join(root,name)).size,0);
 assert.ok(cachedBytes<=20*1024*1024,'Offline package exceeds 20 MiB project budget: '+cachedBytes);
 const tracked=execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
 const unsafe=tracked.filter(name=>/\.(?:zip|xlsx|xls|sqlite|sqlite3|db|pem|key|p12|pfx)$/i.test(name)||/(?:^|\/)\.env(?:\..+)?$/i.test(name)&&!name.endsWith('.env.example')||/(?:^|\/)(?:private|backups?|exports?)(?:\/|[-_.].*\.json$)/i.test(name));
 assert.deepEqual(unsafe,[],'Private export or key-like files must not be tracked');
 console.log('PASS offline resource budget: '+expected.length+' cache entries, '+cachedBytes+' bytes; no prohibited tracked export or key paths');
 console.log('PASS all assets present, versioned and included in both offline cache and project backup');
 execFileSync(process.execPath,[path.join(root,'tests','grace-sync-storage-tests.cjs')],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(root,'tests','grace-missing-primary-tests.cjs')],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(root,'tests','grace-waypoint-weather-tests.cjs')],{stdio:'inherit'});
 execFileSync(process.execPath,[path.join(root,'tests','grace-measurement-copy-tests.cjs')],{stdio:'inherit'});
 if(process.env.GITHUB_ACTIONS==='true'||process.env.GRACE_BROWSER_TEST==='1'){
  // The expanded source-audit matrix includes real renders, screenshots and AX checks.
  // Retain a hard timeout without aborting healthy but slower CI runners.
  execFileSync(process.execPath,[path.join(root,'tests','grace-browser-tests.cjs')],{stdio:'inherit',timeout:360000});
  execFileSync(process.execPath,[path.join(root,'tests','grace-layout-tests.cjs')],{stdio:'inherit',timeout:180000});
 }
})().catch(err=>{console.error(err);process.exitCode=1;});

{
 const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
 const sandbox={};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'grace-maintenance.js'),'utf8'),sandbox);
 const M=sandbox.GraceMaintenance,task=M.catalog.find(t=>t.id==='oil');
 const record={id:'test-service',done:['1','2'],when:'2026-01-31',meter:100,note:'',link:'',photo:''};
 const draft={done:['1'],when:'2026-01-31',meter:100,note:'Return later'};
 const plan={version:1,items:{oil:{draft,history:[record]}}};
 assert.equal(M.due(task,record).meter,300);assert.equal(M.due(task,record).date,'2027-01-31');
 const feb=M.due(M.catalog.find(t=>t.group==='F'),{meter:100,when:'2024-02-29'});
 assert.equal(feb.date,'2031-02-28');assert.equal(feb.meter,null);
 assert.equal(M.deadlineState(M.catalog[0],null,39,'2026-12-30'),'next');assert.equal(M.deadlineState(M.catalog[0],null,40,'2026-12-30'),'soon');assert.equal(M.deadlineState(M.catalog[0],null,50,'2026-12-30'),'due');assert.equal(M.deadlineState(M.catalog[0],null,null,'2026-12-30'),'unknown');
 assert.equal(M.due(M.catalog[0],null).meter,50);assert.equal(M.due(M.catalog[0],record).firstDone,true);
 const ref={rowId:'synthetic-item',historyId:'synthetic-history',date:'2025-01-02',title:'Fiktivt arbejdssted',note:'Fiktiv note',meter:100.5};
 assert.equal(JSON.stringify(M.cleanChecklistRefs([ref])),JSON.stringify([ref]));assert.throws(()=>M.cleanChecklistRefs([ref,ref]));assert.throws(()=>M.cleanChecklistRefs([{...ref,meter:-1}]));
 const withRef=M.clean({version:1,items:{oil:{history:[record],draft:{...record,done:['1'],checklistRefs:[ref]}}}});assert.equal(JSON.stringify(withRef.items.oil.draft.checklistRefs),JSON.stringify([ref]));assert.equal(withRef.items.oil.draft.done.length,1);assert.equal(withRef.items.oil.history.length,1);assert.deepEqual(M.due(M.catalog.find(t=>t.id==='oil'),withRef.items.oil.history[0]),M.due(M.catalog.find(t=>t.id==='oil'),record),'A checklist reference cannot change deadline');
 assert.equal(M.clean(plan).items.oil.draft.done.length,1);assert.throws(()=>M.clean({version:1,items:{oil:{history:[{...record,done:['1']}],draft:null}}}));
 assert.equal(M.merge(plan,undefined,'replace').items.oil.history.length,1);assert.equal(M.merge(plan,plan,'merge').items.oil.history.length,1);
 assert.throws(()=>M.clean({version:1,items:{oil:{history:[{...record,link:'javascript:alert(1)'}]}}}));
 console.log('PASS Volvo Penta intervals, calendar clamping, first service, incomplete drafts, full completion, legacy import and unsafe links');
}

{
 const ctx={window:{},URLSearchParams};vm.createContext(ctx);vm.runInContext(read('grace-calendar.js'),ctx);const R=ctx.GraceRouteSimulation;
 const places={a:['A',170,-10],b:['B',-170,-10],c:['C',-160,-5]};
 const plan={legs:[['A → B',['a','b']],['B → C',['b','c']]]};
 const first=Date.UTC(2027,0,1),day=86400000;
 const scenario={legs:[{depart:new Date(first),end:new Date(first+10*day),risk:'G',points:[[170,-10],[-170,-10]]},{depart:new Date(first+20*day),end:new Date(first+30*day),risk:'Y',points:[[-170,-10],[-160,-5]]}]};
 const track=R.makeTrack(plan,scenario,places);
 assert.ok(Math.abs(R.pointAt(R.measure([[170,-10],[-170,-10]]),.5)[0])===180,'Shortest longitude across dateline');
 assert.equal(track.visits.length,4);assert.equal(track.visits[1].time,first+10*day);assert.equal(track.visits[2].time,first+20*day);
 assert.ok(R.trackAt(track,first+15*day).stop);assert.deepEqual(Array.from(R.trackAt(track,first+15*day).ship),[-170,-10]);
 assert.ok(R.trackAt(track,first+30*day).done);
 assert.ok(R.windRequests(track).every(r=>r.month===1&&r.key===R.windKey(r.position,1)));
 const secondTrack={segments:track.segments.map(s=>({...s,start:s.start+31*day,end:s.end+31*day}))};const union=R.comparisonWindRequests([track,secondTrack]);assert.equal(union.length,R.windRequests(track).length+R.windRequests(secondTrack).length);assert.equal(R.comparisonWindRequests([track,track]).length,R.windRequests(track).length,'Identical plans share cache requests');
 const weather={daily_units:{wind_speed_10m_max:'m/s'},daily:{time:Array.from({length:31},(_,i)=>'2025-01-'+String(i+1).padStart(2,'0')),wind_speed_10m_max:Array.from({length:31},(_,i)=>i/2)}};
 assert.equal(R.monthMax(weather,2025,1),15);assert.equal(R.monthMax({...weather,daily_units:{wind_speed_10m_max:'km/h'}},2025,1),null);
 assert.equal(R.monthMax({...weather,daily:{time:weather.daily.time,wind_speed_10m_max:weather.daily.wind_speed_10m_max.map((v,i)=>i<8?null:v)}},2025,1),null);
 assert.deepEqual(JSON.parse(JSON.stringify(R.windStats([8,12,10,14,9]))),{median:10,max:14,years:5});assert.equal(R.windStats([8,12,10,null,9]),null);
 const req=R.windRequests(track)[0],url=new URL(R.windUrl([req],2025,2));assert.equal(url.searchParams.get('end_date'),'2025-02-28');assert.equal(url.searchParams.get('models'),'era5');assert.equal(url.searchParams.get('cell_selection'),'sea');assert.equal(url.searchParams.get('daily'),'wind_speed_10m_max');
 const multi=new URL(R.windUrl([req,{position:[-20,30]}],2025,2));assert.equal(multi.searchParams.get('elevation'),'nan,nan');assert.equal(multi.searchParams.get('latitude').split(',').length,2);
 assert.equal(R.validateWindCache({[req.key]:{median:10,max:14,years:5},bad:{median:20,max:10,years:5}}).size,1);
 const now=Date.UTC(2027,0,2),old={median:10,max:14,years:5};
 const migrated=R.validateWindCache({[req.key]:old}).get(req.key);assert.equal(migrated.changedAt,null);assert.ok(R.windCacheDue(migrated,now));
 const firstFetch=R.windCacheUpdate(null,old,now);assert.equal(firstFetch.checkedAt,now);assert.equal(firstFetch.changedAt,now);
 const same=R.windCacheUpdate(firstFetch,old,now+1000);assert.equal(same.changedAt,now);assert.equal(same.checkedAt,now+1000);
 const updated=R.windCacheUpdate(same,{...old,max:15},now+2000);assert.equal(updated.changedAt,now+2000);assert.equal(R.windCacheUpdate(updated,null,now+3000),updated);
 assert.equal(R.windCacheDue(updated,now+3000),false);assert.equal(R.windCacheDue(updated,now+8*86400000),true);
 assert.equal(R.routeWindCacheStatus(new Map([[req.key,updated],['unrelated',firstFetch]]),[req],now+3000).changedAt,now+2000);
 assert.equal(R.routeWindCacheStatus(new Map([[req.key,updated]]),[{key:'other'}],now+3000).changedAt,null);
 const staleStatus=R.routeWindCacheStatus(new Map([[req.key,updated]]),[req,{key:'other'}],now+8*86400000);assert.equal(staleStatus.stale,1);assert.equal(staleStatus.due,2);assert.equal(staleStatus.checkedAt,now+2000);
 const verifiedSame=R.routeWindCacheStatus(new Map([[req.key,same]]),[req],now+3000);assert.equal(verifiedSame.checkedAt,now+1000);assert.equal(verifiedSame.changedAt,now);
 const cropped=R.routeMapFrame(1200,[160,310]),whole=R.routeMapFrame(1200,[]);
 assert.ok(cropped.h<whole.h&&160*cropped.s+cropped.oy>=30&&310*cropped.s+cropped.oy<=cropped.h-30);
 const farSouth=R.routeMapFrame(600,[120,420]);assert.ok(420*farSouth.s+farSouth.oy<farSouth.h&&120*farSouth.s+farSouth.oy>0);
 const legSegment={leg:0,position:req.position,start:Date.UTC(2027,req.month-1,2),end:Date.UTC(2027,req.month-1,3),name:'Test'};
 const legSummary=R.routeLegWind({segments:[legSegment,{...legSegment,stop:true,leg:1},{...legSegment,leg:2,position:[0,0]}]},new Map([[req.key,updated]]));
 assert.equal(legSummary.length,2);assert.equal(legSummary[0].max,15);assert.equal(legSummary[0].count,1);assert.equal(legSummary[1].max,null);assert.equal(legSummary[0].typical,10);assert.equal(legSummary[1].typical,null);const duplicateSummary=R.routeLegWind({segments:[legSegment,legSegment]},new Map([[req.key,updated]]));assert.equal(duplicateSummary[0].count,1);assert.equal(duplicateSummary[0].total,1);

 console.log('PASS route weather stale cache, unchanged content, real changes, missing fetch and route-scoped timestamp');
 assert.match(fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),/connect-src[^;]*https:\/\/archive-api\.open-meteo\.com/,'Historical weather endpoint allowed by CSP');console.log('PASS route dates, stopovers, dateline, historical sample months, model units, completeness, median, maximum and cache validation');
}

{
 require('./grace-maintenance.js');const M=globalThis.GraceChecklist;
 const task={id:'synthetic-task',kind:'task',phase:'water',section:'Testafsnit',subsection:'Test',title:'Test af punkt',instruction:'Fiktiv vejledning',status:'open',remember:true,history:[{id:'old',date:'2026-01-02',status:'done',comment:'Fiktiv kommentar',sourceStatus:'02-01-2026'}],note:'',parts:['part-1'],images:['pic-1'],source:{sheet:'Testark',row:2},cells:[{cell:'A2',value:'Fiktiv tekst',formula:'=1+1',highlight:true}],highlight:true};
 const part={id:'part-1',name:'Testdel',number:'123',application:'Test',note:'',price:'12',statusText:'',purchased:false,needed:true,source:null,cells:[]};
 const picture={id:'pic-1',name:'Testbillede',source:null,data:'data:image/png;base64,iVBORw0KGgo='};
 const plan={version:1,season:'2026/27',rows:[task],parts:[part],pictures:[picture]};
 assert.deepEqual(M.parseImport(JSON.stringify({type:'grace-maintenance-plan',version:1,plan})),plan);
 assert.deepEqual(M.stats(plan),{tasks:1,references:0,parts:1,pictures:1,history:1});
 assert.ok(M.contentMatches(task,new Set(['images','parts','history','instructions'])));assert.ok(!M.contentMatches(task,new Set(['images','links'])));assert.ok(M.contentMatches({...task,cells:[{...task.cells[0],link:'https://example.com/fixture'}]},new Set(['images','links'])));assert.ok(M.contentMatches({...task,note:'Test'},new Set(['comments'])));
 assert.equal(M.partGroup({...part,name:'D1-20 oliefilter'}),'engine');assert.equal(M.partGroup({...part,name:'Hempel primer'}),'hull');assert.equal(M.partGroup({...part,category:'rig'}),'rig');assert.equal(M.clean({...plan,parts:[{...part,category:'rig'}],rows:[{...task,critical:true}]}).rows[0].critical,true);assert.throws(()=>M.clean({...plan,parts:[{...part,category:'invalid'}]}));
 assert.equal(M.readableText('☐ Test---------------->'),'Test');
 assert.deepEqual(M.relatedServiceIds({...task,section:'Motorolie og filter'}),['oil']);assert.deepEqual(M.relatedServiceIds({...task,section:'Brændstoftilførsel'}),['fuel','fuel-b']);assert.deepEqual(M.relatedServiceIds({...task,section:'Saildrive transmissionolie'}),['drive']);assert.deepEqual(M.relatedServiceIds({...task,section:'Saildrive transmissionolie',serviceLinks:[]}),[]);assert.ok(!M.relatedServiceIds({...task,section:'Saildrive transmissionolie'}).includes('first-drive'));
 assert.deepEqual(M.linkedRows({...plan,rows:[{...task,serviceLinks:['oil']},{...task,id:'archive',serviceLinks:['oil'],archived:true}]},'oil').map(r=>r.id),[task.id]);
 assert.deepEqual(M.clean({...plan,rows:[{...task,serviceLinks:['oil','fuel']}] }).rows[0].serviceLinks,['oil','fuel']);assert.throws(()=>M.clean({...plan,rows:[{...task,serviceLinks:['unrecognized']}] }));assert.throws(()=>M.clean({...plan,rows:[{...task,serviceLinks:['oil','oil']}] }));
 assert.equal(M.latestCompletion(task),null,'No source evidence for an open task');
 assert.equal(M.completedHistory(task).length,1,'Completed history survives a reopened reminder');assert.equal(M.completedHistory(task)[0].date,'2026-01-02');assert.equal(M.completedHistory(task)[0].meter,undefined);assert.equal(M.completedHistory({...task,archived:true}).length,0);
 const done=M.setTaskState(plan,task.id,'done','Ny testkommentar','2026-12-30',135.5);assert.equal(done.rows[0].history[1].meter,135.5);assert.equal(M.latestCompletion(done.rows[0]).meter,135.5);assert.equal(M.latestCompletion(done.rows[0]).note,'Ny testkommentar');assert.equal(done.rows[0].history.length,2);assert.equal(done.rows[0].history[1].date,'2026-12-30');
 assert.equal(M.completedHistory(done.rows[0]).length,2,'All dated completions, not only the latest');
 const refs=[{rowId:task.id,historyId:done.rows[0].history[1].id,date:'2026-12-30',title:'Test af punkt',note:'Ny testkommentar',meter:135.5}],linked=M.clean({...done,rows:[{...done.rows[0],serviceLinks:['oil']}]});
 const book=globalThis.GraceMaintenance.clean({version:1,items:{oil:{history:[{id:'synthetic-service',done:['1','2'],when:'2026-12-30',meter:135.5,note:'Test',link:'',photo:'',checklistRefs:refs}],draft:null}}});
 const backup=JSON.parse(JSON.stringify(G.backup([],undefined,undefined,undefined,{maintenancePlan:linked,maintenanceBook:book})));assert.equal(G.decode(backup).length,0);assert.deepEqual(M.merge(M.empty(),backup.maintenancePlan,'replace'),linked);assert.deepEqual(globalThis.GraceMaintenance.merge(globalThis.GraceMaintenance.empty(),backup.maintenanceBook,'replace'),book);
 const changed=M.merge(done,plan);assert.deepEqual(changed,done,'Repeat import preserves local edits and exact historical dates');
 const reopened=M.setTaskState(done,task.id,'open','','2026-12-31');assert.equal(reopened.rows[0].history.length,3);
 const next=M.newSeason(done,'2027/28');assert.equal(next.rows[0].status,'open');assert.deepEqual(next.rows[0].history,done.rows[0].history);
 assert.deepEqual(M.merge(done,undefined,'replace'),done,'Old backups must not erase the new register');
 for(const bad of [{...plan,rows:[task,task]},{...plan,parts:[]},{...plan,pictures:[{...picture,data:'data:image/svg+xml;base64,abc'}]},{...plan,rows:[{...task,history:[{...task.history[0],date:'2026-02-31'}]}]}])assert.throws(()=>M.clean(bad));
 const makeEvidence=(id,key,meter,date='2026-12-30')=>({...task,id,title:'Synthetic '+id,parts:[],images:[],status:'done',history:[{id:'h-'+id,date,status:'done',comment:'Synthetic',sourceStatus:'',...(meter===undefined?{}:{meter})}],serviceTaskLinks:[key]});
 const a=makeEvidence('a','oil:1',135.5),b=makeEvidence('b','oil:2',135.5),sourcePlan=M.clean({...plan,parts:[],pictures:[],rows:[a,b]});
 let evidence=M.serviceEvidence(sourcePlan,'oil');assert.deepEqual(evidence.mapped,['1','2']);assert.equal(evidence.candidate.meter,135.5);
 const auto=M.reconcileServiceBook(sourcePlan,globalThis.GraceMaintenance.empty(),'2026-12-31');assert.equal(auto.items.oil.history.length,1);assert.equal(auto.items.oil.history[0].checklistRefs.length,2);assert.deepEqual(M.reconcileServiceBook(sourcePlan,auto,'2026-12-31'),auto);
 for(const rows of [[a,makeEvidence('b','oil:2',undefined)],[a,makeEvidence('b','oil:2',136)],[a,makeEvidence('b','oil:2',135.5,'2026-12-29')],[a],[{...a,serviceTaskLinks:undefined,serviceLinks:['oil']},{...b,serviceTaskLinks:undefined,serviceLinks:['oil']}],[makeEvidence('a','first-drive:1',50),makeEvidence('b','first-drive:2',50)]])assert.deepEqual(M.reconcileServiceBook(M.clean({...sourcePlan,rows}),globalThis.GraceMaintenance.empty(),'2026-12-31'),globalThis.GraceMaintenance.empty());
 // Conflicting or revoked history and separate seasons never establish new service evidence.
 for(const rows of [[{...a,history:[{...a.history[0],season:'2026/27'},{...a.history[0],id:'conflict',meter:137,season:'2026/27'}]},{...b,history:[{...b.history[0],season:'2026/27'}]}],[{...a,history:[{...a.history[0],season:'2025/26'}]},{...b,history:[{...b.history[0],season:'2026/27'}]}],[{...a,history:[a.history[0],{...a.history[0],id:'undo',status:'open'}]},b]])assert.deepEqual(M.reconcileServiceBook(M.clean({...sourcePlan,rows}),globalThis.GraceMaintenance.empty(),'2026-12-31'),globalThis.GraceMaintenance.empty());
 const legacyMoment=(id,value)=>({...task,id,kind:'reference',phase:'reference',history:[],parts:[],images:[],source:{sheet:'Moment',row:2},cells:[{cell:'C2',value:'Synthetic bolt'},{cell:'D2',value}]});
 assert.ok(M.isMomentRow(legacyMoment('numeric','12 Nm')));assert.ok(!M.isMomentRow(legacyMoment('assembly','Use locking compound')));
 const explicit={...task,id:'explicit-torque',instruction:'Test instruction: tighten to 12 +0,5 Nm.',parts:[],images:[]},ambiguous={...explicit,id:'ambiguous-torque',instruction:'Use 12 Nm, then 14 Nm.'};
 const torquePlan=M.clean({...sourcePlan,rows:[explicit,ambiguous,legacyMoment('numeric','12 Nm'),legacyMoment('assembly','Use locking compound')]});
 const candidates=M.legacyTorqueCandidates(torquePlan);assert.equal(candidates.length,1);assert.equal(candidates[0].spec.value,'12 +0,5 Nm');assert.equal(candidates[0].spec.confirmed,false);
 const registered=M.addLegacyTorque(torquePlan,explicit.id);assert.equal(registered.rows[0].instruction,explicit.instruction);assert.equal(M.matchingMoments(registered,registered.rows[0]).linked[0].momentSpec.value,'12 +0,5 Nm');assert.deepEqual(M.addLegacyTorque(registered,explicit.id),registered);
 const alias={...task,id:'alias',status:'elsewhere',referenceTargets:['a','b'],history:[],parts:[],images:[]};const moment={...task,id:'moment',kind:'reference',phase:'reference',status:'open',parts:[],images:[],history:[],momentSpec:{category:'Test',application:'Test',component:'Synthetic bolt',value:'Test specification',condition:'Check source',source:'Synthetic manual',confirmed:false}};
 const related=M.clean({...sourcePlan,rows:[{...a,momentLinks:['moment']},b,alias,moment]});assert.equal(related.rows.filter(M.activeTask).length,2);assert.equal(M.referenceTargets(related,related.rows[2]).length,2);assert.equal(M.newSeason(related,'2027/28').rows[2].status,'elsewhere');assert.throws(()=>M.setTaskState(related,'alias','done','','2026-12-31'));assert.equal(M.matchingMoments(related,related.rows[0]).linked[0].id,'moment');assert.deepEqual(M.merge(M.empty(),related,'replace'),related);assert.throws(()=>M.clean({...related,rows:related.rows.map(r=>r.id==='alias'?{...r,referenceTargets:['alias']}:r)}));
 console.log('PASS explicit evidence links, same-date and same-meter service reconciliation, no duplicate or first service guesses, reference-only tasks and separate torque register round-trip');
 console.log('PASS seasonal checklist exact round-trip, historical dates and comments, reference pictures, parts, idempotent import, validation, new season and old backups');
}
