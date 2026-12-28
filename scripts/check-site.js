import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=path=>fs.readFileSync(path,'utf8');
const sitemap=read('dist/sitemap.xml');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
assert.ok(urls.length > 90, 'Missing sitemap URLs');
assert.equal(urls.length,new Set(urls).size,'Duplicate sitemap URL');
for (const legal of ['privacy-policy','terms']) assert.ok(urls.includes('https://sohelix.com/'+legal+'/'), 'Missing legal page: '+legal);
assert.ok(!urls.includes('https://sohelix.com/disclaimer/'), 'Noindex disclaimer must stay out of sitemap');

const toolSource=read('src/constants/tools.ts');
const expectedTools=[...toolSource.matchAll(/^\s+slug:\s*['"]([^'"]+)['"]/gm)].map(([,slug])=>'https://sohelix.com/tools/'+slug+'/').sort();
assert.deepEqual(urls.filter(url=>new URL(url).pathname.startsWith('/tools/')).sort(),expectedTools,'Sitemap tool coverage differs from source catalog');
const attribute=(tag,name)=>tag.match(new RegExp('(?:^|\\s)'+name+'="([^"]*)"','i'))?.[1];
const directory=read('dist/llms.txt');
assert.match(directory,/^# Sohelix/);
for(const url of expectedTools) assert.ok(directory.includes(']('+url+')'), 'Missing AI directory URL: '+url);
const advertisedToolUrls=[...directory.matchAll(/\]\((https:\/\/sohelix\.com\/tools\/[^)]+)\)/g)].map(([,url])=>url).sort();
assert.deepEqual(advertisedToolUrls,expectedTools,'llms.txt must match the tool catalog');
assert.match(read('dist/robots.txt'),/User-agent: OAI-SearchBot/);
assert.match(read('dist/robots.txt'),/User-agent: PerplexityBot/);
assert.match(read('dist/ads.txt'),/^google\.com, pub-8483550362854642, DIRECT, f08c47fec0942fa0/m);
const redirects = read('dist/_redirects');
const redirectRows=redirects.split(/\r?\n/).filter(line=>line.trim()&&!line.trim().startsWith('#')).map(line=>line.trim().split(/\s+/));
const redirectMap=new Map(redirectRows.map(([source,target,status])=>[source,{target,status}]));
const sitemapPaths=new Set(urls.map(url=>new URL(url).pathname));
const outbound=new Map();
const uniqueTitles=new Set(), uniqueDescriptions=new Set();
for(const url of urls){
  const route=new URL(url);
  assert.equal(route.origin,'https://sohelix.com');
  assert.ok(route.pathname.endsWith('/'));
  const html=read('dist'+route.pathname+'index.html');
  assert.ok(html.includes('data-prerendered="true"'), 'Missing prerender: '+url);
  assert.doesNotMatch(html, /<div hidden id="S:|<!--\$\?-->|<!--\$!-->/, 'Unresolved streamed HTML: '+url);
  const head=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(head,'Missing HTML head: '+url);
  assert.equal([...head.matchAll(/<meta\b[^>]*name="google-adsense-account"[^>]*content="ca-pub-8483550362854642"[^>]*>/g)].length,1,'Missing or duplicated AdSense verification tag: '+url);
  const canonicals=[...head.matchAll(/<link\b[^>]*>/gi)].map(([tag])=>tag).filter(tag=>attribute(tag,'rel')==='canonical');
  assert.equal(canonicals.length,1,'Expected exactly one canonical link: '+url);
  assert.equal(attribute(canonicals[0],'href'),url,'Wrong canonical destination: '+url);
  const metaTags=[...head.matchAll(/<meta\b[^>]*>/gi)].map(([tag])=>tag);
  const robots=metaTags.filter(tag=>attribute(tag,'name')==='robots');
  assert.equal(robots.length,1,'Expected one robots meta tag: '+url);
  assert.doesNotMatch(attribute(robots[0],'content')||'',/\b(?:noindex|none)\b/i,'Non-indexable sitemap page: '+url);
  const og=metaTags.filter(tag=>attribute(tag,'property')==='og:url');
  assert.equal(og.length,1,'Expected one Open Graph URL: '+url);
  assert.equal(attribute(og[0],'content'),url,'Open Graph canonical mismatch: '+url);
  const title=html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1];
  const desc=html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/)?.[1];
  assert.ok(title && !uniqueTitles.has(title),'Missing or duplicate title: '+url); uniqueTitles.add(title);
  assert.ok(desc && !uniqueDescriptions.has(desc),'Missing or duplicate description: '+url); uniqueDescriptions.add(desc);
  assert.ok(!html.match(/name="robots" content="noindex/i), 'Noindex in sitemap: '+url);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, "Expected one primary heading: "+url);
  const destinations=new Set();
  outbound.set(route.pathname,destinations);
  // Prevent broken or redirecting internal page links from reaching production.
  for (const [,href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const target = new URL(href.replaceAll('&amp;', '&'), url);
    if (target.origin !== route.origin) continue;
    const pathname = target.pathname;
    assert.ok(!redirectMap.has(pathname), 'Internal link points to redirect: '+href+' from '+url);
    if (sitemapPaths.has(pathname) && pathname!==route.pathname) destinations.add(pathname);
    if (pathname.split('/').pop()?.includes('.')) {
      assert.ok(fs.existsSync('dist'+pathname), 'Missing internal file: '+href+' from '+url);
    } else {
      assert.ok(pathname.endsWith('/'), 'Noncanonical internal link: '+href+' from '+url);
      assert.ok(fs.existsSync('dist'+pathname+'index.html'), 'Broken internal route: '+href+' from '+url);
    }
  }
  const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(([,schema])=>JSON.parse(schema));
  for(const schema of schemas.filter(s=>s['@type']==='FAQPage')) assert.ok(schema.mainEntity.length>0,'Empty FAQ schema: '+url);
  if(route.pathname.startsWith('/tools/')){
    const faq=schemas.find(s=>s['@type']==='FAQPage');
    assert.ok(faq?.mainEntity.length>=3,'Fewer than three FAQs: '+url);
    const visibleQuestions=[...html.matchAll(/<details\b/g)].length;
    assert.ok(visibleQuestions>=faq.mainEntity.length,'Missing visible FAQ questions: '+url);
  }
}
const missing=read('dist/404.html');
assert.match(missing,/noindex/);
assert.match(missing,/Page not found/);
assert.ok(!fs.existsSync('dist/404/index.html'));
assert.match(read('dist/_headers'),/immutable/);
assert.match(redirects,/301/);
const depth=new Map([['/',0]]);
const queue=['/'];
for (let i=0;i<queue.length;i++) {
  const page=queue[i];
  for (const destination of outbound.get(page) ?? []) {
    if (!depth.has(destination)) {
      depth.set(destination,depth.get(page)+1);
      queue.push(destination);
    }
  }
}
for (const pathname of sitemapPaths) {
  assert.ok(depth.has(pathname), 'Orphan sitemap page: '+pathname);
  if (pathname.startsWith('/tools/')) assert.ok(depth.get(pathname)<=2, 'Tool is more than two clicks from homepage: '+pathname);
}
for (const slug of ['pdf-metadata-viewer','unlock-pdf','random-number-generator']) {
  const pathname='/tools/'+slug+'/';
  const inbound=[...outbound.values()].filter(links=>links.has(pathname)).length;
  assert.ok(inbound>=5, 'Too few distinct internal linking pages for '+pathname+': '+inbound);
}

assert.equal(redirectMap.size,redirectRows.length,'Duplicate redirect source');
for(const [source,{target,status}] of redirectMap){
  assert.equal(status,'301','Expected permanent redirect: '+source);
  const destination=new URL(target,'https://sohelix.com');
  assert.equal(destination.origin,'https://sohelix.com','Unexpected external redirect: '+source);
  assert.ok(urls.includes(destination.origin+destination.pathname),'Redirect must lead to a sitemap destination: '+source);
  assert.ok(!redirectMap.has(destination.pathname),'Redirect chain or loop: '+source);
  assert.ok(!urls.includes('https://sohelix.com'+source),'Redirect source in sitemap: '+source);
}
const router=read('src/routes.tsx');
const legacyVariants=[...router.matchAll(/\{ path: '(\/[^']+\/)', element: <SuspenseWrapper><ToolPage slug="([^"]+)" \/><\/SuspenseWrapper> \}/g)];
for(const [,source,slug] of legacyVariants){
  for(const variant of [source,source.slice(0,-1)]) {
    assert.equal(redirectMap.get(variant)?.target,'/tools/'+slug+'/','Missing legacy tool redirect: '+variant);
  }
}
for (const old of ['/privacy','/terms-and-conditions','/contact-us','/about-us','/home','/tools','/tools/jpg-to-webp']) {
  for (const suffix of ['', '/']) {
    const line = redirects.split('\n').find(line => line.startsWith(old+suffix+' '));
    assert.ok(line?.endsWith(' 301'), 'Missing legacy redirect: '+old+suffix);
    assert.ok(fs.existsSync('dist'+line.split(' ')[1]+'index.html'), 'Missing redirect destination: '+line);
  }
}
assert.doesNotMatch(read('dist/index.html'),/<script[^>]+googletagmanager/);
console.log('Validated '+urls.length+' canonical sitemap URLs, static HTML, JSON-LD, 404, redirects, cache headers and opt-in analytics.');
const manifest=JSON.parse(read('dist/indexnow-manifest.json'));
assert.deepEqual(Object.keys(manifest.pages).sort(),urls.sort());
assert.ok(Object.values(manifest.pages).every(x=>/^[0-9a-f]{64}$/.test(x)));
const indexNowKey=read('scripts/indexnow-key.txt').trim();
assert.equal(read('dist/'+indexNowKey+'.txt').trim(),indexNowKey);
