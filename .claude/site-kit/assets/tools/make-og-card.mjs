// Renders the site's link preview card (what iMessage, Slack, LinkedIn, Facebook, and others show
// when someone shares a link): 1200x630 JPEG at public/images/og/site.jpg, cropped from a source
// image. Set it as `ogImage` in src/seo/routes.json. Run from the repo root:
//
//   node assets/tools/make-og-card.mjs [source] [offsetY]
//
// source defaults to assets/images-src/og/source.png; offsetY (px, default 0) shifts the image up
// or down inside the card to frame it. Keep the card a plain JPEG outside the WebP pipeline (some
// crawlers don't read WebP) and keep its filename stable. Apps cache a link's preview when it's
// first shared, so a new card can take a while to show on old links.
import fs from 'fs';
import puppeteer from 'puppeteer';

const source = process.argv[2] ?? 'assets/images-src/og/source.png';
const offsetY = Number(process.argv[3] ?? 0);
const ext = source.split('.').pop().toLowerCase();
const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'image/png';
const img = `data:${mime};base64,${fs.readFileSync(source).toString('base64')}`;
const html = `<!doctype html><html><head><style>*{margin:0}html,body{width:1200px;height:630px;overflow:hidden;background:#000}
.card{width:1200px;height:630px;background:url(${img}) center calc(50% + ${offsetY}px) / cover no-repeat}</style></head>
<body><div class="card"></div></body></html>`;

fs.mkdirSync('public/images/og', { recursive: true });
const browser = await puppeteer.launch();
const p = await browser.newPage();
await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await p.setContent(html, { waitUntil: 'load' });
const out = 'public/images/og/site.jpg';
await p.screenshot({ path: out, type: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630 } });
console.log(`${out}  ${Math.round(fs.statSync(out).size / 1024)} KB`);
await browser.close();
