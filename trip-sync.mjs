import {registerNames,registerLabels,decodeRegisters,planFull,commitBody} from './grace-register-sync.mjs?v=20261228-100';
const apiKey = 'AIzaSyDANM0bHB-m3dOKmhlXg6MSDP7o6ATCjqc';
const project = 'grace-logbog';
const sessionKey = 'Grace.Companion.TripSync.Session.v1';
const ownerKey = 'Grace.Companion.TripSync.Account.v1';
const baselinePrefix = 'Grace.Companion.TripSync.Baseline.v1.';
const registryBaselinePrefix = 'Grace.Companion.RegisterSync.Baseline.v1.';
const summaryPrefix = 'Grace.Companion.TripSync.Summary.v1.';
const tripIdPattern = /^[-a-zA-Z0-9_]{1,100}$/;

export function planTrip(local, remote, baseline, deletedVersion) {
  if (local === remote) return 'agree';
  if (local === null && deletedVersion !== undefined) {
    return remote === undefined || remote === baseline || remote === deletedVersion ? 'push' : 'conflict';
  }
  if (baseline === undefined) {
    if (remote === undefined) return 'push';
    if (local === null && remote !== null) return 'pull';
    return 'conflict';
  }
  // A full local restore can remove a trip. Confirm before deleting its online copy.
  if (local === null && remote != null) return 'conflict';
  if (local === baseline && remote !== undefined) return 'pull';
  if (remote === baseline || (remote === undefined && baseline === null)) return 'push';
  return 'conflict';
}

function comparable(trip) {
  const value = {...trip};
  // Automatic carry values depend on this device's previous trips and refuel ledger.
  if (value.meterStartMode === 'auto') {
    delete value.meterStart;
    if (value.meterEnd != null) {
      delete value.engineHours;
      if (value.fuelMode === 'auto') delete value.fuelUsed;
    }
  }
  if (value.fuelStartMode === 'auto') delete value.fuelStart;
  for (const key of ['fuelDeparture','fuelRemaining','fuelPercent','windForce','windLabel']) delete value[key];
  return JSON.stringify(value, (_, obj) => obj && typeof obj === 'object' && !Array.isArray(obj)
    ? Object.fromEntries(Object.keys(obj).sort().map(key => [key, obj[key]])) : obj);
}

export async function tripSignature(trip) {
  if (!trip) return null;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(comparable(trip)));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function request(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const result = await fetch(url, {cache:'no-store', signal:controller.signal, ...options});
    const data = await result.json();
    if (!result.ok) {
      const error = Error(data.error?.message || 'Firebase kunne ikke gennemføre opslaget.');
      error.status = result.status;
      error.firestoreStatus = data.error?.status;
      throw error;
    }
    return data;
  } finally { clearTimeout(timeout); }
}

function packSession(reply) {
  const uid=reply.localId||reply.user_id,refresh=reply.refreshToken||reply.refresh_token,token=reply.idToken||reply.id_token,expires=Number(reply.expiresIn||reply.expires_in);
  if(typeof uid!=='string'||!/^[-a-zA-Z0-9_]{1,128}$/.test(uid)||typeof refresh!=='string'||!refresh||typeof token!=='string'||!token||!Number.isFinite(expires)||expires<=0)throw Error('Loginopslaget gav en ugyldig session.');
  return {uid,refresh,token,until:Date.now()+expires*1000};
}

function readStored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function storeSession(session) {
  localStorage.setItem(sessionKey, JSON.stringify({uid:session.uid, refresh:session.refresh}));
}
export function sameSession(a,b) {
  return !!a && !!b && typeof a.uid==='string' && typeof a.refresh==='string' && !!a.refresh && a.uid===b.uid && a.refresh===b.refresh;
}
function savedSession() {
  const value=readStored(sessionKey,null);
  return sameSession(value,value)?value:null;
}
function accountOwner() {
  try{return localStorage.getItem(ownerKey);}catch{return null;}
}
function sessionMatches(session) {
  return sameSession(session,savedSession())&&accountOwner()===session.uid;
}
function checkSession(session) {
  if(!sessionMatches(session)){const error=Error('Loginsessionen er ændret i en anden fane.');error.code='SESSION_CHANGED';throw error;}
}
function readBaseline(key){
  const value=readStored(key,[]);
  return new Map(Array.isArray(value)?value.filter(row=>Array.isArray(row)&&row.length===2&&tripIdPattern.test(row[0])&&(row[1]===null||typeof row[1]==='string'&&/^[a-f0-9]{64}$/.test(row[1]))):[]);
}
function checkpointBaseline(key,changes){
  const current=readBaseline(key);
  for(const [id,value] of changes)value===undefined?current.delete(id):current.set(id,value);
  localStorage.setItem(key,JSON.stringify([...current]));
}

