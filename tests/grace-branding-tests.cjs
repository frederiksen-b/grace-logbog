'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8'),html=read('index.html'),src=read('webapp.js');
const heading=html.match(/<h1><span data-en="About">Om<\/span> <span data-app-name>([^<]+)<\/span><\/h1>/);
assert.ok(heading,'Only app name dynamically bound; translate prefix independently');
const sidebar={textContent:'Grace Companion'},about={textContent:heading[1]},elements=new Map(),document={title:'Grace Companion',querySelectorAll:s=>s==='[data-app-name]'?[sidebar,about]:[]};
const context=vm.createContext({document,localStorage:{getItem:()=>null},get:k=>{if(!elements.has(k))elements.set(k,{});return elements.get(k)},fields:['vessel','type','call','mmsi'],formatMmsi:x=>x,spoken:x=>x});
vm.runInContext(read('vessel-identity.js')+'\n'+src.slice(src.indexOf('function renderProfile('),src.indexOf('const profileStatus')),context);
for (const [vessel,expected] of [['Fiktiv Testbåd','Fiktiv Testbåd Companion'],['<Fiktiv>','<Fiktiv> Companion'],['','Grace Companion']]){
 context.profile={vessel,type:'Test',call:'TEST',mmsi:'123456789'};
 vm.runInContext('renderProfile(profile)',context);
 assert.equal(document.title,expected);assert.equal(sidebar.textContent,expected);assert.equal(about.textContent,expected);
 assert.equal(vm.runInContext('GraceVessel.profileKey',context),'Grace.Companion.VesselProfile.v1');
}
assert.match(html,/<a href="https:\/\/frederiksen-b.github.io\/grace-logbog\/">Grace Companion<\/a>/);
assert.match(read('grace-preferences.js'),/\[data-app-name\]/);
console.log('PASS #181 actual profile renderer binds About title and sidebar consistently; fixed distribution and protected names preserved');
