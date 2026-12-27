import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const hash = value => createHash('sha256').update(value).digest('hex');
const urls = [...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
const toolPage=fs.readFileSync('src/pages/ToolPage.tsx','utf8');
const componentPaths=Object.fromEntries([...toolPage.matchAll(/const (\w+) = React\.lazy\(\(\) => import\('\.\.\/(.*?)'\)/g)].map(m=>[m[1],path.join('src',m[2]+'.tsx')]));
const toolComponents=Object.fromEntries([...toolPage.matchAll(/tool\.id === '([^']+)' \? \(\s*<(\w+)/g)].map(m=>[m[1],m[2]]));
toolComponents['signature-resizer']='FormImageResizer';
toolComponents['exam-photo-resizer']='FormImageResizer';
const pages={};
for (const url of urls.sort()) {
  const pathname=new URL(url).pathname;
  const html=fs.readFileSync(path.join('dist',pathname,'index.html'),'utf8');
  // Strip build-only asset references. Keep actual HTML, content and metadata.
  const content=html.replace(/<script\b[^>]*\bsrc="[^"]*"[^>]*><\/script>/gi,'').replace(/<link\b[^>]*\bhref="\/assets\/[^"]*"[^>]*>/gi,'');
  const slug=pathname.split('/')[2];
  const toolSource=pathname.startsWith('/tools/')&&componentPaths[toolComponents[slug]];
  const component=toolSource&&fs.existsSync(toolSource)?fs.readFileSync(toolSource,'utf8'):'';
  const formLib=['exam-photo-resizer','signature-resizer'].includes(slug)?fs.readFileSync('src/lib/form-image.js','utf8'):'';
  pages[url]=hash(content+'\n'+component+'\n'+formLib);
}
fs.writeFileSync('dist/indexnow-manifest.json',JSON.stringify({version:1,commit:process.env.CF_PAGES_COMMIT_SHA||process.env.GITHUB_SHA||null,pages}));
console.log('IndexNow fingerprints generated for '+urls.length+' canonical URLs.');
