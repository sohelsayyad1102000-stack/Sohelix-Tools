import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=path=>fs.readFileSync(path,'utf8');
const sitemap=read('dist/sitemap.xml');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
assert.ok(urls.length > 90, 'Missing sitemap URLs');
assert.equal(urls.length,new Set(urls).size,'Duplicate sitemap URL');
for (const legal of ['privacy-policy','terms']) assert.ok(urls.includes('https://sohelix.com/'+legal+'/'), 'Missing legal page: '+legal);
assert.ok(!urls.includes('https://sohelix.com/disclaimer/'), 'Noindex disclaimer must stay out of sitemap');

const uniqueTitles=new Set(), uniqueDescriptions=new Set();
for(const url of urls){
  const route=new URL(url);
  assert.equal(route.origin,'https://sohelix.com');
  assert.ok(route.pathname.endsWith('/'));
  const html=read('dist'+route.pathname+'index.html');
  assert.ok(html.includes('data-prerendered="true"'), 'Missing prerender: '+url);
  assert.doesNotMatch(html, /<div hidden id="S:|<!--\$\?-->|<!--\$!-->/, 'Unresolved streamed HTML: '+url);
  const title=html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1];
  const desc=html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/)?.[1];
  assert.ok(title && !uniqueTitles.has(title),'Missing or duplicate title: '+url); uniqueTitles.add(title);
  assert.ok(desc && !uniqueDescriptions.has(desc),'Missing or duplicate description: '+url); uniqueDescriptions.add(desc);
  assert.ok(!html.match(/name="robots" content="noindex/i), 'Noindex in sitemap: '+url);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, "Expected one primary heading: "+url);
  // Prevent broken or redirecting internal page links from reaching production.
  for (const [,href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const target = new URL(href.replaceAll('&amp;', '&'), url);
    if (target.origin !== route.origin) continue;
    const pathname = target.pathname;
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
const redirects = read('dist/_redirects');
assert.match(redirects,/301/);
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
