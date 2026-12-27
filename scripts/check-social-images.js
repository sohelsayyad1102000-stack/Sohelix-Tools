import fs from 'node:fs';
import path from 'node:path';
const manifest = JSON.parse(fs.readFileSync('scripts/social-images.json', 'utf8'));
const slugs = new Set(manifest.map(x => x.slug));
if (slugs.size !== manifest.length) throw Error('Duplicate social image slugs');
for (const [source, pattern] of [
  ['src/constants/tools.ts', /^\s*slug: '([^']+)',/gm],
  ['src/constants/blog.ts', /^\s*slug: '([^']+)',/gm],
  ['src/constants/categories.ts', /^\s*'([^']+)': \{/gm],
]) {
  const matches = [...fs.readFileSync(source, 'utf8').matchAll(pattern)];
  if (!matches.length) throw Error('No slugs detected in ' + source);
  for (const [, slug] of matches) {
    if (!slugs.has(slug)) throw Error('Missing social image for ' + slug);
    const route = source.endsWith('/tools.ts') ? 'tools' : source.endsWith('/blog.ts') ? 'blog' : 'categories';
    const html = fs.readFileSync(path.join('dist', route, slug, 'index.html'), 'utf8');
    if (!html.includes('https://sohelix.com/og/' + slug + '.png')) throw Error('Missing rendered share metadata for ' + route + '/' + slug);
  }
}
for (const item of manifest) {
  const png = fs.readFileSync(path.join('dist', 'og', item.slug + '.png'));
  if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) throw Error('Invalid PNG: ' + item.slug);
  if (item.blog) {
    const webp = fs.readFileSync(path.join('dist', 'blog-images', item.slug + '.webp'));
    if (webp.toString('ascii', 0, 4) !== 'RIFF' || webp.toString('ascii', 8, 12) !== 'WEBP') throw Error('Invalid WebP: ' + item.slug);
  }
}
console.log('Verified ' + manifest.length + ' PNG share images and ' + manifest.filter(x => x.blog).length + ' WebP covers.');
