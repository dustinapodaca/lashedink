# Handoff: `antigravity-design-test` Redesign & Scrollytelling Pass

**Date:** 2026-12-13  
**Context:** Evaluating **Gemini + Antigravity** (and Neon / Impeccable / Emil design passes) on top of `v3-redesign`  
**Branch:** `antigravity-design-test` (branched from `main` at `e31d6ad` after merging `v3-redesign`)  
**Remote:** `origin/antigravity-design-test` (pushed through `0a77ee1`)  
**Stack:** Next.js 16.5.1 (App Router, Turbopack, TypeScript), React 19, GSAP 3 + ScrollTrigger on native scroll (no Lenis), plain CSS, Netlify deployment.

This document captures everything decided, built, rejected, fixed, and verified on `antigravity-design-test` from the start of the pass through `0a77ee1`, so **Claude Code** or any future session can resume immediately without re-discovering context.

---

## 1. Git & Workspace State

### Commits on `antigravity-design-test`
1. `e31d6ad` (`main`): Merge branch `v3-redesign`
2. `1319365`: `Refine scrollytelling hero, marquee, cinema services, Tatiana arch, and proof rail`
3. `3da8963`: `Fix mobile hero text flash, scrim cascade, and right-shifted framing`
4. `38cd7cf`: `Restore original arch intro and closed placement, shift mobile open hero to 45%`
5. `57b4fce`: `Redesign services, about, info, and contact pages with BrandDot and compare options`
6. `86f46df`: `Use dark (#140F0C) nav over opened home hero arch`
7. `b873f1d`: `Update OG share image to Hero Trio card`
8. `39bd6bd`: `Self-host fonts, polish BrandDot/menu/hero, add mobile Info hero, and update desktop Cinema Services WebPs`
9. `9a4f67a`: `Switch display font to PP Fragment Serif and polish mobile/tablet UX`
10. `0a77ee1` (`HEAD`, `origin/antigravity-design-test`): `Refine hero 4-line reveal, Cinema Services pacing, first-person voice, and Contact/Info UX`

### Intentionally Untracked
- `.impeccible/critique/2026-12-11T05-05-05Z__src-app-dplus-dplus-page-tsx.md` — left untracked per owner instruction (never run `git add -A`).
- `docs/handoff-antigravity-design-test.md` — this handoff file (kept local; commit/push only when asked).

---

## 2. Global System Decisions & Rejected Trials

### Typography (Locked)
- **Self-hosted via `next/font/local` in `src/app/(dplus)/layout.tsx`** (zero Google Fonts network requests):
  - `PPFragment-SerifRegular.otf` (`400`, normal) — `--f-display` / `--display` headings & display titles.
  - `PPFragment-SerifLightItalic.otf` (`300`, italic) — client review quotes (`.words-rail-card p, .words-scale-item p, .q-stage p` in `options.css`).
  - `Jost-Variable.woff2` (`100 900`, normal) — `--f-text` / `--text` body copy, nav, buttons, and UI labels.
- **Rejected / superseded font trials (do NOT re-propose):**
  - `Newsreader-Variable.woff2` (removed), `PP Pangaia`, `PP Eiko`, `PP Writer` (superseded contender), and `PPFragment-SerifRegularItalic` on reviews (replaced by `PPFragment-SerifLightItalic`).

### First-Person Brand Voice (Locked)
- All visible on-page copy across `/`, `/services`, `/about`, `/info`, `/contact`, `/privacy`, `/accessibility`, the Home `Before you book` modal, and `src/seo/facts.ts` speaks in warm **first person** from Tatiana (`I`, `me`, `my` — e.g. *More about me*, *Ask me*, *Book with me*, *I approve every permanent makeup appointment personally*, *It goes straight to my inbox.*, *I reply by email or text.*).
- **Intentionally kept as-is:** Real client Google reviews (`REVIEWS` quotes), descriptive `alt` attributes, JSON-LD (`src/components/JsonLd.tsx`), and `src/seo/routes.json` metadata.

### `BrandDot`, Navigation & Global Mobile Polish
- **`BrandDot` (`src/components/BrandDot.tsx`):** SVG period lifted from the `Lashed.Ink` wordmark in rose `#CF95A2` (`var(--rose)`).
  - **Used on:** active Cinema Services pillars (`Lashes.`, `Brows.`, `Lips.`), `/services` index links (`.sv-idx-dot`), desktop Services tabs (`.sv-hyb-dot`, `.sv-folio-dot`), and active nav menu items (`.menu li a`).
  - **Removed from:** all hero `<h1>` headings and Info Questions/Policies headings.
