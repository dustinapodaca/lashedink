# Handoff: `antigravity-design-test` Design & Scrollytelling Pass

**Date:** 2026-12-12  
**Branch:** `antigravity-design-test` (branched from `main` at `e31d6ad` after merging `v3-redesign`)  
**Remote:** `origin/antigravity-design-test` (pushed through `39bd6bd`)  
**Stack:** Next.js 16.5 (App Router, Turbopack, TypeScript), React 19, GSAP 3 + ScrollTrigger on native scroll (no Lenis), plain CSS, Netlify deployment.

This file captures everything decided, built, fixed, and verified on `antigravity-design-test` so future sessions or other CLIs (Claude Code, Antigravity, etc.) can resume immediately without re-discovering context.

---

## 1. Git & Workspace State

### Commits on `antigravity-design-test`
- `e31d6ad` (`main`): Merge branch `v3-redesign`
- `1319365`: `Refine scrollytelling hero, marquee, cinema services, Tatiana arch, and proof rail`
- `3da8963`: `Fix mobile hero text flash, scrim cascade, and right-shifted framing`
- `38cd7cf`: `Restore original arch intro and closed placement, shift mobile open hero to 45%`
- `57b4fce`: `Redesign services, about, info, and contact pages with BrandDot and compare options`
- `86f46df`: `Use dark (#140F0C) nav over opened home hero arch`
- `b873f1d`: `Update OG share image to Hero Trio card`
- `39bd6bd` (`HEAD`, `origin/antigravity-design-test`): `Self-host fonts, polish BrandDot/menu/hero, add mobile Info hero, and update desktop Cinema Services WebPs`

### Intentionally Untracked
- `.impeccible/critique/2026-12-11T05-05-05Z__src-app-dplus-dplus-page-tsx.md` — left untracked per owner instruction (never use `git add -A`).
- `docs/handoff-antigravity-design-test.md` — this handoff file (saved locally; commit/push only when asked).

---

## 2. Global System Decisions

- **Self-Hosted Variable Fonts (`next/font/local`):**
  - `src/app/fonts/Newsreader-Variable.woff2` and `src/app/fonts/Jost-Variable.woff2` loaded in `src/app/(dplus)/layout.tsx`.
  - Eliminates external Google Fonts network requests so `npm run build` and offline previews render the exact typography (`Newsreader` + `Jost`).
- **OG Share Image (`src/seo/routes.json`):**
  - `ogImage` set to `/images/og/hero-trio.jpg`, rendered with real `Jost` font and centered framing of Tatiana.
  - All 5 comparison OG renders are saved in the conversation artifact `og-options.md`.
- **`BrandDot` Accent (`src/versions/dplus/BrandDot.tsx`):**
  - SVG diamond/period taken from the `Lashed.Ink` wordmark in rose `#CF95A2` (`var(--rose)`).
  - **Used on:** active desktop Cinema pillar headings (`Lashes.`, `Brows.`, `Lips.`), `/services` index links (`.sv-idx-dot`), and the active link in the full-screen nav `.menu li a` (replacing the rose underline across all 6 nav files + `site.css`).
  - **Removed from:** all hero `<h1>` headings across `/services`, `/about`, `/info`, `/contact`, and Info Questions/Policies headings.

---

## 3. Locked-In Defaults Per Route (All Alternate Options Preserved)

All alternate section variants and `/compare` presets remain intact for client review (`?compare=1` dock + `/compare`).

