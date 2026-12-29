"use strict";
((root)=>{
 const row=(id,group,place,da,en,tasks)=>({id,group,place,da,en,tasks:tasks.map(([da,en],i)=>({id:String(i+1),da,en}))});
 const intervals={S:[50,null],A:[200,12],B:[400,12],C:[400,24],D:[600,48],E:[2000,48],F:[null,84]};
 // Volvo Penta D1-20F Service Protocol, p. 1. Location is a practical
 // classification, not an instruction to perform unsafe work afloat.
 const catalog=[
 row('first-drive','S','land','Første service · sejldrev','First service · saildrive',[['Skift transmissionsolie','Change transmission oil'],['Skift transmissionsfilter, hvis monteret; ellers notér ikke monteret','Change transmission filter if fitted; otherwise note not fitted']]),
 row('oil','A','water','Motorolie og oliefilter','Engine oil and filter',[['Skift motorolie','Change engine oil'],['Udskift oliefilter','Replace oil filter']]),
 row('cooling','A','water','Kølesystem','Cooling system',[['Kontrollér kølevæskestand og frostbeskyttelse','Check coolant level and antifreeze'],['Rens søvandsfilter','Clean seawater filter'],['Kontrollér impeller','Inspect impeller']]),
 row('belt','A','water','Drivremme','Drive belts',[['Kontrollér drivremme','Inspect drive belts']]),
 row('fuel','A','water','Dieselforfilter','Fuel prefilter',[['Dræn og rens dieselforfilter','Drain and clean fuel prefilter']]),
 row('drive','A','land','Sejldrev og propelleraksel','Saildrive and propeller shaft',[['Skift transmissionsolie','Change transmission oil'],['Kontrollér beskyttelsesanoder','Inspect protective anodes'],['Smør propelleraksel','Lubricate propeller shaft']]),
 row('exhaust','A','water','Udstødning','Exhaust',[['Kontrollér udstødningsslange','Inspect exhaust hose']]),
 row('intake','A','land','Søvandsindtag','Seawater intake',[['Kontrollér søvandsindtag','Inspect seawater intake']]),
 row('fuel-b','B','water','Brændstoffiltre','Fuel filters',[['Udskift forfilterindsats','Replace prefilter element'],['Udskift brændstoffinfilter','Replace fine fuel filter']]),
 row('vacuum','B','water','Vakuumventil og tomgang','Vacuum valve and idle',[['Kontrollér vakuumventil','Inspect vacuum valve'],['Kontrollér tomgang','Check idle speed']]),
 row('seal-check','B','land','Sejldrevs gummitætning og foldepropel','Saildrive seal and folding propeller',[['Kontrollér S-drevets gummitætning','Inspect saildrive rubber seal'],['Kontrollér foldepropel','Inspect folding propeller']]),
 row('air-impeller','C','water','Luftfilter og impeller','Air filter and impeller',[['Udskift luftfilter','Replace air filter'],['Udskift impeller','Replace impeller']]),
 row('valves','D','water','Ventiler og remtræk','Valves and belt drive',[['Kontrollér ventilspillerum','Check valve clearance'],['Udskift drivremme','Replace drive belts'],['Kontrollér lejer i remstrammer, remskiver og løberuller','Inspect tensioner, pulley and idler bearings']]),
 row('exhaust-d','D','water','Udstødningsslange','Exhaust hose',[['Udskift udstødningsslange','Replace exhaust hose']]),
 row('coolant','E','water','Kølevæske','Coolant',[['Udskift kølevæske','Replace coolant']]),
 row('seal-replace','F','land','Gummimembran mellem sejldrev og skrog','Saildrive-to-hull rubber diaphragm',[['Udskift gummimembran (værkstedsopgave)','Replace rubber diaphragm (workshop task)']])
 ];
 const empty=()=>({version:1,items:{}});
 const dateValid=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
 const meterValid=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100000;
 const safeLink=v=>typeof v==='string'&&v.length<=2000&&/^https?:\/\//i.test(v);
 function cleanRecord(v,task){
  if(!v||typeof v!=='object')throw Error('Ugyldig servicepost / Invalid service record');
  const done=[...new Set(Array.isArray(v.done)?v.done:[])];
  if(done.some(k=>!task.tasks.some(t=>t.id===k)))throw Error('Ugyldig serviceaktivitet / Invalid task');
  const note=typeof v.note==='string'?v.note:'',when=v.when??'',meter=v.meter??null,link=v.link??'',photo=v.photo??'';
  if(note.length>4000||(when&&!dateValid(when))||(meter!==null&&!meterValid(meter))||(link&&!safeLink(link))||(photo&&(typeof photo!=='string'||photo.length>350000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo))))throw Error('Ugyldige servicedata / Invalid service data');
  return {done,note,when,meter,link,photo};
 }
 function clean(v){
  if(v===undefined||v===null)return empty();
  if(v.version!==1||!v.items||typeof v.items!=='object'||Array.isArray(v.items))throw Error('Ugyldig servicebog / Invalid maintenance log');
  const result=empty();
  for(const [key,item] of Object.entries(v.items)){
   const task=catalog.find(t=>t.id===key);
   if(!task||!item||!Array.isArray(item.history)||item.history.length>1000)throw Error('Ugyldig servicehistorik / Invalid service history');
   const history=item.history.map(r=>{
    const checked=cleanRecord(r,task);
    if(!dateValid(checked.when)||!meterValid(checked.meter)||checked.done.length!==task.tasks.length||typeof r.id!=='string'||r.id.length>120||!r.id)throw Error('Ufuldstændig servicehistorik / Incomplete service history');
    return {...checked,id:r.id};
   });
   if(new Set(history.map(r=>r.id)).size!==history.length)throw Error('Dublet i servicehistorik / Duplicate service history');
   result.items[key]={draft:item.draft?cleanRecord(item.draft,task):null,history};
  }
  if(JSON.stringify(result).length>8000000)throw Error('Servicebogen er for stor / Maintenance log too large');
  return result;
 }
 function merge(local,incoming,mode){
  const a=clean(local),b=clean(incoming);if(incoming==null)return a;
  if(mode==='replace')return b;
  for(const [key,value] of Object.entries(b.items)){
   const old=a.items[key];if(!old){a.items[key]=value;continue;}
   const records=new Map(old.history.map(r=>[r.id,r]));
   for(const r of value.history)if(!records.has(r.id)||mode==='update')records.set(r.id,r);
   a.items[key]={draft:mode==='update'?value.draft:old.draft??value.draft,history:[...records.values()]};
  }
  return clean(a);
 }
 function addMonths(day,n){
  const d=new Date(day+'T00:00:00Z'),original=d.getUTCDate();
  d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);
  const max=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
  d.setUTCDate(Math.min(original,max));return d.toISOString().slice(0,10);
 }
 function due(task,record){
  const [hours,months]=intervals[task.group];if(task.group==='S')return record?{firstDone:true}:{meter:50,date:null};
  if(!record)return null;return {meter:hours===null?null:record.meter+hours,date:months===null?null:addMonths(record.when,months)};
 }
 function render(host,book,meter,save){
  const daen=(da,en)=>root.GracePreferences?.get().language==='en'?en:da, mk=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;};
  const itemFor=task=>book.items[task.id]??{draft:null,history:[]};
  const date=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'});
  const fmt=v=>v.toLocaleString(daen('da-DK','en-GB'),{maximumFractionDigits:1});
  host.replaceChildren();
  const total=catalog.reduce((n,t)=>n+t.tasks.length,0);
  const count=catalog.reduce((n,t)=>{const i=itemFor(t);return n+(i.draft?i.draft.done.length:i.history.length?t.tasks.length:0);},0);
  const progress=mk('progress');progress.max=total;progress.value=count;progress.setAttribute('aria-label',daen('Registrerede aktiviteter','Recorded activities'));
  host.append(mk('p',daen('Registreret i den viste plan: ','Recorded in this plan: ')+count+'/'+total+' · '+Math.round(count/total*100)+' %'),progress,mk('p',daen('Tælleren viser registrerede seneste aktiviteter, ikke om alle intervaller stadig er gyldige. Næste frist vises ved hvert servicepunkt.','Progress shows latest recorded activities, not whether all intervals are still current. Each service item shows its next deadline.'),'small'));
  for(const place of ['land','water']){
   const section=mk('section',undefined,'maintenance-section');section.append(mk('h3',place==='land'?daen('På land','Ashore'):daen('Kan udføres i vandet under sikre forhold','Can be done afloat under safe conditions')));
   for(const task of catalog.filter(t=>t.place===place)){
    const state=itemFor(task),last=[...state.history].sort((a,b)=>a.when.localeCompare(b.when)||a.meter-b.meter).at(-1),d=state.draft??{done:[],note:'',when:'',meter:null,link:'',photo:''};
    const card=mk('details',undefined,'info-box maintenance-card');card.dataset.serviceItem=task.id;const [h,m]=intervals[task.group];
    const interval=[h===null?null:h+' '+daen('t','h'),m===null?null:m+' '+daen('mdr.','months')].filter(Boolean).join(' / ');
    card.append(mk('summary',daen(task.da,task.en)+' · '+task.group+' · '+interval+' · '+(state.draft?d.done.length+'/'+task.tasks.length:last?daen('Registreret','Recorded'):daen('Ingen historik','No history'))));
    const deadline=due(task,last),parts=[];
    if(last)parts.push(daen('Seneste service: ','Last service: ')+last.when+' · '+fmt(last.meter)+' '+daen('t','h'));
    if(deadline?.firstDone)parts.push(daen('Engangsservice registreret.','One-time service recorded.'));
    else if(deadline){if(deadline.meter!==null)parts.push(daen('Næste ved ','Next at ')+fmt(deadline.meter)+' '+daen('t','h')+(meter!==null&&meter>=deadline.meter?' · '+daen('Forfalden','Due'):''));if(deadline.date)parts.push(daen('Senest ','By ')+deadline.date+(date>=deadline.date?' · '+daen('Forfalden','Due'):''));}
    else parts.push(daen('Sidste service ukendt; registrér en dokumenteret service før fristen kan beregnes.','Last service unknown; record a documented service before the deadline can be calculated.'));
    card.append(mk('p',parts.join(' · '),'small'));
    const form=mk('form',undefined,'maintenance-work');form.addEventListener('submit',e=>e.preventDefault());
    const read=()=>({...d,done:checks.filter(c=>c.checked).map(c=>c.value),note:note.value,when:when.value,meter:meterInput.value===''?null:Number(meterInput.value),link:link.value.trim(),photo});
    const label=(title,input)=>{const l=mk('label',title);l.append(input);return l;};
    const checks=task.tasks.map(t=>{const c=mk('input');c.type='checkbox';c.value=t.id;c.checked=d.done.includes(t.id);const l=mk('label',undefined,'maintenance-check');l.append(c,mk('span',daen(t.da,t.en)));form.append(l);return c;});
    const when=mk('input');when.type='date';when.value=d.when;const meterInput=mk('input');meterInput.type='number';meterInput.min='0';meterInput.max='100000';meterInput.step='.1';meterInput.value=d.meter??'';const grid=mk('div',undefined,'form-grid');grid.append(label(daen('Servicedato','Service date'),when),label(daen('Motortæller (t)','Engine meter (h)'),meterInput));form.append(grid);
    const fill=mk('button',daen('Brug dagens dato og seneste motortæller','Use today and latest engine meter'),'button compact');fill.type='button';fill.addEventListener('click',()=>{when.value=date;if(meter!==null)meterInput.value=meter;refresh();});form.append(fill);
    const note=mk('textarea');note.maxLength=4000;note.rows=3;note.value=d.note;note.setAttribute('data-user-text','');form.append(label(daen('Noter / resterende arbejde','Notes / outstanding work'),note));
    const link=mk('input');link.type='url';link.maxLength=2000;link.value=d.link;form.append(label(daen('Link til vejledning eller video (https://…)','Instruction or video link (https://…)'),link));
    if(safeLink(d.link)){const a=mk('a',daen('Åbn gemt vejledning','Open saved instructions'));a.href=d.link;a.target='_blank';a.rel='noopener noreferrer';form.append(a);}
    let photo=d.photo;const preview=mk('img');preview.alt=daen('Vedligeholdelsesbillede','Maintenance image');preview.hidden=!photo;if(photo)preview.src=photo;form.append(preview);
    const file=mk('input');file.type='file';file.accept='image/*';form.append(label(daen('Tilføj et forklarende billede','Add an illustrative image'),file));
    const remove=mk('button',daen('Fjern billede','Remove image'),'button compact');remove.type='button';remove.hidden=!photo;remove.addEventListener('click',()=>{photo='';preview.hidden=true;preview.removeAttribute('src');remove.hidden=true;});form.append(remove);
    const status=mk('p',undefined,'small');status.setAttribute('role','status');
    file.addEventListener('change',async()=>{const f=file.files[0];if(!f)return;let url;try{if(f.size>20*1024*1024)throw Error();url=URL.createObjectURL(f);const image=new Image();image.src=url;await image.decode();let size=1000;for(let i=0;i<5;i++){const c=document.createElement('canvas'),s=Math.min(1,size/Math.max(image.width,image.height));c.width=Math.max(1,Math.round(image.width*s));c.height=Math.max(1,Math.round(image.height*s));c.getContext('2d').drawImage(image,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.72);if(data.length<=350000){photo=data;preview.src=photo;preview.hidden=false;remove.hidden=false;status.textContent=daen('Billede klar. Gem arbejdet.','Image ready. Save the work.');return;}size*=.7;}throw Error();}catch{status.textContent=daen('Billedet kunne ikke klargøres.','Unable to prepare image.');}finally{if(url)URL.revokeObjectURL(url);file.value='';}});
    form.append(mk('p',daen('Gem delvist arbejde når som helst. Afslut service når alle underaktiviteter er afkrydset, og dato og motortæller er angivet.','Save partial work at any time. Complete the service when every subtask is checked and the date and engine meter are supplied.'),'small'));const buttons=mk('div',undefined,'button-row');const draft=mk('button',daen('Gem igangværende arbejde','Save work in progress'),'button'),complete=mk('button',daen('Registrér afsluttet service','Record completed service'),'button primary');draft.type=complete.type='button';
    function refresh(){complete.disabled=!checks.every(c=>c.checked)||!dateValid(when.value)||meterInput.value===''||!meterValid(Number(meterInput.value))||when.value>date||!!(last&&(when.value<last.when||Number(meterInput.value)<last.meter));}
    form.addEventListener('input',refresh);refresh();
    async function commit(finish){
     try{const r=cleanRecord(read(),task);if(finish&&(complete.disabled||r.done.length!==task.tasks.length))return;
      const next=clean(book),entry=next.items[task.id]??{draft:null,history:[]};
      if(finish){entry.history.push({...r,id:root.crypto?.randomUUID?.()??Date.now()+'-'+Math.random()});entry.draft=null;}else entry.draft=r;
      next.items[task.id]=entry;const validated=clean(next);
      if(await save(validated)){render(host,validated,meter,save);host.querySelector('[data-service-item="'+task.id+'"]')?.setAttribute('open','');}
      else status.textContent=daen('Kunne ikke gemme. Bevar arbejdet i formularen.','Could not save. Keep the work in this form.');
     }catch(e){status.textContent=e.message;}
    }
    draft.addEventListener('click',()=>commit(false));complete.addEventListener('click',()=>commit(true));buttons.append(draft,complete);form.append(buttons,status);card.append(form);
    if(state.history.length){const history=mk('details',undefined,'maintenance-history');history.append(mk('summary',daen('Servicehistorik','Service history')+' · '+state.history.length));
      for(const r of [...state.history].sort((a,b)=>b.when.localeCompare(a.when)||b.meter-a.meter)){const item=mk('div',undefined,'maintenance-history-item');item.append(mk('strong',r.when+' · '+fmt(r.meter)+' '+daen('t','h')));if(r.note){const n=mk('p',r.note);n.setAttribute('data-user-text','');item.append(n);}if(safeLink(r.link)){const a=mk('a',daen('Vejledning / video','Instruction / video'));a.href=r.link;a.target='_blank';a.rel='noopener noreferrer';item.append(a);}if(r.photo){const i=mk('img');i.src=r.photo;i.alt=daen('Servicebillede','Service image');i.loading='lazy';item.append(i);}history.append(item);}card.append(history);}
    section.append(card);
   }host.append(section);
  }
 }
 root.GraceMaintenance={catalog,intervals,empty,clean,merge,due,render};
})(globalThis);

