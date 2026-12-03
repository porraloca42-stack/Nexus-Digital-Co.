export const LEASE_MS=30000,MAX_BATCHES=2,MAX_AGE_MS=3600000;
export function claim(previous,{now,eventTime,nonce,consent}){
 if(consent!==true)return {ok:false,reason:'no_consent'};
 if(!Number.isSafeInteger(now)||!Number.isSafeInteger(eventTime)||eventTime<=0||eventTime*1000>now+5000||now-eventTime*1000>MAX_AGE_MS||typeof nonce!=='string'||!nonce)return {ok:false,reason:'invalid'};
 if(previous===true||previous?.state==='sent')return {ok:false,reason:'already_reserved_or_sent'};
 if(previous?.state==='failed'&&!previous.retryable)return {ok:false,reason:'terminal'};
 if(previous?.state==='pending'&&previous.leaseUntil>now)return {ok:false,reason:'in_flight'};
 if(previous&&!['pending','failed'].includes(previous.state))return {ok:false,reason:'invalid_state'};
 const originalTime=previous?.eventTime??eventTime;
 if(now-originalTime*1000>MAX_AGE_MS)return {ok:false,reason:'expired'};
 const batches=(previous?.batches??0)+1;
 if(batches>MAX_BATCHES)return {ok:false,reason:'exhausted'};
 return {ok:true,record:{state:'pending',eventTime:originalTime,batches,nonce,leaseUntil:now+LEASE_MS}};
}
export function finish(previous,{nonce,result}){
 if(previous?.state!=='pending'||previous.nonce!==nonce)return {ok:false,reason:'stale_completion'};
 const sent=result?.sent===true;
 const retryable=!sent&&result?.retryable===true&&previous.batches<MAX_BATCHES;
 return {ok:true,record:{state:sent?'sent':'failed',eventTime:previous.eventTime,batches:previous.batches,retryable}};
}
export function classifyCapi({status,ok,eventsReceived,retryAfter,transportError=false}){
 if(ok===true&&eventsReceived===1)return {sent:true,retryable:false};
 return {sent:false,retryable:transportError||([500,502,503,504].includes(status)&&!retryAfter)};
}
