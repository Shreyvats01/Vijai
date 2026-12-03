/**
 * Lightweight SEO audit over the built site (run `npm run build` first):
 *   npm run check:seo
 * Checks titles, descriptions, H1s, canonicals, Open Graph, JSON-LD validity,
 * image alt text, duplicate metadata and broken internal links.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://vijai.info';
if (!existsSync(DIST)) { console.error('dist/ not found — run `npm run build` first.'); process.exit(1); }

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});

const pages = walk(DIST);
const errors = [], warnings = [];
const titles = new Map(), descs = new Map();
const decode = (s) => s && s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (html, re) => decode((html.match(re) || [])[1]);

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const rel = '/' + relative(DIST, file).replace(/index\.html$/, '');
  // 404 and noindex pages don't need canonicals, OG tags or unique metadata
  const is404 = rel.includes('404') || /<meta name="robots" content="noindex/.test(html);
  const err = (m) => errors.push(`${rel}: ${m}`);
  const warn = (m) => warnings.push(`${rel}: ${m}`);

  const title = attr(html, /<title>([^<]*)<\/title>/);
  const desc = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) err('missing <title>'); else {
    if (title.length > 65) warn(`title ${title.length} chars (aim ≤ 60): "${title}"`);
    if (!is404) titles.set(title, [...(titles.get(title) || []), rel]);
  }
  if (!desc) err('missing meta description'); else {
    if (!is404 && (desc.length < 110 || desc.length > 170)) warn(`description ${desc.length} chars (aim 120–160)`);
    if (!is404) descs.set(desc, [...(descs.get(desc) || []), rel]);
  }
  if (h1s !== 1) err(`${h1s} <h1> elements (expected 1)`);
  if (!is404) {
    if (!canonical) err('missing canonical'); else if (canonical !== SITE + rel) err(`canonical ${canonical} ≠ ${SITE + rel}`);
    for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) if (!html.includes(`property="${p}"`)) err(`missing ${p}`);
    const ogImg = attr(html, /property="og:image" content="([^"]*)"/);
    if (ogImg && !existsSync(join(DIST, new URL(ogImg).pathname))) err(`og:image file missing: ${ogImg}`);
  }
  if (!/<html[^>]+lang="/.test(html)) err('missing <html lang>');

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(`invalid JSON-LD: ${e.message}`); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) err(`<img> without alt: ${m[0].slice(0, 80)}`);
  for (const m of html.matchAll(/<iframe\b[^>]*>/g)) if (!/\btitle=/.test(m[0])) err('<iframe> without title');

  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1];
    if (/\.(png|jpg|svg|xml|webmanifest|txt|css|js|woff2)$/.test(href)) { if (!existsSync(join(DIST, href))) err(`broken asset link ${href}`); continue; }
    if (href.startsWith('/_astro/')) continue;
    if (!href.endsWith('/')) warn(`internal link without trailing slash: ${href}`);
    if (!existsSync(join(DIST, href, 'index.html')) && !existsSync(join(DIST, href))) err(`broken internal link ${href}`);
  }
}
for (const [t, where] of titles) if (where.length > 1) errors.push(`duplicate title "${t}" on ${where.join(', ')}`);
for (const [d, where] of descs) if (where.length > 1) errors.push(`duplicate description on ${where.join(', ')}`);

console.log(`Audited ${pages.length} pages.`);
warnings.forEach((w) => console.log('  ⚠', w));
errors.forEach((e) => console.log('  ✗', e));
console.log(errors.length ? `\n${errors.length} error(s), ${warnings.length} warning(s)` : `\n✓ No errors (${warnings.length} warning(s))`);
process.exit(errors.length ? 1 : 0);
