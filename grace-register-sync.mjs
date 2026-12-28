// A full-register snapshot is split into bounded documents, with a hash-checked
// manifest. Every changed trip and register is written in one Firestore Commit.
// The local version is checked before and after the network round trip.
export const registerNames=['crewNames','standaloneNotes','refuels','portChanges','hiddenRecentDestinations','boatSpecs','maintenanceBook','boatProfile','logSettings','maintenanceIntervals'];
export const registerLabels={crewNames:'Besætning',standaloneNotes:'Notater',refuels:'Selvstændige optankninger',portChanges:'Havne og steder',hiddenRecentDestinations:'Skjulte ruteforslag',boatSpecs:'Teknisk stamkort',maintenanceBook:'Vedligeholdelsesbog',boatProfile:'Bådprofil',logSettings:'Logbogsindstillinger',maintenanceIntervals:'Egne serviceintervaller'};
const bytes=value=>new TextEncoder().encode(value).length;
export function stable(value){return JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);}
export async function registerHash(value){
 if(value===null)return null;
 const result=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(stable(value)));
 return Array.from(new Uint8Array(result),n=>n.toString(16).padStart(2,'0')).join('');
}
const chunkId=(key,n)=>key+'--'+String(n).padStart(4,'0');
export async function encodeRegister(key,value){
 if(!registerNames.includes(key))throw Error('Ukendt register.');
 if(value===null)return new Map([[key,{deleted:true,payload:''}]]);
 const raw=stable(value),parts=[];
 // Avoid splitting UTF-16 surrogate pairs; each part is well below Firestore's
 // document limit even for non-ASCII text.
 for(let start=0;start<raw.length;){
  let end=Math.min(raw.length,start+90000);
  if(end<raw.length&&/[\uD800-\uDBFF]/.test(raw[end-1]))end--;
  parts.push(raw.slice(start,end));start=end;
 }
 if(parts.length>150||bytes(raw)>9*1024*1024)throw Error(registerLabels[key]+' er for stort til sikker synkronisering. Gem en ZIP-sikkerhedskopi.');
 const rows=new Map([[key,{deleted:false,payload:JSON.stringify({version:1,chunks:parts.length,hash:await registerHash(value)})}]]);
 parts.forEach((payload,i)=>rows.set(chunkId(key,i),{deleted:false,payload}));
 return rows;
}
export async function decodeRegisters(documents,clean){
 const values=new Map();
 for(const key of registerNames){
  const main=documents.get(key);
  if(!main)continue;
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
  values.set(key,{value:clean(key,value),time:main.time});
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
export async function planFull({before,cloud,documents,remoteRegisters,tripBaseline,registerBaseline,uid,choices,tripSignature,planTrip}){
 const local=new Map(before.trips.map(t=>[t.id,t])),deletions=new Map([...before.deletions].filter(([id,r])=>r.uid===uid&&!local.has(id)));
 const result={tripUpdates:new Map(),registerUpdates:new Map(),tripBaseline:new Map(),registerBaseline:new Map(),acknowledged:new Set(),writes:[],conflicts:[]};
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
  const here=before.registers[key]??null,row=remoteRegisters.get(key),there=row?.value??null,hereSig=await registerHash(here),thereSig=row?await registerHash(there):undefined;
  if(here===null&&!row&&!registerBaseline.has(key))continue;
  let action=planRegister(hereSig,thereSig,registerBaseline.get(key));
  const choice=matched('register:'+key,hereSig,row?.time);
  if(action==='conflict'&&choice)action=choice==='local'?'push':'pull';
  if(action==='conflict'){result.conflicts.push({id:'register:'+key,kind:'register',key,local:here,remote:there,hereSig,thereTime:row?.time});continue;}
  if(action==='pull')result.registerUpdates.set(key,there);
  if(action==='push'){
   const encoded=await encodeRegister(key,here);
   for(const [id,value] of encoded)result.writes.push({collection:'registers',id,...value,time:documents.get(id)?.time});
   // Old trailing chunks are tombstoned, never read through the new manifest.
   for(const [id,old] of documents)if(id.startsWith(key+'--')&&!encoded.has(id)&&!old.deleted)result.writes.push({collection:'registers',id,payload:'',deleted:true,time:old.time});
  }
  result.registerBaseline.set(key,action==='pull'?thereSig:hereSig);
 }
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
