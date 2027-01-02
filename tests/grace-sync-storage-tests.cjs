'use strict';
// Fictitious records and in-memory adapter; no network or private logbook data.
const assert=require('node:assert/strict');
const storage=require('../grace-storage.js');
function fakeIndexedDB(){
 const records=new Map();let initialized=false,failWrite=false;
 const tick=fn=>setImmediate(fn);
 const db={
  objectStoreNames:{contains:()=>initialized},
  createObjectStore(){initialized=true;},
  close(){},
  transaction(){
   const staged=new Map();let aborted=false;
   const tx={abort(){if(aborted)return;aborted=true;tick(()=>tx.onabort?.());},objectStore(){return {
    get(key){
     const req={};
     tick(()=>{
      if(aborted)return;
      req.result=records.has(key)?structuredClone(records.get(key)):undefined;req.onsuccess?.();
      tick(()=>{if(aborted)return;for(const [k,v] of staged)records.set(k,structuredClone(v));tx.oncomplete?.();});
     });
     return req;
    },
    put(value,key){
     if(failWrite){failWrite=false;tx.error=Error('Simulated quota failure');tx.abort();return;}
     staged.set(key,value);
    }
   };}};
   return tx;
  }
 };
 return {open(){
  const req={};tick(()=>{req.result=db;if(!initialized)req.onupgradeneeded?.();req.onsuccess?.();});return req;
 },failNextWrite(){failWrite=true;},mutatePrimary(value){records.set('primary',value);},mutateArchive(fn){records.set('archive',fn(structuredClone(records.get('archive'))));}};
}
async function testPrimary(){
 const fake=fakeIndexedDB(),p=require('../grace-primary.js').create(fake,{validate:raw=>JSON.parse(raw)});
 assert.equal(await p.read(),null);
 const original=JSON.stringify({entries:[{id:'one'}]});
 const next=JSON.stringify({entries:[{id:'one'},{id:'two'}]});
 assert.equal((await p.replace(null,original,original,'one')).raw,original);
 assert.equal((await p.read()).raw,original);
 await assert.rejects(p.replace(null,next,original,'stale'),/anden fane/);
 fake.failNextWrite();await assert.rejects(p.replace('one',next,original,'two'));
 assert.equal((await p.read()).raw,original);
 assert.throws(()=>p.replace('one','broken',original,'two'));
 assert.equal((await p.replace('one',next,original,'two')).revision,'two');
 assert.equal((await p.read()).raw,next);
 await assert.rejects(p.replace('one',original,next,'stale'),/anden fane/);
 fake.mutatePrimary({raw:'bad'});
 await assert.rejects(p.replace(null,original,null,'repair'),/anden fane/);
 assert.equal((await p.read()).raw,'bad','A corrupt existing record is not an absent record');
 console.log('PASS primary migration, compare-and-set, failed transaction, validation, and stale revision rejection');
}
async function testArchive(){
 let primary=null;const fake=fakeIndexedDB(),archive=storage.create(fake,()=>primary);
 const raw=(ids,meta={})=>JSON.stringify({type:'grace-logbook',version:1,exportedAt:new Date().toISOString(),entries:ids.map(id=>({id})),backupMeta:meta,pendingTripDeletions:[{uid:'fictional',trip:{id:'gone'}}]});
 assert.equal((await archive.read()).current,null);
 primary=raw(['one']);let result=await archive.capture(primary);
 assert.equal(result.current.count,1);assert.equal(result.previous,null);
 assert.equal(JSON.parse(result.current.raw).pendingTripDeletions,undefined);
 primary=raw(['one','two']);result=await archive.capture(primary);
 assert.equal(result.current.count,2);assert.equal(result.previous.count,1);
 primary=raw(['one','two'],{changes:2});result=await archive.capture(primary);
 assert.equal(result.previous.count,1,'metadata-only save must not rotate genuine previous content');
 const oldRaw=primary;primary=raw(['one','two','three']);
 result=await archive.capture(oldRaw);assert.equal(result.stale,true);assert.equal(result.current.count,2);
 fake.failNextWrite();await assert.rejects(archive.capture(primary));assert.equal((await archive.read()).current.count,2,'failed transaction must not replace valid recovery copy');
 result=await archive.capture(primary);assert.equal(result.current.count,3);assert.equal(result.previous.count,2);
 primary=null;result=await archive.capture(primary);assert.equal(result.current.count,3,'missing primary does not empty archive');
 await assert.rejects(archive.capture('invalid json'));assert.equal((await archive.read()).current.count,3);
 // The original must have been quarantined successfully before repair.
 primary='{"broken":';
 fake.failNextWrite();await assert.rejects(archive.quarantine(primary));
 assert.equal((await archive.read()).damaged,null);
 result=await archive.quarantine(primary);assert.equal(result.damaged.raw,primary);assert.equal(result.current.count,3);
 const broken=primary;primary=raw(['one','two','three']);
 await assert.rejects(archive.quarantine(broken),/anden fane/);
 result=await archive.capture(primary);assert.equal(result.damaged.raw,broken);
 // A well-formed JSON snapshot may still contain invalid application data.
 const withValidation=storage.create(fake,()=>primary,{validate:value=>{
  if(JSON.parse(value).entries.some(row=>row.id==='invalid'))throw Error('invalid application record');
 }});
 fake.mutateArchive(archive=>({...archive,current:{raw:raw(['invalid']),at:new Date().toISOString()}}));
 result=await withValidation.read();assert.equal(result.fallenBack,true);assert.equal(result.current.count,2);
 primary=raw(['invalid']);await assert.rejects(withValidation.capture(primary),/invalid application record/);
 assert.equal((await withValidation.read()).current.count,2);
 // The original archive is independent of normal snapshot rotation and quarantine.
 primary='unreadable original A';
 fake.failNextWrite();await assert.rejects(archive.preserveOriginal(primary));
 assert.equal((await archive.read()).originals.length,0);
 result=await archive.preserveOriginal(primary);
 assert.equal(result.originals[0].raw,primary);
 const first=primary;
 await archive.preserveOriginal(primary);
 assert.equal((await archive.read()).originals.length,1);
 primary='unreadable original B';await archive.preserveOriginal(primary);
 await assert.rejects(archive.preserveOriginal(first),/anden fane/);
 const second=primary;
 primary=raw(['one','two','three','four']);result=await archive.capture(primary);
 assert.deepEqual(result.originals.map(x=>x.raw),[first,second]);assert.equal(result.damaged.raw,broken);
 assert.deepEqual((await archive.read()).originals.map(x=>x.raw),[first,second]);
 console.log('PASS original archive: failed write, exact raw bytes, deduplication, stale rejection and retention across normal snapshot rotation');
 console.log('PASS recovery archive keeps committed, previous and stale-safe snapshots; excludes pending cloud deletions; failed writes preserve previous data; corrupt primary quarantined; invalid latest snapshot falls back to validated previous');
}
async function testSync(){
 const {reconcileTrips,tripSignature,sameSession,planTrip}=await import('../trip-sync.mjs');
 assert.equal(sameSession({uid:'a',refresh:'x'},{uid:'a',refresh:'x'}),true);
 assert.equal(sameSession({uid:'a',refresh:'x'},{uid:'b',refresh:'x'}),false);
 assert.equal(sameSession({uid:'a',refresh:'x'},{uid:'a',refresh:'y'}),false);
 assert.equal(sameSession(null,null),false);
 const trip=(id,change)=>({id,depart:'2026-07-12T07:30',arrive:'2026-07-12T18:36',from:'Testhavn',to:'Testhavn',notes:change});
 const a0=trip('a','old'),a1=trip('a','edit A'),a2=trip('a','later edit A'),b0=trip('b','old'),b1=trip('b','edit B');
 const signature=async row=>tripSignature(row);
 let baseline=new Map([['a',await signature(a0)],['b',await signature(b0)]]);
 let cloud=new Map([['a',{trip:a0,time:'1'}],['b',{trip:b0,time:'1'}]]);
 let writes=[],applied=[],current=true,failId='b';
 const run=(trips,overrides={})=>reconcileTrips({before:{revision:'original',trips,deletions:new Map()},cloud,baseline,uid:'account',
  stillCurrent:()=>current,write:async(id,trip,row)=>{
   assert.equal(row?.time,cloud.get(id)?.time);
   if(id===failId)throw Error('Simulated connection failure');
   writes.push(id);cloud.set(id,{trip,time:String(Number(row?.time||0)+1)});
  },
  checkpoint:delta=>{for(const [id,value] of delta)value===undefined?baseline.delete(id):baseline.set(id,value);},
  apply:(revision,updates,deletions)=>{assert.equal(revision,'original');applied.push({updates,deletions});return true;},...overrides});
 await assert.rejects(run([a1,b1]),/Simulated connection failure/);
 assert.equal(baseline.get('a'),await signature(a1),'acknowledged first upload checkpointed');
 assert.equal(baseline.get('b'),await signature(b0),'failed upload never checkpointed');
 failId=null;writes=[];let result=await run([a2,b1]);
 assert.equal(result.retry,false);assert.equal(result.conflicts.length,0);assert.deepEqual(writes,['a','b']);
 // A local edit while upload A is in flight: record its acknowledgement, skip B.
 const a3=trip('a','edit 3'),b2=trip('b','edit 2');writes=[];
 result=await run([a3,b2],{write:async(id,value,row)=>{writes.push(id);cloud.set(id,{trip:value,time:String(Number(row.time)+1)});current=false;}});
 assert.equal(result.retry,true);assert.deepEqual(writes,['a']);assert.equal(baseline.get('a'),await signature(a3));assert.equal(baseline.get('b'),await signature(b1));
 // Conflicting edits are not silently overwritten; a stale selection is rejected.
 current=true;cloud.set('a',{trip:trip('a','remote edit'),time:'99'});
 result=await run([trip('a','local edit'),b1]);assert.equal(result.conflicts.length,1);const conflict=result.conflicts[0];
 const nextRemote=trip('a','newer remote');cloud.set('a',{trip:nextRemote,time:'100'});
 result=await run([trip('a','local edit'),b1],{choice:{...conflict,side:'local'}});assert.equal(result.conflicts.length,1);
 applied=[];result=await run([trip('a','local edit'),b1],{choice:{...result.conflicts[0],side:'remote'}});
 assert.equal(result.conflicts.length,0);assert.equal(applied[0].updates.get('a').notes,'newer remote');
 // Unknown absence after full restore is a conflict, not an automatic deletion.
 assert.equal(planTrip(null,await signature(b1),await signature(b1),undefined),'conflict');
 // A conflicting local fuel ledger must reject the entire incoming batch
 // before a separate outgoing update can be written.
 baseline=new Map([['a',await signature(a0)],['b',await signature(b0)]]);
 cloud=new Map([['a',{trip:a0,time:'1'}],['b',{trip:b1,time:'2'}]]);
 writes=[];applied=[];
 await assert.rejects(run([a1,b0],{validate:(revision,updates)=>{assert.equal(revision,'original');assert.equal(updates.get('b').notes,'edit B');throw Error('Local refuel overlap');}}),/Local refuel overlap/);
 assert.deepEqual(writes,[]);assert.deepEqual(applied,[]);
 assert.equal(baseline.get('a'),await signature(a0));
 // An explicit deletion belongs only to its original account.
 baseline=new Map([['b',await signature(b1)]]);
 cloud=new Map([['b',{trip:b1,time:'1'}]]);
 const deletion={uid:'other-account',trip:b1};
 result=await run([],{before:{revision:'original',trips:[],deletions:new Map([['b',deletion]])}});
 assert.equal(result.conflicts.length,1);
 assert.equal(cloud.get('b').trip.notes,'edit B');
 result=await run([],{before:{revision:'original',trips:[],deletions:new Map([['b',{...deletion,uid:'account'}]])}});
 assert.equal(result.conflicts.length,0);assert.equal(result.acknowledged,1);assert.equal(cloud.get('b').trip,null);
 console.log('PASS partial-sync checkpoint, retry after local edit, conflict choice and stale version fences, account-bound deletion, ledger preflight and session matching');
}
async function testFullSync(){
 const {encodeRegister,decodeRegisters,planRegister,planFull,registerHash,commitBody}=await import('../grace-register-sync.mjs');
 const {tripSignature,planTrip}=await import('../trip-sync.mjs');
 const value=[{id:'a',text:'Fiktiv båd ⛵'.repeat(25000)}];
 const encoded=await encodeRegister('standaloneNotes',value);
 assert.ok(encoded.size>2);
 const documents=new Map([...encoded].map(([id,row])=>[id,{...row,time:'t1'}]));
 const remote=await decodeRegisters(documents,(_key,v)=>v);
 assert.deepEqual(remote.get('standaloneNotes').value,value);
 await assert.rejects(decodeRegisters(new Map([...documents].filter(([id])=>!id.endsWith('0000'))),(_key,v)=>v),/ufuldstændigt/);
 const broken=new Map(documents);broken.set('standaloneNotes--0000',{...broken.get('standaloneNotes--0000'),payload:broken.get('standaloneNotes--0000').payload.replace('Fiktiv','Ændret')});
 await assert.rejects(decodeRegisters(broken,(_key,v)=>v),/kontrolsum/);
 assert.equal(planRegister('a',undefined,undefined),'push');
 assert.equal(planRegister(null,'a',undefined),'pull');
 assert.equal(planRegister('a','b','a'),'pull');
 assert.equal(planRegister('a','b','b'),'push');
 assert.equal(planRegister('a','b','c'),'conflict');
 assert.equal(planRegister(null,'b','b'),'conflict');
 const base={before:{trips:[],deletions:new Map(),registers:{standaloneNotes:value}},cloud:new Map(),documents:new Map(),remoteRegisters:new Map(),tripBaseline:new Map(),registerBaseline:new Map(),uid:'fake',choices:new Map(),tripSignature,planTrip};
 const first=await planFull(base);
 assert.equal(first.conflicts.length,0);assert.equal(first.writes.length,encoded.size);
 const body=JSON.parse(commitBody(first.writes,'projects/fake/databases/(default)/documents/users/fake'));
 assert.ok(body.writes.every(w=>w.currentDocument.exists===false));
 const second=await planFull({...base,before:{...base.before,registers:{}},documents,remoteRegisters:remote});
 assert.deepEqual(second.registerUpdates.get('standaloneNotes'),value);
 const here=[{text:'new local'}];
 const changed={...base,before:{...base.before,registers:{standaloneNotes:here}},documents,remoteRegisters:remote,registerBaseline:new Map([['standaloneNotes','old']])};
 const conflict=await planFull(changed);assert.equal(conflict.conflicts.length,1);assert.equal(conflict.writes.length,0);
 const choose={side:'local',hereSig:await registerHash(here),thereTime:'t1'};
 const resolved=await planFull({...changed,choices:new Map([['register:standaloneNotes',choose]])});
 assert.equal(resolved.conflicts.length,0);
 assert.ok(resolved.writes.some(w=>w.deleted));
 assert.ok(JSON.parse(commitBody(resolved.writes,'fake')).writes.every(w=>w.currentDocument.updateTime==='t1'));
 assert.equal((await planFull({...changed,choices:new Map([['register:standaloneNotes',{...choose,thereTime:'stale'}]])})).conflicts.length,1);
 assert.throws(()=>commitBody(Array(451).fill(first.writes[0]),'fake'),/For mange data/);
 const target={id:'note-test',date:'2026-12-25',type:'maintenance',text:'TETS'},keep={id:'keep-common',text:'Preserve'},extra={id:'keep-local',text:'Local only'};
 const localNotes=[keep],cloudNotes=[keep,target];
 const noteDocuments=new Map([...await encodeRegister('standaloneNotes',cloudNotes)].map(([id,row])=>[id,{...row,time:'t2'}]));
 const noteRemote=await decodeRegisters(noteDocuments,(_key,v)=>v);
 const fixture={...base,before:{...base.before,registers:{standaloneNotes:localNotes}},documents:noteDocuments,remoteRegisters:noteRemote,registerBaseline:new Map([['standaloneNotes','old']])};
 const conflictPlan=await planFull(fixture);assert.equal(conflictPlan.conflicts.length,1);assert.equal(conflictPlan.writes.length,0);
 const c=conflictPlan.conflicts[0];assert.equal(c.recordId,target.id);assert.equal(c.local,null);assert.deepEqual(c.remote,[target]);
 const choice={...c,side:'local'},selection=new Map([[c.id,choice]]);
 const deletion=await planFull({...fixture,choices:selection});
 assert.equal(deletion.conflicts.length,0);assert.equal(deletion.registerUpdates.size,0);
 assert.deepEqual(localNotes,[keep]);assert.deepEqual(cloudNotes,[keep,target]);
 assert.ok(JSON.parse(commitBody(deletion.writes,'fake')).writes.every(w=>w.currentDocument.updateTime==='t2'));
 const staleChoice=await planFull({...fixture,choices:new Map([[c.id,{...choice,thereTime:'stale'}]])});assert.equal(staleChoice.conflicts.length,1);assert.equal(staleChoice.writes.length,0);
 const mixed={...fixture,before:{...fixture.before,registers:{standaloneNotes:[keep,extra]}}};
 const mixedPlan=await planFull(mixed);assert.equal(mixedPlan.conflicts.length,2);
 const mixedDelete=mixedPlan.conflicts.find(c=>c.recordId===target.id);
 const unresolved=await planFull({...mixed,choices:new Map([[mixedDelete.id,{...mixedDelete,side:'local'}]])});assert.equal(unresolved.conflicts.length,1);assert.equal(unresolved.writes.length,0);
 const keepExtra=mixedPlan.conflicts.find(c=>c.recordId===extra.id);
 const merged=await planFull({...mixed,choices:new Map([[mixedDelete.id,{...mixedDelete,side:'local'}],[keepExtra.id,{...keepExtra,side:'local'}]])});
 assert.equal(merged.conflicts.length,0);const mergedRemote=await decodeRegisters(new Map(merged.writes.map(w=>[w.id,{...w,time:'t3'}])),(_key,v)=>v);
 assert.deepEqual(mergedRemote.get('standaloneNotes').value,[keep,extra]);assert.deepEqual(mergedRemote.get('standaloneNotes').deletedNoteIds,[target.id]);
 const afterDocs=new Map(deletion.writes.map(w=>[w.id,{...w,time:'t3'}])),afterRemote=await decodeRegisters(afterDocs,(_key,v)=>v);
 assert.deepEqual(afterRemote.get('standaloneNotes').value,[keep]);assert.deepEqual(afterRemote.get('standaloneNotes').deletedNoteIds,[target.id]);
 const stale={...base,before:{...base.before,registers:{standaloneNotes:cloudNotes}},documents:afterDocs,remoteRegisters:afterRemote,registerBaseline:new Map([['standaloneNotes',await registerHash(cloudNotes)]])};
 const cleanup=await planFull(stale);assert.equal(cleanup.conflicts.length,0);assert.deepEqual(cleanup.registerUpdates.get('standaloneNotes'),[keep]);assert.equal(cleanup.writes.length,0);
 const updated={...stale,before:{...stale.before,registers:{standaloneNotes:[keep,extra]}},registerBaseline:new Map([['standaloneNotes',await registerHash([keep])]])};
 const push=await planFull(updated);assert.equal(push.conflicts.length,0);
 const pushed=await decodeRegisters(new Map(push.writes.map(w=>[w.id,{...w,time:'t4'}])),(_key,v)=>v);
 assert.deepEqual(pushed.get('standaloneNotes').deletedNoteIds,[target.id]);assert.deepEqual(pushed.get('standaloneNotes').value,[keep,extra]);
 const singleDocs=new Map([...await encodeRegister('standaloneNotes',[target])].map(([id,row])=>[id,{...row,time:'t2'}]));
 const singleRemote=await decodeRegisters(singleDocs,(_key,v)=>v);
 const onlyFixture={...fixture,before:{...fixture.before,registers:{}},documents:singleDocs,remoteRegisters:singleRemote};
 const onlyConflict=(await planFull(onlyFixture)).conflicts[0];assert.equal(onlyConflict.recordId,target.id);
 const only=await planFull({...onlyFixture,choices:new Map([[onlyConflict.id,{...onlyConflict,side:'local'}]])});
 assert.equal(only.conflicts.length,0);const empty=await decodeRegisters(new Map(only.writes.map(w=>[w.id,{...w,time:'t3'}])),(_key,v)=>v);
 assert.equal(empty.get('standaloneNotes').value,null);assert.deepEqual(empty.get('standaloneNotes').deletedNoteIds,[target.id]);
  console.log('PASS individual note deletion, other notes preserved, stale choice rejection and offline deletion propagation');

 console.log('PASS full sync: Unicode chunks, checksum and missing chunks, first upload/download, conflict fencing, deletion confirmation and atomic commit limits');
}
async function testPortRecordSync(){
 const {encodeRegister,decodeRegisters,planFull,registerHash}=await import('../grace-register-sync.mjs');
 const make=(id,name,lat=55.7,lon=11.75,area='')=>({id,name,lat,lon,area,aliases:[],deleted:false});
 const local=make('custom-local','Servicekaj'),online=make('custom-online','Servicekaj'),other=make('custom-other','Servicekaj',55.9,11.8);
 const same=make('custom-common','Fælles sted');
 const settings={capacity:100,home:'Servicekaj',homeId:local.id,windUnit:'ms'},remoteSettings={...settings,homeId:online.id};
 const input={before:{trips:[],deletions:new Map(),registers:{portChanges:[local,same],logSettings:settings}},cloud:new Map(),documents:new Map(),remoteRegisters:new Map([['portChanges',{value:[same,online],time:'t1'}],['logSettings',{value:remoteSettings,time:'t1'}]]),tripBaseline:new Map(),registerBaseline:new Map([['portChanges','old'],['logSettings','old']]),uid:'fake',choices:new Map(),tripSignature:async()=>null,planTrip:()=>null};
 const merged=await planFull(input);assert.equal(merged.conflicts.length,0);
 assert.deepEqual(merged.registerUpdates.get('portChanges'),[same,online]);
 assert.equal(merged.registerUpdates.get('logSettings').homeId,online.id);
 const docs=new Map(merged.writes.map(w=>[w.id,{...w,time:'t2'}])),decoded=await decodeRegisters(docs,(_key,v)=>v);
 assert.equal(decoded.get('portChanges').portAliases[0][0],local.id);assert.equal(decoded.get('portChanges').portAliases[0][1],online.id);
 assert.deepEqual(decoded.get('portChanges').value,[same,online]);
 const remoteRow={...decoded.get('portChanges'),time:'t2'};
 const oldDevice={...input,remoteRegisters:new Map([['portChanges',remoteRow],['logSettings',{value:remoteSettings,time:'t2'}]]),documents:docs};
 const healed=await planFull(oldDevice);assert.equal(healed.conflicts.length,0);assert.deepEqual(healed.registerUpdates.get('portChanges'),[same,online]);assert.equal(healed.registerUpdates.get('logSettings').homeId,online.id);assert.equal(healed.writes.length,0);
 const changedOther=make('custom-later','Ny havn');
 const changedCloud=make('custom-cloud','Andet sted');
 const concurrent={...input,before:{...input.before,registers:{portChanges:[online,same,changedOther]}},remoteRegisters:new Map([['portChanges',{...remoteRow,value:[same,online,changedCloud],time:'t3'}]]),registerBaseline:new Map(merged.registerBaseline),documents:docs};
 // Remove unrelated home-settings from the fixture's baseline (these are not part of this test).
 concurrent.registerBaseline.delete('logSettings');
 const independent=await planFull(concurrent);assert.equal(independent.conflicts.length,0);
 assert.deepEqual(independent.registerUpdates.get('portChanges').map(p=>p.id),[same.id,online.id,changedCloud.id,changedOther.id]);
 const changedLocal={...online,area:'Lokal rettelse'},changedRemote={...online,area:'Online rettelse'};
 const conflictFixture={...concurrent,before:{...input.before,registers:{portChanges:[same,changedLocal]}},remoteRegisters:new Map([['portChanges',{...remoteRow,value:[same,changedRemote],time:'t4'}]])};
 const conflict=await planFull(conflictFixture);assert.equal(conflict.conflicts.length,1);const c=conflict.conflicts[0];assert.equal(c.recordId,online.id);
 assert.equal(c.kind,'register');assert.equal(c.key,'portChanges');assert.equal(conflict.writes.length,0);
 const selected=await planFull({...conflictFixture,choices:new Map([[c.id,{...c,side:'local'}]])});assert.equal(selected.conflicts.length,0);assert.deepEqual(selected.registerUpdates.get('portChanges')??[same,changedLocal],[same,changedLocal]);
 const raced=await planFull({...conflictFixture,remoteRegisters:new Map([['portChanges',{...remoteRow,value:[same,changedRemote],time:'t5'}]]),choices:new Map([[c.id,{...c,side:'local'}]])});assert.equal(raced.conflicts.length,1);
 const firstDifferent={...input,before:{...input.before,registers:{portChanges:[local]}},remoteRegisters:new Map([['portChanges',{value:[other],time:'t1'}]]),registerBaseline:new Map()};
 const kept=await planFull(firstDifferent);assert.equal(kept.conflicts.length,0);assert.equal(kept.registerUpdates.get('portChanges').length,2,'Same name with different positions must never be merged');
 const unknownDeletion={...firstDifferent,registerBaseline:new Map([['portChanges','legacy']])};
 const unknown=await planFull(unknownDeletion);assert.equal(unknown.conflicts.length,2,'Old baseline cannot infer deletion vs new registration');
 assert.ok(unknown.conflicts.every(c=>c.recordId));assert.equal(unknown.writes.length,0);
 const legacyReorder={...input,before:{...input.before,registers:{boatSpecs:[{group:'A',label:'1',value:'x'},{group:'B',label:'2',value:'y'}]}},remoteRegisters:new Map([['boatSpecs',{value:[{group:'B',label:'2',value:'y'},{group:'A',label:'1',value:'x'}],time:'t1'}]]),registerBaseline:new Map([['boatSpecs','old']])};
 const order=await planFull(legacyReorder);assert.equal(order.conflicts.length,0);assert.deepEqual(order.registerUpdates.get('boatSpecs'),legacyReorder.remoteRegisters.get('boatSpecs').value);
 const oneSided=await planFull({...legacyReorder,registerBaseline:new Map([['boatSpecs',await registerHash(legacyReorder.remoteRegisters.get('boatSpecs').value)]])});assert.equal(oneSided.conflicts.length,0);assert.ok(oneSided.writes.some(w=>w.id==='boatSpecs'));
 const noAliasChange={...oldDevice,remoteRegisters:new Map([['portChanges',{...remoteRow,value:[same,{...online,area:'Ny online placering'}],time:'t6'}],['logSettings',{value:remoteSettings,time:'t2'}]])};
 const stale=await planFull(noAliasChange);assert.equal(stale.conflicts.length,0);assert.equal(stale.registerUpdates.get('portChanges')[1].area,'Ny online placering');
 const editAlias={...oldDevice,before:{...input.before,registers:{portChanges:[same,{...local,area:'Ændret offline'}],logSettings:settings}},remoteRegisters:noAliasChange.remoteRegisters};
 const aliasConflict=await planFull(editAlias);assert.equal(aliasConflict.conflicts.length,1);assert.equal(aliasConflict.conflicts[0].recordId,online.id);
 const bad=new Map(docs),manifest=JSON.parse(bad.get('portChanges').payload);manifest.portAliases[0][2]='a'.repeat(64);bad.set('portChanges',{...bad.get('portChanges'),payload:JSON.stringify(manifest)});await assert.rejects(decodeRegisters(bad,(_k,v)=>v),/kontrolsum/i);
 console.log('PASS exact place identity deduplication, home port remapping, alias persistence, distinct positions, independent edits, stale choices and order-only synchronization');
}
async function testConflictComparison(){
 const {compareSyncConflict,conflictFields}=await import('../grace-register-sync.mjs');
 const a={id:'a',name:'Holbæk Marina',lat:55.7,lon:11.75,deleted:false},b={id:'b',name:'Test',lat:55.8,lon:11.8,deleted:false};
 const diff=(local,remote,key='portChanges')=>compareSyncConflict({kind:'register',key,local,remote});
 const unchanged=structuredClone(a),before=[a],online=[unchanged,b];
 const only=diff(before,online);
 assert.deepEqual(only.counts,{local:0,remote:1,changed:0,same:1});
 assert.deepEqual(only.groups.map(g=>[g.side,g.name]),[['remote','Test']]);
 assert.equal(only.localCount,1);assert.equal(only.remoteCount,2);
 const changed=diff([a,b],[{...a,lat:55.71,deleted:true}]);
 assert.deepEqual(changed.counts,{local:1,remote:0,changed:1,same:0});
 assert.deepEqual(conflictFields(changed.groups[0].local,changed.groups[0].remote),[
  {label:'Breddegrad',local:'55,7',remote:'55,71'},{label:'Fjernet fra registeret',local:'Nej',remote:'Ja'}
 ]);
 assert.deepEqual(diff([a,b],[b,a]).groups,[],'Order alone is not a displayed content conflict');
 assert.equal(diff([a],null).counts.local,1);
 assert.equal(diff(['Brian'],['Brian','Malene'],'crewNames').groups[0].name,'Malene');
 assert.equal(diff([{group:'Motor',label:'Olie',value:'A'}],[{group:'Motor',label:'Olie',value:'B'}],'boatSpecs').counts.changed,1);
 assert.equal(diff({items:{oil:{draft:null,history:[]}},version:1},{items:{oil:{draft:{note:'Kontrollér'},history:[]}},version:1},'maintenanceBook').counts.changed,1);
 const fields=conflictFields({date:'2026-07-12',notes:'<img onerror=alert(1)>',photo:'data:image/jpeg;base64,abc'},{date:'2026-07-13',notes:'Ny note',photo:'data:image/jpeg;base64,xyz'});
 assert.equal(fields[0].local,'12.07.2026');
 assert.match(fields[1].local,/<img/);assert.match(fields[2].local,/lokal version/);
 assert.equal(compareSyncConflict({kind:'trip',local:{id:'trip',distance:2},remote:{id:'trip',distance:3}}).counts.changed,1);
 assert.deepEqual(before,[a]);assert.deepEqual(online,[unchanged,b]);
 console.log('PASS readable conflict comparison: one-sided records, edits, deleted port, order, registers, trips, photos, no input mutation');
}
(async()=>{await testPrimary();await testArchive();await testSync();await testFullSync();await testPortRecordSync();await testConflictComparison();})().catch(err=>{console.error(err);process.exitCode=1;});

