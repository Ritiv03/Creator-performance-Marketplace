/* eslint-disable @typescript-eslint/no-require-imports */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const Module=require('node:module');
const resolve=Module._resolveFilename;
Module._resolveFilename=function(name,...args){return resolve.call(this,name.startsWith('@/')?path.join(__dirname,'../src',name.slice(2)):name,...args);};
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
function storage(){const map=new Map();return {get length(){return map.size;},key:i=>[...map.keys()][i]??null,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),clear:()=>map.clear()};}
Object.defineProperty(globalThis,'localStorage',{value:storage(),configurable:true});
Object.defineProperty(globalThis,'sessionStorage',{value:storage(),configurable:true});
const {auth}=require('../src/services/mock/auth.ts');
const {brandService,blank}=require('../src/features/campaigns/service.ts');
const {creatorService}=require('../src/features/creator/service.ts');
const {submissionService}=require('../src/features/submissions/service.ts');
const {wallet,earnings,saveFinance}=require('../src/features/finance/service.ts');
const {notices,saveTickets,markRead,readIds}=require('../src/features/support/service.ts');
test('isolated mock marketplace journey',async()=>{
 const brand=await auth.login('brand@example.test','Demo1234!');
 await auth.onboard({'Business name':'Test brand'});auth.logout();
 await assert.rejects(auth.login(brand.email,'wrong'));
 const creator=await auth.register('Test creator','test@example.test','Demo1234!','creator');
 await assert.rejects(auth.verify('000000'));await auth.verify('123456');await auth.onboard({niche:'Art'});
 const c={...blank,id:'test',title:'Test campaign',status:'Active',budget:100,rate:0.5};
 brandService.save(brand.email,{funds:500,profile:{},campaigns:[c]});
 const op=creatorService.opportunities().find(x=>x.campaign.id==='test');creatorService.apply(creator,op);assert.throws(()=>creatorService.apply(creator,op));
 const data=brandService.read(brand.email);data.campaigns[0].applications[0].status='Accepted';brandService.save(brand.email,data);
 assert.equal(submissionService.eligible(creator.email).length,1);
 submissionService.save([{id:'s',brandEmail:brand.email,creatorEmail:creator.email,campaignId:'test',title:'Test',url:'https://example.test/video',evidence:'',status:'Approved',note:'',views:500,engagements:20,eligible:300,verification:'Verified',created:'2026-01-01'}]);
 assert.equal(wallet(brand.email).spent,10000);assert.equal(wallet(brand.email).available,40000);assert.equal(earnings(creator.email).available,10000);
 saveFinance(creator.email,{method:'Demo',deposits:[],withdrawals:[{id:'w',amount:1000,method:'Demo',date:'2026-01-01',status:'Requested'}]});assert.equal(earnings(creator.email).available,9000);
 saveTickets([{id:'t',email:creator.email,subject:'Test',body:'Test',date:'2026-01-01',status:'Resolved',reply:'Done'}]);const n=notices(creator);assert.ok(n.some(x=>x.category==='Support'));markRead(creator.email,n.map(x=>x.id));assert.equal(readIds(creator.email).length,n.length);
 auth.logout();assert.equal(auth.session(),null);
});
