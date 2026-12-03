import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const entry=new URL('../src/index.js',import.meta.url);
const code=(await readFile(entry,'utf8')).replace("import { DurableObject } from 'cloudflare:workers';","class DurableObject {constructor(ctx,env){this.ctx=ctx;this.env=env}}").replace(/from '(\.\/[^']+)'/g,(_,path)=>"from '"+new URL(path,entry).href+"'");
export const {LinkRouterState}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
export function measurementRouter({expectedId,failAlarm=false,failFinish=false}={}){
 const rows=new Map(),objects=new Map();let tail=Promise.resolve();
 const storage={async get(k){return structuredClone(rows.get(k))},async put(k,v){rows.set(k,structuredClone(v))},async delete(k){for(const key of Array.isArray(k)?k:[k])rows.delete(key)},async setAlarm(){if(failAlarm)throw Error('fixture alarm failure')},transaction(fn){const r=tail.then(()=>fn(storage));tail=r.catch(()=>{});return r}};
 const binding={idFromName:s=>s,get(id){if(expectedId)assert.equal(id,expectedId);if(!objects.has(id))objects.set(id,new LinkRouterState({storage},{}));return {fetch:(url,init)=>{if(failFinish&&url.endsWith('measurement-finish'))throw Error('fixture finish failure');return objects.get(id).fetch(new Request(url,init))}}}};
 return {binding,rows,objects,storage};
}
