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
const jakarta = font('@fontsource-variable/plus-jakarta-sans', 'plus-jakarta-sans-latin-wght-normal.woff2');
const serif = font('@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff2');
const favicon = readFileSync(pub('favicon.svg'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ogHtml = ({ kicker, title, chips }) => `<!doctype html><html><head><style>
@font-face{font-family:J;src:url(data:font/woff2;base64,${jakarta}) format('woff2');font-weight:200 800}
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif}) format('woff2');font-style:italic}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:J;color:#fff;background:#060a18;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:
 radial-gradient(50% 70% at 88% 10%,rgba(99,91,255,.55),transparent 65%),
 radial-gradient(35% 50% at 100% 100%,rgba(255,159,28,.22),transparent 70%),
 radial-gradient(40% 60% at 0% 100%,rgba(99,91,255,.2),transparent 70%)}
.dots{position:absolute;inset:0;opacity:.45;background-image:radial-gradient(rgba(255,255,255,.18) 1.2px,transparent 1.2px);background-size:30px 30px;
 -webkit-mask-image:linear-gradient(120deg,transparent 10%,#000 70%)}
.wrap{position:absolute;inset:0;padding:72px 80px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px;letter-spacing:-.03em}
.brand svg{width:56px;height:56px}
.brand b{color:#b3adff}.brand small{font-size:15px;letter-spacing:.18em;text-transform:uppercase;opacity:.6;margin-left:6px;font-weight:650}
.kicker{margin-top:auto;font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#ffc66e}
h1{margin-top:18px;font-size:${title.length > 42 ? 64 : 76}px;line-height:1.04;letter-spacing:-.04em;font-weight:800;max-width:980px}
h1 i{font-family:S;font-weight:400;color:#c9c5ff;letter-spacing:-.01em}
.chips{display:flex;gap:12px;margin-top:34px}
.chip{padding:12px 22px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:22px;font-weight:650;color:#e3e5f3}
.url{position:absolute;right:80px;top:84px;font-size:22px;color:#a9b0c8;font-weight:600}
</style></head><body><div class="bg"></div><div class="dots"></div>
<div class="wrap">
 <div class="brand">${favicon}<span>Vij<b>AI</b><small>Robotics</small></span></div>
 <div class="kicker">${esc(kicker)}</div>
 <h1>${title}</h1>
 <div class="chips">${chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>
</div><div class="url">vijai.info</div></body></html>`;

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
    kicker: 'Haldwani · Uttarakhand',
    title: 'AI &amp; Data Science Institute<br><i>in Haldwani</i>',
    chips: ['Online & offline', 'Mentor-led', 'Placement assistance'],
  }),
  1200, 630, 'og/default.jpg',
);

for (const c of courses) {
  await shot(
    ogHtml({
      kicker: c.category === 'masters' ? "Master's program" : 'Specialisation',
      title: esc(c.title),
      chips: [c.duration, c.level, 'Haldwani & online'],
    }),
    1200, 630, `og/${c.slug}.jpg`,
  );
}

await shot(iconHtml(512, 0), 512, 512, 'logo-512.png', true);
await shot(iconHtml(512, 56, '#060a18'), 512, 512, 'icon-512.png');
await shot(iconHtml(192, 20, '#060a18'), 192, 192, 'icon-192.png');
await shot(iconHtml(180, 18, '#060a18'), 180, 180, 'apple-touch-icon.png');
await shot(iconHtml(32, 0), 32, 32, 'favicon-32.png', true);

await browser.close();
