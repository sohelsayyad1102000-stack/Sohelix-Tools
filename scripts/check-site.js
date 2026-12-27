import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=path=>fs.readFileSync(path,'utf8');
const sitemap=read('dist/sitemap.xml');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
assert.ok(urls.length > 90, 'Missing sitemap URLs');
assert.equal(urls.length,new Set(urls).size,'Duplicate sitemap URL');
for(const url of urls){
  const route=new URL(url);
  assert.equal(route.origin,'https://sohelix.com');
  assert.ok(route.pathname.endsWith('/'));
  const html=read('dist'+route.pathname+'index.html');
  assert.ok(html.includes('data-prerendered="true"'), 'Missing prerender: '+url);
  assert.ok(!html.match(/name="robots" content="noindex/i), 'Noindex in sitemap: '+url);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, "Expected one primary heading: "+url);
  for(const [,schema] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(schema);
}
const missing=read('dist/404.html');
assert.match(missing,/noindex/);
assert.match(missing,/Page not found/);
assert.ok(!fs.existsSync('dist/404/index.html'));
assert.match(read('dist/_headers'),/immutable/);
assert.match(read('dist/_redirects'),/301/);
assert.doesNotMatch(read('dist/index.html'),/<script[^>]+googletagmanager/);
console.log('Validated '+urls.length+' canonical sitemap URLs, static HTML, JSON-LD, 404, redirects, cache headers and opt-in analytics.');
