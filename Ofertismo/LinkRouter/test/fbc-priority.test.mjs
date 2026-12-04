import {test} from 'node:test';
import assert from 'node:assert/strict';
import {issueTicket,verifyTicket,dispatchMeasurement} from '../src/measurement.mjs';
import {measurementRouter} from '../fixtures/measurement-router.mjs';
const origin='https://ofertismo.com.br';
const old='fb.2.1795620000000.OLD_FIXTURE';
const fbp='fb.2.1795620000000.123456';
const cases=[
['new POST click replaces old cookie','NEW_FIXTURE',old,'',true,'new'],
['same click preserves timestamp','OLD_FIXTURE',old,'',true,'old'],
['no fresh click preserves cookie','',old,'',true,'old'],
['invalid header preserves cookie','bad.click',old,'',true,'old'],
['new referer click replaces old cookie','',old,'NEW_FIXTURE',true,'new'],
['header precedence over referer','NEW_FIXTURE',old,'OTHER_FIXTURE',true,'new'],
['missing all IDs','','','',true,'none'],
['invalid cookie and new click','NEW_FIXTURE','invalid','',true,'new'],
['no consent','NEW_FIXTURE',old,'',false,'blocked'],
];
for(const [label,header,cookie,ref,consent,expected] of cases)test(label,async()=>{
 const env={META_CAPI_ENABLED:'true',META_CAPI_TOKEN:'fake',META_MEASUREMENT_SIGNING_KEY:'mock-signing-key-for-unit-tests-only',ROUTER_STATE:measurementRouter().binding};
 const t=await issueTicket('/',env),page=await verifyTicket(t,env);
 const h={origin,'user-agent':'Mozilla/5.0',cookie:'oft_measure='+(consent?'yes':'no')+'; _fbp='+fbp+(cookie?'; _fbc='+cookie:'')};
 if(header)h['x-oft-fbclid']=header;
 if(ref)h.referer=origin+'/?fbclid='+ref;
 let calls=0,event;
 const result=await dispatchMeasurement(new Request(origin+'/entrar/meta',{method:'POST',headers:h}),env,t,'Lead',async(_,init)=>{calls++;event=JSON.parse(init.body).data[0];return new Response('{"events_received":1}')});
 if(expected==='blocked'){assert.equal(calls,0);assert.equal(result.sent,false);return;}
 assert.equal(calls,1);assert.equal(result.sent,true);assert.equal(event.event_id,page.id+'_Lead');assert.equal(event.user_data.fbp,fbp);
 assert.equal(event.user_data.fbc,expected==='old'?old:expected==='new'?'fb.1.'+page.issuedAt*1000+'.NEW_FIXTURE':undefined);
});
