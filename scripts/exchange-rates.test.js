import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeLatest, crossRate, loadRates, normalizeHistory } from '../src/lib/exchangeRates.js';
const now = Date.parse('2026-12-23T12:00:00Z');
const primary = {result:'success',base_code:'USD',time_last_update_unix:now/1000,rates:{USD:1, INR:90, EUR:0.9, BAD:-1}};
const fallback = {base:'USD', date:'2026-12-23',rates:{INR:89,EUR:0.89}};
const response = data => ({ok:true,json:async()=>data});
const makeStorage = () => { let value = null; return {getItem:()=>value,setItem:(_,v)=>value=v}; };
test('validates source and computes cross rates; missing rate is not zero',()=>{
 const s=normalizeLatest(primary,'ExchangeRate-API',now);
 assert.equal(crossRate(s,'EUR','INR'),100);
 assert.equal(crossRate(s,'USD','AED'),null);
 assert.equal(crossRate(null,'USD','USD'),1);
 assert.throws(()=>normalizeLatest({...primary,rates:{USD:1,INR:0}},'ExchangeRate-API',now));
 assert.throws(()=>normalizeLatest({...primary,base_code:'EUR'},'ExchangeRate-API',now));
});
test('fallback, cache reuse, and dated offline response',async()=>{
 const storage=makeStorage(); let calls=0;
 const fetcher=async url=>{calls++; if(url.includes('open.er-api')) throw Error('offline'); return response(fallback)};
 const first=await loadRates({storage,fetcher,now});
 assert.equal(first.snapshot.source,'Frankfurter'); assert.equal(crossRate(first.snapshot,'USD','INR'),89);
 await loadRates({storage,fetcher,now}); assert.equal(calls,2);
 const offline=await loadRates({storage,fetcher:async()=>{throw Error('offline')},now,force:true});
 assert.equal(offline.offline,true);
 await assert.rejects(loadRates({storage,fetcher:async()=>{throw Error('offline')},now:now+8*86400000,force:true}));
});
test('filters and orders historical points',()=>{
 assert.deepEqual(normalizeHistory({rates:{'2026-12-23':{INR:89},'2026-12-22':{INR:88},'2026-12-21':{INR:0}}},'INR'),[{date:'2026-12-22',rate:88},{date:'2026-12-23',rate:89}]);
});
