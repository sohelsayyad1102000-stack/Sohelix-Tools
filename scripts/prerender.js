import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

async function runPrerender() {
  console.log('🚀 Starting Pre-rendering...');

  // Mock essentials for SSR
  if (typeof global.DOMMatrix === 'undefined') {
    global.DOMMatrix = class {};
  }
  if (typeof global.Image === 'undefined') {
    global.Image = class {};
  }

  // 3. Load the server entry
  const entryPats = [
    path.resolve(root, 'dist/server/entry-server.js'),
    path.resolve(root, 'dist/server/entry-server.mjs'),
    path.resolve(root, 'dist/server/src/entry-server.js'),
    path.resolve(root, 'dist/server/src/entry-server.mjs'),
  ];
  
  let serverEntryPath = null;
  for (const p of entryPats) {
    if (fs.existsSync(p)) {
      serverEntryPath = p;
      break;
    }
  }
  
  if (!serverEntryPath) {
    console.error('❌ Server entry not found at any expected location:');
    entryPats.forEach(p => console.log(`  - ${p}`));
    console.log('Listing dist/server recursively:');
    function listRec(dir) {
       if (!fs.existsSync(dir)) return;
       const files = fs.readdirSync(dir);
       for(const f of files) {
          const p = path.join(dir, f);
          if(fs.statSync(p).isDirectory()) listRec(p);
          else console.log(p);
       }
    }
    listRec(path.resolve(root, 'dist/server'));
    process.exit(1);
  }
  
  console.log(`📦 Loading server entry from: ${serverEntryPath}`);
  const { render } = await import(serverEntryPath);

  if (!render) {
    console.error('❌ Render function not exported from server entry.');
    process.exit(1);
  }

  // 4. Load routes
  const routesPath = path.resolve(root, 'src/routes-list.json');
  if (!fs.existsSync(routesPath)) {
    console.error('❌ routes-list.json not found. Run pre-build script first.');
    process.exit(1);
  }
  const routes = JSON.parse(fs.readFileSync(routesPath, 'utf-8'));

  // 5. Load index.html template
  const template = fs.readFileSync(path.resolve(root, 'dist/index.html'), 'utf-8');

  // 6. Prerender each route
  for (const url of routes) {
    console.log(`✨ Prerendering route: ${url}`);
    
    try {
      const { html: rawAppHtml, helmet } = await render(url);
      
      let appHtml = rawAppHtml.trim();

      // 3. Clean up appHtml to remove ANY leaked SEO tags (they should only be in headTags)
      // This is CRITICAL to prevent hydration mismatches
      appHtml = appHtml
        .replace(/<title[^>]*>.*?<\/title>/gi, '')
        .replace(/<meta[^>]*>/gi, '')
        .replace(/<link[^>]*>/gi, '')
        .replace(/<script[^>]*type="application\/ld\+json"[^>]*>.*?<\/script>/gi, '')
        .trim();

      // 2. Capture Helmet tags from rawAppHtml (in case context sharing failed)
      // We look for title, meta, link and ld+json scripts OUTSIDE or INSIDE the wrapper
      let headTags = '';
      
      const titleMatch = rawAppHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const metaMatches = rawAppHtml.match(/<meta[^>]*>/gi) || [];
      const linkMatches = rawAppHtml.match(/<link[^>]*>/gi) || [];
      const scriptMatches = rawAppHtml.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi) || [];

      if (helmet?.title?.toString() && /<title[^>]*>[^<]+<\/title>/i.test(helmet.title.toString())) {
        // Use helmet object if available (preferred)
        headTags = `${helmet.title.toString()}${helmet.meta.toString()}${helmet.link.toString()}${helmet.script.toString()}`;
      } else {
        // Fallback to regex extraction
        headTags = `
          ${titleMatch ? titleMatch[0] : ''}
          ${metaMatches.join('\n')}
          ${linkMatches.join('\n')}
          ${scriptMatches.join('\n')}
        `.trim();
      }

      const isCore = url === '/' || /^\/(tools|categories|blog)(\/|$)/.test(url);
      if (isCore && (!/<h1(?:\s|>)/i.test(appHtml) || !/<title[^>]*>[^<]+<\/title>/i.test(headTags) || !/rel="canonical"/i.test(headTags))) {
        throw new Error(`Missing prerendered heading, title or canonical for ${url}`);
      }

      // Mark only the generated SEO head group; the client replaces this
      // group atomically on route changes without touching app resources.
      headTags = headTags.replace(/<(title|meta|link|script)(?=[\s>])/gi, '<$1 data-sohelix-seo=""');

      let html = template
        .replace('id="root"', 'id="root" data-prerendered="true"')
        .replace('<!--app-html-->', appHtml)
        .replace('<!--app-head-->', headTags);

      const filePath = path.join(root, 'dist', url === '/' ? 'index.html' : `${url}/index.html`);
      
      // Ensure directory exists
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      
      fs.writeFileSync(filePath, html);
    } catch (e) {
      console.error(`❌ Error prerendering ${url}:`, e);
      throw e;
    }
  }

  const notFound = fs.readFileSync(path.join(root, 'dist/404/index.html'), 'utf8');
  fs.writeFileSync(path.join(root, 'dist/404.html'), notFound.replace('data-prerendered="true"', 'data-prerendered="false"'));
  fs.rmSync(path.join(root, 'dist/404'), { recursive: true, force: true });
  // 7. Cleanup server bundle
  fs.rmSync(path.resolve(root, 'dist/server'), { recursive: true, force: true });
  
  console.log('✅ Pre-rendering complete!');
}

runPrerender().catch((err) => {
  console.error('❌ Pre-rendering failed:', err);
  process.exit(1);
});
