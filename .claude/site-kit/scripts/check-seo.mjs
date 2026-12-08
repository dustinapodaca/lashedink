/**
 * Post-build assertions on the prerendered HTML. Run with `npm run check:seo` after `npm run build`.
 *
 * Catches the failure modes that are invisible in a browser but expensive in search: duplicate head
 * tags (Helmet racing the static tags), a canonical on the wrong host, two pages sharing a title or a
 * description, a page that prerendered without its content, images without alt text, and a sitemap
 * that disagrees with the routes. Errors stop the build (exit 1); warnings print and pass.
 *
 * Every rule reads src/seo/routes.json: `host`, `brand` (the title suffix), and `routes`.
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const { host, brand, routes } = JSON.parse(readFileSync(join(root, 'src/seo/routes.json'), 'utf8'));

// Title and description lengths that show in full on Google and Bing.
const TITLE_MAX = 60;
const DESC_MIN = 110;
const DESC_MAX = 160;
const DESC_FULL = 155;

const errors = [];
const warnings = [];
const titles = new Map();
const descs = new Map();
const tails = new Map();

const count = (s, re) => (s.match(re) || []).length;
const attr = (s, re) => { const m = s.match(re); return m ? m[1] : null; };
/** Titles/descriptions are HTML-escaped in the output; compare decoded text. */
const decode = (s) =>
  s == null
    ? null
    : s
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
        .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

if (!host || /REPLACE/i.test(host)) errors.push('src/seo/routes.json: set `host` to the production origin (https://example.com, no trailing slash)');

