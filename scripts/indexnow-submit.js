import fs from 'node:fs/promises';
import {setTimeout as wait} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';
const origin='https://sohelix.com';
const key=(await fs.readFile(new URL('./indexnow-key.txt',import.meta.url),'utf8')).trim();
const stateFile='.indexnow-state/manifest.json';
const expected=process.env.EXPECT_COMMIT||'';
const canonical=url=>{
  const u=new URL(url);
  return u.origin===origin&&!u.search&&!u.hash&&u.pathname.endsWith('/');
};
async function readLive(path){
  const r=await fetch(origin+path,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Error(path+' returned HTTP '+r.status);
  return r.text();
}
let live;
for (let n=0;n<(expected?24:1);n++){
  try {
    live=JSON.parse(await readLive('/indexnow-manifest.json'));
    if(live.version!==1||!live.pages||Object.keys(live.pages).length<90)throw Error('Invalid production manifest');
    if(expected&&live.commit!==expected)throw Error('Cloudflare has not deployed this commit yet');
    break;
  } catch(e){live=null;if(n===(expected?23:0))throw e;console.log(e.message);await wait(15000);}
}
const sitemap=[...(await readLive('/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort();
const urls=Object.keys(live.pages).sort();
if(JSON.stringify(sitemap)!==JSON.stringify(urls)||!urls.every(canonical))throw Error('Manifest does not match canonical production sitemap');
if((await readLive('/'+key+'.txt')).trim()!==key)throw Error('IndexNow key missing or invalid on production');
let previous={pages:{}};
try{previous=JSON.parse(await fs.readFile(stateFile,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e;}
const changed=urls.filter(url=>previous.pages[url]!==live.pages[url]);
const removed=Object.keys(previous.pages).filter(url=>canonical(url)&&!Object.hasOwn(live.pages,url));
const urlList=[...new Set([...changed,...removed])];
if(urlList.length){
  const response=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},body:JSON.stringify({host:'sohelix.com',key,keyLocation:origin+'/'+key+'.txt',urlList}),signal:AbortSignal.timeout(30000)});
  if(![200,202].includes(response.status))throw Error('IndexNow rejected request: HTTP '+response.status+' '+(await response.text()).slice(0,200));
  console.log('IndexNow accepted '+urlList.length+' URLs (HTTP '+response.status+'). This is not an indexing guarantee.');
}else console.log('No changed or removed URLs; no IndexNow request needed.');
await fs.mkdir('.indexnow-state',{recursive:true});
await fs.writeFile(stateFile,JSON.stringify(live));
