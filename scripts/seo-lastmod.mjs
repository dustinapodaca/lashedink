/**
 * Dates each page in src/seo/lastmod.json by its last real change. Run after `npm run build`:
 *   npm run seo:lastmod
 * A page's words, title, description and JSON-LD are fingerprinted; when the fingerprint differs from the saved one,
 * the page gets today's date. Asset hashes and markup changes alone don't move the date. Rebuild afterwards so the
 * sitemap carries the new dates, and commit lastmod.json with the deploy.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pageFile, root } from './seo-built.mjs';

const { routes } = JSON.parse(readFileSync(join(root, 'src/seo/routes.json'), 'utf8'));
const file = join(root, 'src/seo/lastmod.json');
const saved = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
const today = new Date().toLocaleDateString('en-CA'); // local date, YYYY-MM-DD

function fingerprint(html) {
  const pick = (re) => [...html.matchAll(re)].map((m) => m[1]).join('\n');
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1] ?? '')
    .replace(/<(script|style|svg|template)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const parts = [pick(/<title[^>]*>([^<]*)<\/title>/g), pick(/<meta[^>]+name="description"[^>]+content="([^"]*)"/g), pick(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g), body];
  return createHash('sha256').update(parts.join('\n')).digest('hex').slice(0, 16);
}

let changed = 0;
const next = {};
for (const p of Object.keys(routes)) {
  const f = pageFile(p);
  if (!existsSync(f)) { console.error(`seo:lastmod: ${f} is missing; run npm run build first`); process.exit(1); }
  const fp = fingerprint(readFileSync(f, 'utf8'));
  if (saved[p]?.fp === fp) next[p] = saved[p];
  else { next[p] = { date: today, fp }; changed += 1; console.log(`  ${p}: changed, dated ${today}`); }
}
writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`);
console.log(changed ? `seo:lastmod: ${changed} page(s) re-dated. Rebuild so the sitemap carries them.` : 'seo:lastmod: no page changed.');
