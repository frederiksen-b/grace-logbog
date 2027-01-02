// A full-register snapshot is split into bounded documents, with a hash-checked
// manifest. Every changed trip and register is written in one Firestore Commit.
// The local version is checked before and after the network round trip.
export const registerNames=['crewNames','standaloneNotes','refuels','portChanges','hiddenRecentDestinations','boatSpecs','maintenanceBook','boatProfile','logSettings','maintenanceIntervals','maintenancePlan','backupReceipts'];
export const registerLabels={crewNames:'Besætning',standaloneNotes:'Notater',refuels:'Selvstændige optankninger',portChanges:'Havne og steder',hiddenRecentDestinations:'Skjulte ruteforslag',boatSpecs:'Teknisk stamkort',maintenanceBook:'Vedligeholdelsesbog',boatProfile:'Bådprofil',logSettings:'Logbogsindstillinger',maintenanceIntervals:'Egne serviceintervaller',maintenancePlan:'Vedligeholdelsesplan',backupReceipts:'Backupkvitteringer'};
export function cleanBackupReceipts(rows){
 if(!Array.isArray(rows)||rows.length>40)throw Error('Ugyldige backupkvitteringer.');
 const seen=new Set();
 return rows.map(row=>{
  if(!row||!['json','zip'].includes(row.kind)||!/^\d+\.\d+\.\d+$/.test(row.version)||!/^[a-f0-9]{64}$/.test(row.digest)||!/^[a-f0-9]{64}$/.test(row.logDigest)||typeof row.stamp!=='string'||!Number.isFinite(Date.parse(row.stamp))||row.stamp.length>30||Date.parse(row.stamp)>Date.now()+300000||row.kind==='json'&&row.digest!==row.logDigest)throw Error('Ugyldig backupkvittering.');
  const key=row.kind+':'+row.digest;
  if(seen.has(key))throw Error('Gentaget backupkvittering.');seen.add(key);
  return {kind:row.kind,version:row.version,digest:row.digest,logDigest:row.logDigest,stamp:row.stamp};
 });
}
export function mergeBackupReceipts(a,b){
 const byKey=new Map();
 for(const row of [...cleanBackupReceipts(a),...cleanBackupReceipts(b)]){
  const key=row.kind+':'+row.digest,old=byKey.get(key);
  if(!old||Date.parse(row.stamp)>Date.parse(old.stamp))byKey.set(key,row);
 }
 return [...byKey.values()].sort((a,b)=>Date.parse(b.stamp)-Date.parse(a.stamp)||a.digest.localeCompare(b.digest)).slice(0,40);
}
export function coveringBackupReceipts(rows,logDigest,zipDigest){
 const valid=cleanBackupReceipts(rows);
 return {json:valid.find(r=>r.kind==='json'&&r.digest===logDigest)??null,
  zipLog:valid.find(r=>r.kind==='zip'&&r.logDigest===logDigest)??null,
  zip:valid.find(r=>r.kind==='zip'&&r.logDigest===logDigest&&r.digest===zipDigest)??null};
}
const bytes=value=>new TextEncoder().encode(value).length;
export function stable(value){return JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);}
export async function registerHash(value){
 if(value===null)return null;
 const result=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(stable(value)));
 return Array.from(new Uint8Array(result),n=>n.toString(16).padStart(2,'0')).join('');
}
const chunkId=(key,n)=>key+'--'+String(n).padStart(4,'0');
const noteIdPattern=/^[-a-zA-Z0-9_]{1,100}$/;
function cleanDeletedNoteIds(ids){
 if(!Array.isArray(ids)||ids.length>20000||ids.some(id=>typeof id!=='string'||!noteIdPattern.test(id))||new Set(ids).size!==ids.length)throw Error('Ugyldige slettemarkeringer for notater.');
 return [...ids].sort();
}
function withoutNoteIds(value,ids){
 if(value!==null&&!Array.isArray(value))throw Error('Ugyldigt notatregister.');
 const remaining=(value??[]).filter(note=>!ids.has(note.id));
 return remaining.length?remaining:null;
}
const customPortId=/^custom-[a-zA-Z0-9-]{1,80}$/;
const coverageKey='port-baseline-coverage',portBaselineKey=id=>'pbase-'+id;
function portContent(port){
 const {id,...content}=port;
 if(Array.isArray(content.aliases))content.aliases=[...content.aliases].sort();
 return content;
}
function portContentEqual(a,b){return !!a&&!!b&&valuesEqual(portContent(a),portContent(b));}
function validatePortAliases(rows){
 if(!Array.isArray(rows)||rows.length>3000)throw Error('Ugyldige sammenførte sted-ID’er.');
 const map=new Map();
 for(const entry of rows){
  if(!Array.isArray(entry)||entry.length!==3||!customPortId.test(entry[0])||!customPortId.test(entry[1])||entry[0]===entry[1]||!/^[a-f0-9]{64}$/.test(entry[2])||map.has(entry[0]))throw Error('Ugyldig sammenføring af steder.');
  map.set(entry[0],{id:entry[1],hash:entry[2]});
 }
 // Alias chains are flattened by the writer; an invalid/cyclic manifest is not applied.
 if([...map.values()].some(entry=>map.has(entry.id)))throw Error('Ugyldig kæde af sammenførte steder.');
 return map;
}
const aliasRows=map=>[...map].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([id,e])=>[id,e.id,e.hash]);
export async function encodeRegister(key,value,deletedNoteIds=[],portAliases=[]){
 if(!registerNames.includes(key))throw Error('Ukendt register.');
 const ids=cleanDeletedNoteIds(deletedNoteIds),idSet=new Set(ids);
 if(ids.length&&key!=='standaloneNotes')throw Error('Slettemarkeringer kan kun bruges til notater.');
 // Keep the manifest even when the last note is deleted. Older readers can
 // still decode the empty array; updated clients retain and enforce the IDs.
 const aliases=validatePortAliases(portAliases);
 if(aliases.size&&key!=='portChanges')throw Error('Sted-ID’er må kun gemmes i stedregistret.');
 if(aliases.size&&value!==null&&(!Array.isArray(value)||value.some(r=>aliases.has(r.id))))throw Error('Sammenført sted-ID må ikke genoprettes.');
 if(value===null&&!ids.length&&!aliases.size)return new Map([[key,{deleted:true,payload:''}]]);
 const stored=value??[];
 if(ids.length&&( !Array.isArray(stored)||stored.some(n=>idSet.has(n.id))))throw Error('Et slettet notat kan ikke gemmes igen.');
 const raw=stable(stored),parts=[];
 // Avoid splitting UTF-16 surrogate pairs; each part is well below Firestore's
 // document limit even for non-ASCII text.
 for(let start=0;start<raw.length;){
  let end=Math.min(raw.length,start+90000);
  if(end<raw.length&&/[\uD800-\uDBFF]/.test(raw[end-1]))end--;
  parts.push(raw.slice(start,end));start=end;
 }
 if(parts.length>150||bytes(raw)>9*1024*1024)throw Error(registerLabels[key]+' er for stort til sikker synkronisering. Gem en ZIP-sikkerhedskopi.');
 const manifest={version:1,chunks:parts.length,hash:await registerHash(stored)};
 if(ids.length){manifest.deletedNoteIds=ids;manifest.deletedNoteIdsHash=await registerHash(ids);}
 if(aliases.size){manifest.portAliases=aliasRows(aliases);manifest.portAliasesHash=await registerHash(manifest.portAliases);}
 const manifestPayload=JSON.stringify(manifest);
 if(bytes(manifestPayload)>400000)throw Error(registerLabels[key]+' har for mange sammenførings- eller slettemarkeringer til sikker synkronisering.');
 const rows=new Map([[key,{deleted:false,payload:manifestPayload}]]);
 parts.forEach((payload,i)=>rows.set(chunkId(key,i),{deleted:false,payload}));
 return rows;
}
export async function decodeRegisters(documents,clean){
 const values=new Map();
 for(const key of registerNames){
  const main=documents.get(key);
  if(!main)continue;
  try{
  if(main.deleted){if(main.payload!=='')throw Error('Ugyldig slettemarkering i '+registerLabels[key]);values.set(key,{value:null,time:main.time});continue;}
  const index=JSON.parse(main.payload);
  if(index.version!==1||!Number.isInteger(index.chunks)||index.chunks<1||index.chunks>150||!/^[a-f0-9]{64}$/.test(index.hash))throw Error('Ugyldigt registerindeks: '+registerLabels[key]);
  const parts=[];
  for(let i=0;i<index.chunks;i++){
   const part=documents.get(chunkId(key,i));
   if(!part||part.deleted||typeof part.payload!=='string'||bytes(part.payload)>400000)throw Error('Registeret er ufuldstændigt: '+registerLabels[key]);
   parts.push(part.payload);
  }
  const raw=parts.join('');if(bytes(raw)>9*1024*1024)throw Error('Registeret er for stort: '+registerLabels[key]);
  const value=JSON.parse(raw);
  if(value===null||await registerHash(value)!==index.hash)throw Error('Registerets kontrolsum stemmer ikke: '+registerLabels[key]);
  let cleaned=key==='backupReceipts'?cleanBackupReceipts(value):clean(key,value),deletedNoteIds=[],portAliases=[];
  if(index.deletedNoteIds!==undefined||index.deletedNoteIdsHash!==undefined){
   if(key!=='standaloneNotes')throw Error('Uventede slettemarkeringer.');
   deletedNoteIds=cleanDeletedNoteIds(index.deletedNoteIds);const deletedIds=new Set(deletedNoteIds);
   if(await registerHash(deletedNoteIds)!==index.deletedNoteIdsHash||!Array.isArray(cleaned)||cleaned.some(note=>deletedIds.has(note.id)))throw Error('Kontrolsum eller indhold for slettede notater stemmer ikke.');
   if(cleaned.length===0)cleaned=null;
  }
  if(index.portAliases!==undefined||index.portAliasesHash!==undefined){
   if(key!=='portChanges')throw Error('Uventede sammenførte sted-ID’er.');
   const aliases=validatePortAliases(index.portAliases);portAliases=aliasRows(aliases);
   if(await registerHash(portAliases)!==index.portAliasesHash||!Array.isArray(cleaned)||cleaned.some(p=>aliases.has(p.id)))throw Error('Kontrolsum eller indhold for sammenførte steder stemmer ikke.');
   if(cleaned.length===0)cleaned=null;
  }
  values.set(key,{value:cleaned,time:main.time,...(deletedNoteIds.length?{deletedNoteIds}:{}),...(portAliases.length?{portAliases}:{})});
  }catch(error){if(key!=='backupReceipts')throw error;}
 }
 return values;
}
export function planRegister(local,remote,baseline){
 if(local===remote)return 'agree';
 if(remote===undefined){return baseline===undefined?'push':'conflict';}
 if(baseline===undefined){if(local===null&&remote!==null)return 'pull';return 'conflict';}
 if(local===null&&remote!==null)return 'conflict'; // require confirmation of deletion
 if(local===baseline)return 'pull';
 if(remote===baseline)return 'push';
 return 'conflict';
}
// Standalone note conflicts use the existing confirmed local/remote choice
// protocol, but one stable record ID at a time instead of the entire register.
function noteMap(value){
 if(value!==null&&!Array.isArray(value))return null;
 const map=new Map();
 for(const note of value??[]){
  if(!note||typeof note.id!=='string'||!noteIdPattern.test(note.id)||map.has(note.id))return null;
  map.set(note.id,note);
 }
 return map;
}
async function planNoteConflict(here,there,rawSig,thereTime,existingIds,choices){
 const local=noteMap(here),remote=noteMap(there);if(!local||!remote)return null;
 const deleted=new Set(existingIds),merged=[],conflicts=[];
 for(const id of new Set([...local.keys(),...remote.keys()])){
  const a=local.get(id)??null,b=remote.get(id)??null;
  if(valuesEqual(a,b)){if(a)merged.push(a);continue;}
  const conflictId='register:standaloneNotes:note:'+id,c=choices.get(conflictId);
  const side=c&&c.hereSig===rawSig&&c.thereTime===thereTime&&['local','remote'].includes(c.side)?c.side:null;
  if(!side){conflicts.push({id:conflictId,kind:'register',key:'standaloneNotes',recordId:id,local:a?[a]:null,remote:b?[b]:null,hereSig:rawSig,thereTime});continue;}
  const selected=side==='local'?a:b;
  if(selected)merged.push(selected);else deleted.add(id);
 }
 return {value:merged.length?merged:null,deletedNoteIds:cleanDeletedNoteIds([...deleted]),conflicts};
}
function sameArrayContents(a,b){
 return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&valuesEqual(a.map(stable).sort(),b.map(stable).sort());
}
function portMap(value){
 if(value!==null&&!Array.isArray(value))throw Error('Ugyldigt stedregister.');
 const map=new Map();
 for(const p of value??[]){if(!p||typeof p.id!=='string'||!noteIdPattern.test(p.id)||map.has(p.id))throw Error('Ugyldigt eller gentaget sted-ID.');map.set(p.id,p);}
 return map;
}
async function planPortRegister(here,there,rawSig,thereSig,row,registerBaseline,choices){
 const local=portMap(here),remote=portMap(there),aliases=validatePortAliases(row?.portAliases??[]),beforeAliases=aliasRows(aliases);
 const base=registerBaseline.get('portChanges'),action=planRegister(rawSig,thereSig,base),trusted=registerBaseline.has(coverageKey)&&registerBaseline.get(coverageKey)===base&&!!row;
 const forced=new Set(),conflicts=[];
 // Apply previously confirmed ID equivalences. A stale copy can be retired;
 // an actual edit made on an offline copy must be compared, not discarded.
 for(const [id,entry] of aliases){
  const old=local.get(id);if(!old)continue;
  const canonical=local.get(entry.id),online=remote.get(entry.id),hash=await registerHash(portContent(old));
  if(hash===entry.hash||portContentEqual(old,online)){
   if(!canonical&&online)local.set(entry.id,online);
  }else if(canonical&&!portContentEqual(old,canonical)){
   throw Error('Et tidligere sammenført sted er ændret under to ID’er på denne enhed. Kontrollér stedregistret. Ingen ændringer er sendt.');
  }else if(!canonical){
   local.set(entry.id,{...old,id:entry.id});forced.add(entry.id);
  }
  local.delete(id);
 }
 // Pair only unambiguous exact matches across the two devices, excluding
 // hidden places and distinct coordinates or other user-entered attributes.
 const unmatched=(a,b)=>{
  const byContent=new Map();
  for(const [id,p] of a)if(!b.has(id)&&customPortId.test(id)&&!p.deleted){
   const key=stable(portContent(p)),list=byContent.get(key)??[];list.push(p);byContent.set(key,list);
  }
  return byContent;
 };
 const left=unmatched(local,remote),right=unmatched(remote,local);
 for(const [key,a] of left){
  const b=right.get(key);
  if(a.length!==1||b?.length!==1)continue;
  const from=a[0].id,to=b[0].id;
  for(const entry of aliases.values())if(entry.id===from)entry.id=to;
  aliases.set(from,{id:to,hash:await registerHash(portContent(a[0]))});
  local.delete(from);local.set(to,b[0]);
 }
 const selected=new Map();
 for(const id of new Set([...local.keys(),...remote.keys()])){
  const a=local.get(id)??null,b=remote.get(id)??null;
  if(valuesEqual(a,b)||portContentEqual(a,b)){if(b??a)selected.set(id,b??a);continue;}
  let side=null;
  if(!forced.has(id)&&action!=='conflict')side=action==='pull'?'remote':'local';
  else if(!forced.has(id)&&trusted&&here!==null){
   const old=registerBaseline.get(portBaselineKey(id))??null;
   const aHash=await registerHash(a),bHash=await registerHash(b);
   if(aHash===old)side='remote';else if(bHash===old)side='local';
  }else if(!forced.has(id)&&base===undefined&&(!a||!b)){
   // First sync of independent additions: retain both. An older checkpoint
   // without record-level history cannot distinguish absence from deletion.
   side=a?'local':'remote';
  }
  const conflictId='register:portChanges:record:'+id,c=choices.get(conflictId);
  if(!side&&c&&c.hereSig===rawSig&&c.thereTime===row?.time&&['local','remote'].includes(c.side))side=c.side;
  if(!side){conflicts.push({id:conflictId,kind:'register',key:'portChanges',recordId:id,local:a?[a]:null,remote:b?[b]:null,hereSig:rawSig,thereTime:row?.time});continue;}
  const value=side==='local'?a:b;if(value)selected.set(id,value);
 }
 // Respect one-sided changes to order; when both devices have reordered,
 // preserve the already-shared online order, followed by new local rows.
 const order=action==='push'?[...local.keys(),...remote.keys()]:[...remote.keys(),...local.keys()];
 const values=[...new Set(order)].filter(id=>selected.has(id)).map(id=>selected.get(id));
 const mergedAliases=aliasRows(aliases);validatePortAliases(mergedAliases);
 return {value:values.length?values:null,aliases,portAliases:mergedAliases,aliasChanged:!valuesEqual(beforeAliases,mergedAliases),conflicts};
}
function remapHome(value,aliases){
 if(!value?.homeId||!aliases.has(value.homeId))return value;
 return {...value,homeId:aliases.get(value.homeId).id};
}
export async function planFull({before,cloud,documents,remoteRegisters,tripBaseline,registerBaseline,uid,choices,tripSignature,planTrip}){
 const local=new Map(before.trips.map(t=>[t.id,t])),deletions=new Map([...before.deletions].filter(([id,r])=>r.uid===uid&&!local.has(id)));
 const result={tripUpdates:new Map(),registerUpdates:new Map(),tripBaseline:new Map(),registerBaseline:new Map(),acknowledged:new Set(),writes:[],conflicts:[]};
 let portAliasesForSettings=new Map();
 const matched=(id,hereSig,thereTime)=>{const c=choices.get(id);return c&&c.hereSig===hereSig&&c.thereTime===thereTime?c.side:null;};
 for(const id of new Set([...local.keys(),...cloud.keys(),...tripBaseline.keys(),...deletions.keys()])){
  const here=local.get(id)??null,row=cloud.get(id),there=row?.trip??null;
  if(!here&&!row&&!deletions.has(id)){result.tripBaseline.set(id,undefined);continue;}
  const hereSig=await tripSignature(here),thereSig=row?await tripSignature(there):undefined,deleted=deletions.get(id);
  let action=planTrip(hereSig,thereSig,tripBaseline.get(id),deleted?await tripSignature(deleted.trip):undefined);
  const choice=matched('trip:'+id,hereSig,row?.time);
  if(action==='conflict'&&choice)action=choice==='local'?'push':'pull';
  if(action==='conflict'){result.conflicts.push({id:'trip:'+id,kind:'trip',local:here,remote:there,hereSig,thereTime:row?.time});continue;}
  if(deleted)result.acknowledged.add(id);
  if(action==='pull')result.tripUpdates.set(id,there);
  if(action==='push'){const payload=here?JSON.stringify(here):'';if(bytes(payload)>500000)throw Error('En sejlads er for stor til synkronisering.');result.writes.push({collection:'trips',id,payload,deleted:!here,time:row?.time});}
  result.tripBaseline.set(id,action==='pull'?thereSig:hereSig);
 }
 for(const key of registerNames){
  if(key==='backupReceipts'){
   // An owner explicitly enables this register by creating the empty,
   // checksum-validated manifest. Never attempt to create it implicitly.
   const row=remoteRegisters.get(key),here=before.registers[key]??[];
   if(!row||row.value===null){result.backupReceipts=null;if(before.sharedReceiptsCheck)result.registerUpdates.set(key,null);continue;}
   const remote=cleanBackupReceipts(row.value),desired=mergeBackupReceipts(remote,cleanBackupReceipts(here));
   // Recheck coverage after every successful sync, including when a previously
   // received receipt is unchanged but the local backed-up data has changed.
   result.backupReceipts=desired;
   if(!valuesEqual(here,desired)||before.sharedReceiptsCheck)result.registerUpdates.set(key,desired);
   const desiredSig=await registerHash(desired);
   if(!valuesEqual(remote,desired)){
    const encoded=await encodeRegister(key,desired);
    for(const [id,value] of encoded)result.writes.push({collection:'registers',id,...value,time:documents.get(id)?.time});
   }
   result.registerBaseline.set(key,desiredSig);continue;
  }
  const rawHere=before.registers[key]??null,row=remoteRegisters.get(key),there=row?.value??null,notes=key==='standaloneNotes';
  const deleted=new Set(notes?(row?.deletedNoteIds??[]):[]);
  // A stale local record with an acknowledged cloud deletion is never eligible for upload.
  const localValue=notes&&deleted.size?withoutNoteIds(rawHere,deleted):rawHere;
  const here=key==='logSettings'?remapHome(localValue,portAliasesForSettings):localValue;
  const remoteValue=key==='logSettings'?remapHome(there,portAliasesForSettings):there;
  const rawSig=await registerHash(rawHere),hereSig=await registerHash(localValue),thereSig=row?await registerHash(there):undefined;
  if(here===null&&!row&&!registerBaseline.has(key))continue;
  let action=planRegister(hereSig,thereSig,registerBaseline.get(key));
  const choice=matched('register:'+key,rawSig,row?.time);
  let desired,markerIds=[...deleted],portAliases=[],aliasChanged=false;
  if(key==='portChanges'){
   const ports=await planPortRegister(here,there,rawSig,thereSig,row,registerBaseline,choices);
   portAliasesForSettings=ports.aliases;
   if(ports.conflicts.length){result.conflicts.push(...ports.conflicts);continue;}
   desired=ports.value;portAliasesForSettings=ports.aliases;portAliases=ports.portAliases;aliasChanged=ports.aliasChanged;action='merge-ports';
   const desiredHash=await registerHash(desired),present=new Set((desired??[]).map(p=>portBaselineKey(p.id)));
   for(const id of registerBaseline.keys())if(id.startsWith('pbase-')&&!present.has(id))result.registerBaseline.set(id,undefined);
   for(const p of desired??[])result.registerBaseline.set(portBaselineKey(p.id),await registerHash(p));
   result.registerBaseline.set(coverageKey,desiredHash);
  }else if(key==='logSettings'&&valuesEqual(here,remoteValue)&&!valuesEqual(rawHere,there)){
   desired=here;action='merge-settings';
  }else if(action==='conflict'&&sameArrayContents(here,remoteValue)){
   // A concurrent/order-only change is not a content conflict. Keep online order.
   desired=remoteValue;action='pull';
  }else if(action==='conflict'&&notes){
   const perNote=await planNoteConflict(here,there,rawSig,row?.time,markerIds,choices);
   if(perNote){
    if(perNote.conflicts.length){result.conflicts.push(...perNote.conflicts);continue;}
    desired=perNote.value;markerIds=perNote.deletedNoteIds;action='merge-notes';
   }else if(choice)action=choice==='local'?'push':'pull';
  }else if(action==='conflict'&&choice)action=choice==='local'?'push':'pull';
  if(action==='conflict'){result.conflicts.push({id:'register:'+key,kind:'register',key,local:here,remote:there,hereSig:rawSig,thereTime:row?.time});continue;}
  if(!['merge-notes','merge-ports','merge-settings'].includes(action))desired=action==='pull'?remoteValue:here;
  // A normal confirmed note removal must also leave a durable marker.
  if(notes&&action==='push'){
   const a=noteMap(desired),b=noteMap(there);
   if(a&&b)markerIds=cleanDeletedNoteIds([...new Set([...markerIds,...[...b.keys()].filter(id=>!a.has(id))])]);
  }
  if(!valuesEqual(rawHere,desired))result.registerUpdates.set(key,desired);
  const desiredSig=await registerHash(desired);
  const markerChanged=notes&&!valuesEqual(markerIds,[...deleted].sort());
  if(action==='push'||(['merge-notes','merge-ports','merge-settings'].includes(action)&&(desiredSig!==thereSig||markerChanged||aliasChanged))||(key==='logSettings'&&desiredSig!==thereSig&&!valuesEqual(there,remoteValue))){
   const encoded=await encodeRegister(key,desired,markerIds,portAliases);
   for(const [id,value] of encoded)result.writes.push({collection:'registers',id,...value,time:documents.get(id)?.time});
   // Old trailing chunks are tombstoned, never read through the new manifest.
   for(const [id,old] of documents)if(id.startsWith(key+'--')&&!encoded.has(id)&&!old.deleted)result.writes.push({collection:'registers',id,payload:'',deleted:true,time:old.time});
  }
  result.registerBaseline.set(key,desiredSig);
 }
 try{prepareConflictPresentation(result.conflicts);}catch{} // Display only; keep original choices in case enhancement is unavailable.
 return result;
}
export function commitBody(writes,root){
 const body=JSON.stringify({writes:writes.map(w=>({
  update:{name:root+'/'+w.collection+'/'+w.id,fields:{deleted:{booleanValue:w.deleted},payload:{stringValue:w.payload}}},
  currentDocument:w.time?{updateTime:w.time}:{exists:false}
 }))});
 if(writes.length>450||bytes(body)>9*1024*1024)throw Error('For mange data til én sikker synkronisering. Ingen onlineændringer er sendt. Gem en sikkerhedskopi, og opdel den første overførsel.');
 return body;
}