;(async()=>{
 const {encodeRegister,decodeRegisters,commitBody,compareSyncConflict}=await import('../grace-register-sync.mjs');
 require('../grace-maintenance.js');const C=globalThis.GraceChecklist;
 const p={version:1,season:'2026/27',rows:[],parts:[],pictures:[{id:'synthetic-large-pic',name:'Test',source:null,data:'data:image/jpeg;base64,'+'A'.repeat(160000)}]};
 const encoded=await encodeRegister('maintenancePlan',C.clean(p));assert.ok(encoded.size>2);
 const docs=new Map([...encoded].map(([key,v])=>[key,{...v,time:'test'}]));
 const decoded=await decodeRegisters(docs,(key,v)=>C.clean(v));assert.deepEqual(decoded.get('maintenancePlan').value,p);
 assert.ok(commitBody([...encoded].map(([id,v])=>({collection:'registers',id,...v})),'projects/fake/databases/(default)/documents/users/fake'));
 const row={id:'synthetic-task',kind:'task',phase:'water',section:'Test',subsection:'',title:'Test',instruction:'',status:'open',remember:false,history:[],note:'',parts:[],images:[],source:null,cells:[],highlight:false,serviceLinks:['oil']},linked=C.clean({...p,rows:[row]});
 const M=globalThis.GraceMaintenance,refs=[{rowId:row.id,historyId:'synthetic-record',date:'2026-12-30',title:'Test',note:'',meter:123}],book=M.clean({version:1,items:{oil:{draft:{done:[],when:'2026-12-30',meter:123,note:'',checklistRefs:refs},history:[]}}});
 const both=new Map([...await encodeRegister('maintenancePlan',linked),...await encodeRegister('maintenanceBook',book)].map(([key,v])=>[key,{...v,time:'test'}]));const restored=await decodeRegisters(both,(key,v)=>key==='maintenancePlan'?C.clean(v):M.clean(v));assert.deepEqual(restored.get('maintenancePlan').value,linked);assert.deepEqual(restored.get('maintenanceBook').value,book);
 const changed={...p,season:'2027/28'};assert.equal(compareSyncConflict({kind:'register',key:'maintenancePlan',local:p,remote:changed}).counts.changed,1);
 docs.delete('maintenancePlan--0001');await assert.rejects(()=>decodeRegisters(docs,(key,v)=>C.clean(v)));
 console.log('PASS private seasonal maintenance register chunks, checksum, photo and season conflict, bounded commit');
})().catch(error=>{console.error(error);process.exitCode=1;});

 ;(async()=>{
 const {cleanBackupReceipts,mergeBackupReceipts,coveringBackupReceipts,planFull,encodeRegister,decodeRegisters}=await import('../grace-register-sync.mjs');
 const a='a'.repeat(64),b='b'.repeat(64),c='c'.repeat(64),z='d'.repeat(64),stamp=new Date().toISOString();
 const json={kind:'json',version:'3.9.109',digest:a,logDigest:a,stamp};
 const zip={kind:'zip',version:'3.9.109',digest:z,logDigest:a,stamp};
 assert.deepEqual(coveringBackupReceipts([json,zip],a,z),{json,zipLog:zip,zip});
 assert.deepEqual(coveringBackupReceipts([json,zip],b,z),{json:null,zipLog:null,zip:null});
 assert.deepEqual(coveringBackupReceipts([json,zip],a,c),{json,zipLog:zip,zip:null},'Different local settings must not be covered by ZIP');
 assert.throws(()=>cleanBackupReceipts([{...json,digest:b}]));
 assert.throws(()=>cleanBackupReceipts([json,json]));
 assert.deepEqual(mergeBackupReceipts([json],[{...json,privatePath:'never sent'},zip]),[json,zip]);
 const base={cloud:new Map(),documents:new Map(),remoteRegisters:new Map(),tripBaseline:new Map(),registerBaseline:new Map(),uid:'synthetic',choices:new Map(),tripSignature:async()=>null,planTrip:()=>null};
 const run=(local,remote)=>planFull({...base,remoteRegisters:remote,before:{trips:[],deletions:new Map(),registers:{backupReceipts:local},sharedReceiptsCheck:true}});
 let result=await run([json],new Map());
 assert.equal(result.writes.length,0,'No unapproved register write before explicit activation');
 assert.equal(result.registerUpdates.get('backupReceipts'),null);
 const seeded=await encodeRegister('backupReceipts',[]);
 const remote=await decodeRegisters(new Map([...seeded].map(([key,v])=>[key,{...v,time:'t1'}])),(_,value)=>value);
 result=await run([json],remote);assert.equal(result.writes.length,2);
 const online=await decodeRegisters(new Map(result.writes.map(w=>[w.id,{...w,time:'t2'}])),(_,value)=>value);
 result=await run([],online);assert.deepEqual(result.registerUpdates.get('backupReceipts'),[json]);assert.equal(result.writes.length,0);
 result=await run([zip],online);assert.deepEqual(result.registerUpdates.get('backupReceipts'),[json,zip]);
 // P66: receipt had already been received by device B, but new local data
 // may only arrive on a later sync. The unchanged register must be applied
 // for coverage evaluation again, without writing any remote document.
 result=await planFull({...base,remoteRegisters:online,before:{trips:[],deletions:new Map(),registers:{backupReceipts:[json]},sharedReceiptsCheck:false}});
 assert.deepEqual(result.backupReceipts,[json]);assert.equal(result.registerUpdates.size,0);assert.equal(result.writes.length,0);
 result=await planFull({...base,remoteRegisters:new Map(),before:{trips:[],deletions:new Map(),registers:{backupReceipts:[json]},sharedReceiptsCheck:false}});
 assert.equal(result.backupReceipts,null);assert.equal(result.registerUpdates.size,0);assert.equal(result.writes.length,0);
 console.log('PASS shared backup receipts: two synthetic devices, exact log and settings hashes, scoped fields, and no writes before explicit register activation');
})().catch(err=>{console.error(err);process.exitCode=1;});
