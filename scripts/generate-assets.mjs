/**
 * Generates social share images (1200×630 JPEG) and PNG icons into /public.
 *
 *   npm i -D playwright && npx playwright install chromium   (one-time)
 *   node scripts/generate-assets.mjs
 *
 * Re-run after changing course titles/durations in src/data/courses.ts.
 */
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { courses } from '../src/data/courses.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); // CJS require also resolves a globally installed Playwright
const pub = (p) => join(root, 'public', p);
mkdirSync(pub('og'), { recursive: true });

const font = (pkg, file) =>
  readFileSync(join(dirname(require.resolve(`${pkg}/package.json`)), 'files', file)).toString('base64');
const serif = font('@fontsource-variable/newsreader', 'newsreader-latin-opsz-normal.woff2');
const sans = font('@fontsource-variable/ibm-plex-sans', 'ibm-plex-sans-latin-wght-normal.woff2');
const mono = font('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff2');
const favicon = readFileSync(pub('favicon.svg'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const smart = (s) => s.replace(/(\w)'(\w)/g, '$1’$2');

/* Editorial share card: warm paper, serif title, pine + a marigold dot. No gradients, no glow. */
const ogHtml = ({ label, title, meta }) => `<!doctype html><html><head><style>
@font-face{font-family:Serif;src:url(data:font/woff2;base64,${serif}) format('woff2');font-weight:200 800}
@font-face{font-family:Sans;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:100 700}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${mono}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#faf8f3;color:#16181b;font-family:Sans;position:relative;overflow:hidden}
.wrap{position:absolute;inset:0 0 14px;padding:64px 80px 60px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px}
.brand svg{width:52px;height:52px}
.brand b{font-family:Serif;font-weight:500;font-size:40px;letter-spacing:-.015em}
.brand small{font-size:19px;font-weight:500;letter-spacing:.04em;color:#63676e;padding-top:6px}
.url{font-family:Mono;font-size:21px;color:#63676e}
.label{margin-top:auto;font-family:Mono;font-size:22px;letter-spacing:.04em;color:#63676e}
h1{margin-top:20px;font-family:Serif;font-weight:450;font-size:${title.length > 40 ? 68 : 80}px;line-height:1.04;letter-spacing:-.02em;max-width:1000px;text-wrap:balance}
.meta{margin-top:30px;padding-top:22px;border-top:1px solid #e6e2d9;font-family:Mono;font-size:23px;color:#15493f}
.meta span+span::before{content:'·';margin:0 .6em;color:#63676e}
.band{position:absolute;left:0;right:0;bottom:0;height:14px;background:#15493f}
</style></head><body>
<div class="wrap">
 <div class="top"><div class="brand">${favicon}<b>VijAI</b><small>Robotics</small></div><div class="url">vijai.info</div></div>
 <div class="label">${esc(label)}</div>
 <h1>${esc(title)}</h1>
 <div class="meta">${meta.map((m) => `<span>${esc(m)}</span>`).join('')}</div>
</div><div class="band"></div></body></html>`;

const iconHtml = (size, pad = 0, bg = 'transparent') => `<!doctype html><html><head><style>
*{margin:0}html,body{width:${size}px;height:${size}px;background:${bg};overflow:hidden}
div{width:100%;height:100%;padding:${pad}px;box-sizing:border-box}svg{width:100%;height:100%;display:block}
</style></head><body><div>${favicon}</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function shot(html, w, h, file, omitBackground = false) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const jpeg = file.endsWith('.jpg');
  await page.screenshot({ path: pub(file), omitBackground, type: jpeg ? 'jpeg' : 'png', ...(jpeg ? { quality: 86 } : {}) });
  console.log('✓', file);
}

await shot(
  ogHtml({
    label: 'Haldwani · Uttarakhand',
    title: 'AI & Data Science institute in Haldwani',
    meta: ['Online & offline', 'Mentor-led', 'Placement assistance'],
  }),
  1200, 630, 'og/default.jpg',
);

for (const c of courses) {
  await shot(
    ogHtml({
      label: `${c.category === 'masters' ? 'Master’s program' : 'Specialisation'} · Haldwani & online`,
      title: smart(c.title),
      meta: [c.duration, c.level, ...(c.fee ? [`₹${c.fee.toLocaleString('en-IN')}`] : [])],
    }),
    1200, 630, `og/${c.slug}.jpg`,
  );
}

await shot(iconHtml(512, 0), 512, 512, 'logo-512.png', true);
await shot(iconHtml(512, 56, '#15493f'), 512, 512, 'icon-512.png');
await shot(iconHtml(192, 20, '#15493f'), 192, 192, 'icon-192.png');
await shot(iconHtml(180, 18, '#15493f'), 180, 180, 'apple-touch-icon.png');
await shot(iconHtml(32, 0), 32, 32, 'favicon-32.png', true);

await browser.close();