### Home (`/`) — `src/versions/dplus/HomeExperience.tsx`
Defaults: `hero=logo-arch`, `results=marquee`, `services=cinema`, `proof=rail`.
- **Hero (`logo-arch`):**
  - Full-width `Lashed.Ink` wordmark at `top: 2.5vh`, no logo in sticky nav at `scrollY = 0`.
  - Desktop/Tablet: original `current` closed arch sizing/spacing with `Arch+` internals; Mobile (`<= 680px`): mono center arch with Tatiana only (`.hl-side` hidden), tweening `object-position` from `56% 18%` to `45% 18%` on scroll-open, with a `45deg` bottom-left scrim on `<= 900px`.
  - Opened hero sticky nav uses dark `#140F0C` (`data-bg="dark"` / `var(--photo-bg)`, matching `/about`'s menu tone; `options.css` uses `var(--navbg, var(--photo-bg))`).
- **Results (`marquee`):** Pinned horizontal reel on desktop (`>= 1025px`); unpinned native horizontal swipe with `scroll-padding-inline: var(--gut)` on tablet & mobile (`<= 1024px`).
- **Services (`cinema` — Desktop/Mobile Hybrid):**
  - Desktop (`>= 901px`): pinned dark atmospheric stage (`data-bg="cocoa"`) with `BrandDot` on the active pillar and vertically centered right detail card. Uses 3 upright horizontal before/after split WebP backgrounds (sources in `assets/images-src/tati/`, WebPs in `public/images/opt/`):
    - **Lashes:** `/images/tati/lash-cinema.jpg` (`1024×1024`, rotated 90° CCW upright, `coverPos: '50% 60%'`, `129 KB` @ `1024w`)
    - **Brows:** `/images/tati/brows-cinema.jpg` (`1024×1024`, `coverPos: '50% 40%'`, `87 KB` @ `1024w`)
    - **Lips:** `/images/tati/lips-cinema.jpg` (`1024×944`, cropped, `coverPos: '50% 50%'`, `72 KB` @ `1024w`)
  - Tablet & Mobile (`<= 900px`): original sand-background swipeable arch cards (`svc-cinema-mobile`, `data-bg="sand"`).
- **About Tatiana (`#tati`) & Proof (`rail`):** Full `4/5` portrait arch with `ScrollTrigger` reveal; button-only proof rail with 6 verified Google reviews (including `Jess C.`).
- **Sticky Nav (`site.js` / `site.css`):** Filters hidden responsive sections (`height > 0`), samples `2px` below nav seam, coalesces via `requestAnimationFrame`.

### Services (`/services`) — `src/versions/dplus/ServicesExperience.tsx`
Defaults: `hero=split-arch` (tan/sand tone), `groups=lookbook-tabs`, `results=rail`, `before=cards`.
- Service group band tones: **Brows** white (`paper`, `7fr/5fr` media proportions when flipped), **Lips** white (`paper`).
- `.sv-index` links use `<BrandDot className="sv-idx-dot" />` (no underline) and are vertically centered between top/bottom hairlines.
- Mobile & tablet (`<= 900px`): centered pills between hairlines in `lookbook-tabs`; swipe strips use `scroll-padding-inline` so first photos never clip against the left viewport edge.
- Book / Before You Book buttons dropped from inside service groups.

### About (`/about`) — `src/versions/dplus/AboutExperience.tsx`
Defaults: `hero=atelier` (desktop; `cinema` on mobile/tablet, buttons removed from hero), `story=manifesto` (header centered), `work=reel` (all views; `spotlight` and other variants kept in `/compare`).

### Info (`/info`) — `src/versions/dplus/InfoExperience.tsx`
Defaults: `hero=cocoa-guide`, `prep=tabs`, `faq=grid`, `policies=cocoa`.
- `cocoa-guide` hero uses paper/white background on desktop/tablet, plus a mobile-only (`<= 680px`) `index` hero band (`in-hero-band.in-hero-mobile` using `<p className="h1">` to preserve a single `<h1>`).
- Top anchor bar removed; studio glass logo photo centered across all views.
- `policies=cocoa` uses tan tone with no pink period on headings.

### Contact (`/contact`) — `src/versions/dplus/ContactExperience.tsx`
Default: `layout=editorial-sheet`.

---

## 4. Key Files & Image Pipeline Notes

- **Routes & Nav (`BrandDot` active menu indicator):**
  - `src/app/(dplus)/layout.tsx` (local fonts)
  - `src/app/(dplus)/{page,services/page,about/page,info/page,contact/page}.tsx`
  - `src/versions/dplus/DocPage.tsx`
- **Experiences & Styles:**
  - `src/versions/dplus/{Home,Services,About,Info,Contact}Experience.tsx`, `CompareStudio.tsx`, `BrandDot.tsx`
  - `src/versions/dplus/site.css`, `styles/{index,options,services-options,inner-options,compare}.css`
- **Images:**
  - `assets/images-src/tati/{lash,brows,lips}-cinema.jpg` + `public/images/opt/tati-{lash,brows,lips}-cinema-*.webp` + `src/lib/images.generated.ts`.
  - The 3 new Cinema backgrounds were encoded selectively with `cwebp -quiet -m 6 -mt -metadata none -q 84 -sharp_yuv -af` (and `q 80` for `lash-cinema`) rather than re-running `optimize-images.py` across all 140+ images.

---

## 5. Guardrails, Verification & Next Steps

- **Latest verified check (`39bd6bd`):**
  - `npm run typecheck && npm run build && npm run check:seo` → `PASS: 7 pages, unique titles and descriptions, canonicals on https://lashedink.netlify.app, 343 images` (runs completely offline).
- **Rules (`CLAUDE.md`):**
  - Never commit/push without explicit owner approval; always keep `.impeccible/` untracked.
  - Stop `npm run dev` before `npm run build` so `.next` is not mutated under the dev server.
  - Keep exactly one `<h1>` per route and non-empty `alt` on every `<img>`.
- **When ready to ship to `main`:**
  1. Owner reviews the `antigravity-design-test` Netlify deploy preview on mobile, tablet, and desktop.
  2. Optionally prune unused `/compare` and alternate variants if desired.
  3. Run `npm run typecheck && npm run build && npm run seo:lastmod && npm run build && npm run check:seo`, prepare IndexNow (`npm run indexnow -- --prepare`), merge to `main`, and deploy.
