'use strict';
// Local-only secondary work area. Never replaces or mutates a logbook record.
// Bounds protect the existing browser storage budget.
(function(root){
 const prefix='Grace.Companion.Work.v1.',MAX_HISTORY=30,MAX_HISTORY_BYTES=700000,MAX_DRAFTS=5,MAX_DRAFT_BYTES=300000;
 function create(storage){
  function read(key){try{const v=JSON.parse(storage.getItem(prefix+key)||'[]');return Array.isArray(v)?v:[];}catch{return [];}}
  function write(key,rows,limit,budget){
   const next=rows.slice(0,limit);
   while(next.length>1&&JSON.stringify(next).length>budget)next.pop();
   const raw=JSON.stringify(next);if(raw.length>budget)throw Error('Den lokale kopi er for stor.');
   storage.setItem(prefix+key,raw);
  }
  function recordTrip(trip,action,stamp=new Date().toISOString()){
   if(!trip||!trip.id||trip.quickActive||!trip.arrive)return false;
   const rows=read('history'),duplicate=rows.find(r=>r.trip?.id===trip.id&&r.trip?.updatedAt===trip.updatedAt&&JSON.stringify(r.trip)===JSON.stringify(trip));
   if(duplicate)return true;
   write('history',[{key:stamp+'-'+trip.id,at:stamp,action,trip},...rows],MAX_HISTORY,MAX_HISTORY_BYTES);return true;
  }
  function history(){return read('history').filter(r=>r?.trip?.id&&typeof r.key==='string'&&Number.isFinite(Date.parse(r.at)));}
  function saveDraft(draft){
   if(!draft||typeof draft.key!=='string'||!draft.controls)throw Error('Ugyldig kladde.');
   write('drafts',[draft,...read('drafts').filter(r=>r.key!==draft.key)],MAX_DRAFTS,MAX_DRAFT_BYTES);
  }
  function draft(key){return read('drafts').find(r=>r.key===key)||null;}
  function discardDraft(key){write('drafts',read('drafts').filter(r=>r.key!==key),MAX_DRAFTS,MAX_DRAFT_BYTES);}
  return {recordTrip,history,saveDraft,draft,discardDraft,draftCount:()=>read('drafts').filter(r=>r?.key&&r.controls).length};
 }
 root.GraceLocalWork={create,MAX_HISTORY,MAX_DRAFTS};
})(globalThis);
