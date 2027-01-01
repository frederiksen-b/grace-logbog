'use strict';
// Catalogue and release-review metadata are versioned separately from app data.
// No network or private records are required. Explicit owner decisions activate the catalogue.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const marker = /<!-- grace-principles:start -->[^\r\n]*?<!-- grace-principles:end -->/g;
const states = ['verified', 'partial', 'not-tested', 'deviation'];
const origins = {
  'existing-rule': 'Eksisterende godkendt projektregel',
  'product-requirement': 'Tidligere brugerkrav',
  'product-decision': 'Produktspecifik beslutning',
  'external-recommendation': 'Ekstern anbefaling',
  proposal: 'Nyt forslag'
};
const decisions = {pending:'Afventer gennemgang',accepted:'Godkendt',rejected:'Ikke godkendt',retired:'Udgået'};
const titles = {verified:'Verificeret afgrænset',partial:'Delvist verificeret','not-tested':'Ikke testet',deviation:'Afvigelse'};
const manualTitles={pending:'Afventer', 'preflight-verified':'Forberedelse verificeret – obligatorisk releaseopfølgning afventer', 'not-required':'Ikke påkrævet', 'not-relevant':'Ikke direkte relevant',verified:'Verificeret',deviation:'Afvigelse'};
// These steps cannot be completed by the candidate before its own PR/main runs.
// A preflight review must document the preparation and evidence, not claim completion.
const lifecycle = {
  'REL-001': {before:'Kontrollér PR-omfang og backlog mod godkendelsen.',after:'Luk først issue efter verificeret levering.'},
  'REL-002': {before:'Verificér aktuelt gendannelsespunkt, bestået PR-test og særskilt produktionsgodkendelse.',after:'Verificér bestået main-test, publicerede appfiler og nyt navngivet gendannelsespunkt.'},
  'REL-003': {before:'Kontrollér hele PR-workflowets faktiske resultat.',after:'Kontrollér hele main-workflowets resultat. Dokumentér fysisk enhedsafprøvning særskilt.'},
  'DATA-005': {before:'Kontrollér den endelige kandidats versions- og cachekonsistens.',after:'Kontrollér publiceret index, service worker og release-manifest.'}
};
const version = /^\d+\.\d+\.\d+$/;
const date = /^\d{4}-\d{2}-\d{2}$/;
const sha = /^[a-f0-9]{40}$/;
const idPattern = /^[A-Z]{2,5}-\d{3}$/;
const runPattern = /^https:\/\/github\.com\/frederiksen-b\/grace-logbog\/actions\/runs\/\d+$/;
const text = (value, label) => assert.ok(typeof value === 'string' && value.trim().length > 0, label);
const strings = (value, label, min=0) => {
  assert.ok(Array.isArray(value) && value.length >= min, label);
  for (const item of value) text(item,label);
  assert.equal(new Set(value).size,value.length,'Duplicate '+label);
};
function url(value) {
  text(value,'URL missing');
  assert.equal(new URL(value).protocol,'https:','Only HTTPS source URLs are permitted');
}
function validate(catalog, review, release) {
  assert.equal(catalog.schema,1);
  assert.ok(Number.isSafeInteger(catalog.revision)&&catalog.revision>0);
  assert.ok(['pending','approved'].includes(catalog.review));
  assert.match(catalog.asOf,date);
  assert.ok(catalog.sources && typeof catalog.sources === 'object' && !Array.isArray(catalog.sources));
  for (const [key, s] of Object.entries(catalog.sources)) {
    assert.match(key,/^[a-z0-9-]+$/);
    assert.ok(['project-rule','project-document','product-issue','external'].includes(s.type));
    text(s.label,'Missing source label');url(s.url);
    if(s.type==='external')assert.match(s.verified,date,'External source needs a verified date');
  }
  assert.ok(Array.isArray(catalog.principles)&&catalog.principles.length>0);
  const byId=new Map();
  for(const p of catalog.principles){
    assert.match(p.id,idPattern);
    assert.ok(!byId.has(p.id),'Duplicate principle ID: '+p.id);
    byId.set(p.id,p);
    for(const field of ['title','category','scope','rationale'])text(p[field],p.id+' '+field);
    assert.ok(Object.hasOwn(origins,p.origin),'Unknown principle origin');
    assert.ok(Object.hasOwn(decisions,p.review),'Unknown owner decision');
    assert.ok(['skal','bør'].includes(p.priority),'Unknown priority');
    strings(p.acceptance,p.id+' acceptance',1);
    strings(p.sources,p.id+' sources',1);
    for(const src of p.sources)assert.ok(Object.hasOwn(catalog.sources,src),'Unknown source '+src);
    if(p.origin==='existing-rule')assert.ok(p.sources.some(k=>catalog.sources[k].type==='project-rule'),'Existing rule needs an existing project rule');
    if(p.origin==='external-recommendation')assert.ok(p.sources.some(k=>catalog.sources[k].type==='external'),'External recommendation needs verified external source');
    assert.ok(p.checks && typeof p.checks==='object');
    strings(p.checks.automatic,p.id+' automatic checks');
    strings(p.checks.manual,p.id+' manual checks');
    assert.ok(p.checks.automatic.length+p.checks.manual.length>0,'Missing check method '+p.id);
    if(p.review!=='pending'){
      // An actual explicit owner decision is mandatory. Do not copy private chats into public GitHub.
      assert.ok(p.ownerDecision,'Owner decision evidence is required for '+p.id);
      assert.match(p.ownerDecision.date,date);
      url(p.ownerDecision.url);
      text(p.ownerDecision.reason,'Owner decision rationale');
    }else assert.ok(!p.ownerDecision,'Pending decision cannot have approval evidence');
  }
  if(catalog.review==='approved'){
    assert.ok(catalog.principles.every(p=>p.review!=='pending'),'Cannot activate a pending catalogue');
    assert.ok(catalog.approval,'Explicit catalogue approval is required');
    assert.match(catalog.approval.date,date);url(catalog.approval.url);text(catalog.approval.reason,'Catalogue approval rationale');
    assert.equal(catalog.approval.revision,catalog.revision,'Stale catalogue approval');
  }else assert.ok(!catalog.approval,'Draft catalogue cannot contain final approval');
  assert.equal(review.schema,1);
  assert.equal(review.catalogRevision,catalog.revision,'Stale review revision');
  assert.match(review.version,version);assert.equal(review.version,release.version,'Stale release principle review');
  text(review.scope,'Missing release scope');
  assert.match(review.baseline.version,version);
  assert.notEqual(review.baseline.version,review.version,'Baseline must be a separate published version');
  assert.match(review.baseline.date,date);assert.match(review.baseline.commit,sha);assert.match(review.baseline.runUrl,runPattern);
  assert.ok(Array.isArray(review.entries));
  const seen=new Set(),counts={total:byId.size,verified:0,partial:0,'not-tested':0,deviation:0,pending:0,relevant:0,retired:0};
  for(const e of review.entries){
    assert.ok(byId.has(e.id),'Unknown review ID: '+e.id);
    assert.ok(!seen.has(e.id),'Duplicate review ID: '+e.id);seen.add(e.id);
    const p=byId.get(e.id);
    assert.ok(['relevant','not-relevant'].includes(e.applicability),'Invalid applicability');
    text(e.reason,'Relevance requires a reason');
    assert.ok(states.includes(e.baseline.status),'Invalid baseline status');
    text(e.baseline.limitation,'Test scope or limitation required');
    strings(e.baseline.markers,'Baseline test markers');
    for(const m of e.baseline.markers)assert.ok(p.checks.automatic.includes(m),'Unlisted evidence marker: '+e.id);
    if(['verified','partial'].includes(e.baseline.status))assert.ok(e.baseline.markers.length>0,'No test evidence: '+e.id);
    if(e.baseline.status==='verified'){
      assert.equal(e.baseline.markers.length,p.checks.automatic.length,'Incomplete verification: '+e.id);
      assert.equal(p.checks.manual.length,0,'Manual checks remain: '+e.id);
    }
    if(e.baseline.status==='not-tested')assert.equal(e.baseline.markers.length,0,'Untested is not a verified result');
    if(e.baseline.status==='deviation'){text(e.baseline.remediation,'Deviation requires remediation');}
    assert.ok(e.manualReview && ['pending','not-required','not-relevant','verified','preflight-verified','deviation'].includes(e.manualReview.state),'Manual status is required for '+e.id);
    text(e.manualReview.note,'Manual status needs a reason');
    if(e.applicability==='not-relevant')assert.equal(e.manualReview.state,'not-relevant','Irrelevant changes need an explicit manual status');
    if(e.applicability==='relevant')assert.notEqual(e.manualReview.state,'not-relevant','Relevant change cannot be marked not-relevant');
    if(e.manualReview.state==='not-required')assert.equal(p.checks.manual.length,0,'Manual checks exist for '+e.id);
    if(e.manualReview.state==='preflight-verified'){
      assert.ok(Object.hasOwn(lifecycle,e.id),'Preflight is limited to release lifecycle checks');
      assert.equal(e.applicability,'relevant');
      assert.ok(p.checks.manual.length,'Preflight requires a manual check');
      url(e.manualReview.evidenceUrl);
    }
    if(catalog.review==='approved'&&p.review==='accepted'&&Object.hasOwn(lifecycle,e.id)){
      assert.equal(e.applicability,'relevant','Release lifecycle is always relevant');
      assert.notEqual(e.manualReview.state,'verified','Release lifecycle cannot be fully verified in the candidate');
    }
    if(e.manualReview.state==='verified'){
      assert.ok(p.checks.manual.length,'No manual check to verify');
      url(e.manualReview.evidenceUrl);
    }
    if(e.manualReview.state==='deviation'||e.exception){
      assert.ok(e.exception,'Deviation needs a documented exception');
      text(e.exception.reason,'Exception reason required');text(e.exception.remediation,'Remediation required');
      if(e.exception.ownerApprovalUrl)url(e.exception.ownerApprovalUrl);
    }
    if(e.applicability==='relevant')counts.relevant++;
    if(p.review==='pending')counts.pending++;
    if(['retired','rejected'].includes(p.review))counts.retired++;
    counts[e.baseline.status]++;
  }
  assert.equal(seen.size,byId.size,'Every principle must be explicitly assessed for the release');
  assert.equal(states.reduce((n,k)=>n+counts[k],0),counts.total);
  return counts;
}
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const daDate = s => s.split('-').reverse().join('.');
function block(catalog,review,release){
  const c=validate(catalog,review,release);
  const cards=[['verified','Verificeret afgrænset','Verified within scope'],['partial','Delvist verificeret','Partly verified'],['not-tested','Ikke testet','Not tested'],['deviation','Registrerede afvigelser','Recorded deviations']]
    .map(([k,da,en])=>'<div data-principle-count="'+k+'"><strong>'+c[k]+'</strong><span data-en="'+en+'">'+da+'</span></div>').join('');
  const pending=catalog.review==='pending';
  const reviewDa=pending?'Kataloget afventer godkendelse. Eksisterende godkendte projektregler gælder fortsat.':'Kataloget er godkendt og gælder for kommende udgivelser. Se kataloget for principper og kontrolstatus.';
  const reviewEn=pending?'Catalogue awaits approval. Existing approved project rules still apply.':'Catalogue approved. It governs future releases. See the catalogue for principles and review status.';
  const da='Testgrundlag: version '+review.baseline.version+' ('+daDate(review.baseline.date)+'). '+c.total+' principper. Tallene er et dateret øjebliksbillede af afgrænsede kontroller, ikke en fuld efterlevelsesprocent. Nyere kontroller fremgår af udgivelsesrapporten.';
  const en='Test evidence: version '+review.baseline.version+' ('+review.baseline.date+'). '+c.total+' principles. Counts are a dated snapshot of scoped checks, not a full compliance percentage. Newer checks appear in the release report.';
  return '<!-- grace-principles:start --><details id="principle-status" class="info-box" data-review="'+catalog.review+'"><summary data-en="App principles and quality checks">App-principper og kvalitetskontrol</summary>'+
    '<p class="small" id="principle-review-status" data-en="'+esc(reviewEn)+'">'+esc(reviewDa)+'</p>'+
    '<div id="principle-counts" class="code-counts" data-evidence-version="'+review.baseline.version+'">'+cards+'</div>'+
    '<p class="small" id="principle-evidence-note" data-en="'+esc(en)+'">'+esc(da)+'</p>'+
    '<p class="small"><a href="https://github.com/frederiksen-b/grace-logbog/blob/main/docs/principkatalog.md" target="_blank" rel="noopener noreferrer" data-en="Read the principle catalogue">Læs principkataloget</a> · <a href="'+esc(review.baseline.runUrl)+'" target="_blank" rel="noopener noreferrer" data-en="View test evidence">Se testgrundlaget</a></p></details><!-- grace-principles:end -->';
}
function replace(html,catalog,review,release){
  assert.equal([...html.matchAll(marker)].length,1,'Expected exactly one principle status block');
  return html.replace(marker,()=>block(catalog,review,release));
}
function doc(catalog,review,release){
  const c=validate(catalog,review,release);
  const lines=[
    '# Grace Companion – principkatalog',
    '',
    'Revision '+catalog.revision+' · '+daDate(catalog.asOf)+(catalog.review==='pending'?' · **Udkast til produktejerens gennemgang**':' · **Godkendt katalog**'),
    '',
    'Kataloget samler '+c.total+' afgrænsede principper. Det er ikke en påstand om at appen opfylder WCAG eller alle de anførte kriterier. De eksisterende, allerede godkendte projektregler i AGENTS.md gælder fortsat. Ny eller ændret katalogtekst træder først i kraft efter eksplicit godkendelse fra produktejeren. Oprindelse og godkendelse er adskilt.',
    '',
    '## Sådan gennemgår og ændrer du kataloget',
    '',
    'Henvis til det stabile ID (fx UX-001). Du kan godkende, ændre, tilføje eller afvise et princip i samtalen eller på GitHub-issue #146. Kataloget opdateres i en særskilt ændring efter din beslutning. Ved ændring bevares ID og historik. Ved fjernelse markeres ID som udgået, så det ikke genbruges. En godkendt release er ikke i sig selv en godkendelse af nye katalogregler.',
    '',
    'Oprindelser: '+Object.values(origins).join(' · ')+'. Prioritet **skal** eller **bør** fremgår af hvert princip. '+(catalog.review==='approved'?'Godkendte principper er udviklings- og reviewgrundlag. [Samlet godkendelse '+catalog.approval.date+']('+catalog.approval.url+').':'Prioriteter er forslag, ikke en automatisk aktivering. Uafklarede forslag må vurderes uden at blokere funktioner på et uautoriseret grundlag.'),
    '',
    '## Oversigt',
    '',
    '| ID | Princip | Oprindelse | Beslutning |',
    '|---|---|---|---|',
    ...catalog.principles.map(p=>'| ['+p.id+'](#'+p.id.toLowerCase()+') | '+p.title+' | '+origins[p.origin]+' | '+decisions[p.review]+' |'),
    '',
    '## Senest dokumenterede testgrundlag',
    '',
    'Version '+review.baseline.version+' · ['+daDate(review.baseline.date)+' / GitHub-test]('+review.baseline.runUrl+') · commit `'+review.baseline.commit+'`.',
    '',
    'Verificeret afgrænset: '+c.verified+' · Delvist verificeret: '+c.partial+' · Ikke testet: '+c['not-tested']+' · Afvigelser: '+c.deviation+'. Tallene tæller principper, ikke krav eller procentvis efterlevelse. Kun navngivne tests, der er fundet i testloggen, er anvendt som evidens. Fravær af en registreret afvigelse er ikke bevis for fravær af fejl.',
    '',
    'Udgivelse '+review.version+': '+review.scope,
    '',
    'Relevant: '+c.relevant+' · Ikke direkte relevant: '+(c.total-c.relevant)+'. Sidstnævnte er begrundet i releaseafgrænsningen og fritages ikke fra den fulde regressionstest.',
    '',
    '## Principper'
  ];
  const entries=new Map(review.entries.map(e=>[e.id,e]));
  for(const p of catalog.principles){
    const e=entries.get(p.id);
    lines.push('', '### '+p.id, '', '**'+p.title+'**', '', p.category+' · '+p.scope+' · Prioritet: '+p.priority+' · '+origins[p.origin]+' · '+decisions[p.review], '', p.rationale, '', '**Acceptkriterier**', ...p.acceptance.map(t=>'- '+t), '', '**Kilder**', ...p.sources.map(k=>'- ['+catalog.sources[k].label+']('+catalog.sources[k].url+')'+(catalog.sources[k].verified?' (kontrolleret '+daDate(catalog.sources[k].verified)+')':'')), '', '**Kontrolmetode**', ...(p.checks.automatic.length?p.checks.automatic.map(t=>'- Automatisk: '+t):['- Ingen navngiven automatisk kontrol endnu.']), ...p.checks.manual.map(t=>'- Manuel: '+t), '', '**Baseline: '+titles[e.baseline.status]+'.** '+e.baseline.limitation, '', '**Relevans '+release.version+':** '+(e.applicability==='relevant'?'Relevant':'Ikke direkte relevant')+'. '+e.reason);
    lines.push('','**Manuel kontrol for '+release.version+':** '+manualTitles[e.manualReview.state]+'. '+e.manualReview.note+(e.manualReview.evidenceUrl?' [Evidens]('+e.manualReview.evidenceUrl+').':''));
    if(e.manualReview.state==='preflight-verified')lines.push('','**Obligatorisk releaseopfølgning (ikke gennemført i kandidaten):** Før sammenfletning: '+lifecycle[e.id].before+' Efter sammenfletning: '+lifecycle[e.id].after);
    if(e.exception)lines.push('','**Afvigelse i denne release:** '+e.exception.reason+' Afhjælpning: '+e.exception.remediation+(e.exception.ownerApprovalUrl?' [Godkendt undtagelse]('+e.exception.ownerApprovalUrl+').':' Afventer godkendelse.'));
    if(p.ownerDecision)lines.push('','**Produktejerens beslutning:** ['+p.ownerDecision.date+']('+p.ownerDecision.url+') '+p.ownerDecision.reason);
    if(e.baseline.remediation)lines.push('','**Afhjælpning:** '+e.baseline.remediation);
  }
  lines.push('', '## Ved fremtidige udgivelser','',
    'Opdatér `docs/release-principle-review.json` til den nye releaseversion og relevante afgrænsning for hvert ID. Brug kun en afsluttet, bestået, publiceret main-test som baseline. Verificér navngivne markører i den faktiske log. Angiv manglende evidens og manuelle kontroller uden at estimere en efterlevelsesprocent.',
    '', 'Kør `node tools/principle-review.cjs --prepare` for at generere denne fil og det korte Om appen-afsnit. Den eksisterende regressionstest validerer derefter data, genereret indhold og sidevisningen. GitHub-rapporten viser den aktuelle kørsels egne kontrolmarkører og resterende manuelle punkter, uden at ændre appfiler. Udkast aktiveres ikke automatisk.',
    '', 'Ved godkendelse: dokumentér den offentlige, ikke-følsomme beslutningsreference og dato for hvert godkendt, ændret, afvist eller udgået ID. Eksisterende projektregler ændres ikke automatisk af kataloget. Uafklarede eller afvigende forhold registreres som sådanne. Manuelle kontroller dokumenteres i manualReview med status, begrundelse og evidens ved verificering. En afvigelse skal have forklaring og afhjælpningsplan; den må ikke omskrives til et bestået resultat. Når hele kataloget er godkendt, kontrollerer CI automatisk relevante, godkendte principper mod kørslens markører og dokumenterede manuelle kontroller. En manglende kontrol kræver afklaring eller dokumenteret godkendt undtagelse. En fejlet regressionstest kan aldrig tilsidesættes af en undtagelse.', '',
    'Kontroller, som først kan gennemføres ved PR-godkendelse eller efter publicering (REL-001, REL-002, REL-003 og DATA-005), har særskilt forberedelsesstatus og dokumenteret evidens. Kun disse faste livscyklus-ID’er kan anvende denne status. Før sammenfletning og efter publicering skal de angivne kontroller gennemføres og dokumenteres i release-issue/PR. En grøn kandidattest er ikke en attest for disse senere handlinger. Udgivelsen må ikke meldes færdig eller issue lukkes før afsluttende kontrol.', '');
  return lines.join('\n');
}
function passPrefixes(log){
  // GitHub raw logs may have ISO timestamp prefixes. Require a whole PASS line and not prose containing PASS.
  return String(log).split(/\r?\n/).map(x=>x.replace(/^\d{4}-\d{2}-\d{2}T[^ ]+\s+/,'').trim()).filter(x=>x.startsWith('PASS ')).map(x=>x.slice(5));
}
function evidenceMatches(markers,log){
  const lines=passPrefixes(log);
  return markers.filter(m=>lines.some(l=>l===m||l.startsWith(m)));
}
function checkBaseline(review,log){
  const missing=review.entries.flatMap(e=>e.baseline.markers.filter(m=>!evidenceMatches([m],log).length).map(m=>e.id+': '+m));
  assert.equal(missing.length,0,'Missing baseline evidence: '+missing.join(', '));
  return missing.length;
}
function report(catalog,review,release,log,outcome){
  const c=validate(catalog,review,release);
  assert.ok(['success','failure','cancelled','skipped','unknown'].includes(outcome));
  const rows=['## Principkontrol '+review.version,'','Katalogstatus: '+(catalog.review==='pending'?'afventer produktejerens godkendelse':'godkendt')+'. '+c.relevant+' af '+c.total+' er relevante for denne ændring. Ikke-relevante punkter er fortsat omfattet af den almindelige regressionstest.','',
    'Automatisk evidens betyder alene, at de navngivne PASS-markører er fundet i denne beståede testkørsel. Det er ikke en godkendelse af kataloget eller af manuelle kontroller.','',
    '| ID | Beslutning | Relevans og begrundelse | Automatiske kontroller i denne kørsel | Manuel kontrol og afvigelser |','|---|---|---|---|---|'];
  const map=new Map(catalog.principles.map(p=>[p.id,p]));
  const cell=s=>String(s).replaceAll('|','\\|').replace(/\r?\n/g,' ');
  for(const e of review.entries){
    const p=map.get(e.id),rel=e.applicability==='relevant';
    const found=evidenceMatches(p.checks.automatic,log).length,total=p.checks.automatic.length;
    const auto=outcome!=='success'?'Ikke verificeret – samlet test ikke bestået':total===0?'Ingen navngiven automatisk kontrol':found===total?'Navngivne kontroller fundet ('+found+'/'+total+')':found>0?'Delvis evidens ('+found+'/'+total+')':'Ingen matchende evidens (0/'+total+')';
    const manual=manualTitles[e.manualReview.state]+': '+e.manualReview.note+(rel&&p.checks.manual.length?' Kontrolmetode: '+p.checks.manual.join(' / '):'')+(e.manualReview.evidenceUrl?' [Evidens]('+e.manualReview.evidenceUrl+')':'')+(e.manualReview.state==='preflight-verified'?' Før sammenfletning (afventer): '+lifecycle[e.id].before+' Efter sammenfletning (afventer): '+lifecycle[e.id].after:'')+(e.exception?' Afvigelse: '+e.exception.reason+' Afhjælpning: '+e.exception.remediation+(e.exception.ownerApprovalUrl?' [Godkendt undtagelse]('+e.exception.ownerApprovalUrl+')':' Afventer godkendelse'):'');
    rows.push('| '+p.id+' | '+decisions[p.review]+' | '+cell((rel?'Relevant: ':'Ikke direkte relevant: ')+e.reason)+' | '+cell(auto)+' | '+cell(manual)+' |');
  }
  const incomplete=activeCheckGaps(catalog,review,log,outcome);
  rows.push('',catalog.review==='pending'?'**Udkast.** Nye katalogprincipper er ikke releasekrav endnu.':incomplete.length?'**Godkendte relevante principper kræver afklaring:** '+incomplete.join(', '):'**Kontrol af godkendte relevante principper:** ingen uafklarede kontroller i denne fase. Obligatoriske senere releasehandlinger fremgår særskilt.');
  return rows.join('\n')+'\n';
}
function activeCheckGaps(catalog,review,log,outcome){
  // Apply the release gate only once the owner has explicitly approved the catalogue.
  if(catalog.review!=='approved')return [];
  const map=new Map(catalog.principles.map(p=>[p.id,p]));
  return review.entries.filter(e=>{
    const p=map.get(e.id);
    if(p.review!=='accepted'||e.applicability!=='relevant')return false;
    if(outcome!=='success')return true;
    const auto=evidenceMatches(p.checks.automatic,log).length===p.checks.automatic.length;
    const manual=['not-required','verified'].includes(e.manualReview.state)||(e.manualReview.state==='preflight-verified'&&Object.hasOwn(lifecycle,e.id)&&Boolean(e.manualReview.evidenceUrl));
    const approvedException=Boolean(e.exception?.ownerApprovalUrl);
    return !(auto&&manual&&!e.exception)&&!approvedException;
  }).map(e=>e.id);
}
function selfTest(){
  const p={id:'UX-001',category:'Navigation',origin:'existing-rule',review:'pending',title:'Test',scope:'UI',priority:'skal',rationale:'Test rationale',acceptance:['Do'],sources:['r'],checks:{automatic:['exact marker'],manual:[]}};
  const cat={schema:1,revision:1,review:'pending',asOf:'2027-01-01',sources:{r:{type:'project-rule',label:'Rule',url:'https://example.test/'}},principles:[p]};
  const e={id:p.id,applicability:'relevant',reason:'Changed',baseline:{status:'verified',markers:['exact marker'],limitation:'Scoped only'},manualReview:{state:'not-required',note:'No manual method'}};
  const rev={schema:1,catalogRevision:1,version:'1.2.3',scope:'Test scope',baseline:{version:'1.2.2',date:'2027-01-01',commit:'a'.repeat(40),runUrl:'https://github.com/frederiksen-b/grace-logbog/actions/runs/1'},entries:[e]};
  const rel={version:'1.2.3'};
  assert.equal(validate(cat,rev,rel).verified,1);
  assert.throws(()=>validate({...cat,principles:[p,p]},rev,rel),/Duplicate principle/);
  assert.throws(()=>validate(cat,{...rev,entries:[]},rel),/Every principle/);
  assert.throws(()=>validate(cat,{...rev,entries:[e,e]},rel),/Duplicate review/);
  assert.throws(()=>validate(cat,{...rev,version:'1.2.4'},rel),/Stale release/);
  assert.throws(()=>validate({...cat,review:'approved'},rev,rel),/pending catalogue/);
  assert.throws(()=>validate({...cat,principles:[{...p,review:'accepted'}]},rev,rel),/Owner decision/);
  assert.throws(()=>validate({...cat,principles:[{...p,checks:{...p.checks,manual:['Manual']}}]},rev,rel),/Manual checks remain/);
  assert.throws(()=>validate(cat,{...rev,entries:[{...e,reason:''}]},rel),/reason/);
  assert.throws(()=>validate(cat,{...rev,entries:[{...e,baseline:{...e.baseline,status:'deviation'}}]},rel),/remediation/);
  assert.throws(()=>validate(cat,{...rev,entries:[{...e,baseline:{...e.baseline,status:'not-tested'}}]},rel),/Untested/);
  assert.throws(()=>checkBaseline(rev,'not a PASS exact marker'),/Missing baseline evidence/);
  assert.equal(checkBaseline(rev,'2027-01-01T10:00:00Z PASS exact marker'),0);
  assert.match(report(cat,rev,rel,'PASS exact marker','success'),/fundet \(1\/1\)/);
  assert.match(report(cat,rev,rel,'PASS exact marker','failure'),/Ikke verificeret/);
  assert.match(report(cat,rev,rel,'nothing','success'),/Ingen matchende evidens/);
  assert.deepEqual(activeCheckGaps(cat,rev,'nothing','success'),[],'Draft catalogue cannot gate releases');
  const approved={...cat,review:'approved',approval:{revision:1,date:'2027-01-01',url:'https://example.test/approval',reason:'Whole catalogue approved'},principles:[{...p,review:'accepted',ownerDecision:{date:'2027-01-01',url:'https://example.test/approval',reason:'Owner approved'}}]};
  validate(approved,rev,rel);
  assert.throws(()=>validate({...approved,approval:undefined},rev,rel),/Explicit catalogue approval/);
  assert.throws(()=>validate({...approved,approval:{...approved.approval,revision:2}},rev,rel),/Stale catalogue approval/);
  assert.throws(()=>validate(approved,{...rev,entries:[{...e,manualReview:{state:'preflight-verified',note:'Not allowed',evidenceUrl:'https://example.test/check'}}]},rel),/limited to release lifecycle/);
  const lifecycleP={...approved.principles[0],id:'REL-002',checks:{automatic:['exact marker'],manual:['Check PR and live release']}};
  const lifecycleCat={...approved,principles:[lifecycleP]};
  const lifecycleE={...e,id:lifecycleP.id,baseline:{...e.baseline,status:'partial'},manualReview:{state:'preflight-verified',note:'Preparation checked; later steps pending',evidenceUrl:'https://example.test/check'}};
  const lifecycleRev={...rev,entries:[lifecycleE]};
  validate(lifecycleCat,lifecycleRev,rel);
  assert.deepEqual(activeCheckGaps(lifecycleCat,lifecycleRev,'PASS exact marker','success'),[]);
  assert.deepEqual(activeCheckGaps(lifecycleCat,lifecycleRev,'nothing','success'),['REL-002']);
  assert.deepEqual(activeCheckGaps(lifecycleCat,lifecycleRev,'PASS exact marker','failure'),['REL-002']);
  assert.match(report(lifecycleCat,lifecycleRev,rel,'PASS exact marker','success'),/Efter sammenfletning \(afventer\)/);
  assert.throws(()=>validate(lifecycleCat,{...lifecycleRev,entries:[{...lifecycleE,manualReview:{state:'verified',note:'Premature',evidenceUrl:'https://example.test/check'}}]},rel),/cannot be fully verified/);
  assert.throws(()=>validate(lifecycleCat,{...lifecycleRev,entries:[{...lifecycleE,applicability:'not-relevant',manualReview:{state:'not-relevant',note:'Skip'}}]},rel),/always relevant/);
  assert.deepEqual(activeCheckGaps(approved,rev,'nothing','success'),[p.id]);
  assert.deepEqual(activeCheckGaps(approved,rev,'PASS exact marker','success'),[]);
  assert.deepEqual(activeCheckGaps(approved,rev,'PASS exact marker','failure'),[p.id]);
  assert.deepEqual(activeCheckGaps(approved,{...rev,entries:[{...e,exception:{reason:'Known',remediation:'Fix',ownerApprovalUrl:'https://example.test/exception'}}]},'nothing','success'),[]);
  assert.throws(()=>validate(cat,{...rev,entries:[{...e,manualReview:{state:'verified',note:'Claim'}}]},rel),/No manual check/);
  assert.throws(()=>validate(cat,{...rev,entries:[{...e,manualReview:{state:'deviation',note:'Known'}}]},rel),/documented exception/);

  const html='<!-- grace-principles:start -->stale<!-- grace-principles:end -->';
  const generated=replace(html,cat,rev,rel);
  assert.notEqual(generated,html);assert.equal(replace(generated,cat,rev,rel),generated);
  assert.match(generated,/afventer godkendelse/);assert.match(generated,/data-evidence-version="1.2.2"/);
  assert.throws(()=>replace(generated+generated,cat,rev,rel),/exactly one/);
  assert.match(doc(cat,rev,rel),/### UX-001/);
}
function read() {
  const json=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
  return {catalog:json('docs/principles.json'),review:json('docs/release-principle-review.json'),release:json('release.json')};
}
if(require.main===module){
  selfTest();
  const {catalog,review,release}=read();
  const counts=validate(catalog,review,release);
  if(process.argv[2]==='--report'){
    const log=fs.existsSync(process.argv[3])?fs.readFileSync(process.argv[3],'utf8'):'';
    const outcome=process.argv[4]||'unknown';
    process.stdout.write(report(catalog,review,release,log,outcome));
    if(outcome==='success')assert.equal(activeCheckGaps(catalog,review,log,outcome).length,0,'Approved relevant principles require evidence or owner-approved deviations');
  }else if(process.argv[2]==='--check-baseline'){
    checkBaseline(review,fs.readFileSync(process.argv[3],'utf8'));
    console.log('PASS baseline principle evidence markers found in supplied log');
  }else{
    const htmlFile=path.join(root,'index.html'), docFile=path.join(root,'docs','principkatalog.md');
    const html=fs.readFileSync(htmlFile,'utf8'), expected=replace(html,catalog,review,release), md=doc(catalog,review,release);
    if(process.argv[2]==='--prepare'){
      fs.writeFileSync(htmlFile,expected);fs.writeFileSync(docFile,md);
    }else{
      assert.equal(html,expected,'Displayed principle snapshot is stale');
      assert.equal(fs.readFileSync(docFile,'utf8'),md,'Principle catalogue document is stale');
    }
    console.log('PASS principle catalogue, owner decisions and release-review validation: '+JSON.stringify(counts));
  }
}
module.exports={validate,block,replace,doc,report,checkBaseline,evidenceMatches,activeCheckGaps,read,selfTest};
