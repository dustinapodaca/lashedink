# Handoff: `antigravity-design-test` Design & Scrollytelling Pass

**Date:** 2026-12-12  
**Branch:** `antigravity-design-test` (branched from `main` at `e31d6ad` after merging `v3-redesign`)  
**Remote:** `origin/antigravity-design-test` (pushed through `38cd7cf`)  
**Stack:** Next.js 16.5 (App Router, Turbopack, TypeScript), React 19, GSAP 3 + ScrollTrigger on native scroll (no Lenis), plain CSS, Netlify deployment.

This file captures everything decided, built, fixed, and verified during the design audit and scrollytelling upgrade so another CLI (Claude Code, Antigravity, etc.) can resume cleanly without re-discovering context.

---

## 1. Git & Workspace State

### Recent Commits on `antigravity-design-test`
- `e31d6ad` (`main`): Merge branch `v3-redesign`
- `1319365`: `Refine scrollytelling hero, marquee, cinema services, Tatiana arch, and proof rail`
- `3da8963`: `Fix mobile hero text flash, scrim cascade, and right-shifted framing`
- `38cd7cf` (`HEAD`, `origin/antigravity-design-test`): `Restore original arch intro and closed placement, shift mobile open hero to 45%`

### Intentionally Untracked
- `.impeccable/critique/2026-12-11T05-05-05Z__src-app-dplus-dplus-page-tsx.md` — left untracked per owner instruction.
- `docs/handoff-antigravity-design-test.md` — this handoff file (uncommitted unless requested).

---

## 2. Locked-In Owner Design Decisions (Current Defaults)

Default homepage configuration in `src/versions/dplus/HomeExperience.tsx`:
`hero=logo-arch`, `results=marquee`, `services=cinema`, `proof=rail`.

### Hero (`logo-arch`)
- **Logo-first opening:** Full-width `Lashed.Ink` wordmark at `top: 2.5vh`, no logo in the sticky nav at `scrollY = 0`.
- **Desktop (`>= 901px`) & Tablet (`681px–900px`):** Uses the exact `current` page-load spacing and arch dimensions from `index.css` (side arches `clamp(96px, 21vw, 290px)` × `min(36vh, 360px)`, center arch `clamp(130px, 26vw, 370px)` × `min(46vh, 470px)`), paired with `Arch+` internals: clean lash crop (`/images/d/lash-cover.jpg`), light frosted `Brows`/`Lashes` pills, and the tighter `Arch+` expanded headline/copy/CTAs.
- **Mobile (`<= 680px`):** Mono center arch with Tatiana only (`.hl-side` hidden).
- **Page-load entrance:** Restored original `intro.fromTo(...)` choreography (wordmark wipe → `Cosmetic Artistry` + subtitle → side arches + `.hl-rise` center arch curtain → pills). Uses `gsap.set(tagSubs, { y: 14, opacity: 0 })` before `.hl-in` so `Cosmetic Artistry` and the subtitle never flash before `0.6s`, plus `.js.motion .hl-say .say-l { opacity: 0; transform: translateY(22px) }` so inner hero text never pops behind the arches on first paint.
- **Center arch Tatiana framing & mobile open shift:** Uses original `IW = 2000, IH = 1018, FX = 0.53`, `s0h()`, `S0()`, `FY()`, `focus()` geometry so Tatiana fits naturally (not over-zoomed) in the closed arch across all viewports. On mobile (`<= 680px`), `object-position` starts at `56% 18%` (preserving the exact centered closed mono arch) and smoothly tweens to `45% 18%` during scroll-open so Tatiana shifts right with more greenery behind the bottom-left text.
- **Mobile & Tablet scrim (`<= 900px`):** Single `@media (max-width: 900px)` `.hl-shade` rule using a `45deg` bottom-left-to-top-right gradient (`rgba(20,14,11,.68)` → `0%` at `68%`) layered with a soft bottom feather (`50% → 100%`) so bottom-left text is readable while Tatiana’s face stays bright and unobstructed. Fades in starting at `0.22` in the scroll timeline.
- **Sticky nav in expanded hero:** Switches `#hero`'s `data-bg` to `'cocoa'` once `self.progress > 0.32` (and dispatches `dplus:nav`), turning the sticky nav cocoa (`#231B17`) with cream wordmark and cream `Book now` button until `#results` reaches the nav edge.