for (const p of Object.keys(routes)) {
  const meta = routes[p];
  const file = p === '/' ? join(distDir, 'index.html') : join(distDir, `${p.replace(/^\//, '')}.html`);
  const rel = file.replace(`${root}/`, '');

  if (!existsSync(file)) { errors.push(`${rel}: MISSING (route ${p} was not prerendered)`); continue; }
  // Strip HTML comments first: they may mention tag names literally.
  const html = readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');

  // --- exactly one of each head tag ---
  const nTitle = count(html, /<title[\s>]/g);
  const nDesc = count(html, /<meta[^>]+name="description"/g);
  const nCanon = count(html, /<link[^>]+rel="canonical"/g);
  if (nTitle !== 1) errors.push(`${rel}: expected 1 <title>, found ${nTitle}`);
  if (nDesc !== 1) errors.push(`${rel}: expected 1 meta description, found ${nDesc}`);

  if (meta.noindex) {
    if (nCanon !== 0) errors.push(`${rel}: noindex page must not have a canonical (found ${nCanon})`);
    if (!/<meta[^>]+name="robots"[^>]+noindex/.test(html)) errors.push(`${rel}: missing <meta name="robots" content="noindex">`);
  } else {
    if (nCanon !== 1) errors.push(`${rel}: expected 1 canonical, found ${nCanon}`);
    const canon = attr(html, /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/);
    const expected = p === '/' ? `${host}/` : host + p;
    if (canon !== expected) errors.push(`${rel}: canonical is "${canon}", expected "${expected}"`);
    const ogUrl = attr(html, /<meta[^>]+property="og:url"[^>]+content="([^"]+)"/);
    if (!ogUrl || !ogUrl.startsWith(host)) errors.push(`${rel}: og:url "${ogUrl}" does not start with ${host}`);
    if (!/<meta[^>]+property="og:image"/.test(html)) errors.push(`${rel}: no og:image (link previews will be blank)`);
  }

  // --- exactly one h1 ---
  const nH1 = count(html, /<h1[\s>]/g);
  if (nH1 !== 1) errors.push(`${rel}: expected exactly 1 <h1>, found ${nH1}`);

  // --- titles: unique, match routes.json, fit, carry the brand ---
  const title = decode(attr(html, /<title[^>]*>([^<]*)<\/title>/));
  if (title) {
    if (titles.has(title)) errors.push(`${rel}: duplicate <title> shared with ${titles.get(title)} — "${title}"`);
    else titles.set(title, rel);
    if (title !== meta.title) errors.push(`${rel}: title "${title}" != routes.json "${meta.title}"`);
    if (title.length > TITLE_MAX) errors.push(`${rel}: title is ${title.length} chars (${TITLE_MAX} at most)`);
    if (brand && !meta.noindex) {
      const b = escapeRe(brand);
      if (!new RegExp(`\\| ${b}$`).test(title) && !new RegExp(`^${b}\\b`).test(title)) {
        errors.push(`${rel}: title should end with "| ${brand}" (or start with "${brand}")`);
      }
    }
  }

  // --- descriptions: unique, a readable length, no boilerplate endings ---
  const desc = decode(attr(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"/));
  if (desc && !meta.noindex) {
    if (desc.length < DESC_MIN || desc.length > DESC_MAX) errors.push(`${rel}: description is ${desc.length} chars (${DESC_MIN} to ${DESC_MAX})`);
    else if (desc.length > DESC_FULL) warnings.push(`${rel}: description is ${desc.length} chars (${DESC_FULL} or fewer reads in full)`);
    if (desc.includes('"')) errors.push(`${rel}: straight double quote in the description`);
    if (descs.has(desc)) errors.push(`${rel}: same description as ${descs.get(desc)}`);
    else descs.set(desc, rel);
    // No two descriptions may end on the same six words (search engines treat that as boilerplate).
    const tail = desc.toLowerCase().replace(/[^a-z0-9’' ]+/g, ' ').trim().split(/\s+/).slice(-6).join(' ');
    if (tails.has(tail)) errors.push(`${rel}: description ends like ${tails.get(tail)}'s ("…${tail}")`);
    else tails.set(tail, rel);
  }

  // --- prerender actually captured content ---
  if (!/<div id="root"[^>]*>\s*<\S/.test(html)) errors.push(`${rel}: #root looks empty — prerender did not capture content`);

  // --- structured data parses ---
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD — ${e.message}`); }
  }

  // --- the page's own share image exists ---
  if (meta.ogImage && !existsSync(join(root, 'public', meta.ogImage))) errors.push(`${p}: ogImage ${meta.ogImage} is MISSING from public/`);
}

// --- every <img> carries a description in alt ---
// A missing alt attribute is an error. An empty alt="" is a warning: Bing reports an empty alt as
// missing on every page it appears on. An image that truly must stay decorative carries
// data-decorative and is skipped (use it rarely).
const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
let imgCount = 0;
const emptyAlt = new Map(); // src -> pages
for (const file of existsSync(distDir) ? htmlFiles(distDir) : []) {
  const html = readFileSync(file, 'utf8');
  const rel = file.slice(distDir.length + 1);
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    imgCount += 1;
    const tag = m[0];
    if (!/\salt(\s*=|[\s/>])/i.test(tag)) {
      errors.push(`${rel}: <img> without an alt attribute: ${tag.slice(0, 160)}`);
    } else if (/\salt(\s*=\s*(""|''))?(?=[\s/>])/i.test(tag) && !/\sdata-decorative\b/i.test(tag)) {
      const src = (tag.match(/\ssrc="([^"]+)"/i)?.[1] ?? tag.match(/\ssrcset="([^\s"]+)/i)?.[1] ?? '?').replace(/\.[0-9a-f]{8}\./, '.');
      if (!emptyAlt.has(src)) emptyAlt.set(src, new Set());
      emptyAlt.get(src).add(rel);
    }
  }
}
for (const [src, pages] of emptyAlt) {
  warnings.push(`empty alt="" (Bing reports it as missing): ${src} on ${pages.size} page${pages.size === 1 ? '' : 's'}${pages.size <= 3 ? ` (${[...pages].join(', ')})` : ''}`);
}
const emptyCount = [...emptyAlt.values()].reduce((n, p) => n + p.size, 0);

// --- sitemap + robots ---
const sitemap = join(distDir, 'sitemap.xml');
if (!existsSync(sitemap)) errors.push('dist/sitemap.xml: MISSING');
else {
  const xml = readFileSync(sitemap, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = Object.keys(routes).filter((p) => !routes[p].noindex).length;
  if (locs.length !== expected) errors.push(`dist/sitemap.xml: ${locs.length} URLs, expected ${expected}`);
  for (const l of locs) if (!l.startsWith(host)) errors.push(`dist/sitemap.xml: "${l}" does not start with ${host}`);
  if (/\/404/.test(xml)) errors.push('dist/sitemap.xml: contains /404');
}
const robots = join(distDir, 'robots.txt');
if (!existsSync(robots)) errors.push('dist/robots.txt: MISSING');
else {
  const txt = readFileSync(robots, 'utf8');
  if (/^\s*Disallow:\s*\/\s*$/m.test(txt)) errors.push('dist/robots.txt: "Disallow: /" blocks the whole site (crawlers then never see noindex tags either)');
  if (!txt.includes(`${host}/sitemap.xml`)) warnings.push(`dist/robots.txt: no "Sitemap: ${host}/sitemap.xml" line`);
}

for (const w of warnings) console.warn(`  warn  ${w}`);
if (errors.length) {
  console.error(`\n[check:seo] ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ERROR ${e}`);
  process.exit(1);
}
console.log(`\n[check:seo] PASS — ${titles.size} pages, all unique titles, canonicals on ${host}, ${imgCount} images, ${emptyCount} empty alt${warnings.length ? `, ${warnings.length} warning(s)` : ''}`);
