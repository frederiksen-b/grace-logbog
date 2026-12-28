'use strict';
// A separate same-origin recovery archive. The existing logbook remains the
// authoritative store. Credentials, settings and pending cloud deletions are
// deliberately excluded from the downloadable recovery copies.
(function(root){
  function serialize(raw){
    const data=JSON.parse(raw);
    if(data?.type!=='grace-logbook'||data.version!==1||!Array.isArray(data.entries))throw Error('Ugyldig logbogskopi.');
    const {pendingTripDeletions, ...backup}=data;
    const {exportedAt,backupMeta,...content}=backup;
    return {raw:JSON.stringify(backup),content:JSON.stringify(content)};
  }
  function validRecord(record){
    if(!record||typeof record.raw!=='string'||!Number.isFinite(Date.parse(record.at)))return null;
    try{const parsed=serialize(record.raw);return {raw:parsed.raw,at:record.at,count:JSON.parse(parsed.raw).entries.length};}catch{return null;}
  }
  function create(indexedDB,readPrimary,{timeout=3000}={}){
    const name='Grace.Companion.Recovery.v1',storeName='snapshots';
    let queue=Promise.resolve();
    function open(){
      return new Promise((resolve,reject)=>{
        if(!indexedDB){reject(Error('IndexedDB er ikke tilgængelig.'));return;}
        let req,settled=false;
        const fail=err=>{if(settled)return;settled=true;clearTimeout(timer);reject(err);};
        const timer=setTimeout(()=>fail(Error('Den lokale gendannelsesdatabase svarer ikke.')),timeout);
        try{req=indexedDB.open(name,1);}catch(err){fail(err);return;}
        req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(storeName))db.createObjectStore(storeName);};
        req.onerror=()=>fail(req.error||Error('Den lokale gendannelsesdatabase kunne ikke åbnes.'));
        req.onblocked=()=>fail(Error('Den lokale gendannelsesdatabase er blokeret af en anden fane.'));
        req.onsuccess=()=>{const db=req.result;if(settled){db.close();return;}settled=true;clearTimeout(timer);db.onversionchange=()=>db.close();resolve(db);};
      });
    }
    function transaction(db,mode,operation){
      return new Promise((resolve,reject)=>{
        let tx,output,settled=false;
        const finish=(error)=>{if(settled)return;settled=true;clearTimeout(timer);db.close();error?reject(error):resolve(output);};
        const timer=setTimeout(()=>{try{tx?.abort();}catch{}finish(Error('Gendannelseskopien kunne ikke gemmes i tide.'));},timeout);
        try{
          tx=db.transaction(storeName,mode);
          tx.oncomplete=()=>finish();
          tx.onabort=()=>finish(tx.error||Error('Gendannelsesdatabasens transaktion blev afbrudt.'));
          tx.onerror=()=>finish(tx.error||Error('Gendannelsesdatabasens transaktion mislykkedes.'));
          operation(tx.objectStore(storeName),value=>{output=value;},error=>{try{tx.abort();}catch{}finish(error);});
        }catch(error){finish(error);}
      });
    }
    function ordered(task){const next=queue.then(task);queue=next.catch(()=>{});return next;}
    function read(){
      return ordered(async()=>transaction(await open(),'readonly',(store,done)=>{
        const req=store.get('archive');
        req.onsuccess=()=>{const v=req.result||{};done({current:validRecord(v.current),previous:validRecord(v.previous)});};
      }));
    }
    function capture(raw){
      if(typeof raw!=='string')return read();
      let snapshot;
      try{snapshot=serialize(raw);}catch(error){return Promise.reject(error);}
      return ordered(async()=>transaction(await open(),'readwrite',(store,done,fail)=>{
        const req=store.get('archive');
        req.onsuccess=()=>{
          try{
            const v=req.result||{},current=validRecord(v.current),previous=validRecord(v.previous);
            // Reject stale input from a tab that no longer owns the current
            // localStorage revision. In particular, never mirror an empty or
            // corrupted primary into an existing recovery archive.
            if(readPrimary()!==raw){done({current,previous,stale:true});return;}
            if(current?.raw===snapshot.raw){done({current,previous});return;}
            const next={raw:snapshot.raw,at:new Date().toISOString()};
            const oldContent=current?serialize(current.raw).content:null;
            const prev=current&&oldContent!==snapshot.content?{raw:current.raw,at:current.at}:previous?{raw:previous.raw,at:previous.at}:null;
            store.put({current:next,previous:prev},'archive');
            // Resolve only after the encompassing transaction commits.
            done({current:validRecord(next),previous:validRecord(prev)});
          }catch(error){fail(error);}
        };
      }));
    }
    return {read,capture};
  }
  const api={create,serialize,validRecord};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.GraceStorageRecovery=api;
})(typeof globalThis!=='undefined'?globalThis:this);
