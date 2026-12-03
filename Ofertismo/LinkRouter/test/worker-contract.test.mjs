import {mkdtemp,cp,writeFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {issueTicket} from '../src/measurement.mjs';
// Run actual Worker and Durable Object source with a transactional in-memory storage.
// No Cloudflare bindings, no live Meta or WhatsApp requests.
const entry=new URL('../src/index.js',import.meta.url);
const code=(await readFile(entry,'utf8')).replace("import { DurableObject } from 'cloudflare:workers';","class DurableObject {constructor(ctx,env){this.ctx=ctx;this.env=env}}").replace(/from '(\.\/[^']+)'/g,(_,path)=>"from '"+new URL(path,entry).href+"'");
const {default:worker,LinkRouterState}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
function storage(){
 const rows=new Map();let tail=Promise.resolve();
 const tx={async get(k){return structuredClone(rows.get(k))},async put(k,v){rows.set(k,structuredClone(v))},async delete(k){for(const key of Array.isArray(k)?k:[k])rows.delete(key)},async list({prefix='',end,limit=Infinity}={}){return new Map([...rows.entries()].filter(([k])=>k.startsWith(prefix)&&(!end||k<end)).sort(([a],[b])=>a.localeCompare(b)).slice(0,limit).map(([k,v])=>[k,structuredClone(v)]))},async setAlarm(){}};
 return {...tx,transaction(fn){const r=tail.then(()=>fn(tx));tail=r.catch(()=>{});return r}};
}
const origin='https://ofertismo.com.br',op='12345678-1234-4abc-8abc-123456789abc',ua='Mozilla/5.0';
function setup(Worker=worker,Router=LinkRouterState){
 const objects=new Map(),waits=[];
 const env={ADMIN_TOKEN:'fixture-admin-token-not-real-123456',META_CAPI_ENABLED:'false',ROUTER_STATE:{idFromName:s=>s,get(id){if(!objects.has(id))objects.set(id,new Router({storage:storage()},{}));return {fetch:(url,init)=>objects.get(id).fetch(new Request(url,init))}}}};
 const ctx={waitUntil(p){waits.push(p)}};
 async function call(path,init={}){const result=await Worker.fetch(new Request(origin+path,{...init,headers:{'user-agent':ua,...init.headers}}),env,ctx);return result}
 async function flush(){await Promise.all(waits.splice(0))}
 async function configure(groups,limit=1){return call('/api/admin/config',{method:'POST',headers:{authorization:'Bearer '+env.ADMIN_TOKEN,'content-type':'application/json'},body:JSON.stringify({limit,groups})})}
 async function stats(){await flush();return (await call('/api/admin/config',{headers:{authorization:'Bearer '+env.ADMIN_TOKEN}})).json()}
 const auth={authorization:'Bearer '+env.ADMIN_TOKEN};
 async function admin(path,body){return call(path,{method:body?'POST':'GET',headers:{...auth,'content-type':'application/json'},body:body?JSON.stringify(body):undefined})}
 return {env,ctx,call,flush,configure,stats,objects,admin};
}
const groups=[{id:'g1',url:'https://chat.whatsapp.com/fixture1'},{id:'g2',url:'https://chat.whatsapp.com/fixture2'}];
test('worker reserves once under concurrent POST and GET fallback, counts consent categories separately',async()=>{
 const s=setup();assert.equal((await s.configure(groups)).status,200);
 const path='/entrar/meta?utm_campaign=oft_t03&utm_content=imagem_01';
 const init={method:'POST',headers:{origin,'content-type':'application/json',cookie:'oft_measure=no'},body:JSON.stringify({operation:op})};
 const [a,b]=await Promise.all([s.call(path,init),s.call(path+'&operation='+op,{headers:{cookie:'oft_measure=no'}})]);
 assert.equal(a.status,200);assert.equal((await a.json()).leadEventID,null);assert.equal(b.status,302);assert.equal(b.headers.get('location'),groups[0].url);
 const d=await s.stats();assert.equal(d.metrics.total,1);
 const row=Object.values(d.funnel)[0];assert.equal(row['meta|oft_t03|imagem_01|redirect_ok'],1);assert.equal(row['meta|oft_t03|imagem_01|redirect_no'],1);
});
test('landing and choice aggregate without marketing, strict POST origin, unavailable invite no Lead',async()=>{
 const s=setup();const landing=await s.call('/?origem=meta&utm_campaign=oft_t03&utm_content=imagem_01');
 assert.equal(landing.status,200);assert.match(await landing.text(),/href="\/entrar\/meta\?utm_campaign=oft_t03&amp;utm_content=imagem_01"/);
 const choice=await s.call('/api/operational/choice',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({choice:'no',source:'meta',campaign:'oft_t03',creative:'imagem_01'})});assert.equal(choice.status,204);
 const bad=await s.call('/entrar/meta',{method:'POST',headers:{origin:'https://else.example'},body:JSON.stringify({operation:op})});assert.equal(bad.status,403);
 const no=await s.call('/entrar/meta',{method:'POST',headers:{origin},body:JSON.stringify({operation:op})});assert.equal(no.status,503);
 const d=await s.stats();assert.equal(d.metrics.total,0);const row=Object.values(d.funnel)[0];assert.equal(row['meta|oft_t03|imagem_01|landing_request'],1);assert.equal(row['meta|oft_t03|imagem_01|consent_decline'],1);assert.equal(row['meta|-|-|redirect_unavailable'],1);
});
test('preview POST is isolated, never queries storage or sends to Meta',async()=>{
 const host='https://ofertismo-measurement-v4-20261126-ofertismo-link-router.porraloca42.workers.dev';
 const env={ROUTER_STATE:{get(){throw Error('must not access storage')}}},ctx={waitUntil(){throw Error('must not schedule')}};const ticket=op+'.preview';
 const r=await worker.fetch(new Request(host+'/entrar/meta',{method:'POST',headers:{origin:host,cookie:'oft_measure=yes'},body:JSON.stringify({operation:op,ticket})}),env,ctx);
 const data=await r.json();assert.equal(data.tracking,false);assert.equal(data.groupCounters,false);assert.equal(data.leadEventID,op+'_Lead');assert.equal(data.url,'/preview-redirect-done');
});
test('signed consented Lead uses same event ID after POST, never on failed redirect',async()=>{
 const s=setup();Object.assign(s.env,{META_CAPI_ENABLED:'true',META_CAPI_TOKEN:'fixture-token',META_MEASUREMENT_SIGNING_KEY:'fixture-signing-key-for-unit-tests-only'});
 const ticket=await issueTicket('/',s.env);const original=globalThis.fetch,payloads=[];
 globalThis.fetch=async(url,init)=>{assert.match(String(url),/^https:\/\/graph\.facebook\.com\//);payloads.push(JSON.parse(init.body));return new Response('{"events_received":1}')};
 try{
  const init={method:'POST',headers:{origin,cookie:'oft_measure=yes','x-oft-fbclid':'CLICK_FIXTURE','content-type':'application/json'},body:JSON.stringify({operation:op,ticket})};
  assert.equal((await s.call('/entrar/meta',init)).status,503);await s.flush();assert.equal(payloads.length,0);
  await s.configure(groups);const a=await s.call('/entrar/meta',init);assert.equal(a.status,200);const d=await a.json();await s.flush();assert.equal(d.leadEventID,ticket.split('.')[0]+'_Lead');assert.equal(payloads.length,1);assert.equal(payloads[0].data[0].event_id,d.leadEventID);assert.match(payloads[0].data[0].user_data.fbc,/CLICK_FIXTURE$/);
  await s.call('/entrar/meta',init);await s.flush();assert.equal(payloads.length,1);
 }finally{globalThis.fetch=original}
});

test('T07: recovery after two 503s preserves ID/time, does not reserve another group or send again after success',async()=>{
 const s=setup();Object.assign(s.env,{META_CAPI_ENABLED:'true',META_CAPI_TOKEN:'fixture-token',META_MEASUREMENT_SIGNING_KEY:'fixture-signing-key-for-unit-tests-only'});
 await s.configure(groups);const ticket=await issueTicket('/',s.env);const original=globalThis.fetch,payloads=[];
 globalThis.fetch=async(url,init)=>{assert.match(String(url),/^https:\/\/graph\.facebook\.com\//);payloads.push(JSON.parse(init.body).data[0]);return payloads.length<=2?new Response('{}',{status:503}):new Response('{"events_received":1}')};
 try{
  const path='/entrar/meta?utm_campaign=oft_t07&utm_content=imagem_01';
  const init={method:'POST',headers:{origin,cookie:'oft_measure=yes','content-type':'application/json'},body:JSON.stringify({operation:op,ticket})};
  assert.equal((await s.call(path,init)).status,200);await s.flush();assert.equal(payloads.length,2);
  assert.equal((await s.call(path,init)).status,200);await s.flush();assert.equal(payloads.length,3);
  assert.equal((await s.call(path,init)).status,200);await s.flush();assert.equal(payloads.length,3);
  assert.ok(payloads.every(p=>p.event_id===ticket.split('.')[0]+'_Lead'&&p.event_time===payloads[0].event_time));
  const d=await s.stats(),row=Object.values(d.funnel)[0];
  assert.equal(d.metrics.total,1);assert.equal(d.metrics.byCampaignCreative['oft_t07|imagem_01'],1);assert.equal(row['meta|oft_t07|imagem_01|redirect_ok'],1);
  assert.equal(row['meta|oft_t07|imagem_01|capi_lead_failed'],1);assert.equal(row['meta|oft_t07|imagem_01|capi_lead_accepted'],1);
 }finally{globalThis.fetch=original}
});
test('T07: no-consent visitor retains origin through SSR and GET, no marketing call',async()=>{
 const s=setup();await s.configure(groups);const original=globalThis.fetch;globalThis.fetch=async()=>{throw Error('external network forbidden')};
 try{
  const r=await s.call('/?utm_source=meta&utm_campaign=oft_t07&utm_content=imagem_01');
  assert.match(await r.text(),/href="\/entrar\/meta\?utm_campaign=oft_t07&amp;utm_content=imagem_01"/);
  const red=await s.call('/entrar/meta?utm_campaign=oft_t07&utm_content=imagem_01',{headers:{cookie:'oft_measure=no'}});
  assert.equal(red.status,302);assert.equal(red.headers.get('location'),groups[0].url);
  const d=await s.stats(),row=Object.values(d.funnel)[0];assert.equal(row['meta|oft_t07|imagem_01|landing_request'],1);assert.equal(row['meta|oft_t07|imagem_01|redirect_no'],1);
 }finally{globalThis.fetch=original}
});

test('synthetic approved ad tuple flows through landing, choice, pageview, redirect and separate breakdown',async()=>{
 const tmp=await mkdtemp(join(tmpdir(),'oft-t07-fixture-'));
 const tuple={campaign_id:'120000000000000001',adset_id:'120000000000000002',ad_id:'120000000000000003',pairs:[{platform:'fb',placement:'feed'}]};
 try{
  await cp(new URL('../src/',import.meta.url),join(tmp,'src'),{recursive:true});await writeFile(join(tmp,'package.json'),'{"type":"module"}');
  const registry=join(tmp,'src','campaigns.mjs'),old=await readFile(registry,'utf8');
  assert.ok(old.includes('T07_APPROVED_ADS=Object.freeze([])'));
  await writeFile(registry,old.replace('T07_APPROVED_ADS=Object.freeze([])','T07_APPROVED_ADS=Object.freeze('+JSON.stringify([tuple])+')'));
  const entry=pathToFileURL(join(tmp,'src','index.js'));
  const code=(await readFile(entry,'utf8')).replace("import { DurableObject } from 'cloudflare:workers';","class DurableObject {constructor(ctx,env){this.ctx=ctx;this.env=env}}").replace(/from '(\.\/[^']+)'/g,(_,path)=>"from '"+new URL(path,entry).href+"'");
  const mod=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
  const s=setup(mod.default,mod.LinkRouterState);await s.configure(groups);
  Object.assign(s.env,{META_CAPI_ENABLED:'true',META_CAPI_TOKEN:'fixture-token',META_MEASUREMENT_SIGNING_KEY:'fixture-signing-key-for-unit-tests-only'});
  const params=new URLSearchParams({utm_campaign:'oft_t07',utm_content:'imagem_01',campaign_id:tuple.campaign_id,adset_id:tuple.adset_id,ad_id:tuple.ad_id,platform:'fb',placement:'feed'});
  const landing=await s.call('/?utm_source=meta&'+params);
  const html=await landing.text();
  assert.ok(html.includes('href="/entrar/meta?'+params.toString().replaceAll('&','&amp;')+'"'));
  const d={source:'meta',campaign:'oft_t07',creative:'imagem_01',campaign_id:tuple.campaign_id,adset_id:tuple.adset_id,ad_id:tuple.ad_id,platform:'fb',placement:'feed'};
  assert.equal((await s.call('/api/operational/choice',{method:'POST',headers:{origin},body:JSON.stringify({choice:'no',...d})})).status,204);
  const ticket=await issueTicket('/',s.env),original=globalThis.fetch;
  globalThis.fetch=async()=>new Response('{"events_received":1}');
  try {
   const h=Object.fromEntries(Object.entries(d).map(([k,v])=>['x-oft-'+k,v]));
   assert.equal((await s.call('/api/measurement/pageview',{method:'POST',headers:{origin,referer:origin+'/',cookie:'oft_measure=yes',...h},body:ticket})).status,204);
   await s.flush();
   assert.equal((await s.call('/entrar/meta?'+params,{method:'POST',headers:{origin,cookie:'oft_measure=no'},body:JSON.stringify({operation:op})})).status,200);
  }finally{globalThis.fetch=original}
  const stats=await s.stats(),row=Object.values(stats.funnel)[0],base='meta|oft_t07|imagem_01|',detail='detail-v1|'+base+tuple.campaign_id+'|'+tuple.adset_id+'|'+tuple.ad_id+'|fb|feed|';
  for(const stage of ['landing_request','consent_decline','capi_pageview_accepted','redirect_ok','redirect_no']){assert.equal(row[base+stage],1);assert.equal(row[detail+stage],1)}
  assert.equal(stats.metrics.total,1);assert.equal(stats.metrics.byCampaignCreative['oft_t07|imagem_01'],1);
  const invalid=await s.call('/?utm_source=meta&'+params.toString().replace(tuple.ad_id,'9999'));
  assert.ok(!(await invalid.text()).includes('ad_id=9999'));
 }finally{await rm(tmp,{recursive:true,force:true})}
});

const t07Path='/entrar/meta?utm_campaign=oft_t07&utm_content=imagem_01';
test('T07 uses shared group and cap, maintains attribution',async()=>{
 const s=setup();await s.configure(groups,2);
 const old='/entrar/meta?utm_campaign=oft_t06&utm_content=video_01';
 assert.equal((await s.call(old)).headers.get('location'),groups[0].url);
 assert.equal((await s.call(t07Path)).headers.get('location'),groups[0].url);
 assert.equal((await s.call(t07Path)).headers.get('location'),groups[1].url);
 assert.equal((await s.call(old)).headers.get('location'),groups[1].url);
 assert.equal((await s.call(t07Path)).status,503);
 const d=await s.stats(),row=Object.values(d.funnel)[0];
 assert.equal(d.metrics.total,4);assert.deepEqual(d.metrics.byGroup,{g1:2,g2:2});
 assert.equal(d.metrics.byCampaignCreative['oft_t07|imagem_01'],2);
 assert.equal(d.metrics.byCampaignCreative['oft_t06|video_01'],2);
 assert.equal(row['meta|oft_t07|imagem_01|redirect_ok'],2);
 assert.equal(row['meta|oft_t07|imagem_01|redirect_unavailable'],1);
});
test('T07 shared POST and GET fallback reserves once',async()=>{
 const s=setup();await s.configure(groups);
 const init={method:'POST',headers:{origin},body:JSON.stringify({operation:op})};
 const [a,b]=await Promise.all([s.call(t07Path,init),s.call(t07Path+'&operation='+op)]);
 assert.equal(a.status,200);assert.equal((await a.json()).url,groups[0].url);
 assert.equal(b.status,302);assert.equal(b.headers.get('location'),groups[0].url);
 const d=await s.stats();assert.equal(d.metrics.total,1);assert.equal(d.metrics.byCampaignCreative['oft_t07|imagem_01'],1);
});
test('T07 shared rotation empty returns unavailable',async()=>{
 const s=setup();assert.equal((await s.call(t07Path)).status,503);
 const d=await s.stats();assert.equal(d.metrics.total,0);assert.equal(Object.values(d.funnel)[0]['meta|oft_t07|imagem_01|redirect_unavailable'],1);
});
test('retired exclusive routes cannot write, shared admin preserved',async()=>{
 const s=setup();assert.equal((await s.admin('/api/admin/t07',{limit:1,groups})).status,404);
 assert.equal((await s.admin('/api/admin/t07-observation',{group:'g1'})).status,404);
 assert.equal((await s.configure(groups)).status,200);
 const html=await(await s.call('/admin')).text();
 assert.ok(!html.includes('Fila exclusiva T07'));assert.ok(html.includes('Todas as campanhas usam esta mesma fila'));
 assert.equal((await s.call(t07Path)).headers.get('location'),groups[0].url);
});
