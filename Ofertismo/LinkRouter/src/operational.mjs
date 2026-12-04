import {knownCreative,T07_APPROVED_ADS} from './campaigns.mjs';
// Aggregate operational counters. No visitor identifiers, URLs, cookies or IPs are persisted.
import {dateInSaoPaulo} from './rotation.mjs';
export const STAGES=new Set(['landing_request','consent_accept','consent_decline','redirect_ok','redirect_unavailable','redirect_yes','redirect_no','redirect_unset','capi_pageview_accepted','capi_pageview_failed','capi_lead_accepted','capi_lead_failed']);
const SOURCES=new Set(['meta','team','telegram','social','direto','outro']);

export const DETAIL_KEYS=Object.freeze(['campaign_id','adset_id','ad_id','platform','placement']);
const ID=/^[0-9]{1,30}$/;
export function traffic(source,campaign,creative,params={},approved=T07_APPROVED_ADS){
 const s=SOURCES.has(source)?source:'outro',known=s==='meta'&&knownCreative(campaign,creative);
 const d={source:s,campaign:known?campaign:'',creative:known?creative:''};
 if(d.campaign!=='oft_t07')return d;
 const keys=DETAIL_KEYS.slice(0,3);
 const valid=keys.every(k=>typeof params[k]==='string'&&ID.test(params[k]));
 const entry=valid&&approved.find(a=>keys.every(k=>a[k]===params[k]));
 if(!entry)return d;
 for(const k of keys)d[k]=params[k];
 if(typeof params.platform==='string'&&typeof params.placement==='string'){
  const rawPlatform=params.platform.toLowerCase();
  const platform=rawPlatform==='facebook'?'fb':rawPlatform==='instagram'?'ig':rawPlatform;
  const placement=params.placement.trim().toLowerCase().replace(/[ -]+/g,'_');
  const pair=entry.pairs?.find(p=>p.platform===platform&&(p.placement===placement||p.aliases?.includes(placement)));
  if(pair){d.platform=pair.platform;d.placement=pair.placement;}
 }
 return d;
}
export function trafficFromUrl(url,approved=T07_APPROVED_ADS){
 const p=new URL(url).searchParams,origin=(p.get('origem')||p.get('utm_source')||'').toLowerCase().trim();
 let source='direto';
 if(['meta','facebook','instagram','fb','ig','metaads'].includes(origin)||(!origin&&p.has('fbclid')))source='meta';
 else if(['team','teamlanders','team-landers'].includes(origin))source='team';
 else if(['telegram','tg'].includes(origin))source='telegram';
 else if(['social','tiktok','youtube'].includes(origin))source='social';
 else if(origin)source='outro';
 return traffic(source,p.get('utm_campaign'),p.get('utm_content'),Object.fromEntries(p),approved);
}
export function redirectHref(d){
 const s=SOURCES.has(d.source)?d.source:'outro',p=new URLSearchParams();
 if(s==='meta'&&knownCreative(d.campaign,d.creative)){
  p.set('utm_campaign',d.campaign);p.set('utm_content',d.creative);
  for(const k of DETAIL_KEYS)if(d[k])p.set(k,d[k]);
 }
 return '/entrar/'+s+(p.size?'?'+p:'');
}
export function aggregateKeys(d,stage){
 const keys=[[d.source,d.campaign||'-',d.creative||'-',stage].join('|')];
 if(d.campaign==='oft_t07'&&d.campaign_id&&d.adset_id&&d.ad_id)keys.push(['detail-v1',d.source,d.campaign,d.creative,d.campaign_id,d.adset_id,d.ad_id,d.platform||'-',d.placement||'-',stage].join('|'));
 return keys;
}
export function eligibleRequest(request){
 const a=request.headers.get('user-agent')||'';
 const purpose=[request.headers.get('purpose'),request.headers.get('sec-purpose')].join(' ');
 return Boolean(a)&&!/(bot|crawler|spider|preview|facebookexternalhit|curl|headless|slackbot)/i.test(a)&&!/(prefetch|prerender)/i.test(purpose);
}
export function countStage(state,stage,dimensions={},now=new Date()){
 if(!STAGES.has(stage))return state;
 const d=traffic(dimensions.source,dimensions.campaign,dimensions.creative,dimensions);
 const day=dateInSaoPaulo(now),cutoff=dateInSaoPaulo(new Date(now.getTime()-89*86400000));
 const next={};
 for(const [key,row] of Object.entries(state||{}))if(/^\d{4}-\d{2}-\d{2}$/.test(key)&&key>=cutoff&&key<=day)next[key]={...row};
 const row=next[day]??={};
 for(const key of aggregateKeys(d,stage))row[key]=Math.min(Number.MAX_SAFE_INTEGER,(row[key]||0)+1);
 return next;
}
export function consentState(request){
 const choice=(request.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('oft_measure='))?.slice(12);
 return choice==='yes'?'yes':choice==='no'?'no':'unset';
}
export async function recordStage(env,request,stage,dimensions){
 if(new URL(request.url).origin!=='https://ofertismo.com.br'||!eligibleRequest(request)||!STAGES.has(stage))return;
 try{
  const stub=env.ROUTER_STATE.get(env.ROUTER_STATE.idFromName('ofertismo-main'));
  const result=await stub.fetch('https://router.local/internal/funnel',{method:'POST',body:JSON.stringify({stage,dimensions})});
  if(!result.ok)console.warn(JSON.stringify({component:'oft_operational',stage,outcome:'storage_rejected'}));
 }catch{try{console.warn(JSON.stringify({component:'oft_operational',stage,outcome:'storage_unavailable'}))}catch{}}
}
export async function readSmallJson(request,max=2048){
 if(!request.body||Number(request.headers.get('content-length')||0)>max)return null;
 const reader=request.body.getReader();const decoder=new TextDecoder();let size=0,s='';
 try{for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();return null;}s+=decoder.decode(value,{stream:true});}s+=decoder.decode();return JSON.parse(s);}catch{return null;}
}
