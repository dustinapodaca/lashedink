# Lashed.Ink site

Next.js 16 (App Router, TypeScript), React 19, GSAP 3 + ScrollTrigger on native scroll (no Lenis),
plain CSS, deployed on Netlify. Two redesign versions, v2 and D, run side by side behind a switch
until one is picked: see `docs/options.md`. Each lives in `src/app/(v2)/v2/` or `src/app/(d)/d/`
with its CSS and scripts in `src/versions/<v>/`; `src/proxy.ts` serves the public URLs from the
chosen version. Studio facts are in `src/lib/site.ts`; the Instagram feed is `src/lib/instagram.ts`.

When the design system is written, put it in DESIGN.md (and product context in PRODUCT.md) and import
it here with `@DESIGN.md`; it becomes the single design authority for UI work. The `impeccable` skill
can draft both (`impeccable init` / `document`).

SEO, prerender, sitemap, IndexNow, and the WebP image pipeline are staged in `.claude/site-kit/`;
install them into the redesign with its README checklist.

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

**SEO** (once the site kit is installed)
- Every route lives in `src/seo/routes.json` (title, description, share image, hero preload); every
  page renders `<Seo path>` once and exactly one `<h1>`. Titles 60 characters or fewer, ending
  `| <brand>`; descriptions 110 to 155, unique, written for the searcher.
- `npm run build && npm run check:seo` before anything ships; check:seo errors block it.
- Commit `src/seo/lastmod.json` with every deployed build (it dates the sitemap); revert it after a
  local test build that isn't deployed.
- After a deploy, `npm run indexnow` sends the changed pages to Bing and others.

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
