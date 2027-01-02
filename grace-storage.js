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
  function validRecord(record,validate){
    if(!record||typeof record.raw!=='string'||!Number.isFinite(Date.parse(record.at)))return null;
    try{const parsed=serialize(record.raw);if(validate)validate(parsed.raw);return {raw:parsed.raw,at:record.at,count:JSON.parse(parsed.raw).entries.length};}catch{return null;}
  }
  function create(indexedDB,readPrimary,{timeout=3000,validate}={}){
    const checked=record=>validRecord(record,validate);
    function inspect(value){
      const current=checked(value.current),previous=checked(value.previous);
      const damaged=value.damaged&&typeof value.damaged.raw==='string'&&Number.isFinite(Date.parse(value.damaged.at))?value.damaged:null;
      // A structurally valid but semantically broken snapshot is not trusted.
      // Keep using the valid previous snapshot if the latest cannot be decoded.
      return {current:current||previous,previous:current?previous:null,fallenBack:!current&&!!previous,damaged,originals:Array.isArray(value.originals)?value.originals:[]};
    }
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
        req.onsuccess=()=>{const v=req.result||{};done(inspect(v));};
      }));
    }
    function capture(raw){
      if(typeof raw!=='string')return read();
      let snapshot;
      try{snapshot=serialize(raw);if(validate)validate(snapshot.raw);}catch(error){return Promise.reject(error);}
      return ordered(async()=>transaction(await open(),'readwrite',(store,done,fail)=>{
        const req=store.get('archive');
        req.onsuccess=()=>{
          try{
            const v=req.result||{},state=inspect(v),{current,previous}=state;
            // Reject stale input from a tab that no longer owns the current
            // localStorage revision. In particular, never mirror an empty or
            // corrupted primary into an existing recovery archive.
            if(readPrimary()!==raw){done({...state,stale:true});return;}
            if(current?.raw===snapshot.raw){done(state);return;}
            const next={raw:snapshot.raw,at:new Date().toISOString()};
            const oldContent=current?serialize(current.raw).content:null;
            const prev=current&&oldContent!==snapshot.content?{raw:current.raw,at:current.at}:previous?{raw:previous.raw,at:previous.at}:null;
            store.put({...v,current:next,previous:prev,damaged:state.damaged},'archive');
            // Resolve only after the encompassing transaction commits.
            done({current:checked(next),previous:checked(prev),fallenBack:false,damaged:state.damaged,originals:state.originals});
          }catch(error){fail(error);}
        };
      }));
    }
    // Quarantine an unreadable primary before any intentional replacement.
    // The raw bytes are never imported or sent online. A failed transaction
    // must block the repair, not discard the only copy of the damaged record.
    function quarantine(raw){
      if(typeof raw!=='string')return Promise.reject(Error('Ingen oprindelige data at bevare.'));
      return ordered(async()=>transaction(await open(),'readwrite',(store,done,fail)=>{
        const req=store.get('archive');
        req.onsuccess=()=>{
          try{
            if(readPrimary()!==raw)throw Error('Logbogen er ændret i en anden fane.');
            const v=req.result||{},state=inspect(v);
            if(!state.current)throw Error('Ingen gyldig gendannelseskopi.');
            const damaged={raw,at:new Date().toISOString()};
            store.put({...v,damaged},'archive');
            done({...state,damaged});
          }catch(error){fail(error);}
        };
      }));
    }
    // Retain exact original storage independently of the rotating snapshots.
    // Never replace an earlier original, even if another recovery is attempted.
    function preserveOriginal(raw){
      if(typeof raw!=='string')return Promise.reject(Error('Ingen oprindelige data at bevare.'));
      return ordered(async()=>transaction(await open(),'readwrite',(store,done,fail)=>{
        const req=store.get('archive');
        req.onsuccess=()=>{
          try{
            if(readPrimary()!==raw)throw Error('Logbogen er ændret i en anden fane.');
            const v=req.result||{},state=inspect(v);
            if(v.originals!==undefined&&!Array.isArray(v.originals))throw Error('Originalarkivet kan ikke læses.');
            if(state.originals.some(item=>item?.raw===raw)){done(state);return;}
            const originals=[...state.originals,{raw,at:new Date().toISOString()}];
            store.put({...v,originals},'archive');
            done({...state,originals});
          }catch(error){fail(error);}
        };
      }));
    }
    return {read,capture,quarantine,preserveOriginal};
  }
  const api={create,serialize,validRecord};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.GraceStorageRecovery=api;
})(typeof globalThis!=='undefined'?globalThis:this);
