# Lashed.Ink site

Next.js 16 (App Router, TypeScript), React 19, GSAP 3 + ScrollTrigger on native scroll (no Lenis),
plain CSS, deployed on Netlify. The site is D+ only (v2 and the version switch were removed 2026-12-11;
tag `v2-final-2026-12-11` has them). Pages are in `src/app/(dplus)/` at their public paths, with their
CSS and scripts in `src/versions/dplus/`. Studio facts are in `src/lib/site.ts`; the Instagram feed is `src/lib/instagram.ts`.

When the design system is written, put it in DESIGN.md (and product context in PRODUCT.md) and import
it here with `@DESIGN.md`; it becomes the single design authority for UI work. The `impeccable` skill
can draft both (`impeccable init` / `document`).

The SEO checks, sitemap dates, IndexNow and the WebP image pipeline from `.claude/site-kit/` are installed,
ported to Next (2026-12-11): `scripts/check-seo.mjs`, `seo-lastmod.mjs`, `indexnow.mjs`, `src/seo/`.

## How we work

**Git**
- Commit after each change; never `git push` until the owner says to push. Merging and deploying each
  need their own explicit go.
- Never switch the main copy's branch while the dev server is open (it hot-swaps files under the open
  page). Use a git worktree for any other branch.
- Before risky imports or big changes, tag the current state (`safe-<date>-<what>`) and say how to undo.

**Scope**
- When the ask is small, do the small, literal thing and report any tradeoff instead of stacking fixes.
- Desktop and mobile are separate decisions. If an ask doesn't say which, take the literal reading and
  say so.
- Read instructions literally. If one could mean two things, ask in one line before building.

**Checking work**
- Judge layouts the way a visitor sees them: viewport-sized screenshots at full resolution while
  scrolling, at phone (390), tablet (768, 1024), and desktop (1440). Never sign off on shrunk full-page
  sheets. Measure empty bands and check proportion (headline vs body, photo vs text).
- Check motion by looking: record frames at 390 and 1440 before calling a transition fixed; log every
  property that moves, not just state flags.
- Drawing glitches the owner sees but the Playwright MCP browser doesn't: reproduce in a visible real
  Chrome (puppeteer, `headless: false`, the installed Chrome, DPR 2) before claiming a fix.
- Measure pixels before saying something is centered; optical misses of 2px get noticed.
- Measure performance on a production build (`npm run build && npm start`), never the dev server.

**SEO, AEO and GEO**
- Every route lives in `src/seo/routes.json` (title, description) and `ROUTES` in `src/lib/site.ts`. Every page sets
  `metadata = pageMeta('/path')`, renders `<JsonLd path>` once, and has exactly one `<h1>`. Titles 60 characters or
  fewer, ending `| Lashed.Ink`; descriptions 110 to 155, unique, written for the searcher.
- Facts for structured data and `/llms.txt` are in `src/seo/facts.ts`. The Info FAQ and policies render from it;
  service summaries repeat `/services` word for word (check:seo fails if they drift). Facts only: no invented
  ratings, prices or hours.
- `npm run build && npm run check:seo` before anything ships; check:seo errors block it.
- For a deploy: `npm run build`, `npm run seo:lastmod` (dates pages whose words changed), build again, commit
  `src/seo/lastmod.json`. Revert it after a local test build that isn't deployed.
- IndexNow: `npm run indexnow -- --prepare` before the merge, `npm run indexnow -- --send-pending` once Netlify's
  deploy is live. `--dry-run` to look without sending. Never run the script any other way.

**Images**: see the `site-images` skill. Originals in `assets/images-src/`, responsive WebP through the
pipeline, `responsive()` in components, a true alt on every image, the audit before and after.

**Options**: see the `client-options` skill (whole versions on one URL param, max four a round, give a
pick and every link).

**Copy**
- Plain, natural copy. No em-dashes, no slogans, no stacked adjectives. No invented stats, reviews,
  clients, or quotes.

## Skills here
`impeccable` (with its detector hooks in `.claude/settings.local.json` and four agents),
`emil-design-eng`, `find-animation-opportunities`, `review-animations`, `client-options`,
`site-images`. A pre-ship check comes later.