export function parseCloudTrip(document, clean) {
  const id = document.name.split('/').at(-1);
  const fields = document.fields;
  if (!tripIdPattern.test(id) || typeof document.updateTime !== 'string'
      || typeof fields?.deleted?.booleanValue !== 'boolean'
      || typeof fields?.payload?.stringValue !== 'string') throw Error('En online sejlads har et ukendt format.');
  const trip = fields.deleted.booleanValue ? null : clean(JSON.parse(fields.payload.stringValue));
  if (trip && id !== trip.id) throw Error('En online sejlads har et ugyldigt tur-ID.');
  return {id, trip, time:document.updateTime};
}

async function listTrips(url, headers, clean) {
  const trips = new Map(),seenPages=new Set();
  let next = '';
  do {
    if(seenPages.has(next)||seenPages.size>=500)throw Error('Onlineopslaget gav en ufuldstændig liste.');
    seenPages.add(next);
    const query = new URLSearchParams({pageSize:'100'});
    if (next) query.set('pageToken', next);
    const page = await request(url + '?' + query, {headers});
    for (const document of page.documents ?? []) {
      const row = parseCloudTrip(document, clean);
      if(trips.has(row.id))throw Error('Onlineopslaget indeholder gentagne tur-ID’er.');
      trips.set(row.id, row);
    }
    next = page.nextPageToken || '';
  } while (next);
  return trips;
}

async function listRegisterDocuments(url,headers){
 const documents=new Map(),seen=new Set();let next='';
 do{
  if(seen.has(next)||seen.size>=500)throw Error('Onlineopslaget af registre er ufuldstændigt.');
  seen.add(next);const query=new URLSearchParams({pageSize:'100'});if(next)query.set('pageToken',next);
  const page=await request(url+'?'+query,{headers});
  for(const d of page.documents??[]){
   const id=d.name.split('/').at(-1),fields=d.fields;
   if(!registerNames.some(k=>id===k||new RegExp('^'+k+'--[0-9]{4}$').test(id)))continue;
   if(documents.has(id)||typeof d.updateTime!=='string'||typeof fields?.deleted?.booleanValue!=='boolean'||typeof fields?.payload?.stringValue!=='string'||new TextEncoder().encode(fields.payload.stringValue).length>500000)throw Error('Et online-register har ugyldigt format.');
   documents.set(id,{time:d.updateTime,deleted:fields.deleted.booleanValue,payload:fields.payload.stringValue});
  }
  next=page.nextPageToken||'';
 }while(next);
 return documents;
}

export async function writeTrip(url, headers, id, trip, previous) {
  const payload = trip ? JSON.stringify(trip) : '';
  if (new TextEncoder().encode(payload).length > 500000) throw Error('En af sejladserne er for stor til at synkronisere.');
  const query = previous
    ? new URLSearchParams({'currentDocument.updateTime':previous.time})
    : new URLSearchParams({'currentDocument.exists':'false'});
  return request(url + '/' + encodeURIComponent(id) + '?' + query, {
    method:'PATCH',
    headers:{...headers, 'Content-Type':'application/json'},
    body:JSON.stringify({fields:{deleted:{booleanValue:!trip}, payload:{stringValue:payload}}})
  });
}

