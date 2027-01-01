'use strict';
// Read-only audit of app-authored copy. No parsing or modification of stored/user data.
// Node 24 includes Acorn. Use its parser in a development-only process, fail closed
// if Node removes it; no runtime app dependency or external installation.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
if(!process.execArgv.includes('--expose-internals')){
 execFileSync(process.execPath,['--expose-internals',__filename],{stdio:'inherit'});
 process.exit(0);
}
const acorn=require('internal/deps/acorn/acorn/dist/acorn');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
// Exact expression-level exemptions for the existing data delimiters and MIME types.
// A new exemption needs a documented reason. Never exempt a whole UI module.
const exceptions=[
 ['grace-app.js',";","$('port-edit-aliases').value.split(';')",'Alias input grammar'],
 ['grace-app.js','text/csv;charset=utf-8',"download(GraceVessel.filename+'-Companion-sejladser-'+csvTimestamp()+'.csv','text/csv;charset=utf-8',GraceLog.csv(GraceLog.filterTrips(entries)))",'Voyage CSV MIME'],
 ['grace-app.js','text/csv;charset=utf-8',"download(GraceVessel.filename+'-Companion-optankninger-'+csvTimestamp()+'.csv','text/csv;charset=utf-8','\\uFEFF'+rows.map(r=>r.map(cell).join(';')).join('\\r\\n'))",'Fuel CSV MIME'],
 ['grace-app.js',";","r.map(cell).join(';')",'Fuel CSV delimiter'],
 ['grace-core.js',";","csvColumns.map(c=>csvCell(c[0])).join(';')",'Voyage CSV header'],
 ['grace-core.js',";","csvColumns.map(c=>csvCell(csvValue(e,c[1]))).join(';')",'Voyage CSV delimiter'],
 ['grace-port-view.js',"; ","p?.aliases?.join('; ')",'Alias editor serialization'],
 ['trip-sync.mjs','Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang · ',"fullAvailable===false?'Sejladser er synkroniseret; øvrige registre afventer Firebase-adgang · ':'Sejladser er synkroniseret · '",'Legacy fixed status normalized at the presentation boundary and tested in both languages','ConditionalExpression']
];
function decoded(value){
 // Avoid treating the delimiter of an HTML entity as prose punctuation.
 // Encoded semicolons are still semicolons to the reader.
 return value.replace(/&(?:semi|#0*59|#x0*3b);/gi,';')
  .replace(/&(?:amp|lt|gt|quot|apos|nbsp);/gi,'');
}
function inspectJS(file,source,allowed=[]){
 const ast=acorn.parse(source,{ecmaVersion:'latest',sourceType:file.endsWith('.mjs')?'module':'script',locations:true});
 const hits=[],used=new Set();
 function visit(node,parent){
  if(!node||typeof node.type!=='string')return;
  const value=node.type==='Literal'&&typeof node.value==='string'?node.value:node.type==='TemplateElement'?node.value.cooked??node.value.raw:null;
  if(value!==null&&decoded(value).includes(';')){
   const idx=allowed.findIndex(([f,v,expr,reason,type='CallExpression'])=>f===file&&v===value&&parent?.type===type&&source.slice(parent.start,parent.end)===expr);
   if(idx>=0&&!used.has(idx))used.add(idx);
   else hits.push(file+':'+node.loc.start.line+' '+value.trim().slice(0,100));
  }
  for(const entry of Object.values(node)){
   if(Array.isArray(entry))entry.forEach(child=>visit(child,node));
   else if(entry&&typeof entry==='object')visit(entry,node);
  }
 }
 visit(ast,null);
 return {hits,used:[...used]};
}
assert.equal(inspectJS('fixture.js',"let a=1; /* ; */ const r=/[;]/; const x='A &amp; B';").hits.length,0);
assert.equal(inspectJS('fixture.js',"const a='A; B', b=\u0060A; \u0024{a}\u0060, c='A\\u003b B', d='A&#59; B';").hits.length,4);
assert.equal(inspectJS('grace-core.js',"const bad=';';").hits.length,1);
const files=fs.readdirSync(root).filter(f=>/\.(?:html|js|mjs|css|webmanifest)$/.test(f));
let hits=[],used=new Set(),examples=0,jsCount=0,htmlCount=0;
for(const file of files){
 const source=read(file);
 if(/\.(?:js|mjs)$/.test(file)){
  const result=inspectJS(file,source,exceptions);jsCount++;
  hits.push(...result.hits);result.used.forEach(i=>used.add(i));
 }else if(file.endsWith('.html')){
  const result=JSON.parse(execFileSync('python3',[path.join(__dirname,'copy-audit-html.py'),path.join(root,file)],{encoding:'utf8'}));
  htmlCount++;examples+=result.examples;hits.push(...result.hits.map(h=>file+':'+h));
 }else if(file.endsWith('.css')){
  // CSS declarations need semicolons. Only literal strings displayed by content: are copy.
  for(const m of source.matchAll(/\bcontent\s*:\s*([^}]+)/g)){
   const value=m[1].match(/^(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/);
   if(value&&decoded(value[0]).includes(';'))hits.push(file+': content '+value[0]);
  }
 }else{
  const manifest=JSON.parse(source);
  for(const name of ['name','short_name','description'])if(typeof manifest[name]==='string'&&manifest[name].includes(';'))hits.push(file+':'+name);
 }
}
assert.equal(examples,1,'Expected one explicitly excluded technical Firestore example');
assert.equal(used.size,exceptions.length,'Stale or changed technical semicolon exception');
assert.deepEqual(hits,[],'App-authored text contains unexpected semicolons');
console.log('PASS app copy audit: '+htmlCount+' HTML file, '+jsCount+' JavaScript modules, CSS generated copy and manifest. '+'7 technical literals, one normalized legacy status and one Firestore example preserved, self-tests passed');