// Display-only comparison. Never merges, rewrites or chooses a version for the owner.
const syncFieldLabels={
 id:'ID',name:'Navn',label:'Betegnelse',group:'Gruppe',type:'Type',source:'Kilde',value:'Værdi',area:'Område',aliases:'Alternative navne',lat:'Breddegrad',lon:'Længdegrad',deleted:'Fjernet fra registeret',
 from:'Afgangshavn',to:'Destination',via:'Steder undervejs',depart:'Afgang',arrive:'Ankomst',crew:'Besætning',distance:'Distance (sm)',underway:'Tid undervejs',engineHours:'Motortid (t)',meterStart:'Motortæller ved start (t)',meterEnd:'Motortæller ved slut (t)',fuelUsed:'Diesel forbrugt (l)',fuelAdded:'Diesel tanket (l)',fuelRate:'Dieselforbrug (l/t)',fuelCapacity:'Tankkapacitet (l)',fuelStart:'Diesel ved afgang (l)',fuelRemaining:'Diesel tilbage (l)',fuelEndFull:'Tank fyldt helt',fuelFillTiming:'Tidspunkt for tankning',fuelMode:'Beregning af dieselforbrug',fuelStartMode:'Diesel ved afgang · metode',meterStartMode:'Motortæller ved start · metode',
 wind:'Middelvind (m/s)',gust:'Vindstød (m/s)',windDirection:'Vindretning',weather:'Vejr',sea:'Søtilstand',pressure:'Lufttryk',pressureArrival:'Lufttryk ved ankomst',ownWindSample:'Egen vindmåling',ownWindUnit:'Vindenhed',ownWindAt:'Tidspunkt for egen måling',ownWindOrigin:'Kilde til egen måling',manualMeasurements:'Egne målinger',routePoints:'Rutepunkter',notes:'Notater',maintenance:'Tekniknotater',createdAt:'Oprettet',updatedAt:'Senest gemt',
 date:'Dato',at:'Tidspunkt',text:'Notat',followUp:'Skal huskes',place:'Sted',litres:'Tanket (l)',capacity:'Kapacitet (l)',meter:'Motortæller (t)',full:'Fyldt helt',vessel:'Bådnavn',call:'Kaldesignal',mmsi:'MMSI',home:'Standardafgangshavn',homeId:'Havnens ID',rate:'Dieselforbrug (l/t)',windUnit:'Vindenhed',positionFormat:'Positionsformat',last:'Seneste motortæller (t)',interval:'Serviceinterval (t)',draft:'Kladde',history:'Servicehistorik',done:'Udførte opgaver',when:'Dato',note:'Notat',link:'Link',photo:'Billede',version:'Version',items:'Registreringer'
};
const conflictFieldLabel=key=>syncFieldLabels[key]??String(key).replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_/g,' ');
const valuesEqual=(a,b)=>a===b||stable(a)===stable(b);
const isObject=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const primitiveArray=v=>Array.isArray(v)&&v.every(item=>item===null||typeof item!=='object');
const formatDate=v=>{
 if(typeof v!=='string')return '';
 const m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}:\d{2}))?$/);
 if(m)return m[3]+'.'+m[2]+'.'+m[1]+(m[4]?' '+m[4]:'');
 return v;
};
function conflictValue(value,key){
 if(value===undefined)return 'Findes ikke';
 if(value===null||value==='')return 'Ikke angivet';
 if(key==='photo'||(typeof value==='string'&&value.startsWith('data:image/')))return 'Billede vedhæftet';
 if(typeof value==='boolean')return value?'Ja':'Nej';
 if(typeof value==='number')return value.toLocaleString('da-DK',{maximumFractionDigits:15});
 if(Array.isArray(value))return value.length?value.map(v=>conflictValue(v,key)).join(' · '):'Ingen';
 if(key==='type'&&value==='notes')return 'Notat';
 if(key==='type'&&value==='maintenance')return 'Tekniknotat';
 if(value==='auto'&&/Mode$/.test(key))return 'Automatisk';
 if(value==='manual'&&/Mode$/.test(key))return 'Manuel';
 if(typeof value==='string'&&/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(value))return formatDate(value);
 if(['createdAt','updatedAt'].includes(key)&&typeof value==='string'&&Number.isFinite(Date.parse(value)))return new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',dateStyle:'short',timeStyle:'short'}).format(new Date(value)).replace(/(\d{2})\.(\d{2})$/,'$1:$2');
 return String(value);
}
export function conflictFields(local,remote){
 const rows=[];
 function walk(a,b,path,key){
  if(valuesEqual(a,b))return;
  if((isObject(a)||isObject(b))&&[a,b].every(v=>v==null||isObject(v))){
   for(const k of new Set([...Object.keys(a??{}),...Object.keys(b??{})]))walk(a?.[k],b?.[k],[...path,conflictFieldLabel(k)],k);
   if(!Object.keys(a??{}).length&&!Object.keys(b??{}).length)rows.push({label:path.join(' · ')||'Værdi',local:a==null?conflictValue(a,key):'Tom gruppe',remote:b==null?conflictValue(b,key):'Tom gruppe'});
   return;
  }
  if((Array.isArray(a)||Array.isArray(b))&&[a,b].every(v=>v==null||Array.isArray(v))&&![a,b].every(v=>v==null||primitiveArray(v))){
   const length=Math.max(a?.length??0,b?.length??0);
   for(let i=0;i<length;i++)walk(a?.[i],b?.[i],[...path,'Nr. '+(i+1)],key);
   if(!length)rows.push({label:path.join(' · ')||'Værdi',local:conflictValue(a,key),remote:conflictValue(b,key)});
   return;
  }
  // For the format of cleaned data, an object/array versus a scalar is rare.
  // Show its fields instead of displaying serialised JSON.
  if(isObject(a)||isObject(b)||Array.isArray(a)&&!primitiveArray(a)||Array.isArray(b)&&!primitiveArray(b)){
   if(isObject(a)||Array.isArray(a)&&!primitiveArray(a))walk(a,undefined,[...path,'Denne enheds oplysninger'],key);else rows.push({label:path.join(' · ')||'Værdi',local:conflictValue(a,key),remote:'Se oplysninger'});
   if(isObject(b)||Array.isArray(b)&&!primitiveArray(b))walk(undefined,b,[...path,'Onlineoplysninger'],key);else rows.push({label:path.join(' · ')||'Værdi',local:'Se oplysninger',remote:conflictValue(b,key)});
   return;
  }
  let left=conflictValue(a,key),right=conflictValue(b,key);
  if(left===right&&key==='photo'&&a&&b){left+=' · lokal version';right+=' · onlineversion';}
  rows.push({label:path.join(' · ')||'Værdi',local:left,remote:right});
 }
 walk(local,remote,[],'');
 return rows;
}
function recordName(key,value,fallback){
 if(typeof value==='string')return value;
 if(key==='standaloneNotes')return [formatDate(value?.date),value?.text?.split('\n')[0]?.slice(0,100)].filter(Boolean).join(' · ')||fallback;
 if(key==='refuels')return [formatDate(value?.at),value?.place,Number.isFinite(value?.litres)?conflictValue(value.litres,'')+' l':''].filter(Boolean).join(' · ')||fallback;
 if(key==='boatSpecs')return [value?.group,value?.label].filter(Boolean).join(' · ')||fallback;
 return value?.name||value?.label||fallback;
}
function listRecords(key,list){
 const rows=new Map(),seen=new Map();
 (list??[]).forEach((value,i)=>{
  const identity=typeof value==='string'?'name:'+value.toLocaleLowerCase('da-DK'):value?.id!=null?'id:'+value.id:key==='boatSpecs'?'spec:'+stable([value?.group,value?.label]):'position:'+i;
  const count=(seen.get(identity)??0)+1;seen.set(identity,count);
  rows.set(stable([identity,count]),{value,name:recordName(key,value,'Registrering '+(i+1))});
 });
 return rows;
}
export function compareSyncConflict(conflict,taskName=key=>key){
 const {key,local,remote}=conflict;
 let left,right;
 if(conflict.kind==='register'&&key==='maintenanceBook'){
  const taskMap=value=>new Map(Object.entries(value?.items??{}).map(([id,v])=>[id,{value:v,name:taskName(id)}]));
  left=taskMap(local);right=taskMap(remote);
 }else if(conflict.kind==='register'&&key==='maintenancePlan'){
  const taskMap=value=>new Map(value==null?[]:[['season',{value:value.season,name:'Sæson'}],...['rows','parts','pictures'].flatMap(k=>(value[k]??[]).map(r=>[k+':'+r.id,{value:r,name:r.title||r.name||r.id}]))]);
  left=taskMap(local);right=taskMap(remote);
 }else if(conflict.kind==='register'&&(Array.isArray(local)||Array.isArray(remote))){
  left=listRecords(key,Array.isArray(local)?local:[]);right=listRecords(key,Array.isArray(remote)?remote:[]);
 }else{
  const title=conflict.kind==='register'?registerLabels[key]:'Sejladsens oplysninger';
  left=new Map(local==null?[]:[['single',{value:local,name:title}]]);
  right=new Map(remote==null?[]:[['single',{value:remote,name:title}]]);
 }
 const groups=[],counts={local:0,remote:0,changed:0,same:0};
 for(const id of new Set([...left.keys(),...right.keys()])){
  const a=left.get(id),b=right.get(id);
  if(a&&b&&valuesEqual(a.value,b.value)){counts.same++;continue;}
  const side=!b?'local':!a?'remote':'changed';
  counts[side]++;
  groups.push({side,name:a?.name??b?.name,local:a?.value,remote:b?.value});
 }
 // Changes in display order are not record-content conflicts.
 if(!groups.length&&!valuesEqual(local,remote)&&!sameArrayContents(local,remote)){
  counts.changed++;groups.push({side:'changed',name:'Registerets format eller øvrige oplysninger',local,remote});
 }
 return {groups,counts,localCount:left.size,remoteCount:right.size};
}
// Text-only DOM; no HTML interpolation, even for notes or harbour names.
export function renderSyncConflictList(container,conflicts,onChoose){
 const doc=container.ownerDocument,node=(tag,text,cls)=>{const el=doc.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
 container.replaceChildren();if(!conflicts.length)return;
 const intro=node('p','Vælg, hvilken version du vil beholde. Notater og steder afklares enkeltvis. Øvrige registervalg erstatter hele den anden version. Ændringer gennemføres, når alle konflikter er afklaret. Gem en sikkerhedskopi først.','sync-conflict-intro');
 container.append(intro);
 function appendPaged(parent,items,render,limit){
  let shown=0;const more=node('button','','button compact sync-conflict-more');more.type='button';
  const next=()=>{more.remove();const end=Math.min(shown+limit,items.length);for(;shown<end;shown++)parent.append(render(items[shown]));if(shown<items.length){more.textContent='Vis flere ('+(items.length-shown)+')';parent.append(more);}};
  more.addEventListener('click',next);next();
 }
 const taskName=key=>globalThis.GraceMaintenance?.catalog?.find(t=>t.id===key)?.da??key;
 for(const c of conflicts){
  const comparison=compareSyncConflict(c,taskName),{counts,groups}=comparison,trip=c.local||c.remote;
  const section=node('details',undefined,'sync-conflict-card');section.open=true;
  const name=c.kind==='register'?registerLabels[c.key]:[formatDate(trip?.depart),[trip?.from,trip?.to].filter(Boolean).join(' → ')].filter(Boolean).join(' · ')||'Sejlads';
  const summary=node('summary',name);section.append(summary);
  const head=node('div',undefined,'sync-conflict-versions'),actions=node('div',undefined,'sync-conflict-choices');
  for(const [side,label,count,value] of [['local','Denne enhed',comparison.localCount,c.local],['remote','Online',comparison.remoteCount,c.remote]]){
   const version=node('div',undefined,'sync-conflict-version');version.append(node('strong',label));
   version.append(node('span',c.kind==='register'?count+' '+(count===1?'registrering / gruppe':'registreringer / grupper'):value?'Sejlads registreret':'Sejlads mangler eller er slettet'));
   const deleting=!!c.recordId&&c.key==='standaloneNotes'&&value==null;
   const portChoice=c.recordId&&c.key==='portChanges';
   const button=node('button',portChoice?(value==null?'Fjern stedregistreringen':side==='local'?'Behold stedet fra denne enhed':'Behold stedet online'):deleting?'Slet registrering fra alle enheder':value==null?(side==='local'?'Behold tom lokal version':'Behold tom onlineversion'):(side==='local'?'Behold denne enheds version':'Behold onlineversionen'),'button compact'+(deleting?' danger sync-conflict-delete-note':''));button.type='button';
   button.addEventListener('click',()=>onChoose(c,side));actions.append(button);head.append(version);
  }
  section.append(head);
  const stats=node('div',undefined,'sync-conflict-stats');
  for(const [value,label] of [[counts.local,'Kun på denne enhed'],[counts.remote,'Kun online'],[counts.changed,'Ændret'],[counts.same,'Ens']]){
   const item=node('span');item.append(node('strong',String(value)),node('span',label));stats.append(item);
  }
  section.append(stats);
  if(!groups.length)section.append(node('p','De viste oplysninger er ens. Vælg version efter kontrol.','small'));
  const list=node('div',undefined,'sync-conflict-groups');
  const renderGroup=group=>{
   const detail=node('details',undefined,'sync-conflict-record');
   const title=node('summary');title.append(node('span',group.name),node('span',group.side==='local'?'Kun på denne enhed':group.side==='remote'?'Kun online':'Ændret','sync-conflict-tag '+group.side));detail.append(title);
   let rendered=false;
   const show=()=>{
    if(!detail.open||rendered)return;rendered=true;
    const rows=conflictFields(group.local,group.remote),fields=node('div',undefined,'sync-conflict-fields');
    const renderRow=row=>{const el=node('div',undefined,'sync-conflict-field');el.append(node('strong',row.label));for(const [label,value] of [['Denne enhed',row.local],['Online',row.remote]]){const cell=node('div');cell.append(node('small',label),node('span',value));el.append(cell);}return el;};
    if(!rows.length)fields.append(node('p','Ingen yderligere feltforskelle.','small'));else appendPaged(fields,rows,renderRow,25);
    detail.append(fields);

   };
   detail.addEventListener('toggle',show);
   if(groups.length===1&&(group.side==='changed'||c.key==='standaloneNotes'||!!c.recordId&&c.key==='portChanges')){detail.open=true;show();}
   return detail;
  };
  appendPaged(list,groups,renderGroup,25);section.append(list,actions);
  if(c.recordId&&c.key==='portChanges')section.append(node('p','Valget gælder kun dette sted. Tidligere sejladser ændres ikke.','small'));
  if(c.recordId&&c.key==='standaloneNotes'&&(c.local===null||c.remote===null))section.append(node('p','Sletningen gælder kun dette notat. Andre enheder skal have den nyeste appversion og synkronisere, før notatet fjernes dér.','small'));
  container.append(section);
 }
}

let conflictObserver;
function prepareConflictPresentation(conflicts){
 if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;
 conflictObserver?.disconnect();conflictObserver=null;
 const root=document.getElementById('trip-sync-conflicts');
 if(!root||!conflicts.length)return;
 const initial=[...root.children];
 const observer=new MutationObserver(()=>{
  const sections=[...root.children];
  if(sections.length===initial.length&&sections.every((el,i)=>el===initial[i]))return;
  observer.disconnect();if(conflictObserver===observer)conflictObserver=null;
  try{
   if(sections.length!==conflicts.length)return;
   const originals=sections.map((section,i)=>{
    const c=conflicts[i],trip=c.local||c.remote;
    const label='Vælg version · '+(c.kind==='register'?registerLabels[c.key]:trip?[trip.depart.replace('T',' '),trip.from+' → '+trip.to].join(' · '):'Turen er slettet eller mangler.');
    if(section.tagName!=='DETAILS'||section.firstElementChild?.textContent!==label)throw Error('Conflict presentation unavailable');
    const buttons=[...section.querySelectorAll('button')];
    if(buttons.length!==2)throw Error('Conflict choices unavailable');
    return buttons;
   });
   const staged=document.createElement('div');
   renderSyncConflictList(staged,conflicts,()=>{});
   const replacement=[...staged.querySelectorAll('.sync-conflict-choices')];
   if(replacement.length!==originals.length)return;
   const pairs=replacement.flatMap((actions,i)=>{
    const placeholders=[...actions.children];
    if(placeholders.length!==2)throw Error('Incomplete comparison');
    return placeholders.map((placeholder,j)=>({placeholder,original:originals[i][j]}));
   });
   // The original buttons retain their exact event listeners, confirmation and
   // disabled state. The display is built off-DOM before anything is replaced.
   for(const {placeholder,original} of pairs){
    original.textContent=placeholder.textContent;original.className=placeholder.className;
    placeholder.replaceWith(original);
   }
   root.replaceChildren(...staged.childNodes);
  }catch{
   // If the existing renderer differs, preserve its original UI and choices.
  }
 });
 conflictObserver=observer;observer.observe(root,{childList:true});
}

