'use strict';
// Transactional, compare-and-set primary logbook. The legacy storage copy is
// never removed during migration; it is only updated after a verified commit.
(function(root){
 const dbName='Grace.Companion.Primary.v1',storeName='logbook';
 function create(indexedDB,{validate=()=>{},timeout=5000}={}){
  function open(){return new Promise((resolve,reject)=>{
   let req,settled=false;
   const fail=error=>{if(settled)return;settled=true;clearTimeout(timer);reject(error);};
   const timer=setTimeout(()=>fail(Error('IndexedDB svarer ikke.')),timeout);
   if(!indexedDB){fail(Error('IndexedDB er ikke tilgængelig.'));return;}
   try{req=indexedDB.open(dbName,1);}catch(error){fail(error);return;}
   req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(storeName))req.result.createObjectStore(storeName);};
   req.onerror=()=>fail(req.error||Error('IndexedDB kunne ikke åbnes.'));
   req.onblocked=()=>fail(Error('IndexedDB er blokeret af en anden fane.'));
   req.onsuccess=()=>{const db=req.result;if(settled){db.close();return;}settled=true;clearTimeout(timer);db.onversionchange=()=>db.close();resolve(db);};
  });}
  async function transaction(mode,operation){
   const db=await open();
   return new Promise((resolve,reject)=>{
    let tx,result,settled=false;
    const finish=err=>{if(settled)return;settled=true;clearTimeout(timer);db.close();err?reject(err):resolve(result);};
    const timer=setTimeout(()=>{try{tx.abort();}catch{}finish(Error('IndexedDB-transaktionen svarer ikke.'));},timeout);
    try{
     tx=db.transaction(storeName,mode);
     tx.oncomplete=()=>finish();
     tx.onabort=()=>finish(tx.error||Error('IndexedDB-transaktionen blev afbrudt.'));
     tx.onerror=()=>finish(tx.error||Error('IndexedDB-transaktionen mislykkedes.'));
     const store=tx.objectStore(storeName),req=store.get('primary');
     req.onsuccess=()=>{try{result=operation(req.result??null,store);}catch(err){try{tx.abort();}catch{}finish(err);}};
    }catch(err){finish(err);}
   });
  }
  function read(){return transaction('readonly',old=>old);}
  function replace(expected,raw,legacyBefore,revision){
   if(raw!==null)validate(raw);
   return transaction('readwrite',(old,store)=>{
    // Compare the entire previous revision rather than a wall-clock timestamp.
    if(expected===null?old!==null:old?.revision!==expected)throw Error('Logbogen er ændret i en anden fane.');
    const next={revision,raw,legacyBefore,at:new Date().toISOString()};
    store.put(next,'primary');
    return next;
   });
  }
  return {read,replace};
 }
 root.GracePrimary={create,dbName,storeName};
 if(typeof module!=='undefined')module.exports=root.GracePrimary;
})(globalThis);
