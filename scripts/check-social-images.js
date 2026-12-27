import fs from 'node:fs';
import path from 'node:path';
const manifest = JSON.parse(fs.readFileSync('scripts/social-images.json', 'utf8'));
const slugs = new Set(manifest.map(x => x.slug));
if (slugs.size !== manifest.length) throw Error('Duplicate social image slugs');

const pages = [
  { route: '/', slug: 'home' },
  ...['blog','about','contact','faq','privacy-policy','terms','disclaimer'].map(slug => ({ route: '/' + slug + '/', slug })),
];
for (const [source, pattern, section] of [
  ['src/constants/tools.ts', /^\s*slug: '([^']+)',/gm, 'tools'],
  ['src/constants/blog.ts', /^\s*slug: '([^']+)',/gm, 'blog'],
  ['src/constants/categories.ts', /^\s*'([^']+)': \{/gm, 'categories'],
]) {
  const matches = [...fs.readFileSync(source, 'utf8').matchAll(pattern)];
  if (!matches.length) throw Error('No slugs detected in ' + source);
  for (const [, slug] of matches) pages.push({ route: '/' + section + '/' + slug + '/', slug });
}

function attrs(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
}

for (const { route, slug } of pages) {
  if (!slugs.has(slug)) throw Error('Missing social image for ' + slug);
  const html = fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
  const head = html.match(/<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/i)?.[1];
  if (!head) throw Error('Missing head: ' + route);
  const parsedMeta = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m => attrs(m[0]));
  const get = key => {
    const matches = parsedMeta.filter(a => (a.property || a.name) === key);
    if (matches.length !== 1 || !matches[0].content || !('data-sohelix-seo' in matches[0])) {
      throw Error('Missing or duplicate managed metadata ' + key + ' on ' + route);
    }
    return matches[0].content;
  };
  const image = 'https://sohelix.com/og/' + slug + '.png';
  const expectedCanonical = 'https://sohelix.com' + route;
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map(m => attrs(m[0])).filter(a => a.rel === 'canonical');
  if (links.length !== 1 || links[0].href !== expectedCanonical || !('data-sohelix-seo' in links[0])) throw Error('Wrong canonical: ' + route);
  const titles = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  if (titles.length !== 1 || !titles[0][1].trim()) throw Error('Missing or duplicate title: ' + route);
  const expected = {
    'og:site_name': 'Sohelix',
    'og:type': /^\/blog\/[^/]+/.test(route) ? 'article' : 'website',
    'og:url': expectedCanonical,
    'og:image': image,
    'og:image:type': 'image/png',
    'og:image:width': '1200',
    'og:image:height': '630',
    'twitter:card': 'summary_large_image',
    'twitter:image': image,
    'twitter:image:width': '1200',
    'twitter:image:height': '630',
    'og:title': get('twitter:title'),
    'og:description': get('twitter:description'),
    'og:image:alt': get('twitter:image:alt'),
  };
  for (const [key, value] of Object.entries(expected)) if (get(key) !== value) throw Error('Wrong ' + key + ': ' + route);
  if (get('description') !== get('og:description')) throw Error('Description mismatch: ' + route);
}
for (const item of manifest) {
  const png = fs.readFileSync(path.join('dist', 'og', item.slug + '.png'));
  if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) throw Error('Invalid PNG: ' + item.slug);
  if (item.blog) {
    const webp = fs.readFileSync(path.join('dist', 'blog-images', item.slug + '.webp'));
    if (webp.toString('ascii', 0, 4) !== 'RIFF' || webp.toString('ascii', 8, 12) !== 'WEBP') throw Error('Invalid WebP: ' + item.slug);
  }
}
console.log('Verified ' + pages.length + ' routes with unique Open Graph and Twitter Card tags; ' + manifest.length + ' PNG share images and ' + manifest.filter(x => x.blog).length + ' WebP covers.');
