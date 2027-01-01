"use strict";
((root)=>{
 const row=(id,group,place,da,en,tasks)=>({id,group,place,da,en,tasks:tasks.map(([da,en],i)=>({id:String(i+1),da,en}))});
 const intervals={S:[50,null],A:[200,12],B:[400,12],C:[400,24],D:[600,48],E:[2000,48],F:[null,84]};
 // Volvo Penta D1-20F Service Protocol, p. 1. Location is a practical
 // classification, not an instruction to perform unsafe work afloat.
 const catalog=[
 row('first-drive','S','land','Første service · sejldrev','First service · saildrive',[['Skift transmissionsolie','Change transmission oil'],['Skift transmissionsfilter, hvis monteret. Ellers notér ikke monteret','Change transmission filter if fitted. Otherwise note not fitted']]),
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
 const sourceId=v=>typeof v==='string'&&v.length>0&&v.length<=120&&/^[-a-zA-Z0-9_]+$/.test(v);
 function cleanChecklistRefs(refs){
  if(!Array.isArray(refs)||refs.length>100)throw Error('Ugyldige henvisninger til vedligeholdelsesplanen. / Invalid checklist references.');
  const seen=new Set();return refs.map(r=>{
   if(!r||!sourceId(r.rowId)||!sourceId(r.historyId)||!dateValid(r.date)||typeof r.title!=='string'||!r.title.trim()||r.title.length>400||typeof r.note!=='string'||r.note.length>4000||(r.meter!==undefined&&!meterValid(r.meter)))throw Error('Ugyldig henvisning til tjekpunkt. / Invalid checklist reference.');
   const key=r.rowId+':'+r.historyId;if(seen.has(key))throw Error('Dublet i tjekpunkthenvisninger. / Duplicate checklist reference.');seen.add(key);
   return {rowId:r.rowId,historyId:r.historyId,date:r.date,title:r.title,note:r.note,...(r.meter===undefined?{}:{meter:r.meter})};
  });
 }
 function cleanRecord(v,task){
  if(!v||typeof v!=='object')throw Error('Ugyldig servicepost / Invalid service record');
  const done=[...new Set(Array.isArray(v.done)?v.done:[])];
  if(done.some(k=>!task.tasks.some(t=>t.id===k)))throw Error('Ugyldig serviceaktivitet / Invalid task');
  const note=typeof v.note==='string'?v.note:'',when=v.when??'',meter=v.meter??null,link=v.link??'',photo=v.photo??'';
  if(note.length>4000||(when&&!dateValid(when))||(meter!==null&&!meterValid(meter))||(link&&!safeLink(link))||(photo&&(typeof photo!=='string'||photo.length>350000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo))))throw Error('Ugyldige servicedata / Invalid service data');
  return {done,note,when,meter,link,photo,...(v.checklistRefs===undefined?{}:{checklistRefs:cleanChecklistRefs(v.checklistRefs)})};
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
 // Warnings are shown before either manufacturer interval is reached. The
 // thresholds are presentation thresholds, not a change to the service interval.
 const advanceWarning={hours:10,days:30};
 function deadlineState(task,record,meter,today){
  const d=due(task,record);if(d?.firstDone)return 'done';if(!d)return 'unknown';
  const hours=d.meter!==null&&meterValid(meter)&&(!record||meter>=record.meter)?d.meter-meter:null;
  const days=d.date&&dateValid(today)?(Date.parse(d.date)-Date.parse(today))/86400000:null;
  if(hours!==null&&hours<=0||days!==null&&days<=0)return 'due';
  if(hours!==null&&hours<=advanceWarning.hours||days!==null&&days<=advanceWarning.days)return 'soon';
  if(d.meter!==null&&hours===null||d.date&&days===null)return 'unknown';
  return 'next';
 }
 const relatedRefresh=new WeakMap(); function render(host,book,meter,save,{getRelated=()=>[],getEvidence=()=>null,openRelated=null}={}){
  const daen=(da,en)=>root.GracePreferences?.get().language==='en'?en:da, mk=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;};
  const itemFor=task=>book.items[task.id]??{draft:null,history:[]};
  const date=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'});
  const fmt=v=>v.toLocaleString(daen('da-DK','en-GB'),{maximumFractionDigits:1});
  host.replaceChildren();
  const total=catalog.reduce((n,t)=>n+t.tasks.length,0);
  const count=catalog.reduce((n,t)=>{const i=itemFor(t);return n+(i.draft?i.draft.done.length:i.history.length?t.tasks.length:0);},0);
  const progress=mk('progress');progress.max=total;progress.value=count;progress.setAttribute('aria-label',daen('Registrerede aktiviteter','Recorded activities'));
  host.append(mk('p',daen('Registreret i den viste plan: ','Recorded in this plan: ')+count+'/'+total+' · '+Math.round(count/total*100)+' %'),progress,mk('p',daen('Tælleren viser registrerede seneste aktiviteter, ikke om alle intervaller stadig er gyldige. Næste frist vises ved hvert servicepunkt.','Progress shows latest recorded activities, not whether all intervals are still current. Each service item shows its next deadline.'),'small'));
  if(openRelated){
   const linkedSummary=mk('p',undefined,'small');host.append(linkedSummary);const refreshLinked=()=>{const linked=new Map();for(const task of catalog)for(const row of getRelated(task.id))for(const h of root.GraceChecklist.completedHistory(row))linked.set(h.rowId+':'+h.historyId,h);linkedSummary.hidden=!linked.size;linkedSummary.textContent=linked.size+' '+daen('daterede udførelser fra vedligeholdelsesplanen er knyttet til servicepunkter. De ændrer ikke frister, før en fuld service registreres.','dated completions from the maintenance plan relate to service items. They do not reset deadlines until a full service is recorded.');};
   if(relatedRefresh.has(host))host.removeEventListener('grace:service-related-update',relatedRefresh.get(host));relatedRefresh.set(host,refreshLinked);host.addEventListener('grace:service-related-update',refreshLinked);refreshLinked();
  }
  for(const place of ['land','water']){
   const section=mk('section',undefined,'maintenance-section');section.append(mk('h3',place==='land'?daen('På land','Ashore'):daen('Kan udføres i vandet under sikre forhold','Can be done afloat under safe conditions')));
   for(const task of catalog.filter(t=>t.place===place)){
    const state=itemFor(task),last=[...state.history].sort((a,b)=>a.when.localeCompare(b.when)||a.meter-b.meter).at(-1),d=state.draft??{done:[],note:'',when:'',meter:null,link:'',photo:''};
    const card=mk('details',undefined,'info-box maintenance-card'),stateName=deadlineState(task,last,meter,date);card.dataset.serviceItem=task.id;card.dataset.deadlineState=stateName;const [h,m]=intervals[task.group];
    const interval=[h===null?null:h+' '+daen('t','h'),m===null?null:m+' '+daen('mdr.','months')].filter(Boolean).join(' / ');
    const statusLabels={due:daen('Frist nået','Due'),soon:daen('Snart forfalden','Due soon'),unknown:daen('Mangler oplysninger','Missing information'),next:daen('Kommende','Upcoming'),done:daen('Engangsservice registreret','One-time service recorded')};
    const documented=mk('div',undefined,'gc-service-links');const firstUndocumented=task.group==='S'&&!last&&stateName==='due';
    const related=openRelated?getRelated(task.id):[];
    const getRecorded=()=> (openRelated?getRelated(task.id):[]).flatMap(r=>root.GraceChecklist.completedHistory(r)).sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));
    const serviceStatus=firstUndocumented?daen('Dokumentation for første service mangler','First service documentation missing'):statusLabels[stateName];
    const heading=mk('summary');card.append(heading);const updateHeading=recorded=>{heading.textContent=daen(task.da,task.en)+' · '+task.group+' · '+interval+' · '+serviceStatus+(recorded.length?' · '+recorded.length+' '+daen('udførte registreringer','completed records'):'')+(state.draft?' · '+d.done.length+'/'+task.tasks.length:'');};
    const deadline=due(task,last),parts=[];
    if(last)parts.push(daen('Seneste service: ','Last service: ')+last.when+' · '+fmt(last.meter)+' '+daen('t','h'));
    if(deadline?.firstDone)parts.push(daen('Engangsservice registreret.','One-time service recorded.'));
    else if(firstUndocumented)parts.push(daen('Engangsservice ved 50 t · grænsen er nået, men udførelse er ikke dokumenteret.','One-time service at 50 h · threshold reached, but completion is not documented.'));
    else if(deadline){if(deadline.meter!==null)parts.push(daen('Næste ved ','Next at ')+fmt(deadline.meter)+' '+daen('t','h')+(meter!==null&&meter>=deadline.meter?' · '+daen('Forfalden','Due'):''));if(deadline.date)parts.push(daen('Senest ','By ')+deadline.date+(date>=deadline.date?' · '+daen('Forfalden','Due'):''));}
    else parts.push(daen('Sidste service ukendt. Registrér en dokumenteret service før fristen kan beregnes.','Last service unknown. Record a documented service before the deadline can be calculated.'));
    card.append(mk('p',parts.join(' · '),'small'),documented);
    if(openRelated){
     const b=mk('button',daen('Vis relaterede tjekpunkter','Show related checklist items')+' · '+related.length,'button compact service-related');b.type='button';b.dataset.serviceRelated=task.id;b.hidden=!related.length;b.addEventListener('click',()=>openRelated(task.id));const empty=mk('p',daen('Ingen tjekpunkter knyttet til dette servicepunkt.','No checklist items linked to this service item.'),'small');empty.dataset.serviceRelatedEmpty=task.id;empty.hidden=!!related.length;card.append(b,empty);
    }
    const form=mk('form',undefined,'maintenance-work');form.addEventListener('submit',e=>e.preventDefault());
    const read=()=>({...d,done:checks.filter(c=>c.checked).map(c=>c.value),note:note.value,when:when.value,meter:meterInput.value===''?null:Number(meterInput.value),link:link.value.trim(),photo,...(refs.length||d.checklistRefs!==undefined?{checklistRefs:refs}:{})});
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
    let refs=[...(d.checklistRefs??[])];
    const evidenceBox=mk('div',undefined,'service-evidence');
    const showRef=(ref,editable=false)=>{
     const item=mk('div',undefined,'service-evidence-row'),copy=mk('div');
     const title=mk('strong',ref.title);title.dataset.userText='';copy.append(title,mk('p',ref.date+(ref.meter===undefined?'':' · '+fmt(ref.meter)+' '+daen('t','h')),'small'));
     if(ref.note&&(!editable||ref.note!==note.value)){const n=mk('p',ref.note,'small');n.dataset.userText='';copy.append(n);}item.append(copy);
     if(openRelated){const b=mk('button',daen('Vis tjekpunkt','Show checklist item'),'button compact');b.type='button';b.addEventListener('click',()=>openRelated(task.id,ref.rowId));item.append(b);}
     if(editable){const b=mk('button',daen('Fjern henvisning','Remove reference'),'button compact');b.type='button';b.addEventListener('click',()=>{refs=refs.filter(r=>r.rowId!==ref.rowId||r.historyId!==ref.historyId);renderEvidence();});item.append(b);}
     return item;
    };
    function renderEvidence(){evidenceBox.replaceChildren();evidenceBox.hidden=!refs.length;if(refs.length){evidenceBox.append(mk('strong',daen('Anvendte registreringer fra vedligeholdelsesplanen','Referenced checklist records')),mk('p',daen('Henvisninger er dokumentation. Kontrollér selv alle serviceaktiviteter, dato og faktisk motortæller.','References document work. Confirm every service subtask, date and actual engine-meter reading yourself.'),'small'));for(const ref of refs)evidenceBox.append(showRef(ref,true));}}
    renderEvidence();form.append(evidenceBox);
    const imported=mk('details',undefined,'info-box service-imported-history');imported.dataset.serviceImportedHistory=task.id;card.append(imported);
    function refreshDocumented(){const evidence=getEvidence(task.id);documented.replaceChildren();if(!evidence||task.group==='S'){documented.hidden=true;return;}documented.hidden=false;
     const c=evidence.candidate;documented.append(mk('strong',daen('Knyttede serviceaktiviteter','Linked service subtasks')+' · '+evidence.mapped.length+'/'+evidence.total));
     if(evidence.mapped.length!==evidence.total)documented.append(mk('p',daen('De øvrige tjekpunkter er emnerelationer. Knyt de konkrete obligatoriske aktiviteter i tjekpunktets redigering.','Other checklist items are topical links. Link the specific mandatory subtasks in the checklist editor.'),'small'));
     else if(!c)documented.append(mk('p',daen('Der mangler entydige udførelser med fælles servicedato.','Unambiguous completions with a shared service date are missing.'),'small'));
     else if(last&&last.when>=c.date)documented.append(mk('p',daen('Service er allerede registreret for denne eller en senere dato.','Service already recorded on this or a later date.'),'small'));
     else {documented.append(mk('p',c.date+' · '+(c.conflicting?daen('Motortællerne er modstridende.','Conflicting engine-hour readings.'):c.meter===null?daen('Motortæller mangler i dokumentationen.','Engine hours missing in the evidence.'):fmt(c.meter)+' '+daen('t','h')),'small'));
      const use=mk('button',daen('Overfør dokumenteret arbejde til service','Use documented work for service'),'button compact');use.type='button';use.addEventListener('click',()=>{if(refs.length&&refs.some(r=>r.date!==c.date)&&!confirm(daen('Erstat eksisterende henvisninger i den åbne formular?','Replace current references in the open form?')))return;refs=cleanChecklistRefs(c.refs);for(const check of checks)check.checked=true;when.value=c.date;meterInput.value=c.meter===null?'':String(c.meter);renderEvidence();refresh();status.textContent=daen('Kontrollér dato og faktisk motortæller, og gem service.','Verify date and actual engine hours, then save service.');});documented.append(use);
     }
    }
    const refreshImported=()=>{refreshDocumented();const recorded=getRecorded();updateHeading(recorded);imported.replaceChildren();imported.hidden=!recorded.length;
     imported.append(mk('summary',daen('Udført arbejde fra vedligeholdelsesplanen','Completed work from maintenance plan')+' · '+recorded.length),
       mk('p',daen('Daterede enkeltaktiviteter. De er dokumentation, ikke automatisk gennemførte serviceeftersyn.','Dated individual tasks. They are evidence, not automatically completed service inspections.'),'small'));
     for(const ref of recorded){
      const item=showRef(ref),use=mk('button',daen('Brug som dokumentation','Use as evidence'),'button compact');use.type='button';
      use.addEventListener('click',()=>card.dispatchEvent(new CustomEvent('grace:service-evidence',{detail:ref})));item.append(use);imported.append(item);
     }
     if(!recorded.length)imported.open=false;
    };card.addEventListener('grace:service-related-update',refreshImported);refreshImported();
    card.addEventListener('grace:service-evidence',event=>{
     try{const [ref]=cleanChecklistRefs([event.detail]);if(refs.some(r=>r.rowId===ref.rowId&&r.historyId===ref.historyId)){status.textContent=daen('Registreringen er allerede tilknyttet.','This record is already linked.');return;}
      refs=cleanChecklistRefs([...refs,ref]);if(!when.value)when.value=ref.date;if(meterInput.value===''&&ref.meter!==undefined)meterInput.value=String(ref.meter);if(!note.value&&ref.note)note.value=ref.note;renderEvidence();refresh();
      status.textContent=daen('Registreringen er tilknyttet. Kontrollér oplysningerne, afkryds de udførte serviceaktiviteter, og gem.','Record linked. Confirm the details, check completed service subtasks and save.');evidenceBox.scrollIntoView({block:'nearest'});
     }catch(e){status.textContent=e.message;}
    });
    file.addEventListener('change',async()=>{const f=file.files[0];if(!f)return;let url;try{if(f.size>20*1024*1024)throw Error();url=URL.createObjectURL(f);const image=new Image();image.src=url;await image.decode();let size=1000;for(let i=0;i<5;i++){const c=document.createElement('canvas'),s=Math.min(1,size/Math.max(image.width,image.height));c.width=Math.max(1,Math.round(image.width*s));c.height=Math.max(1,Math.round(image.height*s));c.getContext('2d').drawImage(image,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.72);if(data.length<=350000){photo=data;preview.src=photo;preview.hidden=false;remove.hidden=false;status.textContent=daen('Billede klar. Gem arbejdet.','Image ready. Save the work.');return;}size*=.7;}throw Error();}catch{status.textContent=daen('Billedet kunne ikke klargøres.','Unable to prepare image.');}finally{if(url)URL.revokeObjectURL(url);file.value='';}});
    form.append(mk('p',daen('Gem delvist arbejde når som helst. Afslut service når alle underaktiviteter er afkrydset, og dato og motortæller er angivet.','Save partial work at any time. Complete the service when every subtask is checked and the date and engine meter are supplied.'),'small'));const buttons=mk('div',undefined,'button-row');const draft=mk('button',daen('Gem igangværende arbejde','Save work in progress'),'button'),complete=mk('button',daen('Registrér afsluttet service','Record completed service'),'button primary');draft.type=complete.type='button';
    function refresh(){complete.disabled=!checks.every(c=>c.checked)||!dateValid(when.value)||meterInput.value===''||!meterValid(Number(meterInput.value))||when.value>date||!!(last&&(when.value<last.when||Number(meterInput.value)<last.meter));}
    form.addEventListener('input',refresh);refresh();
    async function commit(finish){
     try{const r=cleanRecord(read(),task);if(finish&&(complete.disabled||r.done.length!==task.tasks.length))return;
      const next=clean(book),entry=next.items[task.id]??{draft:null,history:[]};
      if(finish){entry.history.push({...r,id:root.crypto?.randomUUID?.()??Date.now()+'-'+Math.random()});entry.draft=null;}else entry.draft=r;
      next.items[task.id]=entry;const validated=clean(next);
      if(await save(validated)){render(host,validated,meter,save,{getRelated,getEvidence,openRelated});host.querySelector('[data-service-item="'+task.id+'"]')?.setAttribute('open','');}
      else status.textContent=daen('Kunne ikke gemme. Bevar arbejdet i formularen.','Could not save. Keep the work in this form.');
     }catch(e){status.textContent=e.message;}
    }
    draft.addEventListener('click',()=>commit(false));complete.addEventListener('click',()=>commit(true));buttons.append(draft,complete);form.append(buttons,status);card.append(form);
    if(state.history.length){const history=mk('details',undefined,'maintenance-history');history.append(mk('summary',daen('Servicehistorik','Service history')+' · '+state.history.length));
      for(const r of [...state.history].sort((a,b)=>b.when.localeCompare(a.when)||b.meter-a.meter)){const item=mk('div',undefined,'maintenance-history-item');item.append(mk('strong',r.when+' · '+fmt(r.meter)+' '+daen('t','h')));if(r.note){const n=mk('p',r.note);n.setAttribute('data-user-text','');item.append(n);}if(safeLink(r.link)){const a=mk('a',daen('Vejledning / video','Instruction / video'));a.href=r.link;a.target='_blank';a.rel='noopener noreferrer';item.append(a);}if(r.photo){const i=mk('img');i.src=r.photo;i.alt=daen('Servicebillede','Service image');i.loading='lazy';item.append(i);}if(r.checklistRefs?.length){item.append(mk('p',daen('Henvisninger til vedligeholdelsesplanen','Checklist references'),'small'));for(const ref of r.checklistRefs)item.append(showRef(ref));}history.append(item);}card.append(history);}
    section.append(card);
   }host.append(section);
  }
 }
 root.GraceMaintenance={catalog,intervals,empty,clean,merge,due,deadlineState,advanceWarning,cleanChecklistRefs,render};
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
 const validMeter=v=>{if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>100000)fail();return v;};
 const date=v=>{str(v,10);if(v&&(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v))fail();return v;};
 const day=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'});
 const uuid=()=>root.crypto?.randomUUID?.()??('new-'+Date.now()+'-'+Math.random().toString(36).slice(2));
 const safeLink=v=>typeof v==='string'&&v.length<=4000&&/^https?:\/\//i.test(v);
 const unique=(list)=>{if(new Set(list.map(r=>typeof r==='string'?r:r.id)).size!==list.length)fail();return list;};
 const partGroups=[
  ['engine','Motor og brændstof','Engine and fuel'],['cooling','Motorkøling','Engine cooling'],
  ['drive','Sejldrev, propel og anoder','Saildrive, propeller and anodes'],['rig','Rig, sejl og spil','Rig, sails and winches'],
  ['steering','Styring og ankerspil','Steering and windlass'],['plumbing','Vand, toilet og VVS','Water, toilet and plumbing'],
  ['hardware','Slanger og spændebånd','Hoses and clamps'],['electrical','El og batterier','Electrical and batteries'],
  ['hull','Skrog, maling og overflader','Hull, paint and surfaces'],['tools','Værktøj, værnemidler og vinterdækning','Tools, protection and winter covers'],
  ['safety','Sikkerhed og dæksudstyr','Safety and deck equipment'],['other','Øvrigt','Other']
 ];
 const groupIds=partGroups.map(g=>g[0]);
 function partGroup(p){
  if(groupIds.includes(p.category))return p.category;
  const n=p.name.toLocaleLowerCase(),a=p.application.toLocaleLowerCase();
  if(/spændebånd|hose clamp|slangestuds|hose connector/.test(n))return 'hardware';
  if(/hempel|primer|bundmaling|gelcoat|polish|polér|poler|voks|\bwox\b|shampoo|oxalsyre|vådslib|smergel|malertape|vaskebørste|skurebørste/.test(n))return 'hull';
  if(/toilet|jabsco|drikkevand|ferskvand|frostguard|vandpumpe|holding|seacock/.test(n))return 'plumbing';
  if(/batteri|battery|\bsikring\b|\bfuse\b|el-kabel|kabelsko/.test(n))return 'electrical';
  if(/impeller|glykol|kølevæske|coolant|vcs-2|frostvæske|søvandspumpe|heat exchanger/.test(n))return /toilet|ferskvand/.test(a)?'plumbing':'cooling';
  if(/motorolie|engine oil|15w-40|oliefilter|brændstof|fuel filter|diesel|d1-20|luftfilter|drivrem|servicekit/.test(n))return 'engine';
  if(/saildrive|sejldrev|propel|propeller|anode|loctite|gevindsikring/.test(n))return 'drive';
  if(/selden|seldén|lewmar|harken|furlex|spilfedt|rigging|pilotline|messenger|fald|tell tales|sjækkel|mormorline|vantskrue|låsering|symaskineolie/.test(n))return 'rig';
  if(/ankerspil|windlass|jefa|\bror\b|styring|lithiumfedt|marine-fedt/.test(n))return 'steering';
  if(/værnemiddel|beskyttelsesdragt|åndedrætsværn|overdækningsstativ|presenning|støvsuger|værktøj/.test(n))return 'tools';
  if(/kuliltealarm|ankerku[gk]le|rednings|ventilationsgit|kajak|safety/.test(n))return 'safety';
  if(/saildrive|sejldrev|propel|anode/.test(a))return 'drive';
  if(/luftindtag|brændstof|motorservice|diesel|d1-20/.test(a))return 'engine';
  if(/toilet|ferskvand|holding/.test(a))return 'plumbing';
  if(/rig|furlex|lewmar|harken|seldén|selden/.test(a))return 'rig';
  if(/ankerspil|jefa|ror feedback/.test(a))return 'steering';
  if(/skrog|vandlinje|børste/.test(a))return 'hull';
  return 'other';
 }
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
  const parts=unique(arr(v.parts,1000).map(p=>({id:id(p.id),name:str(p.name,400),number:str(p.number,400),application:str(p.application,4000),note:str(p.note,4000),price:str(p.price,400),statusText:str(p.statusText,400),purchased:bool(p.purchased),needed:bool(p.needed),source:source(p.source),cells:cells(p.cells),...(p.category===undefined?{}:{category:option(p.category,groupIds)})})));
  const partIds=new Set(parts.map(p=>p.id)),photoIds=new Set(pictures.map(p=>p.id));
  const rows=unique(arr(v.rows,3500).map(r=>{
   const history=unique(arr(r.history,1000).map(h=>({id:id(h.id),date:date(h.date),status:option(h.status,statuses),comment:str(h.comment,4000),sourceStatus:str(h.sourceStatus,400),...(h.season===undefined?{}:{season:str(h.season,60)}),...(h.meter===undefined?{}:{meter:validMeter(h.meter)})})));
   const refs=unique(arr(r.parts,100).map(id)),images=unique(arr(r.images,50).map(id));if(refs.some(x=>!partIds.has(x))||images.some(x=>!photoIds.has(x)))fail();
   return {id:id(r.id),kind:option(r.kind,['task','reference']),phase:option(r.phase,phases),section:str(r.section,200),subsection:str(r.subsection,200),title:str(r.title,400),instruction:str(r.instruction,40000),status:option(r.status,statuses),remember:bool(r.remember),history,note:str(r.note,4000),parts:refs,images,source:source(r.source),cells:cells(r.cells),highlight:bool(r.highlight),...(r.partNote===undefined?{}:{partNote:str(r.partNote,4000)}),...(r.archived===undefined?{}:{archived:bool(r.archived)}),...(r.critical===undefined?{}:{critical:bool(r.critical)}),...(r.serviceLinks===undefined?{}:{serviceLinks:unique(arr(r.serviceLinks,serviceIds().length).map(v=>option(v,serviceIds())))}),
    ...(r.serviceTaskLinks===undefined?{}:{serviceTaskLinks:unique(arr(r.serviceTaskLinks,60).map(v=>option(v,serviceTaskIds())))}),
    ...(r.referenceTargets===undefined?{}:{referenceTargets:unique(arr(r.referenceTargets,100).map(id))}),
    ...(r.momentLinks===undefined?{}:{momentLinks:unique(arr(r.momentLinks,100).map(id))}),
    ...(r.momentSpec===undefined?{}:{momentSpec:cleanMoment(r.momentSpec)})};
  }));
  const byId=new Map(rows.map(r=>[r.id,r]));
  for(const r of rows){
   if(r.referenceTargets?.some(v=>v===r.id||!byId.has(v)||byId.get(v).kind!=='task'||byId.get(v).status==='elsewhere'))fail();
   if(r.momentLinks?.some(v=>v===r.id||!momentData(byId.get(v))))fail();
   if(r.momentSpec&&r.kind!=='reference')fail();
  }
  const out={version:1,season,rows,parts,pictures};
  if(new TextEncoder().encode(JSON.stringify(out)).length>8*1024*1024)fail();
  return out;
 }
 // These are topical suggestions, not a claim that the manufacturer's exact
 // service procedure was performed. An explicit row override (including [])
 // takes precedence. The first 50-hour service is never inferred.
 const serviceIds=()=>root.GraceMaintenance.catalog.map(t=>t.id);
 const serviceTaskIds=()=>root.GraceMaintenance.catalog.flatMap(t=>t.tasks.map(st=>t.id+':'+st.id));
 const cleanMoment=m=>({category:str(m.category,200),application:str(m.application,400),component:str(m.component,400),value:str(m.value,1000),condition:str(m.condition,4000),source:str(m.source,2000),confirmed:bool(m.confirmed)});
 function momentData(r){
  if(!r)return null;if(r.momentSpec)return r.momentSpec;
  if(r.kind!=='reference'||r.source?.sheet?.trim().toLowerCase()!=='moment'||r.source.row<2)return null;
  const col=k=>r.cells.find(c=>c.cell===k+r.source.row)?.value??'';
  if(!col('C')||!col('D'))return null;
  return {category:col('A'),application:col('B'),component:col('C'),value:col('D'),condition:col('E'),source:'Excel · '+r.source.sheet+' '+r.source.row,confirmed:false};
 }
 const hasNumericTorque=value=>/\b\d+(?:[.,]\d+)?\s*(?:N\s*[·.⋅-]?\s*m|newtonmeter)\b/i.test(value??'');
 const isMomentRow=r=>!!r?.momentSpec||hasNumericTorque(momentData(r)?.value);
 // Find only explicit numeric Nm expressions in existing task instructions.
 // Keep the source row intact and require the user to review the register entry.
 function legacyTorqueCandidates(plan){
  const result=[];
  for(const r of plan.rows.filter(activeTask)){
   if(r.momentLinks?.some(id=>isMomentRow(plan.rows.find(x=>x.id===id))))continue;
   const text=readableText(r.instruction)||readableText(r.title),values=[...new Set([...text.matchAll(/\b\d+(?:[.,]\d+)?(?:\s*(?:–|—|-|\+|±)\s*\d+(?:[.,]\d+)?)?\s*N\s*[·.⋅-]?\s*m\b/gi)].map(m=>m[0].trim()))];if(values.length!==1)continue;
   const hash=[...r.id].reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261).toString(16),entryId='moment-from-'+r.id.slice(0,90)+'-'+hash;
   if(plan.rows.some(p=>p.id===entryId))continue;
   const source=r.source?'Excel · '+r.source.sheet+' '+r.source.row:'Tjekpunkt / Checklist item · '+r.id;
   result.push({row:r,entryId,spec:{category:r.section.slice(0,200),application:r.subsection.slice(0,400),component:(readableText(r.title)||r.title).slice(0,400),value:values[0],condition:text.slice(0,4000),source,confirmed:false}});
  }
  return result;
 }
 function addLegacyTorque(plan,rowId){
  const p=clean(plan),candidate=legacyTorqueCandidates(p).find(c=>c.row.id===rowId);if(!candidate)return p;
  const {row,entryId,spec}=candidate;const title=spec.component||spec.value;
  p.rows.push({...makeRow('reference',row.section,row.subsection),id:entryId,kind:'reference',title,instruction:'',source:row.source,momentSpec:spec});
  row.momentLinks=[...new Set([...(row.momentLinks??[]),entryId])];return clean(p);
 }
 const isReferenceTask=r=>r.kind==='task'&&r.status==='elsewhere';
 const activeTask=r=>r.kind==='task'&&!r.archived&&!isReferenceTask(r);
 function referenceTargets(plan,r){
  if(!isReferenceTask(r))return [];
  if(r.referenceTargets!==undefined)return r.referenceTargets.map(v=>plan.rows.find(x=>x.id===v)).filter(x=>x&&!x.archived&&activeTask(x));
  // The legacy Excel reference names the fuel-prefilter drain operation. Only
  // link when the matching, unambiguous operation subsection exists.
  if(/^(?:kontroller|kontrollér)\s*\/\s*dræn\s+forfilterets vandudskiller$/i.test(readableText(r.title))){
   const groups=new Map();for(const x of plan.rows.filter(x=>activeTask(x)&&/dræn\s+forfilter\s*\/\s*vandudskiller/i.test(x.subsection))){const key=[x.phase,x.section,x.subsection].join('|');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(x);}if(groups.size===1)return [...groups.values()][0];
  }
  return [];
 }
 function matchingMoments(plan,r){
  const moments=plan.rows.filter(x=>!x.archived&&(isMomentRow(x)||r.momentLinks?.includes(x.id)&&momentData(x)));
  if(r.momentLinks!==undefined)return {linked:moments.filter(x=>r.momentLinks.includes(x.id)),suggested:[]};
  // Suggestions are not specifications: require exact component text rather than
  // broad categories, and display only a reference until the user confirms.
  const text=[r.title,r.instruction].join(' ').toLowerCase();return {linked:[],suggested:moments.filter(x=>{const c=momentData(x).component.trim().toLowerCase();return c.length>=10&&text.includes(c);})};
 }
 function evidenceRows(plan,serviceId){
  const rows=plan.rows.filter(activeTask),explicit=rows.flatMap(r=>(r.serviceTaskLinks??[]).filter(v=>v.startsWith(serviceId+':')).map(v=>({row:r,taskId:v.split(':')[1]})));
  if(explicit.length||serviceId!=='oil')return explicit;
  // Only an exact, complete and unique set of the oil/filter replacement steps
  // can be inferred from the imported checklist; preparation and product info do not count.
  const oil=rows.filter(r=>r.serviceTaskLinks===undefined&&/motorolie.{0,15}filter/i.test(r.section));
  const patterns=[['1',/sug den gamle motorolie ud/i],['1',/^fyld ny motorolie på/i],['2',/^afmonter det gamle oliefilter/i],['2',/^skru det nye oliefilter på/i]];
  const hits=patterns.map(([taskId,re])=>({taskId,rows:oil.filter(r=>re.test(readableText(r.title)+' '+readableText(r.instruction)))}));
  return hits.every(h=>h.rows.length===1)?hits.map(h=>({row:h.rows[0],taskId:h.taskId})):[];
 }
 function serviceEvidence(plan,serviceId){
  const task=root.GraceMaintenance.catalog.find(t=>t.id===serviceId);if(!task)return null;
  const mappings=evidenceRows(plan,serviceId),mapped=task.tasks.filter(t=>mappings.some(m=>m.taskId===t.id)).map(t=>t.id);
  // All mapped constituent steps must share a date. Never combine separate services.
  const rows=[...new Map(mappings.map(m=>[m.row.id,m.row])).values()];
  const byRow=rows.map(r=>{const groups=new Map();for(const h of r.history){if(!h.date||!date(h.date)||/^(kommentar|comment)$/i.test(h.sourceStatus))continue;const key=JSON.stringify([h.date,h.season??'']),previous=groups.get(key);const ambiguous=h.status==='done'&&previous?.status==='done'&&(previous.ambiguous||previous.meter!==h.meter);groups.set(key,{...h,ambiguous});}return new Map([...groups].filter(([,h])=>h.status==='done').map(([key,h])=>[key,{rowId:r.id,historyId:h.id,date:h.date,title:readableText(r.title)||r.title,note:h.comment,ambiguous:h.ambiguous,...(h.meter===undefined?{}:{meter:h.meter})}]));});
  const groups=[...new Set(byRow.flatMap(h=>[...h.keys()]))].sort().reverse(),candidates=[];
  for(const key of groups){const refs=byRow.map(h=>h.get(key));if(!refs.every(Boolean))continue;
   const meters=[...new Set(refs.map(r=>r.meter).filter(v=>v!==undefined))];const conflicting=meters.length>1||refs.some(r=>r.ambiguous);candidates.push({date:refs[0].date,refs:refs.map(({ambiguous,...ref})=>ref),meter:!conflicting&&meters.length===1&&refs.every(r=>r.meter!==undefined)?meters[0]:null,conflicting});}
  if(candidates.length>1&&candidates[0].date===candidates[1].date)candidates[0]={...candidates[0],meter:null,conflicting:true};
  const complete=mapped.length===task.tasks.length;
  return {mapped,total:task.tasks.length,candidate:complete?candidates[0]??null:null,referenceCount:rows.length};
 }
 function reconcileServiceBook(plan,book,today=day()){
  const next=root.GraceMaintenance.clean(book);
  for(const task of root.GraceMaintenance.catalog){
   if(task.group==='S')continue;const evidence=serviceEvidence(plan,task.id),c=evidence?.candidate;if(!c||c.meter===null||c.conflicting||c.date>today)continue;
   const entry=next.items[task.id]??{draft:null,history:[]};if(entry.draft)continue;
   const last=[...entry.history].sort((a,b)=>a.when.localeCompare(b.when)||a.meter-b.meter).at(-1);
   if(last&&(last.when>=c.date||last.meter>c.meter))continue;
   entry.history.push({id:'checklist-'+task.id+'-'+c.date,done:task.tasks.map(t=>t.id),when:c.date,meter:c.meter,note:'',link:'',photo:'',checklistRefs:c.refs});next.items[task.id]=entry;
  }
  return root.GraceMaintenance.clean(next);
 }
 function relatedServiceIds(r){
  if(r.kind!=='task'||isReferenceTask(r))return [];
  if(r.serviceLinks!==undefined)return [...new Set([...r.serviceLinks,...(r.serviceTaskLinks??[]).map(v=>v.split(':')[0])])];
  if(r.serviceTaskLinks?.length)return [...new Set(r.serviceTaskLinks.map(v=>v.split(':')[0]))];
  const section=(r.section??'').toLocaleLowerCase(),text=[r.title,r.subsection].join(' ').toLocaleLowerCase(),ids=new Set(),add=(...values)=>values.forEach(v=>ids.add(v));
  if(/motorolie|engine oil|oliefilter/.test(section))add('oil');
  if(/brændstoftilførsel|brændstoffilter|dieselforfilter|fuel supply|fuel filter/.test(section))add('fuel','fuel-b');
  if(/motore[nr]s? lukkede kølesystem|motorens kølesystem|engine cooling|kølevæske/.test(section))add('cooling','coolant');
  if(/drivrem|drive belt/.test(section))add('belt','valves');
  if(/luftindtag|luftfilter|air filter|impeller/.test(section))add('air-impeller');
  if(/impeller/.test(section))add('cooling');
  if(/udstødning|exhaust/.test(section))add('exhaust','exhaust-d');
  if(/vakuumventil|anti.siphon|tomgang|vacuum valve/.test(section))add('vacuum');
  if(/søvandsfilter|søvandsindtag|seawater intake|seawater filter/.test(section))add('cooling','intake');
  if(/søvandskredsen|seawater circuit/.test(section))add('cooling');
  if(/transmissionolie|saildrive oil|sejldrevsolie|propel.*anode|saildrive.*foldepropel/.test(section))add('drive');
  if(/foldepropel|folding propeller|gori.prop(el|eller)|sejldrev.*tætning|saildrive.*membran/.test(section))add('seal-check');
  if(/^(?:udskift|skift|replace)\b.{0,35}(?:gummimembran|saildrive.membran|diaphragm)/.test((r.title??'').trim().toLocaleLowerCase()))add('seal-replace');
  if(/ventilspillerum|valve clearance/.test(text))add('valves');
  if(/(?:kontroll|just).{0,30}tomgang|idle speed/.test(text))add('vacuum');
  return serviceIds().filter(v=>ids.has(v));
 }
 function linkedRows(plan,serviceId){return plan.rows.filter(r=>r.kind==='task'&&!r.archived&&relatedServiceIds(r).includes(serviceId));}
 function completedHistory(r){
  if(!activeTask(r))return [];
  return [...r.history].filter(h=>h.status==='done'&&h.date&&date(h.date)&&!/^(kommentar|comment)$/i.test(h.sourceStatus)).map(h=>({rowId:r.id,historyId:h.id,date:h.date,title:readableText(r.title)||r.title,note:h.comment,...(h.meter===undefined?{}:{meter:h.meter})}));
 }
 function latestCompletion(r){
  if(!activeTask(r)||r.status!=='done')return null;
  const h=[...r.history].reverse().filter(h=>h.status==='done'&&h.date&&!/^(kommentar|comment)$/i.test(h.sourceStatus)).sort((a,b)=>b.date.localeCompare(a.date))[0];
  return h?{rowId:r.id,historyId:h.id,date:h.date,title:readableText(r.title)||r.title,note:h.comment,...(h.meter===undefined?{}:{meter:h.meter})}:null;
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
 const stats=p=>({tasks:p.rows.filter(r=>r.kind==='task'&&!isReferenceTask(r)).length,references:p.rows.filter(r=>r.kind==='reference'||isReferenceTask(r)).length,parts:p.parts.length,pictures:p.pictures.length,history:p.rows.filter(r=>!isReferenceTask(r)).reduce((n,r)=>n+r.history.length,0)});
 function setTaskState(plan,taskId,status,comment,when=day(),meter=undefined){
  const p=clean(plan),r=p.rows.find(x=>x.id===taskId&&activeTask(x));if(!r)fail();option(status,statuses);date(when);str(comment,4000);if(!when)fail();
  r.status=status;r.note=comment;r.history.push({id:uuid(),date:when,status,comment,sourceStatus:'',season:p.season,...(meter===undefined?{}:{meter:validMeter(meter)})});return clean(p);
 }
 function newSeason(plan,season){const p=clean(plan);if(!season.trim()||season===p.season)fail();p.season=str(season.trim(),60);for(const r of p.rows)if(activeTask(r)&&r.status!=='na'){r.status='open';}return clean(p);}
 const makeRow=(phase,section,subsection='')=>({id:uuid(),kind:'task',phase,section,subsection,title:'',instruction:'',status:'open',remember:false,history:[],note:'',parts:[],images:[],source:null,cells:[],highlight:false});
 const makePart=()=>({id:uuid(),name:'',number:'',application:'',note:'',price:'',statusText:'',purchased:false,needed:true,source:null,cells:[]});
 const nonempty=v=>typeof v==='string'&&v.trim().length>0;
 const rowLinks=r=>{
  const cells=r.cells??[],candidates=cells.flatMap(c=>[c.link,c.originalLink]);
  for(const s of [r.title,r.instruction,r.note,r.partNote,...cells.map(c=>c.value)])if(typeof s==='string')candidates.push(...(s.match(/https?:\/\/[^\s<>"']+/gi)??[]).map(v=>v.replace(/[),.;]+$/,'')));
  const urls=new Set();for(const v of candidates)if(safeLink(v)){try{const u=new URL(v);if(u.protocol==='https:'||u.protocol==='http:')urls.add(u.href);}catch{}}
  return [...urls];
 };
 const contentMatches=(r,selected)=>{
  if(!selected.size)return true;
  const cells=r.cells??[],checks={
   images:()=>r.images.length>0,parts:()=>r.parts.length>0||nonempty(r.partNote),
   links:()=>rowLinks(r).length>0,
   comments:()=>nonempty(r.note)||cells.some(c=>nonempty(c.comment)),
   instructions:()=>nonempty(r.instruction),history:()=>r.history.length>0
  };
  return [...selected].every(k=>checks[k]?.()===true);
 };
 const readableText=v=>String(v??'').replace(/^\s*[☐☑□]\s*/u,'').replace(/\s*[-–—]{3,}>\s*$/u,'').trim();
 const rowGroupKey=r=>'row:'+r.kind+':'+r.phase+':'+r.section;
 const ui={serviceFilter:'',rowTarget:null,phase:'all',status:'all',section:'',search:'',content:new Set(),view:'tasks',expanded:new Set(),groupOpen:new Set(),groupClosed:new Set(),groupLimits:new Map(),partCategory:'',partStatus:'all',partTarget:null,partReturn:null,partUseReturn:null,referenceReturn:null,editor:null,preview:null,notice:''};
 // UI navigation snapshots contain no persistent data and never change task history.
 const captureView=()=>({...Object.fromEntries(['serviceFilter','rowTarget','phase','status','section','search','content','view','expanded','groupOpen','groupClosed','groupLimits','partCategory','partStatus','partTarget','partReturn','partUseReturn','referenceReturn'].map(k=>[k,ui[k] instanceof Set?new Set(ui[k]):ui[k] instanceof Map?new Map(ui[k]):ui[k]])),scrollY:typeof window!=='undefined'?window.scrollY:null});
 const restoreView=state=>{if(state&&!ui.editor){const {scrollY,...values}=state;Object.assign(ui,values);}};
 const restoreScroll=(state,target)=>{if(typeof window==='undefined')return;if(Number.isFinite(state?.scrollY))window.scrollTo({top:state.scrollY,behavior:'auto'});else target?.scrollIntoView({block:'nearest'});};
 const drafts=new Map(),meterDrafts=new Map();
 function render(host,plan,save,{meter=null,exportPlan=null,openService=null}={}){
  const en=root.GracePreferences?.get().language==='en',t=(da,eng)=>en?eng:da;
  const phaseNames={water:t('I vandet','Afloat'),land:t('På land','Ashore'),launch:t('Ved søsætning','At launch'),reference:t('Opslag','Reference')};
  const statusNames={open:t('Åben','Open'),done:t('Udført','Done'),na:t('Ikke relevant','Not applicable'),elsewhere:t('Se andet sted','See elsewhere')};
  const mk=(tag,txt,cls)=>{const n=host.ownerDocument.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;};
  const user=(tag,txt,cls)=>{const n=mk(tag,txt,cls);n.dataset.userText='';return n;};
  const button=(txt,fn,cls='button compact')=>{const b=mk('button',txt,cls);b.type='button';b.addEventListener('click',fn);return b;};
  const label=(title,input)=>{const n=mk('label',title,'field');n.append(input);return n;};
  const input=(value='',type='text',max=400)=>{const x=mk('input');x.type=type;x.value=value;x.maxLength=max;return x;};
  const area=(value='',max=4000)=>{const x=mk('textarea');x.rows=3;x.value=value;x.maxLength=max;return x;};
  const check=(caption,checked,fn)=>{const l=mk('label',undefined,'gc-check-label'),x=mk('input');x.type='checkbox';x.checked=checked;if(fn)x.addEventListener('change',async()=>{const before=!x.checked;if(await fn(x.checked)===false&&x.isConnected)x.checked=before;});l.append(x,mk('span',caption));return {l,x};};
  const select=(options,value)=>{const s=mk('select');for(const [v,label] of options){const o=mk('option',label);o.value=v;s.append(o);}s.value=value;return s;};
  const rerender=()=>render(host,plan,save,{meter,exportPlan,openService});
  const redraw=()=>{ui.groupLimits.clear();ui.groupClosed.clear();rerender();};
  let saving=false;
  async function commit(next,message){
   if(saving)return false;saving=true;
   try{next=clean(next);if(!await save(next))throw Error(t('Kunne ikke gemme. Prøv igen.','Unable to save. Try again.'));plan=next;ui.notice=message||t('Gemt lokalt.','Saved locally.');ui.editor=null;rerender();return true;}catch(e){reportNotice(e.message);return false;}finally{saving=false;}
  }
  function change(fn,message){try{const next=clean(plan);fn(next);return commit(next,message);}catch(e){reportNotice(e.message);return false;}}
  const statusText=r=>r.remember&&r.status==='open'?t('Husk · denne sæson','Remember · this season'):statusNames[r.status];
  const count=stats(plan),partById=new Map(plan.parts.map(p=>[p.id,p])),pictureById=new Map(plan.pictures.map(p=>[p.id,p]));
  host.replaceChildren();
  const bar=mk('div',undefined,'gc-toolbar');const importDetails=mk('details',undefined,'gc-disclosure');
  importDetails.open=!!ui.preview||!hasData(plan);importDetails.append(mk('summary',t('Importér vedligeholdelsesplan (JSON)','Import maintenance plan (JSON)')));
  const file=mk('input');file.type='file';file.accept='.json,application/json';file.id='checklist-import-file';file.setAttribute('aria-label',t('Vælg privat vedligeholdelsesfil','Choose private maintenance file'));
  importDetails.append(mk('p',t('Vælg din private importfil. Logbogen ændres ikke. Entydigt dokumenteret service kan ajourføre servicebogen. Ved gentagen import bevares lokale ændringer og historik.','Choose your private import file. Voyages are unaffected. Clearly documented service may update the service book. Reimport keeps local edits and history.'),'small'),file);
  file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f)return;if(f.size>12*1024*1024)fail();ui.preview=parseImport(await f.text());ui.notice='';rerender();}catch(e){reportNotice(e.message);}});
  if(ui.preview){const s=stats(ui.preview);importDetails.append(mk('p',s.tasks+' '+t('opgaver','tasks')+' · '+s.references+' '+t('opslag','references')+' · '+s.parts+' '+t('reservedele','parts')+' · '+s.pictures+' '+t('billeder','images')+' · '+s.history+' '+t('historikposter','history entries')),button(t('Importér og gem','Import and save'),async()=>{const preview=ui.preview;ui.preview=null;ui.phase='all';ui.status='all';ui.section='';ui.search='';ui.content.clear();ui.serviceFilter='';ui.rowTarget=null;ui.view='tasks';ui.groupLimits.clear();ui.groupOpen.clear();ui.groupClosed.clear();ui.partTarget=null;ui.partReturn=null;ui.partCategory='';ui.partStatus='all';if(!await commit(merge(plan,preview),t('Vedligeholdelsesplan importeret.','Maintenance plan imported.')))ui.preview=preview;},'button primary'),button(t('Annuller','Cancel'),()=>{ui.preview=null;rerender();}));}
  const notice=mk('p',ui.notice,'small gc-notice');
  const resultsLive=document.getElementById('maintenance-results-live'),noticeLive=document.getElementById('maintenance-notice-live');
  root.GraceUX?.setStatusText(noticeLive,ui.notice);
  function reportNotice(message){ui.notice=message;(host.querySelector('.gc-notice')??notice).textContent=message;root.GraceUX?.setStatusText(noticeLive,message);}
  if(!hasData(plan)){root.GraceUX?.setStatusText(resultsLive,'Ingen vedligeholdelsesplan er indlæst.','No maintenance plan has been loaded.');host.append(mk('p',t('Ingen vedligeholdelsesplan er indlæst. Importér din private JSON-fil for at få alle tjekpunkter, billeder og reservedele, eller opret dit første punkt.','No maintenance plan has been loaded. Import your private JSON file to load all checklist items, images and spare parts, or create your first item.'),'small'),importDetails,button(t('Opret første servicepunkt','Create first task'),()=>{ui.editor={kind:'row',value:makeRow('water','')};rerender();}),notice);if(ui.editor)host.append(ui.editor.form??(ui.editor.form=editRow(ui.editor.value)));return;}
  const active=plan.rows.filter(activeTask),serviceLabel=id=>{const task=root.GraceMaintenance.catalog.find(v=>v.id===id);return task?t(task.da,task.en):id;},done=active.filter(r=>r.status==='done').length;
  bar.append(mk('strong',t('Sæson','Season')+' '+(plan.season||'–')+' · '+done+'/'+active.length+' '+t('udført','done')),mk('span',count.pictures+' '+t('billeder i planen','images in plan'),'small'));
  const viewButtons=mk('div',undefined,'gc-buttons');for(const [v,txt,total] of [['tasks',t('Tjekliste','Checklist'),active.length],['parts',t('Reservedelsliste','Spare parts'),count.parts],['reference',t('Opslag','References'),plan.rows.filter(r=>r.kind==='reference'&&!isMomentRow(r)&&!r.archived).length],['moment',t('Tilspændingsmoment','Torque'),plan.rows.filter(r=>isMomentRow(r)&&!r.archived).length]]){const b=button(txt+' · '+total,()=>{if(ui.view===v)return;if(ui.editor||drafts.size||meterDrafts.size){reportNotice(t('Gem eller annullér det igangværende arbejde først.','Save or cancel the current edit first.'));return;}ui.view=v;ui.section='';ui.search='';ui.serviceFilter='';ui.rowTarget=null;ui.partTarget=null;ui.partReturn=null;ui.partUseReturn=null;ui.referenceReturn=null;redraw();},'button compact'+(ui.view===v?' primary':''));b.dataset.gcView=v;b.setAttribute('aria-pressed',String(ui.view===v));viewButtons.append(b);}
  host.append(bar,viewButtons);
  const viewNames={tasks:t('Tjekliste','Checklist'),parts:t('Reservedelsliste','Spare parts'),reference:t('Opslag','References'),moment:t('Tilspændingsmoment','Torque')},contextLabel=[viewNames[ui.view]];
  if(ui.view==='tasks'&&ui.phase!=='all')contextLabel.push(phaseNames[ui.phase]);
  if(ui.section)contextLabel.push(ui.section);if(ui.serviceFilter)contextLabel.push(serviceLabel(ui.serviceFilter));
  const targetName=ui.rowTarget?plan.rows.find(r=>r.id===ui.rowTarget)?.title:ui.partTarget?partById.get(ui.partTarget)?.name:'';
  if(targetName)contextLabel.push(readableText(targetName));
  const viewContext=mk('h3',undefined,'gc-view-context');viewContext.append(user('span',contextLabel.join(' › ')));host.append(viewContext);
  if(ui.partUseReturn&&ui.view!=='parts'){
   const context=mk('div',undefined,'gc-related-context');
   context.append(button(t('← Tilbage til reservedel','← Back to spare part'),()=>{const back=ui.partUseReturn;if(ui.editor||drafts.size||meterDrafts.size){reportNotice(t('Gem eller annullér først ændringerne.','Save or cancel changes first.'));return;}restoreView(back.state);rerender();const target=[...host.querySelectorAll('[data-checklist-part-id]')].find(x=>x.dataset.checklistPartId===back.partId);target?.focus({preventScroll:true});restoreScroll(back.state,target);}));
   host.append(context);
  }
  if(ui.referenceReturn){const context=mk('div',undefined,'gc-related-context');context.append(button(ui.referenceReturn.rowId?t('← Tilbage til oprindeligt punkt','← Back to original item'):t('← Tilbage til momentregistret','← Back to torque register'),()=>{const back=ui.referenceReturn;if(ui.editor||drafts.size||meterDrafts.size){reportNotice(t('Gem eller annullér først ændringerne.','Save or cancel changes first.'));return;}restoreView(back.state);rerender();restoreScroll(back.state,host.querySelector('[data-checklist-id="'+back.rowId+'"]'));}));host.append(context);}
  function jumpRow(target,origin){const back=captureView();if(!selectView(isMomentRow(target)?'moment':target.kind==='task'?'tasks':'reference',{rowId:target.id}))return;ui.referenceReturn={state:back,rowId:origin?.id??null};ui.groupOpen.add(rowGroupKey(target));ui.groupClosed.delete(rowGroupKey(target));ui.expanded.add(target.id);rerender();host.querySelector('[data-checklist-id="'+target.id+'"]')?.scrollIntoView({block:'center'});}
  if(ui.editor){root.GraceUX?.setStatusText(resultsLive,'');host.append(ui.editor.form??(ui.editor.form=ui.editor.kind==='row'?editRow(ui.editor.value):editPart(ui.editor.value)),notice);return;}
  const search=input(ui.search,'search');search.placeholder=t('Søg i plan, noter og reservedele','Search plan, notes and parts');search.setAttribute('aria-label',search.placeholder);
  const matches=r=>GraceLog.matchesSearch([r.title,r.section,r.subsection,r.instruction,r.note,r.name,r.number,r.application,r.partNote,r.statusText,...Object.values(r.momentSpec??{}),...(r.cells??[]).flatMap(c=>[c.value,c.comment,c.link]),...(r.parts??[]).flatMap(id=>{const p=partById.get(id);return p?[p.name,p.number,p.application,p.note]:[];})].join(' '),ui.search);
  search.addEventListener('input',()=>{ui.search=search.value;ui.partTarget=null;ui.groupLimits.clear();ui.groupClosed.clear();const a=search.selectionStart;rerender();const s=host.querySelector('input[type=search]');s?.focus();try{s?.setSelectionRange(a,a);}catch{}});
  if(ui.view==='parts'){
   const groupSelect=select([['',t('Alle grupper','All groups')],...partGroups.map(([id,da,eng])=>[id,t(da,eng)])],ui.partCategory);
   groupSelect.setAttribute('aria-label',t('Reservedelsgruppe','Spare parts group'));groupSelect.addEventListener('change',()=>{ui.partCategory=groupSelect.value;ui.partTarget=null;redraw();});
   const purchase=select([['all',t('Alle reservedele','All parts')],['need',t('Skal købes','To buy')],['bought',t('Købt','Purchased')],['not-needed',t('Ikke på indkøbslisten','Not on shopping list')]],ui.partStatus);
   purchase.setAttribute('aria-label',t('Indkøbsstatus','Shopping status'));purchase.addEventListener('change',()=>{ui.partStatus=purchase.value;ui.partTarget=null;redraw();});
   const tool=mk('div',undefined,'gc-filters');tool.append(search,groupSelect,purchase,button(t('Tilføj reservedel','Add part'),()=>{ui.editor={kind:'part',value:{...makePart(),...(ui.partCategory?{category:ui.partCategory}:{})}};rerender();}));host.append(tool);
   const navigation=mk('div',undefined,'gc-buttons');
   if(ui.partReturn)navigation.append(button(t('Tilbage til servicepunkt','Back to service item'),returnToPoint));
   if(ui.partTarget)navigation.append(button(t('Vis alle reservedele','Show all parts'),()=>{ui.partTarget=null;ui.partCategory='';ui.partStatus='all';ui.search='';redraw();}));
   else if(ui.partCategory||ui.partStatus!=='all'||ui.search)navigation.append(button(t('Nulstil filtre','Reset filters'),()=>{ui.partCategory='';ui.partStatus='all';ui.search='';redraw();}));
   if(navigation.children.length)host.append(navigation);
   const rows=plan.parts.filter(p=>matches(p)&&(!ui.partTarget||ui.partTarget===p.id)&&(!ui.partCategory||ui.partCategory===partGroup(p))&&(ui.partStatus==='all'||ui.partStatus==='need'&&p.needed&&!p.purchased||ui.partStatus==='bought'&&p.purchased||ui.partStatus==='not-needed'&&!p.needed)).sort((a,b)=>Number(b.needed&&!b.purchased)-Number(a.needed&&!a.purchased));
   const groups=partGroups.map(([id,da,eng])=>({key:'part:'+id,title:t(da,eng),rows:rows.filter(p=>partGroup(p)===id)})).filter(g=>g.rows.length);
   renderGroups(groups,rows.length,count.parts,t('reservedele','parts'),p=>partCard(p,true),false);
  }else{
   if(ui.view==='tasks'){const phaseBar=mk('div',undefined,'gc-buttons');for(const [v,txt] of [['all',t('Alle faser','All phases')],...phases.slice(0,3).map(v=>[v,phaseNames[v]])]){const phaseTasks=active.filter(r=>v==='all'||r.phase===v),phaseDone=phaseTasks.filter(r=>r.status==='done').length;const b=button(txt+' · '+phaseDone+'/'+phaseTasks.length,()=>{ui.phase=v;ui.section='';redraw();},'button compact'+(ui.phase===v?' primary':''));b.dataset.gcPhase=v;b.setAttribute('aria-pressed',String(ui.phase===v));phaseBar.append(b);}host.append(phaseBar);}
   const base=plan.rows.filter(r=>ui.view==='tasks'?r.kind==='task'&&(ui.phase==='all'||r.phase===ui.phase):ui.view==='moment'?isMomentRow(r):r.kind==='reference'&&!isMomentRow(r));
   const found=base.filter(r=>ui.view==='tasks'&&ui.status==='archived'?r.archived:!r.archived);
   const sections=[...new Set(found.map(r=>r.section))];
   if(ui.section&&!sections.includes(ui.section))ui.section='';
   const section=select([['',t('Alle afsnit','All sections')],...sections.filter(Boolean).map(s=>[s,s])],ui.section);section.setAttribute('aria-label',t('Afsnit','Section'));section.addEventListener('change',()=>{ui.section=section.value;ui.groupLimits.clear();ui.groupClosed.clear();rerender();});
   const filter=select([['all',t('Alle opgaver','All tasks')],['open',t('Åbne','Open')],['husk',t('Husk','Remember')],['critical',t('Kritiske · åbne','Critical · open')],['done',t('Udførte','Done')],['na',statusNames.na],['elsewhere',statusNames.elsewhere],['archived',t('Arkiverede','Archived')]],ui.status);filter.setAttribute('aria-label',t('Status','Status'));filter.addEventListener('change',()=>{ui.status=filter.value;redraw();});
   const controls=mk('div',undefined,'gc-filters');controls.append(search,section);
   if(ui.view==='moment')controls.append(button(t('Tilføj moment','Add torque'),()=>{ui.editor={kind:'row',value:{...makeRow('reference',t('Tilspændingsmoment','Torque')),kind:'reference',momentSpec:{category:'',application:'',component:'',value:'',condition:'',source:'',confirmed:false}}};rerender();}));if(ui.view==='tasks')controls.append(filter,button(t('Tilføj punkt','Add task'),()=>{ui.editor={kind:'row',value:makeRow(phases.slice(0,3).includes(ui.phase)?ui.phase:'water',ui.section??'')};rerender();}));host.append(controls);
   if(ui.view==='moment'){
    const candidates=legacyTorqueCandidates(plan);if(candidates.length){
     const pending=mk('details',undefined,'gc-disclosure');pending.append(mk('summary',t('Momentangivelser fundet i planen · gennemgå','Torque values found in the plan · review')+' · '+candidates.length),mk('p',t('Oprindelig vejledning bevares. Opret en særskilt, ikke-bekræftet momentpost med kilde og kobling til arbejdet. Kontrollér værdien i producentens dokumentation.','Original instructions are retained. Create a separate, unconfirmed torque entry with source and link to the task. Check the value in the manufacturer documentation.'),'small'));
     for(const c of candidates){const row=mk('div',undefined,'gc-service-link-row');row.append(user('strong',c.spec.value+' · '+c.spec.component),button(t('Vis tjekpunkt','Show checklist item'),()=>jumpRow(c.row)),button(t('Gem som uverificeret moment','Save as unverified torque'),()=>change(next=>{const added=addLegacyTorque(next,c.row.id);next.rows=added.rows;})));pending.append(row);}
     host.append(pending);
    }
   }
   if(ui.view==='tasks'){
    const service=select([['',t('Alle servicekoblinger','All service links')],...root.GraceMaintenance.catalog.map(v=>[v.id,t(v.da,v.en)])],ui.serviceFilter);
    service.id='gc-service-filter';service.setAttribute('aria-label',t('Relateret serviceplan','Related service plan'));service.addEventListener('change',()=>{ui.serviceFilter=service.value;ui.rowTarget=null;redraw();});
    const nav=mk('div',undefined,'gc-buttons gc-related-nav');nav.append(service);
    if(ui.serviceFilter&&openService)nav.append(button(t('Tilbage til serviceplan','Back to service plan'),()=>openService(ui.serviceFilter)));
    if(ui.rowTarget)nav.append(button(t('Vis alle tjekpunkter','Show all checklist items'),()=>{ui.rowTarget=null;ui.status='all';redraw();}));
    host.append(nav);
   }
   const content=mk('fieldset',undefined,'gc-content-filter');content.append(mk('legend',t('Vis kun punkter med','Show only items with')));
   const options=mk('div',undefined,'gc-content-options');
   for(const [key,caption] of [['images',t('Billeder','Images')],['parts',t('Reservedele','Spare parts')],['links',t('Links','Links')],['comments',t('Kommentarer','Comments')],['instructions',t('Vejledning','Instructions')],['history',t('Historik','History')]]){
    const c=check(caption,ui.content.has(key),checked=>{if(checked)ui.content.add(key);else ui.content.delete(key);redraw();host.querySelector('[data-gc-content-filter="'+key+'"]')?.focus({preventScroll:true});});c.x.dataset.gcContentFilter=key;options.append(c.l);
   }
   content.append(options,mk('p',t('Flere valgte filtre skal alle være opfyldt.','All selected filters must match.'),'small'));
   const filtered=ui.content.size||ui.section||ui.search||ui.serviceFilter||ui.rowTarget||ui.view==='tasks'&&(ui.phase!=='all'||ui.status!=='all');
   const reset=()=>{ui.content.clear();ui.phase='all';ui.section='';ui.status='all';ui.search='';ui.serviceFilter='';ui.rowTarget=null;redraw();host.querySelector('input[type=search]')?.focus();};
   const advanced=mk('details',undefined,'gc-disclosure gc-advanced-filter');advanced.open=ui.content.size>0;
   advanced.append(mk('summary',t('Indholdsfiltre','Content filters')+(ui.content.size?' · '+ui.content.size:'')),content);host.append(advanced);
   if(filtered){const actions=mk('div',undefined,'gc-buttons filter-recovery-actions');actions.append(button(t('Nulstil filtre','Reset filters'),reset,'button compact filter-reset'));host.append(actions);}
   if(ui.view==='tasks'){const key=mk('p',undefined,'small gc-colour-key');key.append(mk('span',undefined,'gc-remember-swatch'),mk('span',t('Husk denne sæson · endnu ikke udført','Remember this season · not yet done')));key.firstChild.setAttribute('aria-hidden','true');const urgent=mk('p',undefined,'small gc-colour-key');urgent.append(mk('span',undefined,'gc-critical-swatch'),mk('span',t('Kritisk / sikkerhed · endnu ikke udført','Critical / safety · not yet done')));urgent.firstChild.setAttribute('aria-hidden','true');const keys=mk('div',undefined,'gc-colour-keys');keys.append(key,urgent);host.append(keys);
    const scope=active.filter(r=>(ui.phase==='all'||r.phase===ui.phase)&&(!ui.section||r.section===ui.section)&&(!ui.serviceFilter||relatedServiceIds(r).includes(ui.serviceFilter))&&(!ui.rowTarget||ui.rowTarget===r.id)),completed=scope.filter(r=>r.status==='done').length,progress=mk('div',undefined,'gc-progress'),bar=mk('progress');bar.max=Math.max(1,scope.length);bar.value=completed;bar.setAttribute('aria-label',t('Fremdrift i valgte fase og afsnit','Progress in selected phase and section'));progress.append(mk('strong',completed+' '+t('af','of')+' '+scope.length+' '+(ui.serviceFilter||ui.rowTarget?t('udført blandt de valgte tjekpunkter','completed among selected checklist items'):t('udført i valgte fase og afsnit','completed in selected phase and section'))),bar);host.append(progress);
   }
   const rows=found.filter(r=>matches(r)&&contentMatches(r,ui.content)&&(!ui.section||r.section===ui.section)&&(!ui.rowTarget||ui.rowTarget===r.id)&&(ui.view!=='tasks'||(!ui.serviceFilter||relatedServiceIds(r).includes(ui.serviceFilter)))&&(ui.view!=='tasks'||['all','archived'].includes(ui.status)||ui.status==='husk'&&r.remember&&r.status==='open'||ui.status==='critical'&&r.critical&&r.status==='open'||r.status===ui.status));
   const groups=new Map();
   for(const r of rows){const key=rowGroupKey(r);if(!groups.has(key))groups.set(key,{key,title:[ui.view==='tasks'&&ui.phase==='all'?phaseNames[r.phase]:'',r.section||t('Uden afsnit','No section')].filter(Boolean).join(' · '),rows:[]});groups.get(key).rows.push(r);}
   if(ui.view==='tasks'&&ui.status!=='archived')for(const g of groups.values()){const items=active.filter(r=>rowGroupKey(r)===g.key);g.done=items.filter(r=>r.status==='done').length;g.total=items.length;}
   const total=ui.view==='tasks'?found.length:plan.rows.filter(r=>!r.archived&&(ui.view==='moment'?isMomentRow(r):r.kind==='reference'&&!isMomentRow(r))).length;
   renderGroups([...groups.values()],rows.length,total,t('punkter','items'),r=>rowCard(r),true);
  }
  const settings=mk('details',undefined,'gc-disclosure');settings.open=!!ui.preview;settings.append(mk('summary',t('Sæson og import','Season and import')));
  const season=input(plan.season);settings.append(label(t('Ny sæson (bevarer historik)','New season (keeps history)'),season),button(t('Start ny sæson','Start new season'),()=>{if(season.value.trim()&&season.value.trim()!==plan.season&&confirm(t('Åbn sæsonens opgaver igen? Historik bevares.','Reopen seasonal tasks? History is kept.')))commit(newSeason(plan,season.value));}),importDetails);
  if(exportPlan)settings.append(button(t("Eksportér sæsonplan (JSON)","Export seasonal plan (JSON)"),()=>exportPlan(plan)));host.append(settings);host.prepend(notice);
  function renderGroups(groups,matched,total,noun,card,subsections){
   const info=mk('div',undefined,'gc-results');const label=mk('p',matched+' '+t('af','of')+' '+total+' '+noun,'small');const nouns=ui.view==='parts'?['reservedele','parts']:['punkter','items'];
   root.GraceUX?.setStatusText(resultsLive,matched+' af '+total+' '+nouns[0],matched+' of '+total+' '+nouns[1]);info.append(label);
   if(!groups.length){host.append(info,mk('p',t('Ingen punkter matcher filtrene.','No items match the filters.'),'small'));return;}
   if(groups.length>1)info.append(button(t('Klap alle grupper sammen','Collapse all groups'),()=>{for(const d of host.querySelectorAll('.gc-group')){d.open=false;ui.groupOpen.delete(d.dataset.gcGroup);ui.groupClosed.add(d.dataset.gcGroup);}}));
   host.append(info);
   const list=mk('div',undefined,'gc-group-list');
   for(const g of groups){
    const d=mk('details',undefined,'gc-group gc-disclosure');d.dataset.gcGroup=g.key;
    const summary=mk('summary');summary.append(user('strong',g.title),mk('span',g.rows.length+' '+noun+(g.total!==undefined?' · '+g.done+'/'+g.total+' '+t('udført','done'):''),'small'));d.append(summary);
    const body=mk('div',undefined,'gc-list');d.append(body);
    const populate=()=>{body.replaceChildren();let prev='';const limit=ui.groupLimits.get(g.key)??35;
     for(const r of g.rows.slice(0,limit)){if(subsections&&r.subsection&&prev!==r.subsection)body.append(user('h3',r.subsection));prev=r.subsection??'';body.append(card(r));}
     if(g.rows.length>limit)body.append(button(t('Vis flere','Show more')+' ('+(g.rows.length-limit)+')',()=>{ui.groupLimits.set(g.key,limit+35);populate();}));
    };
    d.open=ui.groupOpen.has(g.key)||(groups.length===1||matched<=12&&!!(ui.search||ui.content.size||ui.partCategory||ui.serviceFilter||ui.rowTarget||ui.partStatus!=='all'))&&!ui.groupClosed.has(g.key);
    if(d.open)populate();
    d.addEventListener('toggle',()=>{if(!d.isConnected)return;if(d.open){ui.groupOpen.add(g.key);ui.groupClosed.delete(g.key);if(!body.children.length)populate();}else{ui.groupOpen.delete(g.key);ui.groupClosed.add(g.key);}});
    list.append(d);
   }
   host.append(list);
  }
  function showPart(p,r){
   if(ui.editor||drafts.size||meterDrafts.size){reportNotice(t('Gem eller annullér det igangværende arbejde først.','Save or cancel the current edit first.'));return;}ui.partReturn={rowId:r.id,state:captureView()};
   ui.view='parts';ui.partTarget=p.id;ui.partCategory='';ui.partStatus='all';ui.search='';ui.groupOpen.add('part:'+partGroup(p));ui.groupClosed.delete('part:'+partGroup(p));redraw();
   const target=host.querySelector('[data-checklist-part-id="'+p.id+'"]');target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest'});
  }
  function returnToPoint(){
   if(ui.editor||drafts.size||meterDrafts.size){reportNotice(t('Gem eller annullér først ændringerne.','Save or cancel changes first.'));return;}const back=ui.partReturn;if(!back)return;const r=plan.rows.find(x=>x.id===back.rowId);
   const {rowId,state}=back;restoreView(state);ui.expanded.add(rowId);
   if(r){ui.groupOpen.add(rowGroupKey(r));ui.groupClosed.delete(rowGroupKey(r));}
   rerender();const target=host.querySelector('[data-checklist-id="'+rowId+'"] .gc-disclosure>summary');target?.focus({preventScroll:true});restoreScroll(state,target);
  }
  function sourceDetails(r){
   const d=mk('details',undefined,'gc-disclosure');d.append(mk('summary',t('Originale Excel-oplysninger','Original Excel details')+(r.source?' · '+r.source.sheet+' '+r.source.row:'')));
   for(const c of r.cells){const p=user('p',c.cell+' · '+c.value,'gc-wrap');if(c.comment)p.append(user('span',' · '+c.comment));if(c.formula)p.append(user('span',' · '+c.formula));if(safeLink(c.link)){const a=mk('a',t('Åbn kilde','Open source'));a.href=c.link;a.target='_blank';a.rel='noopener noreferrer';p.append(' · ',a);}if(c.originalLink)p.append(user('span',' · '+c.originalLink));d.append(p);}return d;
  }
  function links(r){
   const urls=rowLinks(r);if(!urls.length)return null;
   const box=mk('div',undefined,'gc-buttons gc-links');
   for(const url of urls){const a=mk('a',t('Åbn link','Open link')+' · '+new URL(url).hostname,'button compact');a.href=url;a.target='_blank';a.rel='noopener noreferrer';box.append(a);}
   return box;
  }
  function rowCard(r){
   const card=mk('article',undefined,'gc-task'+(r.remember&&r.status==='open'?' gc-remember':'')+(r.critical&&!r.archived&&r.status==='open'?' gc-critical':''));card.dataset.checklistId=r.id;
   const head=mk('div',undefined,'gc-task-head');
   if(activeTask(r)){const c=mk('input');c.type='checkbox';c.checked=r.status==='done';c.setAttribute('aria-label',t('Afkryds','Check')+' '+r.title);c.addEventListener('change',async()=>{const comment=drafts.get(r.id)??r.note,raw=meterDrafts.get(r.id);let reading;try{reading=raw?validMeter(Number(raw)):undefined;}catch{reportNotice(t('Kontrollér motortælleren.','Check the engine-hour reading.'));c.checked=!c.checked;return;}drafts.delete(r.id);meterDrafts.delete(r.id);if(!await commit(setTaskState(plan,r.id,c.checked?'done':'open',comment,day(),reading))){drafts.set(r.id,comment);if(raw)meterDrafts.set(r.id,raw);c.checked=!c.checked;}});head.append(c);}
   const copy=mk('div',undefined,'gc-task-copy'),displayTitle=readableText(r.title)||r.title;copy.append(user('strong',displayTitle));const last=[...r.history].filter(h=>h.status==='done'&&h.date).sort((a,b)=>b.date.localeCompare(a.date))[0];
   const meta=[r.archived?t('Arkiveret','Archived'):'',r.critical?t('Kritisk / sikkerhed','Critical / safety'):'',r.kind==='task'?statusText(r):'',last?t('Senest udført','Last done')+' '+last.date.split('-').reverse().join('.'):'',r.parts.length?r.parts.length+' '+(r.parts.length===1?t('del','part'):t('dele','parts')):'',r.images.length?r.images.length+' '+(r.images.length===1?t('billede','image'):t('billeder','images')):''].filter(Boolean);
   if(meta.length)copy.append(mk('div',meta.join(' · '),'small'));
   head.append(copy,button('⋯',()=>{ui.editor={kind:'row',value:r};rerender();},'button compact gc-menu'));head.lastChild.setAttribute('aria-label',t('Redigér','Edit')+' '+r.title);card.append(head);
   const detail=mk('details',undefined,'gc-disclosure');detail.open=ui.expanded.has(r.id);detail.append(mk('summary',t('Vejledning, kommentar og historik','Instructions, note and history')));
   detail.addEventListener('toggle',()=>{if(detail.open)ui.expanded.add(r.id);else ui.expanded.delete(r.id);});
   const instruction=readableText(r.instruction);const spec=momentData(r);
   if(spec){const info=mk('div',undefined,'gc-moment-info');info.append(user('strong',spec.component),user('p',spec.value,'gc-wrap'),user('p',[spec.category,spec.application,spec.condition,spec.source].filter(Boolean).join(' · '),'small gc-wrap'),mk('p',spec.confirmed&&hasNumericTorque(spec.value)?t('Kilde bekræftet af bruger','Source confirmed by user'):t('Importeret eller uverificeret montageoplysning – kontrollér den relevante producentkilde før brug.','Imported or unverified assembly information – check the applicable manufacturer source before use.'),'small'));detail.append(info);}
   if(isReferenceTask(r)){const targets=referenceTargets(plan,r),box=mk('div',undefined,'gc-service-links');box.append(mk('strong',t('Henvisning – udføres et andet sted','Reference – performed elsewhere')),mk('p',targets.length?(targets.every(x=>['done','na'].includes(x.status))&&targets.some(x=>x.status==='done')?t('Tilknyttet arbejde udført','Linked work completed'):t('Se status for de tilknyttede opgaver nedenfor.','See status of linked tasks below.')):t('Ingen entydig aktivitet er knyttet endnu. Vælg den i Redigér.','No unambiguous activity linked yet. Select it in Edit.'),'small'));for(const x of targets){const b=button(x.section+' · '+readableText(x.title)+' · '+statusText(x),()=>jumpRow(x,r));box.append(b);}detail.append(box);}
   if(activeTask(r)){const {linked,suggested}=matchingMoments(plan,r);if(linked.length||suggested.length){const box=mk('div',undefined,'gc-service-links');box.append(mk('strong',t('Tilspændingsmoment','Torque')));for(const x of linked){const m=momentData(x);box.append(user('p',m.component+' · '+m.value+(m.condition?' · '+m.condition:'')+(m.confirmed?'':t(' · Kontrollér kilde',' · Check source')),'gc-wrap'),button(t('Vis moment i register','Show register entry'),()=>jumpRow(x,r)));}for(const x of suggested)box.append(button(t('Muligt relevant opslag: ','Possible relevant reference: ')+momentData(x).component,()=>jumpRow(x,r)));detail.append(box);}}
   if(instruction&&instruction!==displayTitle)detail.append(user('p',instruction,'gc-wrap'));
   const relevantLinks=links(r);if(relevantLinks)detail.append(relevantLinks);
   const services=relatedServiceIds(r);
   if(services.length&&openService){const box=mk('div',undefined,'gc-service-links');box.append(mk('strong',t('Relateret serviceplan','Related service plan')),mk('p',r.serviceLinks===undefined?t('Automatisk forslag · kontrollér sammenhængen.','Suggested relationship · check relevance.'):t('Din valgte kobling.','Your selected relationship.'),'small'));
    const record=latestCompletion(r);for(const serviceId of services){const row=mk('div',undefined,'gc-service-link-row');row.append(mk('span',serviceLabel(serviceId)));const nav=mk('div',undefined,'gc-buttons');const b=button(t('Vis servicepunkt','Show service item'),()=>openService(serviceId,null,r.id));b.dataset.gcServiceLink=serviceId;nav.append(b);
     if(record){const b=button(t('Brug registrering i serviceplan','Use record in service plan'),()=>openService(serviceId,record,r.id));b.dataset.gcServiceReuse=serviceId;nav.append(b);}
     row.append(nav);box.append(row);}detail.append(box);
   }
   if(activeTask(r)){
    const note=area(drafts.get(r.id)??r.note);note.rows=2;note.addEventListener('input',()=>{if(note.value===r.note)drafts.delete(r.id);else drafts.set(r.id,note.value);});
    const reading=input(meterDrafts.get(r.id)??'','number');reading.min='0';reading.max='100000';reading.step='0.1';reading.inputMode='decimal';
    reading.addEventListener('input',()=>{if(reading.value)meterDrafts.set(r.id,reading.value);else meterDrafts.delete(r.id);});
    const fields=mk('div',undefined,'gc-note-fields');fields.append(label(t('Kommentar','Comment'),note),label(t('Motortæller ved arbejdet (t) · valgfrit','Engine-hour reading at work (h) · optional'),reading));
    if(Number.isFinite(meter)&&meter>=0)fields.append(button(t('Brug senest registrerede motortæller','Use latest recorded engine hours')+' · '+meter,()=>{reading.value=String(meter);meterDrafts.set(r.id,reading.value);}));
    detail.append(fields);
    const actions=mk('div',undefined,'gc-buttons');actions.append(button(t('Gem kommentar','Save comment'),async()=>{let value;try{value=reading.value?validMeter(Number(reading.value)):undefined;}catch{reportNotice(t('Kontrollér motortælleren.','Check the engine-hour reading.'));return;}const raw=meterDrafts.get(r.id);meterDrafts.delete(r.id);if(await change(p=>{const v=p.rows.find(x=>x.id===r.id);v.note=note.value;v.history.push({id:uuid(),date:day(),status:v.status,comment:note.value,season:p.season,sourceStatus:t('Kommentar','Comment'),...(value===undefined?{}:{meter:value})});}))drafts.delete(r.id);else if(raw)meterDrafts.set(r.id,raw);}),button(t('Annuller kommentar','Cancel comment'),()=>{drafts.delete(r.id);meterDrafts.delete(r.id);note.value=r.note;reading.value='';}));detail.append(actions);
   }
   if(r.partNote)detail.append(user('p',r.partNote,'small gc-wrap'));
   for(const id of r.parts){const part=partById.get(id);if(part)detail.append(partCard(part,false,r));}
   for(const id of r.images){const p=pictureById.get(id);if(!p)continue;const img=mk('img');img.alt=p.name;img.loading='lazy';const load=()=>{if(detail.open&&!img.src)img.src=p.data;};detail.addEventListener('toggle',load);load();const imageButton=button('',()=>viewImage(p),'gc-image-button');imageButton.setAttribute('aria-label',t('Vis billede større','View larger image')+' · '+p.name);imageButton.append(img,mk('span',t('Vis større billede','Enlarge image'),'small'));detail.append(imageButton);}
   if(r.history.length){const history=mk('details',undefined,'gc-disclosure');history.append(mk('summary',t('Historik','History')+' · '+r.history.length));for(const h of [...r.history].reverse())history.append(user('p',[h.date||t('Uden dato','Undated'),h.season,statusNames[h.status],Number.isFinite(h.meter)?h.meter+' '+t('t','h'):'',h.sourceStatus,h.comment].filter(Boolean).join(' · '),'gc-wrap'));detail.append(history);}
   if(r.cells.length)detail.append(sourceDetails(r));
   detail.append(button(t('Klap sammen','Collapse'),()=>{detail.open=false;ui.expanded.delete(r.id);const summary=detail.querySelector(':scope>summary');summary.focus({preventScroll:true});summary.scrollIntoView({block:'nearest'});},'button compact gc-collapse'));
   card.append(detail);return card;
  }
  function viewImage(p){
   const dialog=mk('dialog',undefined,'app-dialog gc-image-dialog');dialog.setAttribute('aria-label',p.name);
   const head=mk('div',undefined,'modal-head');head.append(user('h2',p.name),button(t('Luk','Close'),()=>dialog.close()));
   const img=mk('img');img.alt=p.name;img.src=p.data;dialog.append(head,img);host.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();
  }
  function partCard(p,edit,r=null){
   const card=mk('div',undefined,'gc-part');card.dataset.checklistPartId=p.id;card.tabIndex=-1;card.append(user('strong',p.name+(p.number?' · '+p.number:'')));
   for(const [caption,v] of [[t('Anvendelse','Application'),p.application],[t('Bemærkning','Note'),p.note],[t('Oprindelig status','Original status'),readableText(p.statusText)],[t('Pris','Price'),p.price]])if(v){const line=mk('p',undefined,'small gc-wrap');line.append(mk('strong',caption+': '),user('span',v));card.append(line);}
   const partLinks=links(p);if(partLinks)card.append(partLinks);
   const checks=mk('div',undefined,'gc-buttons');checks.append(check(t('På indkøbslisten','On shopping list'),p.needed,needed=>change(n=>{n.parts.find(x=>x.id===p.id).needed=needed;})).l,check(t('Købt','Purchased'),p.purchased,purchased=>change(n=>{n.parts.find(x=>x.id===p.id).purchased=purchased;})).l);if(edit)checks.append(button(t('Redigér','Edit'),()=>{ui.editor={kind:'part',value:p};rerender();}));else if(r)checks.append(button(t('Vis i reservedelslisten','Show in spare parts'),()=>showPart(p,r)));card.append(checks);
   if(edit){
    const used=plan.rows.filter(row=>!row.archived&&row.parts.includes(p.id));
    const details=mk('details',undefined,'gc-disclosure gc-part-usage');details.append(mk('summary',t('Anvendt i planen','Used in plan')+' · '+used.length));
    if(!used.length)details.append(mk('p',t('Ingen registrerede koblinger.','No recorded links.'),'small'));
    const bySection=new Map();for(const row of used){const key=[phaseNames[row.phase],row.section].filter(Boolean).join(' · ');if(!bySection.has(key))bySection.set(key,[]);bySection.get(key).push(row);}
    for(const [heading,rows] of bySection){
     const branch=mk('div',undefined,'gc-usage-branch');branch.append(user('strong',heading));
     for(const row of rows){
      const b=button(readableText(row.title)||row.title,()=>{
       const back=captureView();if(!selectView(isMomentRow(row)?'moment':row.kind==='task'?'tasks':'reference',{rowId:row.id}))return;
       ui.partUseReturn={state:back,partId:p.id};ui.expanded.add(row.id);ui.groupOpen.add(rowGroupKey(row));ui.groupClosed.delete(rowGroupKey(row));rerender();
       const target=[...host.querySelectorAll('[data-checklist-id]')].find(x=>x.dataset.checklistId===row.id);target?.scrollIntoView({block:'center'});
      });b.dataset.gcPartUsage=row.id;branch.append(b);
     }details.append(branch);
    }card.append(details);
   }
   if(edit&&p.cells.length)card.append(sourceDetails(p));return card;
  }
  function editRow(r){
   const form=mk('form',undefined,'gc-editor');form.append(mk('h3',t('Redigér servicepunkt','Edit service item')));
   const title=input(r.title),section=input(r.section),subsection=input(r.subsection),phase=select(phases.map(v=>[v,phaseNames[v]]),r.phase),instruction=area(r.instruction,40000),note=area(drafts.get(r.id)??r.note),status=select(statuses.map(v=>[v,statusNames[v]]),r.status),remember=check(t('Husk denne sæson','Remember this season'),r.remember),critical=check(t('Kritisk eller sikkerhedsrelevant','Critical or safety-related'),!!r.critical);title.required=section.required=true;
   form.append(label(t('Tjekpunkt','Task'),title),label(t('Fase','Phase'),phase),label(t('Afsnit','Section'),section),label(t('Underkategori','Subcategory'),subsection),label(t('Vejledning','Instructions'),instruction),label(t('Kommentar','Comment'),note),label(t('Status','Status'),status),remember.l,critical.l);
   const serviceList=mk('details',undefined,'gc-disclosure'),manual=check(t('Vælg selv koblinger','Choose links manually'),r.serviceLinks!==undefined);
   serviceList.append(mk('summary',t('Knyt til serviceplan','Link to service plan')),mk('p',t('Automatiske forslag kan erstattes med dine egne valg. En kobling ændrer ikke en servicefrist.','Automatic suggestions can be replaced by your own choices. A link does not change a service deadline.'),'small'),manual.l);
   const suggested=relatedServiceIds(r),serviceChoices=root.GraceMaintenance.catalog.map(task=>{const c=check(t(task.da,task.en),suggested.includes(task.id));c.x.disabled=!manual.x.checked;serviceList.append(c.l);return [task.id,c.x];});
   manual.x.addEventListener('change',()=>{for(const [,c] of serviceChoices)c.disabled=!manual.x.checked;});
   if(r.kind==='task')form.append(serviceList);
   const evidenceList=mk('details',undefined,'gc-disclosure');evidenceList.append(mk('summary',t('Dokumenterer en konkret serviceaktivitet','Documents a specific service subtask')),mk('p',t('Markér kun arbejde, som dette punkt faktisk dokumenterer, ikke forberedelse eller vejledning. Flere nødvendige trin kan knyttes til samme serviceaktivitet.','Only select work this item actually documents, not preparation or instructions. Multiple necessary steps may link to one subtask.'),'small'));
   const evidenceChoices=root.GraceMaintenance.catalog.flatMap(task=>task.tasks.map(st=>{const key=task.id+':'+st.id,c=check(t(task.da,task.en)+' · '+t(st.da,st.en),(r.serviceTaskLinks??[]).includes(key));evidenceList.append(c.l);return [key,c.x];}));if(r.kind==='task')form.append(evidenceList);
   const relation=mk('details',undefined,'gc-disclosure');relation.append(mk('summary',t('Henvisning til anden aktivitet','Reference to other task')),mk('p',t('Brug ved status Se andet sted. Vælg det faktiske tjekpunkt eller flere deltrin. De tælles kun én gang.','Use with See elsewhere status. Select the actual task or multiple steps. They are counted only once.'),'small'));
   const candidates=plan.rows.filter(x=>activeTask(x)&&x.id!==r.id),targetSearch=input('','search'),targetSelect=mk('select');targetSelect.multiple=true;targetSelect.size=7;
   const selectedTargets=new Set(referenceTargets(plan,r).map(x=>x.id));function populateTargets(){targetSelect.replaceChildren();for(const x of candidates.filter(x=>selectedTargets.has(x.id)||GraceLog.matchesSearch([x.section,x.subsection,x.title].join(' '),targetSearch.value)).slice(0,100)){const o=mk('option',x.section+' · '+readableText(x.title));o.value=x.id;o.selected=selectedTargets.has(x.id);targetSelect.append(o);}}targetSelect.addEventListener('change',()=>{for(const o of targetSelect.options){if(o.selected)selectedTargets.add(o.value);else selectedTargets.delete(o.value);}});targetSearch.addEventListener('input',populateTargets);populateTargets();relation.append(label(t('Søg efter aktivitet','Find task'),targetSearch),label(t('Tilknyttede aktiviteter','Linked tasks'),targetSelect));if(r.kind==='task')form.append(relation);
   const momentChoices=[];if(r.kind==='task'){const m=mk('details',undefined,'gc-disclosure');m.append(mk('summary',t('Knyt tilspændingsmoment','Link torque')));for(const x of plan.rows.filter(x=>!x.archived&&(isMomentRow(x)||r.momentLinks?.includes(x.id)&&momentData(x)))){const spec=momentData(x),c=check(spec.component+' · '+spec.value,(r.momentLinks??[]).includes(x.id));momentChoices.push([x.id,c.x]);m.append(c.l);}form.append(m);}
   const spec=isMomentRow(r)?momentData(r):null,specInputs={};let confirmSpec=null;if(spec){const m=mk('div',undefined,'gc-moment-info');for(const [key,caption] of [['category',t('System','System')],['application',t('Anvendelse','Application')],['component',t('Del eller fastgørelse','Component or fastening')],['value',t('Moment og enhed','Torque and unit')],['condition',t('Betingelser','Conditions')],['source',t('Kilde','Source')]]){const c=key==='condition'?area(spec[key]):input(spec[key],'text',key==='value'?1000:key==='source'?2000:400);specInputs[key]=c;m.append(label(caption,c));}confirmSpec=check(t('Jeg har kontrolleret værdien mod den relevante producentkilde','I checked the value against the applicable manufacturer source'),spec.confirmed);m.append(confirmSpec.l);form.append(m);}
   const partList=mk('details',undefined,'gc-disclosure');partList.append(mk('summary',t('Knyt reservedele','Link parts')));const links=plan.parts.map(p=>{const c=check(p.name+(p.number?' · '+p.number:''),r.parts.includes(p.id));partList.append(c.l);return [p.id,c.x];});form.append(partList);
   const pictures=[],removed=new Set();for(const id of r.images){const p=plan.pictures.find(x=>x.id===id);if(p){const c=check(t('Fjern fra punkt','Remove from task')+' · '+p.name,false,v=>v?removed.add(id):removed.delete(id));form.append(c.l);}}
   const picture=mk('input');picture.type='file';picture.accept='image/*';const picStatus=mk('p','','small');form.append(label(t('Tilføj billede','Add image'),picture),picStatus);
   picture.addEventListener('change',async()=>{const f=picture.files[0];if(!f)return;let url;submit.disabled=true;try{if(f.size>20*1024*1024)fail();url=URL.createObjectURL(f);const image=new Image();image.src=url;await image.decode();let size=1200;for(let i=0;i<6;i++){const c=mk('canvas'),s=Math.min(1,size/Math.max(image.width,image.height));c.width=Math.max(1,Math.round(image.width*s));c.height=Math.max(1,Math.round(image.height*s));c.getContext('2d').drawImage(image,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.76);if(data.length<=350000){pictures.push({id:uuid(),name:f.name.slice(0,250),source:null,data});picStatus.textContent=pictures.length+' '+t('billeder klar til at gemme','images ready to save');return;}size*=.7;}fail();}catch{picStatus.textContent=t('Billedet kunne ikke læses.','Unable to read image.');}finally{if(url)URL.revokeObjectURL(url);picture.value='';submit.disabled=false;}});
   const buttons=mk('div',undefined,'gc-buttons'),submit=mk('button',t('Gem punkt','Save task'),'button primary');submit.type='submit';if(plan.rows.some(x=>x.id===r.id)){buttons.append(button(r.archived?t('Gendan punkt','Restore task'):t('Arkivér punkt','Archive task'),()=>{if(confirm(t('Ændr arkivstatus? Historikken bevares.','Change archive status? History is kept.')))change(p=>{p.rows.find(x=>x.id===r.id).archived=!r.archived;});}));for(const [offset,txt] of [[-1,t('Flyt op','Move up')],[1,t('Flyt ned','Move down')]])buttons.append(button(txt,()=>change(p=>{const i=p.rows.findIndex(x=>x.id===r.id),j=i+offset;if(j>=0&&j<p.rows.length)[p.rows[i],p.rows[j]]=[p.rows[j],p.rows[i]];})));}
   buttons.append(button(t('Annuller','Cancel'),()=>{ui.editor=null;rerender();}),submit);form.append(buttons);form.addEventListener('submit',async e=>{e.preventDefault();if(spec&&!title.value.trim())title.value=specInputs.component.value.trim();if(!title.value.trim()||!section.value.trim())return;const next={...r,title:title.value.trim(),section:section.value.trim(),subsection:subsection.value,phase:phase.value,instruction:instruction.value,note:note.value,status:status.value,remember:remember.x.checked,critical:critical.x.checked,parts:links.filter(([id,c])=>c.checked).map(([id])=>id),images:[...r.images.filter(x=>!removed.has(x)),...pictures.map(p=>p.id)]};
    if(r.kind==='task'&&manual.x.checked)next.serviceLinks=serviceChoices.filter(([,c])=>c.checked).map(([v])=>v);else delete next.serviceLinks;
    if(r.kind==='task'){const links=evidenceChoices.filter(([,c])=>c.checked).map(([v])=>v);if(links.length||r.serviceTaskLinks!==undefined)next.serviceTaskLinks=links;else delete next.serviceTaskLinks;const m=momentChoices.filter(([,c])=>c.checked).map(([v])=>v);if(m.length||r.momentLinks!==undefined)next.momentLinks=m;else delete next.momentLinks;if(next.status==='elsewhere')next.referenceTargets=[...selectedTargets];else delete next.referenceTargets;}
    if(spec){next.momentSpec=Object.fromEntries(Object.entries(specInputs).map(([k,v])=>[k,v.value.trim()]));next.momentSpec.confirmed=confirmSpec.x.checked&&!!next.momentSpec.source&&hasNumericTorque(next.momentSpec.value);if(!next.momentSpec.component||!next.momentSpec.value)return;}
    if(next.status!==r.status||next.note!==r.note)next.history=[...r.history,{id:uuid(),date:day(),status:next.status,comment:next.note,sourceStatus:'',season:plan.season}];
    ui.phase=next.phase;ui.section=next.section;ui.status='all';ui.search='';ui.groupOpen.add(rowGroupKey(next));ui.groupClosed.delete(rowGroupKey(next));if(await change(p=>{const i=p.rows.findIndex(x=>x.id===r.id);if(i<0){p.rows.push(next);if(!p.season)p.season=day().slice(0,4);}else p.rows[i]=next;p.pictures.push(...pictures);}))drafts.delete(r.id);
   });return form;
  }
  function editPart(p){const f=mk('form',undefined,'gc-editor'),name=input(p.name),number=input(p.number),application=area(p.application),note=area(p.note),price=input(p.price),needed=check(t('På indkøbslisten','On shopping list'),p.needed),purchased=check(t('Købt','Purchased'),p.purchased);name.required=true;
   const auto=partGroups.find(g=>g[0]===partGroup({...p,category:undefined})),category=select([['',t('Automatisk','Automatic')+' · '+t(auto[1],auto[2])],...partGroups.map(([id,da,eng])=>[id,t(da,eng)])],p.category??'');
   f.append(label(t('Reservedel','Part'),name),label(t('Varenummer','Part number'),number),label(t('Gruppe','Group'),category),label(t('Anvendelse','Application'),application),label(t('Bemærkning','Note'),note),label(t('Pris','Price'),price),needed.l,purchased.l);const b=mk('button',t('Gem reservedel','Save part'),'button primary');b.type='submit';const actions=mk('div',undefined,'gc-buttons');actions.append(button(t('Annuller','Cancel'),()=>{ui.editor=null;rerender();}),b);f.append(actions);f.addEventListener('submit',e=>{e.preventDefault();if(!name.value.trim())return;change(n=>{const value={...p,name:name.value.trim(),number:number.value,application:application.value,note:note.value,price:price.value,needed:needed.x.checked,purchased:purchased.x.checked};if(category.value)value.category=category.value;else delete value.category;const i=n.parts.findIndex(x=>x.id===p.id);if(i<0)n.parts.push(value);else n.parts[i]=value;});});return f;
  }
 }
 function selectView(view,{status='all',partStatus='all',content=[],serviceFilter='',rowId=null}={}){
  if(ui.editor||drafts.size||meterDrafts.size)return false;
  ui.view=view;ui.serviceFilter=serviceFilter;ui.rowTarget=rowId;if(rowId)ui.expanded.add(rowId);ui.phase='all';ui.section='';ui.search='';ui.status=status;ui.partCategory='';ui.partStatus=partStatus;ui.partTarget=null;ui.partReturn=null;ui.partUseReturn=null;ui.referenceReturn=null;ui.content=new Set(content);ui.groupLimits.clear();ui.groupOpen.clear();ui.groupClosed.clear();return true;
 }
 root.GraceChecklist={empty,clean,merge,parseImport,stats,hasData,setTaskState,newSeason,contentMatches,partGroup,readableText,relatedServiceIds,linkedRows,completedHistory,latestCompletion,activeTask,isReferenceTask,referenceTargets,isMomentRow,momentData,matchingMoments,legacyTorqueCandidates,addLegacyTorque,serviceEvidence,reconcileServiceBook,selectView,captureView,restoreView,render,hasDraft:()=>!!ui.editor||drafts.size>0||meterDrafts.size>0};
})(globalThis);
