import { IMAGES } from './images.generated';

// How wide each full-bleed image is actually drawn, measured per breakpoint. A hero that fills a
// tall box with object-fit: cover is drawn well past the screen's width on phones (often 1.5x to
// 2.5x); without a measured entry the browser picks a file that's too small and the photo goes soft.
// The page's <img> and its preload in <Seo> both read this, so they fetch the same file.
const SIZES: Record<string, string> = {
  // '/images/hero.jpg': '(max-width: 743px) 200vw, (max-width: 1023px) 130vw, 100vw',
};

// Responsive WebP for an image the code names by its key: srcSet, sizes, and intrinsic width and
// height from the manifest assets/tools/optimize-images.py writes. Logos come back as one small
// WebP with their size. Anything not in the manifest falls back to the path as given.
//
// Usage:
//   hero:  <img {...responsive('/images/hero.jpg')} alt="…" decoding="sync" {...{ fetchpriority: 'high' }} />
//   other: <img {...responsive('/images/team.jpg', '(max-width: 743px) 100vw, 40vw')} alt="…" loading="lazy" decoding="async" />
export function responsive(path: string, sizes?: string) {
  const e = IMAGES[path];
  if (!e) return { src: path };
  if (!e.srcSet) return { src: e.src, width: e.width, height: e.height };
  const s = sizes ?? SIZES[path] ?? '100vw';
  // sizes before srcSet: React sets attributes in this order, and the browser picks a file as soon
  // as srcset is set; without sizes yet it would take the full-width file as well.
  return { sizes: s, srcSet: e.srcSet, src: e.src, width: e.width, height: e.height };
}
