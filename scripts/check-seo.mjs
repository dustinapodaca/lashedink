/**
 * Checks the built pages before anything ships:  npm run build && npm run check:seo
 * Ported from .claude/site-kit (written for Vite) to Next (2026-12-11): it reads the static HTML that `next build`
 * writes to .next/server/app/. Errors stop it (exit 1); warnings print and pass. Every rule reads
 * src/seo/routes.json: `host`, `brand` (the title suffix) and `routes`.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { builtFile, pageFile, root } from './seo-built.mjs';

const { host, brand, ogImage, routes } = JSON.parse(readFileSync(join(root, 'src/seo/routes.json'), 'utf8'));
const TITLE_MAX = 60, DESC_MIN = 110, DESC_MAX = 160, DESC_FULL = 155;
const errors = [], warnings = [];
const titles = new Map(), descs = new Map(), tails = new Map();

const count = (s, re) => (s.match(re) || []).length;
const attr = (s, re) => s.match(re)?.[1] ?? null;
const decode = (s) => s == null ? null : s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'")
  .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d))).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const head = (html) => html.match(/<head[^>]*>([\s\S]*?)<\/head>/)?.[1] ?? '';

if (!host || /REPLACE/i.test(host)) errors.push('src/seo/routes.json: set `host` to the production origin');
if (!existsSync(join(root, 'public', ogImage))) errors.push(`share image ${ogImage} is missing from public/`);

let imgCount = 0;
const emptyAlt = new Map();
for (const [p, meta] of Object.entries(routes)) {
  const file = pageFile(p);
  const rel = file.slice(root.length + 1);
  if (!existsSync(file)) { errors.push(`${rel}: MISSING (route ${p} was not built as a static page)`); continue; }
  const html = readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const h = head(html);

  const nTitle = count(h, /<title[\s>]/g), nDesc = count(h, /<meta[^>]+name="description"/g), nCanon = count(h, /<link[^>]+rel="canonical"/g);
  if (nTitle !== 1) errors.push(`${p}: expected 1 <title>, found ${nTitle}`);
  if (nDesc !== 1) errors.push(`${p}: expected 1 meta description, found ${nDesc}`);
  if (/<meta[^>]+name="robots"[^>]+noindex/.test(h)) warnings.push(`${p}: built with noindex (fine for a preview build, never for production)`);
  if (nCanon !== 1) errors.push(`${p}: expected 1 canonical, found ${nCanon}`);
  const canon = attr(h, /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/);
  const want = p === '/' ? [host, `${host}/`] : [host + p];
  if (!want.includes(canon)) errors.push(`${p}: canonical is "${canon}", expected "${want[0]}"`);
  const ogUrl = attr(h, /<meta[^>]+property="og:url"[^>]+content="([^"]+)"/);
  if (!ogUrl || !ogUrl.startsWith(host)) errors.push(`${p}: og:url "${ogUrl}" does not start with ${host}`);
  if (!/<meta[^>]+property="og:image"/.test(h)) errors.push(`${p}: no og:image (link previews will be blank)`);

  const nH1 = count(html, /<h1[\s>]/g);
  if (nH1 !== 1) errors.push(`${p}: expected exactly 1 <h1>, found ${nH1}`);

  const title = decode(attr(h, /<title[^>]*>([^<]*)<\/title>/));
  if (title) {
    if (titles.has(title)) errors.push(`${p}: same <title> as ${titles.get(title)}`); else titles.set(title, p);
    if (title !== meta.title) errors.push(`${p}: title "${title}" != routes.json "${meta.title}"`);
    if (title.length > TITLE_MAX) errors.push(`${p}: title is ${title.length} chars (${TITLE_MAX} at most)`);
    if (!new RegExp(`\\| ${esc(brand)}$`).test(title)) errors.push(`${p}: title should end with "| ${brand}"`);
  }

  const desc = decode(attr(h, /<meta[^>]+name="description"[^>]+content="([^"]*)"/));
  if (desc) {
    if (desc.length < DESC_MIN || desc.length > DESC_MAX) errors.push(`${p}: description is ${desc.length} chars (${DESC_MIN} to ${DESC_MAX})`);
    else if (desc.length > DESC_FULL) warnings.push(`${p}: description is ${desc.length} chars (${DESC_FULL} or fewer reads in full)`);
    if (desc.includes('"')) errors.push(`${p}: straight double quote in the description`);
    if (descs.has(desc)) errors.push(`${p}: same description as ${descs.get(desc)}`); else descs.set(desc, p);
    // no two descriptions may end on the same six words (search engines treat that as boilerplate)
    const tail = desc.toLowerCase().replace(/[^a-z0-9’' ]+/g, ' ').trim().split(/\s+/).slice(-6).join(' ');
    if (tails.has(tail)) errors.push(`${p}: description ends like ${tails.get(tail)}'s ("…${tail}")`); else tails.set(tail, p);
  }

  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${p}: invalid JSON-LD: ${e.message}`); }
  }

  // every <img> describes itself: a missing or empty alt is an error (owner, 2026-12-11: Bing reports an empty alt
  // as missing, so no image is left silent, decorative or not)
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    imgCount += 1;
    const tag = m[0];
    if (!/\salt(\s*=|[\s/>])/i.test(tag)) errors.push(`${p}: <img> without alt: ${tag.slice(0, 160)}`);
    else if (/\salt(\s*=\s*(""|''))?(?=[\s/>])/i.test(tag)) {
      const src = (tag.match(/\ssrc="([^"]+)"/i)?.[1] ?? tag.match(/\sdata-src="([^"]+)"/i)?.[1] ?? '?').replace(/\.[0-9a-f]{8}\./, '.');
      if (!emptyAlt.has(src)) emptyAlt.set(src, new Set());
      emptyAlt.get(src).add(p);
    }
  }
}
for (const [src, pages] of emptyAlt) errors.push(`empty alt="": ${src} on ${[...pages].join(', ')}`);

const sitemap = builtFile('sitemap.xml');
if (!existsSync(sitemap)) errors.push('sitemap.xml: MISSING from the build');
else {
  const xml = readFileSync(sitemap, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = Object.keys(routes).length;
  if (locs.length !== expected) errors.push(`sitemap.xml: ${locs.length} URLs, expected ${expected}`);
  for (const l of locs) if (!l.startsWith(host)) errors.push(`sitemap.xml: "${l}" does not start with ${host}`);
  const dated = count(xml, /<lastmod>/g);
  if (dated < locs.length) warnings.push(`sitemap.xml: ${locs.length - dated} page(s) without lastmod (run npm run seo:lastmod, then rebuild)`);
}
// /llms.txt is built, and the service summaries in src/seo/facts.ts still match /services word for word
const llms = builtFile('llms.txt');
if (!existsSync(llms)) errors.push('llms.txt: MISSING from the build');
else if (readFileSync(llms, 'utf8').length < 500) errors.push('llms.txt: looks empty');
const facts = readFileSync(join(root, 'src/seo/facts.ts'), 'utf8');
const svcFile = pageFile('/services');
if (existsSync(svcFile)) {
  const text = decode(readFileSync(svcFile, 'utf8').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  for (const m of facts.matchAll(/about: '((?:[^'\\]|\\.)*)'/g)) {
    const about = m[1].replace(/\\'/g, "'");
    if (!text.includes(about)) errors.push(`src/seo/facts.ts: "${about.slice(0, 60)}…" no longer appears on /services; update one to match`);
  }
}

const robots = builtFile('robots.txt');
if (!existsSync(robots)) errors.push('robots.txt: MISSING from the build');
else {
  const txt = readFileSync(robots, 'utf8');
  if (/^\s*Disallow:\s*\/\s*$/m.test(txt)) errors.push('robots.txt: "Disallow: /" blocks the whole site');
  if (!txt.includes(`${host}/sitemap.xml`)) warnings.push(`robots.txt: no "Sitemap: ${host}/sitemap.xml" line`);
}

for (const w of warnings) console.warn(`  warn  ${w}`);
if (errors.length) {
  console.error(`\n[check:seo] ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ERROR ${e}`);
  process.exit(1);
}
console.log(`\n[check:seo] PASS: ${titles.size} pages, unique titles and descriptions, canonicals on ${host}, ${imgCount} images${warnings.length ? `, ${warnings.length} warning(s)` : ''}`);