// The owner's seasonal checklist is a separate, versioned private register.
// It is intentionally not seeded with the owner's workbook in the public app.
((root)=>{
 const empty=()=>({version:1,season:'',rows:[],parts:[],pictures:[]});
 const phases=['water','land','launch','reference'],statuses=['open','done','na','elsewhere'];
 const fail=()=>{throw Error('Ugyldig eller for stor vedligeholdelsesplan. Ingen data er gemt. / Invalid or oversized maintenance plan.');};
 const str=(v,max=4000)=>{if(typeof v!=='string'||v.length>max)fail();return v;};
 const arr=(v,max)=>{if(!Array.isArray(v)||v.length>max)fail();return v;};
 const bool=v=>{if(typeof v!=='boolean')fail();return v;};
 const id=v=>{if(!/^[-a-zA-Z0-9_]{1,120}$/.test(str(v,120)))fail();return v;};
 const option=(v,allowed)=>{if(!allowed.includes(v))fail();return v;};
 const date=v=>{str(v,10);if(v&&(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v))fail();return v;};
 const day=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'});
 const uuid=()=>root.crypto?.randomUUID?.()??('new-'+Date.now()+'-'+Math.random().toString(36).slice(2));
 const safeLink=v=>typeof v==='string'&&v.length<=4000&&/^https?:\/\//i.test(v);
 const unique=(list)=>{if(new Set(list.map(r=>typeof r==='string'?r:r.id)).size!==list.length)fail();return list;};
 const source=v=>{if(v==null)return null;if(!Number.isInteger(v.row)||v.row<1||v.row>1048576)fail();return {sheet:str(v.sheet,100),row:v.row};};
 const cells=v=>arr(v,100).map(c=>{const out={cell:str(c.cell,20),value:str(c.value,40000)};for(const k of ['formula','link','originalLink','comment'])if(c[k]!==undefined)out[k]=str(c[k],40000);if(c.highlight!==undefined)out.highlight=bool(c.highlight);return out;});
 function clean(v){
  if(v==null)return empty();
  if(v.version!==1)fail();
  const season=str(v.season,60);
  const pictures=unique(arr(v.pictures,500).map(p=>{
   const s=source(p.source);if(s){for(const k of ['column','endRow'])if(p.source[k]!==undefined){if(!Number.isInteger(p.source[k])||p.source[k]<1)fail();s[k]=p.source[k];}if(p.source.sha256!==undefined){s.sha256=str(p.source.sha256,64);if(!/^[a-f0-9]{64}$/.test(s.sha256))fail();}}
   const data=str(p.data,350000);if(!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(data))fail();
   return {id:id(p.id),name:str(p.name,250),source:s,data};
  }));
  const parts=unique(arr(v.parts,1000).map(p=>({id:id(p.id),name:str(p.name,400),number:str(p.number,400),application:str(p.application,4000),note:str(p.note,4000),price:str(p.price,400),statusText:str(p.statusText,400),purchased:bool(p.purchased),needed:bool(p.needed),source:source(p.source),cells:cells(p.cells)})));
  const partIds=new Set(parts.map(p=>p.id)),photoIds=new Set(pictures.map(p=>p.id));
  const rows=unique(arr(v.rows,3500).map(r=>{
   const history=unique(arr(r.history,1000).map(h=>({id:id(h.id),date:date(h.date),status:option(h.status,statuses),comment:str(h.comment,4000),sourceStatus:str(h.sourceStatus,400),...(h.season===undefined?{}:{season:str(h.season,60)})})));
   const refs=unique(arr(r.parts,100).map(id)),images=unique(arr(r.images,50).map(id));if(refs.some(x=>!partIds.has(x))||images.some(x=>!photoIds.has(x)))fail();
   return {id:id(r.id),kind:option(r.kind,['task','reference']),phase:option(r.phase,phases),section:str(r.section,200),subsection:str(r.subsection,200),title:str(r.title,400),instruction:str(r.instruction,40000),status:option(r.status,statuses),remember:bool(r.remember),history,note:str(r.note,4000),parts:refs,images,source:source(r.source),cells:cells(r.cells),highlight:bool(r.highlight),...(r.partNote===undefined?{}:{partNote:str(r.partNote,4000)}),...(r.archived===undefined?{}:{archived:bool(r.archived)})};
  }));
  const out={version:1,season,rows,parts,pictures};
  if(new TextEncoder().encode(JSON.stringify(out)).length>8*1024*1024)fail();
  return out;
 }
 const hasData=p=>!!(p.rows.length||p.parts.length||p.pictures.length||p.season);
 function merge(local,incoming,mode='merge'){
  const a=clean(local);if(incoming==null)return a;const b=clean(incoming);if(mode==='replace')return b;
  const combine=(old,other,combineRows=false)=>{
   const map=new Map(old.map(r=>[r.id,r]));
   for(const r of other){
    const previous=map.get(r.id);if(!previous){map.set(r.id,r);continue;}
    if(combineRows){const preferred=mode==='update'?r:previous;const history=new Map(previous.history.map(h=>[h.id,h]));for(const h of r.history)if(!history.has(h.id)||mode==='update')history.set(h.id,h);map.set(r.id,{...preferred,history:[...history.values()]});}
    else if(mode==='update')map.set(r.id,r);
   }return [...map.values()];
  };
  return clean({version:1,season:(mode==='update'?b.season:a.season)||a.season||b.season,rows:combine(a.rows,b.rows,true),parts:combine(a.parts,b.parts),pictures:combine(a.pictures,b.pictures)});
 }
 function parseImport(raw){const v=JSON.parse(raw);if(!v||v.type!=='grace-maintenance-plan'||v.version!==1||!v.plan)fail();return clean(v.plan);}
 const stats=p=>({tasks:p.rows.filter(r=>r.kind==='task').length,references:p.rows.filter(r=>r.kind==='reference').length,parts:p.parts.length,pictures:p.pictures.length,history:p.rows.reduce((n,r)=>n+r.history.length,0)});
 function setTaskState(plan,taskId,status,comment,when=day()){
  const p=clean(plan),r=p.rows.find(x=>x.id===taskId&&x.kind==='task');if(!r)fail();option(status,statuses);date(when);str(comment,4000);if(!when)fail();
  r.status=status;r.note=comment;r.history.push({id:uuid(),date:when,status,comment,sourceStatus:'',season:p.season});return clean(p);
 }
 function newSeason(plan,season){const p=clean(plan);if(!season.trim()||season===p.season)fail();p.season=str(season.trim(),60);for(const r of p.rows)if(r.kind==='task'&&r.status!=='na'){r.status='open';}return clean(p);}
 const makeRow=(phase,section,subsection='')=>({id:uuid(),kind:'task',phase,section,subsection,title:'',instruction:'',status:'open',remember:false,history:[],note:'',parts:[],images:[],source:null,cells:[],highlight:false});
 const makePart=()=>({id:uuid(),name:'',number:'',application:'',note:'',price:'',statusText:'',purchased:false,needed:true,source:null,cells:[]});
 const ui={phase:'water',status:'all',section:null,search:'',view:'tasks',expanded:new Set(),limit:35,editor:null,preview:null,notice:''};
 const drafts=new Map();
 function render(host,plan,save){
  const en=root.GracePreferences?.get().language==='en',t=(da,eng)=>en?eng:da;
  const phaseNames={water:t('I vandet','Afloat'),land:t('På land','Ashore'),launch:t('Ved søsætning','At launch'),reference:t('Opslag','Reference')};
  const statusNames={open:t('Åben','Open'),done:t('Udført','Done'),na:t('Ikke relevant','Not applicable'),elsewhere:t('Se andet sted','See elsewhere')};
  const mk=(tag,txt,cls)=>{const n=host.ownerDocument.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;};
  const user=(tag,txt,cls)=>{const n=mk(tag,txt,cls);n.dataset.userText='';return n;};
  const button=(txt,fn,cls='button compact')=>{const b=mk('button',txt,cls);b.type='button';b.addEventListener('click',fn);return b;};
  const label=(title,input)=>{const n=mk('label',title,'field');n.append(input);return n;};
  const input=(value='',type='text',max=400)=>{const x=mk('input');x.type=type;x.value=value;x.maxLength=max;return x;};
  const area=(value='',max=4000)=>{const x=mk('textarea');x.rows=3;x.value=value;x.maxLength=max;return x;};
  const check=(caption,checked,fn)=>{const l=mk('label',undefined,'gc-check-label'),x=mk('input');x.type='checkbox';x.checked=checked;if(fn)x.addEventListener('change',()=>fn(x.checked));l.append(x,mk('span',caption));return {l,x};};
  const select=(options,value)=>{const s=mk('select');for(const [v,label] of options){const o=mk('option',label);o.value=v;s.append(o);}s.value=value;return s;};
  const rerender=()=>render(host,plan,save);
  const redraw=()=>{ui.limit=35;rerender();};
  let saving=false;
  async function commit(next,message){
   if(saving)return false;saving=true;
   try{next=clean(next);if(!await save(next))throw Error(t('Kunne ikke gemme. Prøv igen.','Unable to save. Try again.'));plan=next;ui.notice=message||t('Gemt lokalt.','Saved locally.');ui.editor=null;rerender();return true;}catch(e){(host.querySelector('.gc-notice')??notice).textContent=e.message;return false;}finally{saving=false;}
  }
  function change(fn,message){try{const next=clean(plan);fn(next);return commit(next,message);}catch(e){(host.querySelector('.gc-notice')??notice).textContent=e.message;return false;}}
  const statusText=r=>r.remember&&r.status==='open'?t('Husk · denne sæson','Remember · this season'):statusNames[r.status];
  const count=stats(plan);
  host.replaceChildren();
  const bar=mk('div',undefined,'gc-toolbar');const importDetails=mk('details',undefined,'gc-disclosure');
  importDetails.open=!!ui.preview||!hasData(plan);importDetails.append(mk('summary',t('Importér vedligeholdelsesplan (JSON)','Import maintenance plan (JSON)')));
  const file=mk('input');file.type='file';file.accept='.json,application/json';file.id='checklist-import-file';file.setAttribute('aria-label',t('Vælg privat vedligeholdelsesfil','Choose private maintenance file'));
  importDetails.append(mk('p',t('Vælg din private importfil. Din logbog og eksisterende servicebog ændres ikke. Ved en gentaget import bevares lokale ændringer og historik.','Choose your private import file. Your logbook and existing service records are unaffected. Reimport keeps local edits and history.'),'small'),file);
  file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f)return;if(f.size>12*1024*1024)fail();ui.preview=parseImport(await f.text());ui.notice='';rerender();}catch(e){notice.textContent=e.message;}});
  if(ui.preview){const s=stats(ui.preview);importDetails.append(mk('p',s.tasks+' '+t('opgaver','tasks')+' · '+s.references+' '+t('opslag','references')+' · '+s.parts+' '+t('reservedele','parts')+' · '+s.pictures+' '+t('billeder','images')+' · '+s.history+' '+t('historikposter','history entries')),button(t('Importér og gem','Import and save'),async()=>{const preview=ui.preview;ui.preview=null;ui.phase='water';ui.status='all';ui.section=null;if(!await commit(merge(plan,preview),t('Vedligeholdelsesplan importeret.','Maintenance plan imported.')))ui.preview=preview;},'button primary'),button(t('Annuller','Cancel'),()=>{ui.preview=null;rerender();}));}
  const notice=mk('p',ui.notice,'small gc-notice');notice.setAttribute('role','status');
  if(!hasData(plan)){host.append(importDetails,button(t('Opret første servicepunkt','Create first task'),()=>{ui.editor={kind:'row',value:makeRow('water','')};rerender();}),notice);if(ui.editor)host.append(ui.editor.form??(ui.editor.form=editRow(ui.editor.value)));return;}
  const active=plan.rows.filter(r=>r.kind==='task'&&!r.archived),done=active.filter(r=>r.status==='done').length;
  bar.append(mk('strong',t('Sæson','Season')+' '+(plan.season||'–')+' · '+done+'/'+active.length+' '+t('udført','done')));
  const viewButtons=mk('div',undefined,'gc-buttons');for(const [v,txt] of [['tasks',t('Tjekliste','Checklist')],['parts',t('Indkøbsliste','Shopping list')],['reference',t('Opslag / moment','Reference / torque')]]){const b=button(txt,()=>{ui.view=v;ui.section=null;ui.search='';redraw();},'button compact'+(ui.view===v?' primary':''));b.setAttribute('aria-pressed',String(ui.view===v));viewButtons.append(b);}
  host.append(bar,viewButtons);
  if(ui.editor){host.append(ui.editor.form??(ui.editor.form=ui.editor.kind==='row'?editRow(ui.editor.value):editPart(ui.editor.value)),notice);return;}
  const search=input(ui.search,'search');search.placeholder=t('Søg i plan, noter og reservedele','Search plan, notes and parts');search.setAttribute('aria-label',search.placeholder);
  const matches=r=>[r.title,r.section,r.subsection,r.instruction,r.note,r.name,r.number,r.application,r.partNote,...(r.cells??[]).map(c=>c.value),...(r.parts??[]).map(id=>plan.parts.find(p=>p.id===id)?.name)].join(' ').toLocaleLowerCase().includes(ui.search.toLocaleLowerCase());
  search.addEventListener('input',()=>{ui.search=search.value;ui.section=null;ui.limit=35;const a=search.selectionStart;rerender();const s=host.querySelector('input[type=search]');s?.focus();try{s?.setSelectionRange(a,a);}catch{}});
  if(ui.view==='parts'){
   const tool=mk('div',undefined,'gc-buttons');tool.append(search,button(t('Tilføj reservedel','Add part'),()=>{ui.editor={kind:'part',value:makePart()};rerender();}));host.append(tool);
   const rows=plan.parts.filter(matches).sort((a,b)=>Number(b.needed&&!b.purchased)-Number(a.needed&&!a.purchased));const list=mk('div',undefined,'gc-list');
   for(const p of rows.slice(0,ui.limit))list.append(partCard(p,true));host.append(list);more(rows.length);
  }else{
   if(ui.view==='tasks'){const phaseBar=mk('div',undefined,'gc-buttons');for(const [v,txt] of [['all',t('Alle faser','All phases')],...phases.slice(0,3).map(v=>[v,phaseNames[v]])]){const b=button(txt,()=>{ui.phase=v;ui.section=null;redraw();},'button compact'+(ui.phase===v?' primary':''));b.setAttribute('aria-pressed',String(ui.phase===v));phaseBar.append(b);}host.append(phaseBar);}
   const base=plan.rows.filter(r=>ui.view==='tasks'?r.kind==='task'&&(ui.phase==='all'||r.phase===ui.phase):r.kind==='reference');
   const found=base.filter(r=>matches(r)&&(ui.view==='tasks'&&ui.status==='archived'?r.archived:!r.archived));
   const sections=[...new Set(found.map(r=>r.section))];
   if(ui.section===null||(ui.section!==''&&!sections.includes(ui.section)))ui.section=ui.search?'':sections[0]??'';
   const section=select([['',t('Alle afsnit','All sections')],...sections.filter(Boolean).map(s=>[s,s])],ui.section);section.setAttribute('aria-label',t('Afsnit','Section'));section.addEventListener('change',()=>{ui.section=section.value;ui.limit=35;rerender();});
   const filter=select([['all',t('Alle opgaver','All tasks')],['open',t('Åbne','Open')],['husk',t('Husk','Remember')],['done',t('Udførte','Done')],['na',statusNames.na],['elsewhere',statusNames.elsewhere],['archived',t('Arkiverede','Archived')]],ui.status);filter.setAttribute('aria-label',t('Status','Status'));filter.addEventListener('change',()=>{ui.status=filter.value;redraw();});
   const controls=mk('div',undefined,'gc-filters');controls.append(search,section);if(ui.view==='tasks')controls.append(filter,button(t('Tilføj punkt','Add task'),()=>{ui.editor={kind:'row',value:makeRow(phases.slice(0,3).includes(ui.phase)?ui.phase:'water',ui.section??'')};rerender();}));host.append(controls);
   const rows=found.filter(r=>(!ui.section||r.section===ui.section)&&(ui.view!=='tasks'||['all','archived'].includes(ui.status)||ui.status==='husk'&&r.remember&&r.status==='open'||r.status===ui.status));
   host.append(mk('p',rows.length+' '+t('punkter','items'),'small'));
   const list=mk('div',undefined,'gc-list');let previous='';
   for(const r of rows.slice(0,ui.limit)){const heading=[r.section,r.subsection].filter(Boolean).join(' · ');if(heading!==previous){list.append(user('h3',heading));previous=heading;}list.append(rowCard(r));}host.append(list);more(rows.length);
  }
  const settings=mk('details',undefined,'gc-disclosure');settings.open=!!ui.preview;settings.append(mk('summary',t('Sæson og import','Season and import')));
  const season=input(plan.season);settings.append(label(t('Ny sæson (bevarer historik)','New season (keeps history)'),season),button(t('Start ny sæson','Start new season'),()=>{if(season.value.trim()&&season.value.trim()!==plan.season&&confirm(t('Åbn sæsonens opgaver igen? Historik bevares.','Reopen seasonal tasks? History is kept.')))commit(newSeason(plan,season.value));}),importDetails);
  host.append(settings);host.prepend(notice);
  function more(n){if(n>ui.limit)host.append(button(t('Vis flere','Show more')+' ('+(n-ui.limit)+')',()=>{ui.limit+=35;rerender();}));}
  function sourceDetails(r){
   const d=mk('details',undefined,'gc-disclosure');d.append(mk('summary',t('Originale Excel-oplysninger','Original Excel details')+(r.source?' · '+r.source.sheet+' '+r.source.row:'')));
   for(const c of r.cells){const p=user('p',c.cell+' · '+c.value,'gc-wrap');if(c.comment)p.append(user('span',' · '+c.comment));if(c.formula)p.append(user('span',' · '+c.formula));if(safeLink(c.link)){const a=mk('a',t('Åbn kilde','Open source'));a.href=c.link;a.target='_blank';a.rel='noopener noreferrer';p.append(' · ',a);}if(c.originalLink)p.append(user('span',' · '+c.originalLink));d.append(p);}return d;
  }
  function rowCard(r){
   const card=mk('article',undefined,'gc-task'+(r.remember&&r.status==='open'?' gc-remember':''));card.dataset.checklistId=r.id;
   const head=mk('div',undefined,'gc-task-head');
   if(r.kind==='task'&&!r.archived){const c=mk('input');c.type='checkbox';c.checked=r.status==='done';c.setAttribute('aria-label',t('Afkryds','Check')+' '+r.title);c.addEventListener('change',async()=>{const comment=drafts.get(r.id)??r.note;drafts.delete(r.id);if(!await commit(setTaskState(plan,r.id,c.checked?'done':'open',comment))){drafts.set(r.id,comment);c.checked=!c.checked;}});head.append(c);}
   const copy=mk('div',undefined,'gc-task-copy');copy.append(user('strong',r.title));const last=[...r.history].filter(h=>h.status==='done'&&h.date).sort((a,b)=>b.date.localeCompare(a.date))[0];
   if(r.kind==='task')copy.append(mk('div',statusText(r)+(last?' · '+t('Senest udført','Last done')+' '+last.date.split('-').reverse().join('.'):'')+(r.parts.length?' · '+r.parts.length+' '+t('dele','parts'):'')+(r.images.length?' · '+r.images.length+' '+t('billeder','images'):''),'small'));
   head.append(copy,button('⋯',()=>{ui.editor={kind:'row',value:r};rerender();},'button compact gc-menu'));head.lastChild.setAttribute('aria-label',t('Redigér','Edit')+' '+r.title);card.append(head);
   const detail=mk('details',undefined,'gc-disclosure');detail.open=ui.expanded.has(r.id);detail.append(mk('summary',t('Vejledning, kommentar og historik','Instructions, note and history')));
   detail.addEventListener('toggle',()=>{if(detail.open)ui.expanded.add(r.id);else ui.expanded.delete(r.id);});
   if(r.instruction)detail.append(user('p',r.instruction,'gc-wrap'));
   if(r.kind==='task'){const note=area(drafts.get(r.id)??r.note);note.rows=2;note.addEventListener('input',()=>{if(note.value===r.note)drafts.delete(r.id);else drafts.set(r.id,note.value);});detail.append(label(t('Kommentar','Comment'),note),button(t('Gem kommentar','Save comment'),async()=>{if(await change(p=>{const v=p.rows.find(x=>x.id===r.id);v.note=note.value;v.history.push({id:uuid(),date:day(),status:v.status,comment:note.value,season:p.season,sourceStatus:t('Kommentar','Comment')});}))drafts.delete(r.id);}),button(t('Annuller kommentar','Cancel comment'),()=>{drafts.delete(r.id);note.value=r.note;}));}
   if(r.partNote)detail.append(user('p',r.partNote,'small gc-wrap'));
   for(const id of r.parts){const part=plan.parts.find(p=>p.id===id);if(part)detail.append(partCard(part,false));}
   for(const id of r.images){const p=plan.pictures.find(x=>x.id===id);if(!p)continue;const img=mk('img');img.alt=p.name;img.loading='lazy';const load=()=>{if(detail.open&&!img.src)img.src=p.data;};detail.addEventListener('toggle',load);load();detail.append(img);}
   if(r.history.length){const history=mk('details',undefined,'gc-disclosure');history.append(mk('summary',t('Historik','History')+' · '+r.history.length));for(const h of [...r.history].reverse())history.append(user('p',[h.date||t('Uden dato','Undated'),h.season,statusNames[h.status],h.sourceStatus,h.comment].filter(Boolean).join(' · '),'gc-wrap'));detail.append(history);}
   if(r.cells.length)detail.append(sourceDetails(r));card.append(detail);return card;
  }
  function partCard(p,edit){
   const card=mk('div',undefined,'gc-part');card.append(user('strong',p.name+(p.number?' · '+p.number:'')));for(const v of [p.application,p.note,p.statusText,p.price])if(v)card.append(user('p',v,'small gc-wrap'));
   const checks=mk('div',undefined,'gc-buttons');checks.append(check(t('På indkøbslisten','On shopping list'),p.needed,needed=>change(n=>{n.parts.find(x=>x.id===p.id).needed=needed;})).l,check(t('Købt','Purchased'),p.purchased,purchased=>change(n=>{n.parts.find(x=>x.id===p.id).purchased=purchased;})).l);if(edit)checks.append(button(t('Redigér','Edit'),()=>{ui.editor={kind:'part',value:p};rerender();}));card.append(checks);if(edit&&p.cells.length)card.append(sourceDetails(p));return card;
  }
  function editRow(r){
   const form=mk('form',undefined,'gc-editor');form.append(mk('h3',t('Redigér servicepunkt','Edit service item')));
   const title=input(r.title),section=input(r.section),subsection=input(r.subsection),phase=select(phases.map(v=>[v,phaseNames[v]]),r.phase),instruction=area(r.instruction,40000),note=area(drafts.get(r.id)??r.note),status=select(statuses.map(v=>[v,statusNames[v]]),r.status),remember=check(t('Husk denne sæson','Remember this season'),r.remember);title.required=section.required=true;
   form.append(label(t('Tjekpunkt','Task'),title),label(t('Fase','Phase'),phase),label(t('Afsnit','Section'),section),label(t('Underkategori','Subcategory'),subsection),label(t('Vejledning','Instructions'),instruction),label(t('Kommentar','Comment'),note),label(t('Status','Status'),status),remember.l);
   const partList=mk('details',undefined,'gc-disclosure');partList.append(mk('summary',t('Knyt reservedele','Link parts')));const links=plan.parts.map(p=>{const c=check(p.name+(p.number?' · '+p.number:''),r.parts.includes(p.id));partList.append(c.l);return [p.id,c.x];});form.append(partList);
   const pictures=[],removed=new Set();for(const id of r.images){const p=plan.pictures.find(x=>x.id===id);if(p){const c=check(t('Fjern fra punkt','Remove from task')+' · '+p.name,false,v=>v?removed.add(id):removed.delete(id));form.append(c.l);}}
   const picture=mk('input');picture.type='file';picture.accept='image/*';const picStatus=mk('p','','small');form.append(label(t('Tilføj billede','Add image'),picture),picStatus);
   picture.addEventListener('change',async()=>{const f=picture.files[0];if(!f)return;let url;submit.disabled=true;try{if(f.size>20*1024*1024)fail();url=URL.createObjectURL(f);const image=new Image();image.src=url;await image.decode();let size=1200;for(let i=0;i<6;i++){const c=mk('canvas'),s=Math.min(1,size/Math.max(image.width,image.height));c.width=Math.max(1,Math.round(image.width*s));c.height=Math.max(1,Math.round(image.height*s));c.getContext('2d').drawImage(image,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.76);if(data.length<=350000){pictures.push({id:uuid(),name:f.name.slice(0,250),source:null,data});picStatus.textContent=pictures.length+' '+t('billeder klar til at gemme','images ready to save');return;}size*=.7;}fail();}catch{picStatus.textContent=t('Billedet kunne ikke læses.','Unable to read image.');}finally{if(url)URL.revokeObjectURL(url);picture.value='';submit.disabled=false;}});
   const buttons=mk('div',undefined,'gc-buttons'),submit=mk('button',t('Gem punkt','Save task'),'button primary');submit.type='submit';buttons.append(submit,button(t('Annuller','Cancel'),()=>{ui.editor=null;rerender();}));if(plan.rows.some(x=>x.id===r.id)){buttons.append(button(r.archived?t('Gendan punkt','Restore task'):t('Arkivér punkt','Archive task'),()=>{if(confirm(t('Ændr arkivstatus? Historikken bevares.','Change archive status? History is kept.')))change(p=>{p.rows.find(x=>x.id===r.id).archived=!r.archived;});}));for(const [offset,txt] of [[-1,t('Flyt op','Move up')],[1,t('Flyt ned','Move down')]])buttons.append(button(txt,()=>change(p=>{const i=p.rows.findIndex(x=>x.id===r.id),j=i+offset;if(j>=0&&j<p.rows.length)[p.rows[i],p.rows[j]]=[p.rows[j],p.rows[i]];})));}
   form.append(buttons);form.addEventListener('submit',async e=>{e.preventDefault();if(!title.value.trim()||!section.value.trim())return;const next={...r,title:title.value.trim(),section:section.value.trim(),subsection:subsection.value,phase:phase.value,instruction:instruction.value,note:note.value,status:status.value,remember:remember.x.checked,parts:links.filter(([id,c])=>c.checked).map(([id])=>id),images:[...r.images.filter(x=>!removed.has(x)),...pictures.map(p=>p.id)]};
    if(next.status!==r.status||next.note!==r.note)next.history=[...r.history,{id:uuid(),date:day(),status:next.status,comment:next.note,sourceStatus:'',season:plan.season}];
    ui.phase=next.phase;ui.section=next.section;ui.status='all';ui.search='';if(await change(p=>{const i=p.rows.findIndex(x=>x.id===r.id);if(i<0){p.rows.push(next);if(!p.season)p.season=day().slice(0,4);}else p.rows[i]=next;p.pictures.push(...pictures);}))drafts.delete(r.id);
   });return form;
  }
  function editPart(p){const f=mk('form',undefined,'gc-editor'),name=input(p.name),number=input(p.number),application=area(p.application),note=area(p.note),price=input(p.price),needed=check(t('På indkøbslisten','On shopping list'),p.needed),purchased=check(t('Købt','Purchased'),p.purchased);name.required=true;
   f.append(label(t('Reservedel','Part'),name),label(t('Varenummer','Part number'),number),label(t('Anvendelse','Application'),application),label(t('Bemærkning','Note'),note),label(t('Pris','Price'),price),needed.l,purchased.l);const b=mk('button',t('Gem reservedel','Save part'),'button primary');b.type='submit';f.append(b,button(t('Annuller','Cancel'),()=>{ui.editor=null;rerender();}));f.addEventListener('submit',e=>{e.preventDefault();if(!name.value.trim())return;change(n=>{const value={...p,name:name.value.trim(),number:number.value,application:application.value,note:note.value,price:price.value,needed:needed.x.checked,purchased:purchased.x.checked};const i=n.parts.findIndex(x=>x.id===p.id);if(i<0)n.parts.push(value);else n.parts[i]=value;});});return f;
  }
 }
 root.GraceChecklist={empty,clean,merge,parseImport,stats,hasData,setTaskState,newSeason,render,hasDraft:()=>!!ui.editor||drafts.size>0};
})(globalThis);
