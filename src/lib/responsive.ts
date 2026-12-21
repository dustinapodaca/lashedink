import { IMAGES } from './images.generated';

// How wide each kind of picture is actually drawn, measured on 2026-12-10 at 390, 768, 1024, 1440
// and 1920 (with object-fit: cover, a photo in a tall box is drawn wider than its box, so these
// are the drawn widths, not the box widths). Without the right `sizes` the browser assumes 100vw
// and a phone downloads the desktop file. Breakpoints follow each version's CSS: D+ switches at
// 600 / 860 / 1100, v2 at 600 / 900. Re-measure when a layout changes.
export const SLOT = {
  // Full-bleed hero photo: drawn about 3x the screen width on phones (tall box, wide photo).
  heroDplus: '(max-width: 600px) 320vw, (max-width: 860px) 162vw, (max-width: 1440px) 121vw, 85vw', // v2's: the open photo is drawn at v2's size
  heroV2: '(max-width: 600px) 320vw, (max-width: 900px) 162vw, (max-width: 1440px) 121vw, 85vw',
  band: '100vw',
  // Hero arches: the two side arches, and the larger middle one.
  arch: '(max-width: 600px) 80vw, 330px',
  archC: '(max-width: 600px) 200vw, 820px',
  menuPic: '510px',
  side: '(max-width: 900px) 160px, 240px',
  ask: '200px',
  instagram: '(max-width: 900px) 180px, (max-width: 1100px) 205px, 280px',
  beforeAfter: '(max-width: 900px) 295px, (max-width: 1100px) 390px, 520px',
  baDplus: '(max-width: 860px) 295px, 260px', // D+ Services: half size on desktop (owner, 2026-12-10)
  svcCard: '(max-width: 600px) 122vw, 565px',
  // D+
  svcPic: '(max-width: 1100px) 570px, 700px',
  strip: '(max-width: 860px) 97vw, (max-width: 1100px) 355px, 470px',
  wide: '(max-width: 860px) 90vw, (max-width: 1100px) 510px, 625px',
  half: '(max-width: 860px) 72vw, (max-width: 1100px) 365px, 450px',
  third: '(max-width: 860px) 44vw, (max-width: 1100px) 265px, 325px',
  portrait: '(max-width: 860px) 79vw, (max-width: 1100px) 435px, 540px',
  small: '(max-width: 600px) 78vw, 260px',
  // Info, Finding the studio (2026-12-13): the photo fills the right column on desktop, up to 480px when stacked
  findStudio: '(max-width: 520px) 92vw, (max-width: 900px) 480px, (max-width: 1100px) 370px, 450px',
  work: '(max-width: 860px) 300px, 220px',
  // v2
  carousel: '(max-width: 600px) 141vw, 660px',
  svcFrame: '730px',
  portraitV2: '(max-width: 600px) 103vw, (max-width: 900px) 600px, 580px',
  studioV2: '(max-width: 900px) 90vw, 600px',
  // D+ Services (2026-12-17, measured at 360 to 900): the hero's trio of arches on phones and tablets, a third of
  // the width each and drawn about 37 to 39vw (cover); and the tab panels' swipe strip, 74vw a photo to 680px
  // (drawn up to about 97vw), then at most 280px (drawn about 350px).
  svcTrio: '40vw',
  svcStripM: '(max-width: 680px) 97vw, 350px',
} as const;

// Responsive WebP for a photo the code names by its key (`/images/<folder>/<name>.jpg`, a name, not
// a file): sizes, srcSet, the fallback src and the intrinsic width and height from the manifest
// assets/tools/optimize-images.py writes. Anything not in the manifest falls back to the path.
//
//   <img {...responsive('/images/d/l1.jpg', SLOT.strip)} alt="…" loading="lazy" />
export function responsive(path: string, sizes?: string) {
  const e = IMAGES[path];
  if (!e) return { src: path };
  if (!e.srcSet) return { src: e.src, width: e.width, height: e.height };
  // sizes before srcSet: React sets attributes in this order, and the browser picks a file as soon
  // as srcset is set; without sizes yet it would take the full-width file.
  return { sizes: sizes ?? '100vw', srcSet: e.srcSet, src: e.src, width: e.width, height: e.height };
}

// The same, for a picture a script loads later (menu photos, v2's services frame): the browser
// fetches nothing until the script copies data-sizes, data-srcset and data-src onto the image.
export function deferred(path: string, sizes?: string) {
  const r = responsive(path, sizes);
  return {
    'data-sizes': 'sizes' in r ? r.sizes : undefined,
    'data-srcset': 'srcSet' in r ? r.srcSet : undefined,
    'data-src': r.src,
    width: 'width' in r ? r.width : undefined,
    height: 'height' in r ? r.height : undefined,
  };
}

// The srcSet with only the files up to `max` pixels wide, for a <picture> <source> that must not reach
// the largest files. The D+ home hero is drawn at nearly 3x the screen width on phones, so a 3x phone
// would otherwise take the 3840w desktop file; its phone source stops at 2400w.
export function srcSetUpTo(path: string, max: number) {
  const e = IMAGES[path];
  if (!e?.srcSet) return undefined;
  return e.srcSet
    .split(', ')
    .filter((c) => parseInt(c.slice(c.lastIndexOf(' ') + 1), 10) <= max)
    .join(', ');
}