### Results (`marquee`)
- **Desktop (`>= 1025px`):** Pinned horizontal editorial reel driven by GSAP ScrollTrigger.
- **Tablet & Mobile (`<= 1024px`):** Unpinned; native horizontal scroll with CSS `scroll-snap-type: x mandatory`, `scroll-padding-inline: var(--gut)`, and `padding: 0 var(--gut)` on `.res-reel-track` so Card 1 never touches the left viewport edge (`min(46vw, 380px)` on tablet, `80vw` on mobile).

### Services (`cinema` — Desktop/Mobile Hybrid)
- **Desktop (`>= 901px`):** Full-bleed dark atmospheric stage (`data-bg="cocoa"`) pinned via ScrollTrigger on `.svc-cinema-desktop`. Active pillar (`Lashes.`, `Brows.`, `Lips.`) uses a rose-pink period (`.dot` in `var(--rose)` `#CF95A2`, no parentheses). Right glass detail card is vertically centered (`align-self: center`) alongside the pillar headings.
- **Tablet & Mobile (`<= 900px`):** Renders the owner's original sand-background section (`svc-cinema-mobile`, `data-bg="sand"`) with `Lashes, brows and lips` and swipeable `.svc-cards` arch cards.
- **Anchor link:** `id="services"` sits on the outer wrapper so `#services` jumps cleanly on every viewport.

### About Tatiana (`#tati`)
- `<figure className="tati-p rise">` paired with a `ScrollTrigger.create({ trigger: tatiFig, start: 'top 92%', once: true, onEnter: () => tatiFig.classList.add('in') })` so the full `4/5` portrait arch always reveals cleanly even after dynamic option switches.