// The cloud schema and optimistic write preconditions remain unchanged.
// Acknowledged uploads get an individual baseline checkpoint, so a failed
// later upload cannot falsely turn that earlier successful write into a conflict.
export async function reconcileTrips({before,cloud,baseline,uid,choice,stillCurrent,write,checkpoint,apply,validate=()=>true,progress=()=>{}}){
  const local=new Map(before.trips.map(trip=>[trip.id,trip]));
  const deletions=new Map([...before.deletions].filter(([id,record])=>record.uid===uid&&!local.has(id)));
  const acknowledgedDeletions=new Set(),updates=new Map(),uploads=[],conflicts=[],finalBaseline=new Map();
  for(const id of new Set([...local.keys(),...cloud.keys(),...baseline.keys(),...deletions.keys()])){
    const row=cloud.get(id),here=local.get(id)??null,there=row?.trip??null;
    const hereSig=await tripSignature(here),thereSig=row?await tripSignature(there):undefined,deletion=deletions.get(id);
    if(!here&&!row&&!deletion){finalBaseline.set(id,undefined);continue;}
    const deletedVersion=deletion?await tripSignature(deletion.trip):undefined;
    let action=planTrip(hereSig,thereSig,baseline.get(id),deletedVersion);
    if(action==='conflict'&&choice?.id===id&&choice.hereSig===hereSig&&choice.thereTime===row?.time)action=choice.side==='local'?'push':'pull';
    if(action==='conflict'){conflicts.push({id,local:here,remote:there,hereSig,thereTime:row?.time});continue;}
    if(deletion)acknowledgedDeletions.add(id);
    if(action==='pull')updates.set(id,there);
    if(action==='push')uploads.push({id,trip:here,row,signature:hereSig});
    else finalBaseline.set(id,action==='pull'?thereSig:hereSig);
  }
  let uploaded=0;
  if(!stillCurrent())return {retry:true,uploaded};
  // Validate the entire incoming set against the local ledger before sending any changes.
  if(updates.size&&!validate(before.revision,updates))return {retry:true,uploaded};
  for(const {id,trip,row,signature} of uploads){
    if(!stillCurrent())return {retry:true,uploaded};
    await write(id,trip,row);
    // Checkpoint exactly the version confirmed by Firestore, even if an edit
    // happened while the request was in flight. Never checkpoint unconfirmed writes.
    checkpoint(new Map([[id,signature]]));
    uploaded++;progress(uploaded,uploads.length);
  }
  if(!stillCurrent())return {retry:true,uploaded};
  if((updates.size||acknowledgedDeletions.size)&&!await apply(before.revision,updates,acknowledgedDeletions))return {retry:true,uploaded};
  checkpoint(finalBaseline);
  return {retry:false,uploaded,downloaded:updates.size,conflicts,acknowledged:acknowledgedDeletions.size};
}