- **Shared Menu & Instagram Icons (`src/components/SiteMenu.tsx`, `src/components/InstagramIcon.tsx`):**
  - Desktop two-column menu + arch portrait starts at `min-width: 681px` (so tablet matches desktop).
  - 3 switchable mobile nav variants (`atelier` [default, list numbers removed], `arch`, `editorial`) in `site.js` and `/compare?page=nav`.
  - Instagram icon added across `#ig`, menu footer, all 6 page/doc footers, and Contact `two-path`.
- **Mobile button-pair centering (`site.css`):** Any 2+ button row (`.acts`, `.bybs .more`, `.byb-arch-acts`, `.svc-sheet-acts`, `.sv-cinema-acts`) centers as a pair on mobile (`<= 680px`) via `:has(> :nth-child(2))`.
- **OG Share Image (`src/seo/routes.json`):** `/images/og/hero-trio.jpg` with `Jost` font and centered Tatiana framing.

---

## 3. Locked-In Defaults & Implementation Details Per Route

All alternate section variants and `/compare` presets remain intact for client review (`?compare=1` dock + `/compare`).

### Home (`/`) — `src/versions/dplus/HomeExperience.tsx`
Defaults: `hero=logo-arch`, `results=marquee`, `services=cinema`, `proof=rail`.
- **Hero (`logo-arch`):**
  - Matches `v3-redesign` hero text sizing/spacing with `.hl-tag` `margin-top: clamp(16px, 2.5vh, 26px)`. No nav logo at `scrollY = 0`.
  - **Mobile (`<= 680px`):** Mono center arch (`.hl-side` hidden), wrapped in `gsap.matchMedia()` so live Desktop ↔ Mobile resizes work without reload; tweens `objectPosition` from `'56% 18%'` (closed) to `'46% 18%'` (expanded) with a `45deg` bottom-left scrim on `<= 900px`. Load-in `intro` timeline runs outside `matchMedia()` so resizes never re-hide `.hl-tag`/`.hl-sub`.
  - **Expanded statement (`.hl-say`):** 4-line left-aligned stack (`Lashes` / `Brows` / `Lips` / `Shaped to you.`) with descender padding on `.hl-stack > span`, shifted up-and-right on desktop (`bottom: clamp(96px, 17vh, 170px)`, `padding-left: clamp(32px, 5vw, 76px)`) and tablet (`bottom: 13vh`), unchanged on mobile (`bottom: 6vh`, `padding-left: 0`). Reveals via a time-based `expo.out` cascade (`0.50s`–`0.54s` per line, triggered at `progress >= 0.46`) with an asymmetric `0.16s` `power2.out` exit when scrolling back below `0.46`.
  - Opened hero sticky nav uses dark `#140F0C` (`data-bg="dark"` / `var(--photo-bg)`).
- **Results (`marquee`):** Wrapped in `gsap.matchMedia()` (`>= 1025px`) with `refreshPriority: 2`; unpinned native horizontal swipe (`scroll-padding-inline: var(--gut)`) on `<= 1024px`.
- **Services (`cinema`):**
  - Desktop (`>= 901px` via `gsap.matchMedia()`): `refreshPriority: 1`, `end: '+=300%'` (even thirds `0.333` / `0.667`), stepped bottom progress bar (`33.3%` / `66.7%` / `100%` with `.42s var(--ease-out)`), `onMouseEnter` removed (click-only via `jumpCinema` using `behavior: 'instant'` at `0.167` / `0.5` / `0.833`), and **Volume lashes** extended to 2 balanced lines. Uses 3 upright WebP backgrounds (`tati-{lash,brows,lips}-cinema`).
  - Tablet & Mobile (`<= 900px`): original sand-background swipeable arch cards (`svc-cinema-mobile`).
- **About Tatiana (`#tati`) & Proof (`rail`):** `4/5` portrait arch with `ScrollTrigger` reveal, **More about me** + **Ask me** buttons; button-only proof rail with 6 verified Google reviews (including `Jess C.`).
- **ScrollTrigger Pin Priority:** Hero `refreshPriority: 3` → Results `2` → Cinema Services `1` ensures top-to-bottom pin-spacer order across loads and `/compare` resizes.