### Proof (`rail`) & 6th Google Review
- **Button-only horizontal scrolling:** Vertical scroll-linked horizontal glide was removed so Card 1 stays flush at the left edge (`padding: 28px 2px 12px` keeps Card 1's `1px` left border visible) and moves only via the `<` / `>` buttons or horizontal swipe.
- **Verified 6th review added** (verbatim from Lashed Ink's Google Maps listing, making 6 even featured reviews / 3 even pairs in `scale`):
  - Author: `Jess C.`
  - Quote: `"I cannot say enough positive things about Tatiana. She is beyond kind and thorough."`
  - Context: `Google review`

### Sticky Nav Polish
- In `src/versions/dplus/scripts/site.js`: `paint()` filters hidden responsive sections (`x.getBoundingClientRect().height > 0`), samples `2px` below the nav seam (`nav.offsetHeight + 2`) to prevent pin/unpin boundary flicker, coalesces updates into one `requestAnimationFrame` (`reqPaint`), and listens for `dplus:nav`.
- In `src/versions/dplus/site.css`: unified `.nav`, `.nav-logo img`, and `.nav-book` transitions to `.28s ease` (including `box-shadow`, `background-color`, `color`, `border-color`, `opacity`).

---

## 3. Files Created & Modified

### Created
- `src/versions/dplus/HomeExperience.tsx` — Client component hosting all homepage sections, GSAP ScrollTrigger timelines inside `gsap.context()`, live option switching via URL params (`?hero`, `?results`, `?services`, `?proof`, `?compare=1`, `?switch=off`), and the 6 verified reviews.
- `src/versions/dplus/styles/options.css` — All styles for `logo-arch`, `logo-mono`, `logo-triptych`, `marquee`, `depth`, `cinema` (desktop + mobile hybrid), `sheets`, `gallery`, `rail`, `scale`, `.byb-arch`, cocoa hero nav, and floating `.opt-dock`.
- `src/versions/dplus/CompareStudio.tsx` & `src/versions/dplus/styles/compare.css` — Interactive side-by-side comparison studio.
- `src/app/(dplus)/compare/page.tsx` — `/compare` route (`noindex`, static prerendered).

### Modified
- `src/app/(dplus)/page.tsx` — Imports `options.css` and renders `<HomeExperience instagramSlot={<InstagramItems ... />} />` so `/` stays statically prerendered (`revalidate = 600`).
- `src/versions/dplus/scripts/page-index.js` — Trimmed to non-React shared behaviors (Before You Book `<dialog>` and Instagram auto-drift strip) so GSAP timelines never double-mount.
- `src/versions/dplus/scripts/site.js` — Delegated `[data-lb]` lightbox, live `[data-bg]` querying filtering out hidden sections (`height > 0`), `reqPaint` rAF coalescing, `dplus:nav` + `dplus:layout` listeners.
- `src/versions/dplus/site.css` — Synchronized `.nav` / `.nav-logo img` / `.nav-book` transitions, tap-target and focus polish.
- `src/versions/dplus/styles/index.css` — Reduced-motion / hover-guard / home nav refinements.
- `src/app/(dplus)/about/page.tsx`, `src/versions/dplus/styles/about.css`, `src/app/(dplus)/services/page.tsx`, `src/app/(dplus)/info/page.tsx`, `src/app/(dplus)/contact/page.tsx`, `src/versions/dplus/DocPage.tsx` — Audit pass fixes (copy tightening, tap targets, contrast, semantic polish).
- `docs/options.md` — Updated with Round 2 option keys and URLs.

---

## 4. Preview & Comparison Routes

- Live homepage (current defaults): `http://localhost:3000/`
- Homepage with floating switcher dock: `http://localhost:3000/?compare=1`
- Side-by-side comparison studio: `http://localhost:3000/compare`
- Option query params:
  - `hero`: `logo-arch` (default) | `logo-mono` | `logo-triptych` | `current`
  - `results`: `marquee` (default) | `depth` | `current`
  - `services`: `cinema` (default) | `sheets` | `gallery` | `current`
  - `proof`: `rail` (default) | `scale` | `current`

---

## 5. Project Guardrails & Gotchas

1. **Static Prerender + SEO Check (`npm run check:seo`):**
   - `/` must stay statically prerendered (`○ /`). Never read `searchParams` dynamically in `page.tsx`; keep URL param reading in `HomeExperience.tsx`'s `useEffect`.
   - Exactly one `<h1>` per route in static HTML; every `<img>` needs a non-empty descriptive `alt`.
   - Service `about` strings in `src/seo/facts.ts` must remain verbatim on `/services`.
   - Do not modify `src/seo/lastmod.json` unless intentionally updating SEO lastmod dates.
   - Last verified output: `PASS: 7 pages, unique titles and descriptions, canonicals on https://lashedink.netlify.app, 316 images`.
2. **Copy & Facts (`CLAUDE.md`):**
   - Never invent reviews, stats, prices, or hours.
   - No em-dashes, no slogans, no stacked adjectives in site copy.
3. **Build & Dev Server:**
   - `npm run build` fetches `Newsreader` and `Jost` via `next/font/google` (needs network access).
   - Always stop a running `npm run dev` before running `npm run build` so `.next` isn't mutated under the dev server.
   - `npm run typecheck` and `npm run check:seo` run offline.
4. **Git Policy (`CLAUDE.md`):**
   - Never push to git unless explicitly asked by the user.

---

## 6. Suggested Next Steps (When Ready to Ship to `main`)

1. Owner reviews the live Netlify deploy preview of `antigravity-design-test` on physical mobile, tablet, and desktop.
2. Once final section choices are locked, optionally prune unused comparison variants (`logo-mono`, `logo-triptych`, `depth`, `sheets`, `gallery`, `scale`, `current` fallbacks, `/compare`, and `.opt-dock`) if the owner wants a leaner production bundle—or keep them behind `?compare=1` if still iterating with the client.
3. Run `npm run typecheck`, `npm run build`, and `npm run check:seo`, visually re-verify `375px` / `768px` / `1440px`, then merge `antigravity-design-test` into `main` when approved.
