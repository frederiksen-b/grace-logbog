'use strict';
// Local draft: exercise actual candidate recovery functions with simulated I/O.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),src=fs.readFileSync(path.join(root,'grace-app.js'),'utf8');
const slice=(a,b)=>{const start=src.indexOf(a),end=src.indexOf(b,start+1);assert.ok(start>=0&&end>start);return src.slice(start,end);};
const actual=[slice('function warning(text){','const backupFieldLabels='),slice('function readMarker(){','function setSavingState('),slice('function readLocal(raw=undefined){','function toast('),slice('function backupSnapshotContent(payload){','function currentBackupContent('),slice('function mergeRecords(','function missingCrewFromBackup('),slice('async function importFile(file){',"$('mobile-sailing-nav')"),slice('  pauseReason(){','  scope(){').replace('  pauseReason(){','function pauseReason(){').replace(/},\s*$/,'}')].join('\n');
const old={type:'grace-logbook',version:1,entries:[],crewNames:['synthetic']};
async function scenario(opts={}){
 const legacy=opts.noMirror?null:opts.corruptMirror?'broken original':JSON.stringify({...old,...(opts.deletions?{pendingTripDeletions:[{synthetic:true}]}:{})});
 const key='legacy',markerKey='marker',data=new Map([[key,legacy],[markerKey,'revision-old']]);
 let record=opts.corruptPrimary?{raw:"corrupt primary record"}:null,writes=[],replaceCalls=0,confirmCalls=0,notifications=0,syncEvents=0,originals=[],ui={'import-mode':{value:opts.noMirror||opts.corruptMirror?'replace':'merge'}};
 const primary={read:async()=>{if(opts.unavailable)throw Error('unavailable');return record;},replace:async(expected,raw,before,revision)=>{
  replaceCalls++;assert.equal(expected,null);assert.equal(before,legacy);if(legacy!==null)assert.ok(originals.some(x=>x.raw===legacy));
  if(opts.writeFails)throw Error('synthetic write failure');
  if(opts.race)throw Error('changed');
  if(opts.verificationFails){record={raw:'different',revision};return {raw,revision};}
  record={raw,revision,legacyBefore:before};return record;
 }};
 let c=vm.createContext({
  KEY:key,migrationMarker:markerKey,storageMode:'legacy',storageOk:true,legacyExpected:null,markerExpected:null,primaryStore:null,primaryRecord:null,storageNotice:'',lastStored:null,missingPrimarySessionContent:null,missingPrimaryRecoveryInProgress:false,missingPrimaryObserved:false,missingPrimaryReadableMirror:false,recoveryError:'',recoveryRecords:{},recoveryArchive:{preserveOriginal:async raw=>{if(opts.archiveFails)throw Error('archive write failure');originals.push({raw});},read:async()=>({originals:opts.archiveVerifyFails?[]:originals})},
  localReadVerified:false,primaryFailure:'',entries:[],refuels:[],crewNames:[],standaloneNotes:[],hiddenRecentDestinations:[],boatSpecs:null,maintenanceBook:{items:{}},maintenancePlan:{rows:[],parts:[],pictures:[]},pendingTripDeletions:new Map(),backupMeta:null,lastBackupData:null,
  localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>{writes.push(['set',k]);if(k===markerKey&&opts.markerFails)throw Error('synthetic quota');data.set(k,v);},removeItem:k=>{writes.push(['remove',k]);data.delete(k);}},
  GracePrimary:{create:()=>primary}, parseLocalLogbook:raw=>({entries:JSON.parse(raw).entries,ports:[],refuels:[],crewNames:JSON.parse(raw).crewNames,standaloneNotes:[],hiddenRecentDestinations:[],boatSpecs:null,maintenanceBook:{items:{}},maintenancePlan:{rows:[],parts:[],pictures:[]},deletions:new Map(),data:{}}),
  GracePorts:{applyChanges:()=>{},getChanges:()=>[],cleanChanges:r=>r},GraceMaintenance:{empty:()=>({items:{}}),merge:b=>b},GraceChecklist:{empty:()=>({rows:[],parts:[],pictures:[]}),hasDraft:()=>false,merge:p=>p,reconcileServiceBook:(p,b)=>b},cleanBackupMeta:()=>({}),emptyBackupMeta:()=>({}),
  settingsDraftDirty:()=>false,startupComplete:true,recoveryReady:true,storageWrites:0,recoveryPending:false,document:{querySelector:()=>null},flushStorageWarning:()=>{},id:()=>'revision-new',$:k=>ui[k]??={},restoreText:da=>da,
  migrateBoatSpecs:()=>null,cleanHiddenRecent:v=>v??[],recalculateWithRefuels:entries=>({entries}),GraceVessel:{name:'Fiktiv båd',filename:'fiktiv'},dtformat:s=>s,routeText:()=>'',rememberPlaces:()=>{},retryQuickWeather:()=>{},scheduleArchiveForecasts:()=>{},toast:()=>{},window:{dispatchEvent:()=>syncEvents++},Event:class {},confirm:()=>{confirmCalls++;return !opts.cancel;},primaryChannel:{postMessage:()=>notifications++},renderAll:()=>{},captureRecoverySnapshot:()=>{}
 });
 c.backupPayload=()=>({type:'grace-logbook',version:1,entries:c.entries,crewNames:c.crewNames,exportedAt:new Date().toISOString()});
 vm.runInContext(fs.readFileSync(path.join(root,'grace-core.js'),'utf8')+'\n'+actual,c);await c.initializePrimary();if(!opts.noMirror&&!opts.corruptMirror&&!opts.unavailable&&!opts.corruptPrimary)assert.equal(c.primaryFailure,'missing-primary');assert.equal(c.storageOk,false);if(!opts.corruptPrimary)assert.equal(record,null);
 if(opts.changedSession)c.crewNames=['changed'];
 if(opts.changedMarker)data.set(markerKey,'external-revision');
 if(opts.competingPrimary)record={raw:legacy,revision:'external-primary'};
 const importRaw=opts.badBackup?'broken file':opts.noMirror||opts.corruptMirror||opts.changedBackup?JSON.stringify({...old,crewNames:['synthetic','new-synthetic'],...(opts.backupDeletions?{pendingTripDeletions:[{}]}:{})}):legacy;const result={};const ok=opts.useImport?await c.importFile({name:'synthetic.json',size:Buffer.byteLength(importRaw),text:async()=>importRaw}):await c.recoverMissingPrimaryFromMirror(result);if(opts.useImport)result.textContent=ui['import-result'].textContent;
 if(!opts.noMirror&&!opts.corruptMirror||!ok){assert.equal(data.get(key),legacy,'Original mirror never rewritten');assert.ok(writes.every(([,k])=>k!==key),'No writes to compatibility copy');}
 return {ok,originals,replaceCalls,confirmCalls,notifications,syncEvents,marker:data.get(markerKey),record,state:c.storageMode,storageOk:c.storageOk,pause:c.pauseReason(),result:result.textContent};
}
(async()=>{
 const success=await scenario();assert.equal(success.ok,true);assert.equal(success.replaceCalls,1);assert.equal(success.confirmCalls,1);assert.equal(success.marker,'revision-new');assert.equal(success.record.revision,success.marker);assert.equal(success.state,'indexeddb');assert.equal(success.storageOk,true);assert.equal(success.notifications,1);assert.match(success.pause,/Kontrollerer/);
 console.log('PASS explicit recovery creates verified primary, retains legacy bytes, keeps sync paused for import');
 const same=await scenario({useImport:true});assert.equal(same.ok,true);assert.equal(same.confirmCalls,1);assert.equal(same.marker,'revision-new');assert.equal(same.syncEvents,1);assert.equal(same.pause,'');assert.match(same.result,/Primærlageret er genskabt/);
 const cancelled=await scenario({useImport:true,cancel:true});assert.equal(cancelled.ok,false);assert.equal(cancelled.confirmCalls,1);assert.equal(cancelled.replaceCalls,0);assert.equal(cancelled.syncEvents,0);assert.equal(cancelled.marker,'revision-old');assert.match(cancelled.result,/annulleret/);
 console.log('PASS identical complete backup recovery and cancellation through actual importFile flow');
 const changedBackup=await scenario({useImport:true,changedBackup:true});assert.equal(changedBackup.ok,false);assert.equal(changedBackup.storageOk,true);assert.equal(changedBackup.confirmCalls,1);assert.equal(changedBackup.replaceCalls,1);assert.deepEqual(JSON.parse(changedBackup.record.raw).crewNames,['synthetic']);assert.match(changedBackup.result,/Ingen ændringer fra filen er indlæst/);assert.equal(changedBackup.syncEvents,1);
 console.log('PASS a different backup first rebuilds exact mirror without applying changes from the file');
 for(const [name,opts] of [['cancel',{cancel:true}],['changed session',{changedSession:true}],['changed marker',{changedMarker:true}],['pending cloud deletions',{deletions:true}],['competing primary',{competingPrimary:true}],['transaction failure',{writeFails:true}],['verification failure',{verificationFails:true}],['marker write failure',{markerFails:true}],['compare-and-set conflict',{race:true}],['archive failure',{archiveFails:true}],['archive verification failure',{archiveVerifyFails:true}]]){
  const r=await scenario(opts);assert.equal(r.ok,false,name);assert.equal(r.storageOk,false,name);assert.equal(r.notifications,0,name);assert.notEqual(r.marker,'revision-new',name);
  if(opts.cancel||opts.changedSession||opts.changedMarker||opts.deletions||opts.competingPrimary)assert.equal(r.replaceCalls,0,name);
  console.log('PASS blocked '+name+' without overwriting original');
 }
 for(const opts of [{noMirror:true},{corruptMirror:true}]){
  const r=await scenario({...opts,useImport:true});assert.equal(r.ok,true,r.result);assert.equal(r.storageOk,true);assert.equal(r.confirmCalls,1);assert.equal(r.marker,'revision-new');assert.deepEqual(JSON.parse(r.record.raw).crewNames,['synthetic','new-synthetic']);assert.equal(r.originals.length,opts.corruptMirror?1:0);
  if(opts.corruptMirror)assert.equal(r.originals[0].raw,'broken original');
  const cancel=await scenario({...opts,useImport:true,cancel:true});assert.equal(cancel.ok,false);assert.equal(cancel.replaceCalls,0);assert.equal(cancel.originals.length,0);
  const bad=await scenario({...opts,useImport:true,badBackup:true});assert.ok(!bad.ok);assert.equal(bad.replaceCalls,0);
  const pending=await scenario({...opts,useImport:true,backupDeletions:true});assert.equal(pending.ok,false);assert.equal(pending.replaceCalls,0);
  console.log('PASS '+(opts.corruptMirror?'unreadable':'absent')+' mirror: validated selected backup, explicit recovery, cancel, malformed file and pending deletions');
 }
 const unavailable=await scenario({useImport:true,unavailable:true});assert.equal(unavailable.ok,false);assert.equal(unavailable.replaceCalls,0);assert.equal(unavailable.confirmCalls,0);
 console.log('PASS unavailable IndexedDB is not mistaken for an absent primary');
 const corrupt=await scenario({useImport:true,corruptPrimary:true});assert.equal(corrupt.ok,false);assert.equal(corrupt.replaceCalls,0);assert.equal(corrupt.confirmCalls,0);assert.equal(corrupt.record.raw,'corrupt primary record');
 console.log('PASS corrupt existing primary record is not mistaken for an absent primary');
})().catch(err=>{console.error(err);process.exitCode=1;});