### Services (`/services`) — `src/versions/dplus/ServicesExperience.tsx`
Defaults: `hero=split-arch` (sand tone), `groups=lookbook-tabs`, `results=rail`, `before=cards`.
- Removed hero index numbers (`01`–`04`) and pink hover underlines/border-bottom highlights (only pink `BrandDot` appears on active/hovered `.sv-index` & `diptych` links).
- Fixed desktop `.sgrp-head` (`minmax(0, 1.05fr) minmax(0, 1fr); align-items: end`) so `"Lash extensions"` sits on 1 line at `1440px` without excess whitespace.
- Fixed vertical wheel scroll trapping on `.sv-hyb-tabs` (`overflow-y: hidden`; `overflow: visible; flex-wrap: wrap` at `>= 1025px`).
- Deduped consultation/touch-up metadata (`servicesData.ts`), moved mobile/tablet `.sv-tech-facts` below swipeable image strips (`<= 900px`), and added `scroll-padding-inline` on mobile strips.

### About (`/about`) — `src/versions/dplus/AboutExperience.tsx`
Defaults: `hero=atelier` (desktop; `cinema` on `<= 1024px`, no hero buttons), `story=manifesto` (header centered), `work=reel` (all views).

### Info (`/info`) — `src/versions/dplus/InfoExperience.tsx`
Defaults: `hero=cocoa-guide`, `prep=tabs`, `faq=grid`, `policies=cocoa`.
- Desktop `cocoa-guide` hero uses white (`--paper`) background; the 4 header cards (`.in-cocoa-card`) stay white at rest and transition on hover to light tan (`--sand`) with dark cocoa outline (`--photo-bg`). Mobile (`<= 680px`) swaps to the `index` hero (`<p className="h1">` to keep 1 `<h1>` per page).
- `prep=tabs`: Full-width centered 2-column pill bar on mobile (`<= 680px`), upgraded `1022×1024` studio entrance WebP (`public/images/opt/instagram-studio-studio-01-*.webp`) centered on the glass logo.
- `faq=grid`: `openFaq` initialized to `null` (all 7 closed on load); split into 2 independent `.in-hub-faq-col` flex columns on desktop so opening one question never stretches the opposite column (seamless single-column stack below `860px`).
- `policies=cocoa`: Tan tone with no pink period on headings.

### Contact (`/contact`) — `src/versions/dplus/ContactExperience.tsx`
Default: `layout=editorial-sheet`.
- Hero subtitle widened (`max-width: 72ch`) with a desktop-only `<br className="ct-lead-br" />` before *"Send a message and I’ll get back to you soon."* so the two sentences sit on 2 clean lines on desktop and wrap naturally on `<= 1024px`.
- Phone & map-pin icons visible in `.ct-ed-quick` on mobile & tablet (`<= 1024px`).
- **Photos (optional)** upload dropzone moved out of the conditional `#pmuMore` block to directly below **Message**, always visible for up to 3 photos (`submitContact` in `src/lib/contactSubmit.ts` uploads `photo1`–`photo3` to Netlify Forms).

---

## 4. Key Files & Asset Notes

- **Components & Routes:** `src/app/(dplus)/{layout,page,services/page,about/page,info/page,contact/page,privacy/page,accessibility/page}.tsx`, `src/components/{SiteMenu,InstagramIcon,BrandDot,JsonLd}.tsx`, `src/seo/{facts.ts,routes.json}`
- **Experiences & Styles:** `src/versions/dplus/{Home,Services,About,Info,Contact}Experience.tsx`, `CompareStudio.tsx`, `DocPage.tsx`, `servicesData.ts`, `site.css`, `styles/{index,options,services,services-options,about,info,contact,inner-options,compare}.css`
- **Selective WebPs (`cwebp`):** `tati-{lash,brows,lips}-cinema-*.webp` and `instagram-studio-studio-01-*.webp` in `public/images/opt/`, indexed in `src/lib/images.generated.ts`.

---

## 5. Guardrails, Verification & Next Steps

- **Latest verified check (`0a77ee1`):**
  - `npm run typecheck && npm run build && npm run check:seo` → `PASS: 7 pages, unique titles and descriptions, canonicals on https://lashedink.netlify.app, 343 images` (runs completely offline; `/` statically prerendered).
  - Verified in headless browser across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`375×812`) with `0` console/page errors and `0` horizontal overflow.
- **Rules (`CLAUDE.md`):**
  - Never commit, push, or merge without explicit owner approval; always keep `.impeccible/` untracked.
  - Stop `npm run dev` before `npm run build` if `.next` conflicts occur; keep one `<h1>` per route and non-empty `alt` on every `<img>`.
- **When ready to ship to `main`:**
  1. Owner reviews the `antigravity-design-test` Netlify deploy preview across mobile, tablet, and desktop.
  2. Optionally prune unused `/compare` options if desired.
  3. Run `npm run typecheck && npm run build && npm run seo:lastmod && npm run build && npm run check:seo`, prepare IndexNow (`npm run indexnow -- --prepare`), merge to `main`, and deploy.
