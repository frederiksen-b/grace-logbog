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