function setup(store) {
  const get = id => document.getElementById(id);
  const form = get('trip-sync-login');
  const status = get('trip-sync-status');
  const actions = get('trip-sync-actions');
  const conflictList = get('trip-sync-conflicts');
  const syncButton = get('trip-sync-now');
  const logoutButton = get('trip-sync-logout');
  const summary=get('trip-sync-summary'),scopeStatus=get('trip-sync-scope');
  let session = savedSession();
  // Existing signed-in installations keep their current account. A different
  // account must be explicitly confirmed at sign-in before any upload occurs.
  if(session&&!accountOwner())try{localStorage.setItem(ownerKey,session.uid);}catch{}
  store.deletionOwner = () => sessionMatches(session)?session.uid:null;
  let busy = false;
  let timer,fullAvailable=null;
  const choices=new Map();

  function note(message) { status.textContent = message; }

  function showState() {
    form.hidden = Boolean(session);
    actions.hidden = !session;
    syncButton.disabled = logoutButton.disabled = busy;
    for (const button of conflictList.querySelectorAll('button')) button.disabled = busy;
    const scope=store.scope?.();
    if(scopeStatus&&scope)scopeStatus.textContent=fullAvailable===true?'Omfattet: '+scope.completed+' afsluttede sejladser, '+scope.refuels+' selvstændige optankninger, '+scope.notes+' notater, besætning, havne, teknik, vedligeholdelse, bådprofil og logbogsstandarder. Kun lokalt: '+scope.active+' aktive cockpitsejladser, åbne kladder, revisionshistorik, sprog og visning.':fullAvailable===false?'Kun afsluttede sejladser kan synkroniseres endnu. Firebase-adgang til de øvrige registre afventer aktivering.':'Kontrollér synkronisering for at se, om alle private registre er tilgængelige. Aktive sejladser og visningsvalg forbliver lokale.';
    const result=session?readStored(summaryPrefix+session.uid,null):null;
    if(summary)summary.textContent=result&&Number.isFinite(Date.parse(result.at))?'Seneste kontrol: '+new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',dateStyle:'short',timeStyle:'short'}).format(new Date(result.at))+' · '+result.uploaded+' sendt · '+result.downloaded+' hentet · '+result.conflicts+' konflikter.':session?'Ingen afsluttet synkroniseringskontrol registreret på denne enhed.':'';
  }

  async function credentials() {
    const expected=session;
    checkSession(expected);
    if (expected.token && expected.until > Date.now() + 60000) return expected;
    const reply = await request('https://securetoken.googleapis.com/v1/token?key=' + apiKey, {
      method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({grant_type:'refresh_token', refresh_token:expected.refresh})
    });
    const refreshed = packSession(reply);
    checkSession(expected);
    if (refreshed.uid !== expected.uid) throw Error('Synkroniseringen kunne ikke bekræfte din konto.');
    storeSession(refreshed);
    session = refreshed;
    return session;
  }

  function describe(trip) {
    return trip ? [trip.depart.replace('T',' '), trip.from + ' → ' + trip.to].join(' · ') : 'Turen er slettet eller mangler.';
  }

  function showConflicts(conflicts) {
    conflictList.replaceChildren();
    for (const conflict of conflicts) {
      const details = document.createElement('details');
      const heading = document.createElement('summary');
      heading.textContent = 'Vælg version · ' + describe(conflict.local || conflict.remote);
      details.append(heading);
      for (const [label, trip, side] of [
        [conflict.local ? 'Brug denne enheds version' : 'Slet også online', conflict.local, 'local'],
        [conflict.remote ? 'Brug versionen online' : 'Slet også på denne enhed', conflict.remote, 'remote']
      ]) {
        const row = document.createElement('p');
        row.textContent = describe(trip) + ' ';
        if (trip?.distance != null) row.append(trip.distance.toLocaleString('da-DK') + ' sømil. ');
        if (trip?.updatedAt) row.append('Gemt ' + new Date(trip.updatedAt).toLocaleString('da-DK') + '. ');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button compact';
        button.textContent = label;
        button.addEventListener('click', () => sync({...conflict, side}));
        row.append(button);
        details.append(row);
      }
      conflictList.append(details);
    }
  }

  function describeRegister(value){
    if(value===null)return 'Ingen registrering / tømt register.';
    const count=Array.isArray(value)?value.length:value?.items?Object.keys(value.items).length:null;
    return count===null?'Gemte oplysninger.':count+' registreringer / grupper.';
  }
  function showFullConflicts(conflicts){
    conflictList.replaceChildren();
    for(const c of conflicts){
      const section=document.createElement('details'),heading=document.createElement('summary');
      heading.textContent='Vælg version · '+(c.kind==='register'?registerLabels[c.key]:describe(c.local||c.remote));section.append(heading);section.open=true;
      for(const [side,value,label] of [['local',c.local,'Brug denne enheds version'],['remote',c.remote,'Brug onlineversionen']]){
        const row=document.createElement('div'),text=document.createElement('p'),button=document.createElement('button');
        text.textContent=(side==='local'?'Denne enhed: ':'Online: ')+(c.kind==='register'?describeRegister(value):describe(value));row.append(text);
        if(c.kind==='register'&&value!==null){
          const details=document.createElement('details'),caption=document.createElement('summary'),pre=document.createElement('pre');
          caption.textContent='Se oplysninger';pre.textContent=JSON.stringify(value,(k,v)=>k==='photo'&&v?'[Billede vedhæftet]':v,2).slice(0,20000);
          details.append(caption,pre);row.append(details);
        }
        button.type='button';button.className='button compact';button.textContent=label;
        button.addEventListener('click',()=>{if(!confirm('Brug den valgte version? Den anden version bliver erstattet, når alle konflikter er afklaret. Gem om nødvendigt en sikkerhedskopi først.'))return;choices.set(c.id,{...c,side});sync();});
        row.append(button);section.append(row);
      }
      conflictList.append(section);
    }
  }

  async function fullSync(auth,headers,url,before,documents){
    const cloud=await listTrips(url,headers,store.clean),remoteRegisters=await decodeRegisters(documents,store.cleanRegister);
    const tripKey=baselinePrefix+auth.uid,registerKey=registryBaselinePrefix+auth.uid;
    const plan=await planFull({before,cloud,documents,remoteRegisters,tripBaseline:readBaseline(tripKey),registerBaseline:readBaseline(registerKey),uid:auth.uid,choices,tripSignature,planTrip});
    const stillCurrent=()=>{checkSession(auth);const current=store.fullSnapshot();return !!current&&current.revision===before.revision;};
    if(!stillCurrent()){note('Logbogen er ændret under kontrollen. Prøver igen.');schedule();return;}
    if(plan.conflicts.length){
      showFullConflicts(plan.conflicts);note(plan.conflicts.length+' konflikter. Vælg versioner, før der sendes eller hentes ændringer.');return;
    }
    // Validate the combined trip/refuel ledger before any network writes.
    if(!store.validateFull(before.revision,plan.tripUpdates,plan.registerUpdates)){schedule();return;}
    if(plan.writes.length){
      const root='projects/'+project+'/databases/(default)/documents/users/'+auth.uid;
      const body=commitBody(plan.writes,root);
      note('Gemmer sejladser og registre samlet online …');
      if(!stillCurrent()){schedule();return;}
      await request('https://firestore.googleapis.com/v1/projects/'+project+'/databases/(default)/documents:commit',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body});
      checkSession(auth);
      // Acknowledge only confirmed outbound versions if local state changed
      // while the request was in flight. Pulled versions checkpoint after apply.
      const pushedTrips=new Map(),pushedRegisters=new Map();
      for(const w of plan.writes){
        if(w.collection==='trips')pushedTrips.set(w.id,plan.tripBaseline.get(w.id));
        else if(registerNames.includes(w.id))pushedRegisters.set(w.id,plan.registerBaseline.get(w.id));
      }
      checkpointBaseline(tripKey,pushedTrips);checkpointBaseline(registerKey,pushedRegisters);
    }
    if(!stillCurrent()){note('Onlineændringer er bekræftet. Lokal ændring kontrolleres igen.');schedule();return;}
    if((plan.tripUpdates.size||plan.registerUpdates.size||plan.acknowledged.size)&&!await store.applyFull(before.revision,plan.tripUpdates,plan.registerUpdates,plan.acknowledged)){schedule();return;}
    checkSession(auth);
    // Receipt metadata is re-evaluated only after the actual log/register data
    // have been applied and the account is still current, even on a no-op sync.
    if(plan.backupReceipts===null)store.sharedBackupUnavailable?.(auth.uid,true);
    else if(Array.isArray(plan.backupReceipts))await store.acceptSharedBackupReceipts?.(auth.uid,plan.backupReceipts,()=>sessionMatches(session)&&session.uid===auth.uid);
    checkSession(auth);checkpointBaseline(tripKey,plan.tripBaseline);checkpointBaseline(registerKey,plan.registerBaseline);choices.clear();showFullConflicts([]);
    const stamp={at:new Date().toISOString(),uploaded:plan.writes.filter(w=>w.collection==='trips'||registerNames.includes(w.id)).length,downloaded:plan.tripUpdates.size+[...plan.registerUpdates.keys()].filter(key=>key!=='backupReceipts').length,conflicts:0,full:true};
    try{localStorage.setItem(summaryPrefix+auth.uid,JSON.stringify(stamp));}catch{}
    note('Sejladser og private registre er synkroniseret · '+new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit'}).format(new Date())+'.');
  }

  async function sync(choice) {
    if (!session || busy) return;
    if (!navigator.onLine) { note('Offline. Sejladser gemmes lokalt og synkroniseres, når appen har internet.'); return; }
    if (!sessionMatches(session)) {note('Loginsessionen er ændret. Log ind igen, før data synkroniseres.');return;}
    const before = store.snapshot();
    if (!before) { note(store.pauseReason?.()||'Luk eventuelle åbne vinduer i appen, før du synkroniserer.'); return; }
    busy = true;
    showState();
    note('Kontrollerer lokale og online sejladser …');
    let activeAuth=session;
    try {
      const execute=async()=>{
        const auth=await credentials();activeAuth=auth;
        const headers={Authorization:'Bearer '+auth.token};
        const url='https://firestore.googleapis.com/v1/projects/'+project+'/databases/(default)/documents/users/'+encodeURIComponent(auth.uid)+'/trips';
        // The owner must enable the new, dedicated collection. Old installations
        // continue trip-only sync until permission is added, never using a
        // broadened path or disguising register documents as trips.
        if(store.fullSnapshot){
          const full=store.fullSnapshot();
          if(!full){note(store.pauseReason?.()||'Lokal lagring afventer.');return;}
          let documents;
          try{documents=await listRegisterDocuments(url.replace(/\/trips$/,'/registers'),headers);}
          catch(error){
            if(error.status!==403)throw error;
            fullAvailable=false;
            store.sharedBackupUnavailable?.(auth.uid,true);
            if(readBaseline(registryBaselinePrefix+auth.uid).size){note('Adgangen til de private registre er ændret. Fuld synkronisering er sat på pause.');return;}
          }
          if(documents){fullAvailable=true;await fullSync(auth,headers,url,full,documents);return;}
        }
        const key=baselinePrefix+auth.uid,baseline=readBaseline(key);
        const cloud=await listTrips(url,headers,store.clean);
        const stillCurrent=()=>{checkSession(auth);const current=store.snapshot();return !!current&&current.revision===before.revision;};
        const result=await reconcileTrips({
          before,cloud,baseline,uid:auth.uid,choice,stillCurrent,
          write:(id,trip,row)=>{checkSession(auth);return writeTrip(url,headers,id,trip,row);},
          checkpoint:changes=>{checkSession(auth);if(changes.size)checkpointBaseline(key,changes);},
          apply:(revision,updates,deletions)=>{checkSession(auth);return store.apply(revision,updates,deletions);},
          validate:(revision,updates)=>{checkSession(auth);return store.validate?.(revision,updates)??true;},
          progress:(n,total)=>note('Gemmer sejladser online · '+n+' af '+total+' …')
        });
        if(result.retry){
          note('Logbogen blev ændret under synkroniseringen. Appen prøver igen.');schedule();return;
        }
        checkSession(auth);
        showConflicts(result.conflicts);
        const stamp={at:new Date().toISOString(),uploaded:result.uploaded,downloaded:result.downloaded,conflicts:result.conflicts.length};
        try{localStorage.setItem(summaryPrefix+auth.uid,JSON.stringify(stamp));}catch{}
        note(result.conflicts.length?'Vælg, hvilken version du vil gemme, for '+(result.conflicts.length===1?'én sejlads.':result.conflicts.length+' sejladser.'):
          (fullAvailable===false?'Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang · ':'Sejladser er synkroniseret · ')+new Intl.DateTimeFormat('da-DK',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit'}).format(new Date())+'.');
      };
      // One synchronization at a time for the account in this browser.
      // Firestore's document preconditions still protect browsers without Web Locks.
      if(navigator.locks?.request)await navigator.locks.request('Grace.Companion.Sync.'+session.uid,{ifAvailable:true},async lock=>{
        if(!lock){note('En anden fane synkroniserer. Appen prøver igen.');schedule();return;}
        await execute();
      });else await execute();
    } catch (error) {
      if(error.code==='SESSION_CHANGED'){
        session=savedSession();choices.clear();fullAvailable=null;showConflicts([]);note('Loginsessionen er ændret i en anden fane. Synkroniseringen er stoppet.');if(session&&sessionMatches(session))schedule();
      }else if (error.status === 401 || /TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_DISABLED|USER_NOT_FOUND/.test(error.message)) {
        // Do not remove a newer login created in another tab while the request ran.
        if(sessionMatches(activeAuth)){session=null;localStorage.removeItem(sessionKey);}else session=savedSession();
        showConflicts([]);note('Log ind igen for at fortsætte synkroniseringen.');
      } else if (error.status === 403) {
        note('Din konto har ikke adgang til den private logbog.');
      } else if(['LOCAL_LEDGER_CONFLICT','LOCAL_ACTIVE_CONFLICT'].includes(error.code)){
        note(error.message);
      } else if (['FAILED_PRECONDITION','ABORTED','ALREADY_EXISTS'].includes(error.firestoreStatus)) {
        note('Onlineversionen blev ændret under synkroniseringen. Appen kontrollerer den igen.');schedule();
      } else {
        note('Synkronisering blev afbrudt. Gemte lokale registreringer er bevaret. '+(error.message||'Prøver igen ved næste kontrol.'));
      }
    } finally { busy = false; showState(); }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => sync(), 1500);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    const password = get('trip-sync-password');
    const submit = form.querySelector('button');
    busy = true;
    submit.disabled = true;
    note('Logger ind …');
    try {
      const reply = await request('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + apiKey, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email:get('trip-sync-email').value.trim(), password:password.value, returnSecureToken:true})
      });
      const signedIn = packSession(reply);
      const former=accountOwner();
      if(former&&former!==signedIn.uid&&!confirm('Denne browsers logbog har tidligere været knyttet til en anden konto. Fortsætter du, kan lokale sejladser og private registre blive overført til den nye konto. Vil du knytte logbogen til denne konto?')){
        note('Kontoskift annulleret. Ingen sejladser overført.');return;
      }
      localStorage.setItem(ownerKey,signedIn.uid);
      storeSession(signedIn);
      session = signedIn;choices.clear();fullAvailable=null;showConflicts([]);
      schedule();
    } catch {
      note('Login lykkedes ikke. Kontrollér e-mail, adgangskode og internetforbindelse.');
    } finally {
      password.value = '';
      submit.disabled = false;
      busy = false;
      showState();
    }
  });

  logoutButton.addEventListener('click', () => {
    clearTimeout(timer);
    if(sameSession(session,savedSession()))localStorage.removeItem(sessionKey);
    session = null;choices.clear();fullAvailable=null;
    showConflicts([]);
    showState();
    note('Logget ud. Dine sejladser er stadig gemt på denne enhed.');
  });
  syncButton.addEventListener('click', () => sync());
  window.addEventListener('grace:trip-storage-changed',()=>{showState();schedule();});
  window.addEventListener('online', schedule);
  window.addEventListener('offline',()=>{if(session)note('Offline. Nye sejladser gemmes lokalt.');});
  window.addEventListener('storage',event=>{
    if(event.key!==sessionKey&&event.key!==ownerKey&&event.key!==null)return;
    const next=savedSession();
    if(sameSession(next,session)&&sessionMatches(next))return;
    clearTimeout(timer);session=next;choices.clear();fullAvailable=null;showConflicts([]);showState();
    if(session&&sessionMatches(session)){note('Loginsessionen er ændret i en anden fane. Kontrollerer synkronisering …');schedule();}
    else if(session){note('Kontoen er ændret. Log ud og log ind igen.');}
    else note('Logget ud i en anden fane. Sejladserne bevares lokalt.');
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });
  // Sync local edits and reconnects promptly; avoid repeated full collection reads while idle.
  setInterval(() => { if (session && !document.hidden) sync(); }, 600000);
  get('trip-sync-panel').hidden = false;
  showState();
  if (session) schedule();
}

if (typeof window !== 'undefined' && window.GraceTripSyncStore && window.isSecureContext
    && location.protocol !== 'file:') setup(window.GraceTripSyncStore);
