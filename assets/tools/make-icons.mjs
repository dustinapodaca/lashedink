// Renders the tab and home-screen icons from public/favicon-v2.svg (the L from the wordmark on the hero's
// paper colour, laid out like the Ares Security set): PNGs at 48, 192 and 512, favicon.ico (16, 32, 48, 64)
// and apple-touch-icon-v2.png (180, full-bleed: iOS rounds it itself, so rounding it here double-rounds).
// Run from the repo root after changing the SVG:
//
//   node assets/tools/make-icons.mjs
//
// - Rendered at 4x and scaled down through canvas with high-quality smoothing, so the thin strokes of the
//   blackletter L stay clean at 16 and 32px instead of being rasterised straight at that size.
// - When the icon changes, bump NAME (favicon-v3 ...) and the <link>s in the layouts and the manifest:
//   browsers and Google cache icons by URL and are slow to refetch an unchanged path.
//   /favicon.ico keeps its name as the conventional fallback.
import { chromium } from 'playwright';
import fs from 'fs';

const NAME = 'favicon-v2';
const svg = fs.readFileSync(`public/${NAME}.svg`, 'utf8');
const square = svg.replace(/ rx="\d+" ry="\d+"/, '');
const b = await chromium.launch();
const p = await b.newPage();

async function render(source, size) {
  const data = await p.evaluate(async ([src, size]) => {
    const img = new Image();
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(src)));
    await img.decode();
    let c = new OffscreenCanvas(size * 4, size * 4);
    c.getContext('2d').drawImage(img, 0, 0, size * 4, size * 4);
    // halve twice so each step averages 2x2 pixels
    for (const s of [size * 2, size]) {
      const n = new OffscreenCanvas(s, s), x = n.getContext('2d');
      x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      x.drawImage(c, 0, 0, s, s); c = n;
    }
    const blob = await c.convertToBlob({ type: 'image/png' });
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  }, [source, size]);
  return Buffer.from(data);
}

for (const s of [48, 192, 512]) fs.writeFileSync(`public/${NAME}-${s}.png`, await render(svg, s));
fs.writeFileSync('public/apple-touch-icon-v2.png', await render(square, 180));

// ICO with PNG-encoded images (supported by every current browser and Windows).
const sizes = [16, 32, 48, 64];
const pngs = [];
for (const s of sizes) pngs.push(await render(svg, s));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
const dir = Buffer.alloc(16 * sizes.length);
let offset = 6 + dir.length;
sizes.forEach((s, i) => {
  const o = i * 16;
  dir.writeUInt8(s, o); dir.writeUInt8(s, o + 1); dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(pngs[i].length, o + 8); dir.writeUInt32LE(offset, o + 12);
  offset += pngs[i].length;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([header, dir, ...pngs]));
await b.close();
console.log('icons written');
