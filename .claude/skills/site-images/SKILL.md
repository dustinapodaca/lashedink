---
name: site-images
description: How images, icons, and the link preview card work on this site (responsive WebP pipeline), and an audit that finds broken, stale, or unused images. Use whenever an image is added, replaced, swapped, regraded, or removed (heroes, gallery photos, portraits, logos), when the favicon or share image changes, or for page weight, Lighthouse image warnings, or "why is this image blurry/heavy/missing".
---

# Site images

Images go through a pipeline. Code never points at a deployed image file directly.

```
assets/images-src/<original>                 originals, not deployed
        │  python3 -I assets/tools/optimize-images.py     (cwebp + sips)
        ▼
public/images/opt/<slug>-<w>.<hash8>.webp    480 to 2400px WebP, cached for a year
src/lib/images.generated.ts                  manifest: key -> src, srcSet, width, height
        │  responsive('/images/<key>', sizes?)   src/lib/responsive.ts
        ▼
<img {...responsive('/images/hero.jpg')} alt="..." />
```

Keys (`/images/hero.jpg`) are names, not files: `/images/hero.jpg` does not exist in `public/`.

If the pipeline isn't installed yet, it's staged in `.claude/site-kit/` (see its README).

## Audit first, audit last

```bash
node .claude/skills/site-images/scripts/image-audit.mjs
```

Read-only. Fails on a broken image, a manifest key used as a raw URL (`src="/images/..."`,
`url(/images/...)`), a missing pipeline source, or a manifest out of step with `public/images/opt/`.
Warns about images served outside the pipeline, manifest entries nothing uses, and deployed files
nothing names. Prints sizes. Run it before and after any image change.

## Add or replace a photo

1. Put the best original in `assets/images-src/` (full-size masters too big for git can live in
   `assets/masters/`, gitignored; entries read them with a `MASTERS/...` source).
2. Add or edit its entry in `PHOTOS` in `assets/tools/optimize-images.py`:
   `{'key': '/images/<name>.jpg', 'source': 'assets/images-src/<file>', 'q': 80}`.
   Quality: 80 for photos, 82 to 84 for PNG originals and fine detail, 76 for noisy images. The
   script drops 6 points at 2000px and up and never upscales. To replace an image in place, keep the
   key and change only `source`: no code changes.
3. Run `python3 -I assets/tools/optimize-images.py` from the repo root. It wipes and rewrites
   `public/images/opt/`, so every file gets a new hash. Commit the folder and the manifest together.
4. In the component: `<img {...responsive('/images/<key>')} alt="..." />`.
   - **Full-bleed heroes** need a measured `sizes` entry in `SIZES` in `src/lib/responsive.ts`.
     With `object-fit: cover` in a tall box they're drawn well past the screen width on phones;
     without it the browser picks a file too small and the hero goes soft. Add `decoding="sync"` and
     `{...{ fetchpriority: 'high' }}` (the React 18 spelling). Set `preloadImage` for the route in
     `src/seo/routes.json` so `<Seo>` preloads the same file.
   - Everything else: `loading="lazy" decoding="async"`, and pass `sizes` when the image is
     narrower than the screen (e.g. `'(max-width: 743px) 100vw, 40vw'`).
   - Always `width`/`height` (responsive() returns them) so the layout doesn't shift.
5. Run the audit, then `npm run build` and `npm run check:seo`. Screenshot at 390, 768, and 1440,
   and measure text contrast where type sits on the photo (AA 4.5:1 for body, 3:1 for large text).

**Logos** go in `LOGOS` (filename only, original in `assets/images-src/`). They come out as one
128px-tall WebP (lossless or q90, whichever is smaller).

**Removing an image:** delete its entry, move the original to `assets/images-unused/`, rerun the
script, run the audit.

**SVGs** stay as plain files in `public/images/`.

## Alt text

Every `<img>` gets a short, true description of what's in the photo (under about 8 words; no
"image of", no keywords stuffed in). Never an empty `alt=""`, not even for decorative images (owner, 2026-12-11):
Bing reports an empty alt as missing. A logo inside a labelled link gets the brand name; a photo inside an
`aria-hidden` block still gets its description. `check:seo` errors on a missing or empty alt.

## Link preview card

One 1200x630 JPEG for every page: `node assets/tools/make-og-card.mjs <source> [offsetY]` writes
`public/images/og/site.jpg`, set as `ogImage` in `src/seo/routes.json`. A page can have its own
(`ogImage` and `ogImageAlt` on its route). Keep it a plain JPEG outside the pipeline and keep the
filename stable. Apps cache previews when a link is first shared.

## Icons

`public/favicon.svg` is the source. Rebuild the PNGs, ICO, and Apple touch icon with
`node assets/tools/make-icons.mjs`. Fill the whole square; rename the files when the icon changes so
browsers and Google refetch it.

## Performance

Measure Lighthouse on `npm run build && npx vite preview`, never the dev server. The hero image is
usually the largest paint: right `sizes`, preload, `decoding="sync"`, `fetchpriority="high"`. A
smaller hero file trades sharpness for speed; that's the owner's call, so offer it, don't just do it.
