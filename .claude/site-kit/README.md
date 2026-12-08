# Site kit: SEO, prerender, sitemap, IndexNow, WebP image pipeline

Staged here so the redesign can drop in over `src/` without losing it. Install it into the new
project once the Claude Design export lands. Paths below mirror where each file goes.

## What it does

- **Prerender** (`scripts/prerender.mjs`): after `vite build`, opens every route in headless Chrome
  and writes `dist/<route>.html` with real markup and head tags, so Bing, link-preview bots, and AI
  crawlers (which don't run JS) see the page. React then hydrates it (`src/lib/FirstRender.tsx`).
- **One source of truth for routes** (`src/seo/routes.json`): title, description, noindex,
  breadcrumbs, Service schema, hero preload, share image. Read by `<Seo>`, the prerender, the
  sitemap, and the check, so they can't drift.
- **`<Seo path="/...">`** (`src/seo/Seo.tsx`): title, description, canonical, Open Graph, Twitter
  card, BreadcrumbList and Service JSON-LD, hero preload.
- **Sitemap** (`scripts/sitemap.mjs`): `dist/sitemap.xml` with each page's lastmod set only when its
  words, title, description, or JSON-LD actually change (fingerprints in `src/seo/lastmod.json`;
  commit it with every deployed build). A date that moves on every build teaches Google to ignore it.
- **`check:seo`** (`scripts/check-seo.mjs`): fails the build on a missing or duplicate title,
  description, canonical, or h1; a canonical off the production host; titles over 60 chars or
  without the brand; descriptions outside 110 to 160 chars, duplicated, or ending like another page's;
  an empty prerender; bad JSON-LD; a missing share image; an `<img>` without alt; a sitemap or robots
  problem. Warns on empty alt.
- **IndexNow** (`scripts/indexnow.mjs`): after a deploy, tells Bing/Copilot, Yandex, and others which
  pages changed (compares the built sitemap with the live one).
- **Images** (`assets/tools/optimize-images.py`, `src/lib/responsive.ts`): originals in
  `assets/images-src/`, responsive hashed WebP in `public/images/opt/`, `responsive()` in components.
  See the `site-images` skill (already installed in `.claude/skills/`).
- **Icons and share card** (`assets/tools/make-icons.mjs`, `make-og-card.mjs`).

## Install (when the redesign is in)

1. Copy the files: `rsync -a .claude/site-kit/{scripts,src,assets,public} ./` (check nothing in the
   new project gets overwritten first; merge `public/robots.txt` by hand if it has one).
2. Dependencies:
   `npm i react-helmet-async react-router-dom` and `npm i -D puppeteer`.
   Tools: `brew install webp` (cwebp) for the image pipeline.
3. `package.json` scripts:
   ```json
   "build": "tsc -b && vite build && puppeteer browsers install chrome && node scripts/prerender.mjs && node scripts/sitemap.mjs",
   "build:quick": "tsc -b && vite build",
   "check:seo": "node scripts/check-seo.mjs",
   "indexnow": "node scripts/indexnow.mjs"
   ```
   (`build:quick` skips the prerender and sitemap: for type checks only, never for a deploy.)
4. `src/main.tsx`: wrap the app in `HelmetProvider` and `<FirstRender>`, and hydrate when `#root` has
   `data-prerendered` (the snippet is in `src/lib/FirstRender.tsx`).
5. `tsconfig.json`: `"resolveJsonModule": true` (routes.ts imports the JSON).
6. Fill in `src/seo/routes.json`: `host` (production origin, no trailing slash), `siteName`, `brand`
   (the title suffix, e.g. `| Brand`), the site share image, and every route. Add a catch-all
   `<Route path="*">` that renders a 404 page; `/404` is prerendered to `dist/404.html` (point the
   host's 404 at it).
7. Every page component: `<Seo path="/the-route" />` once at the top, and exactly one `<h1>`.
8. `index.html`: remove any static `<title>`/description/OG tags (Helmet owns them; the check catches
   duplicates). Add the site-wide JSON-LD (`LocalBusiness` or the right subtype, with
   `"@id": "<host>/#localbusiness"`, name, url, logo, image, telephone, address, openingHours,
   sameAs for Instagram/Google/etc.). Self-host fonts and preload the first screen's files.
9. Hosting: make sure `/about` is served from `about.html` with a 200 (no redirect to `/about/`).
   Cache `/images/opt/*` and hashed `/assets/*` for a year (`Cache-Control: public, max-age=31536000,
   immutable`). Put `X-Robots-Tag: noindex` on any preview/staging host.
10. IndexNow: make a key (`openssl rand -hex 16`) and put it in `public/<key>.txt` holding only the
    key. Run `npm run indexnow` after each deploy (or from the deploy script with `--prepare` before
    the upload and `--send-pending` after).
11. Images: move each original into `assets/images-src/`, list it in `PHOTOS`, run the pipeline, and
    switch components to `responsive()`. Then `node .claude/skills/site-images/scripts/image-audit.mjs`.
12. `.gitignore`: add `assets/masters/` and `.indexnow-pending.json`.
13. `npm run build && npm run check:seo` until it passes. Submit the sitemap in Google Search Console
    and Bing Webmaster Tools once live.

Still to come: the pre-ship check (every route at phone and desktop sizes for script errors, broken
images, sideways overflow, broken links), once the redesign and its host are known.
