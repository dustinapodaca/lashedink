'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { responsive } from '@/lib/responsive';

// Home services as expanding rows (owner, 2026-12-17), after a screen recording of vooban.com's "IA générative"
// section: three stacked panels, each with a big label on the left and its text on the right, whose left edge slides
// out to the left as the row rises up the screen, so the three make a staircase while you scroll. Ours: each row is
// a tan bar with the site's arch turned on its side, the round end on the left, where it grows out from. That end
// is a photo of the service, a third of the row wide like Vooban's number panels (owner, 2026-12-17: photos inside
// the arches, the rows thicker, closer to Vooban's 320px at 1440); the name heads the text on the right (under the
// bar on phones). Home's ?services=rows. Without motion (reduced motion or no JS) the bars stand at full width.

// Where the photo meets the tan (2026-12-17), for the owner to compare at /?services=rows&rowsedge=<key>: he asked
// what else could lose the hard line besides the gradient, then for all of them. current (the edge-colour gradient)
// stays the default until he picks. The looks are in styles/services-rows.css (.svr[data-edge]).
export const ROWS_EDGE = {
  current: 'Gradient', // the photo's edge colours, fading into the tan
  feather: 'Feather', // the photo itself fades into the tan over its last half, nothing in between
  glow: 'Glow', // the photo mirrored and heavily blurred behind its edge, fading into the tan
  capsule: 'Capsule', // both ends round, the photo a pill set inside the bar
  gap: 'Gap', // a thin paper gap between the photo (the arch's head) and the tan
  under: 'Under', // the photo the bar's whole length, a tan wash over it toward the text
  tint: 'Tint', // a hard edge, but each bar tinted with its photo's own average colour
} as const;
export type RowsEdge = keyof typeof ROWS_EDGE;
export const ROWS_EDGE_OPTIONS = Object.keys(ROWS_EDGE) as RowsEdge[];
export const ROWS_EDGE_DEFAULT: RowsEdge = 'current'; // until the owner picks (2026-12-17)

const ROWS = [
  {
    id: 'lashes',
    name: 'Lashes',
    text: 'Classic, hybrid and volume extensions. Fills within 4 weeks, booked online.',
    link: 'Lash services',
    // The services reel's lash photo beside the arch; square, so the panel shows its middle, eye a little right.
    img: '/images/instagram/lashes/lash-30.jpg',
    alt: 'Lash extensions on a blue eye, close-up',
    pos: '56% 50%',
    upos: '56% 52%', // ?rowsedge=under: a wide slice, through the eye
  },
  {
    id: 'brows',
    name: 'Brows',
    text: 'Microblading, powder and combo brows, corrections, tint and lamination. Permanent makeup starts with a free consultation.',
    link: 'Brow services',
    // Combo brows on a client lying back, square (the reel's brow photo beside the arch).
    img: '/images/d/b1.jpg',
    alt: 'Combo brows on a client with eyes closed',
    pos: '52% 50%',
    upos: '52% 42%', // through the brows and closed eyes
  },
  {
    id: 'lips',
    name: 'Lips',
    text: 'Lip blush and lip neutralization. Every lip service begins with a free consultation.',
    link: 'Lip services',
    // lips-cinema, before above and after below (owner, 2026-12-17: the other lips photo; was picks/reel-lips1-after).
    // Nearly square, so the panel shows nearly all of it, both halves.
    img: '/images/tati/lips-cinema.jpg',
    alt: 'Lip blush before and after, glossy red',
    pos: '50% 50%',
    upos: '50% 100%', // the after lips only, clear of the seam
  },
] as const;

// The photo panel is 30% of the row on desktop (at most 344px wide) and 58% of it up to 860px.
const PHOTO_SIZES = '(max-width: 860px) 58vw, 360px';
// feather's photo is 34% of the row (72% on phones); under's is 64% of the bar (80% on phones)
const PHOTO_SIZES_FEATHER = '(max-width: 860px) 72vw, 420px';
const PHOTO_SIZES_UNDER = '(max-width: 860px) 80vw, 760px';

// The blend after each photo (owner, 2026-12-17: lose the hard line where the photo ends). Draw the photo into a small
// canvas exactly as it is cropped on screen (object-fit: cover at its object-position), read the colours down its
// right edge (the last 5% of columns, averaged in BANDS bands from top to bottom) and return them as a top-to-bottom
// gradient. CSS lays that over the tan from the photo's edge to the text, fading out to the right, and fades the
// photo's own last 64px into it, so the photo runs on into its own colours and they into the tan. The space it fills
// widens as the bar slides out, so the fade gets longer the further out the bar is.
const BANDS = 16;
// It also returns the whole crop's average colour (?rowsedge=tint).
function sampleEdge(img: HTMLImageElement, box: HTMLElement): { grad: string; avg: string } | null {
  const bw = box.clientWidth;
  const bh = box.clientHeight;
  if (!bw || !bh || !img.naturalWidth || !img.naturalHeight) return null;
  const k = 0.25;
  const cw = Math.max(16, Math.round(bw * k));
  const ch = Math.max(BANDS, Math.round(bh * k));
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return null;
  const sc = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const dw = img.naturalWidth * sc;
  const dh = img.naturalHeight * sc;
  const [px, py] = getComputedStyle(img)
    .objectPosition.split(' ')
    .map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
  g.drawImage(img, (cw - dw) * px, (ch - dh) * py, dw, dh);
  const cols = Math.max(2, Math.round(cw * 0.05));
  let data: Uint8ClampedArray;
  let all: Uint8ClampedArray;
  try {
    data = g.getImageData(cw - cols, 0, cols, ch).data;
    all = g.getImageData(0, 0, cw, ch).data;
  } catch {
    return null;
  }
  let ar = 0;
  let ag = 0;
  let ab = 0;
  for (let i = 0; i < all.length; i += 4) {
    ar += all[i];
    ag += all[i + 1];
    ab += all[i + 2];
  }
  const np = all.length / 4;
  const avg = `rgb(${Math.round(ar / np)} ${Math.round(ag / np)} ${Math.round(ab / np)})`;
  const stops: string[] = [];
  for (let b = 0; b < BANDS; b++) {
    const y0 = Math.floor((b * ch) / BANDS);
    const y1 = Math.max(y0 + 1, Math.floor(((b + 1) * ch) / BANDS));
    let r = 0;
    let gg = 0;
    let bl = 0;
    let n = 0;
    for (let y = y0; y < y1; y++)
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        r += data[i];
        gg += data[i + 1];
        bl += data[i + 2];
        n++;
      }
    stops.push(`rgb(${Math.round(r / n)} ${Math.round(gg / n)} ${Math.round(bl / n)}) ${(((b + 0.5) / BANDS) * 100).toFixed(1)}%`);
  }
  return { grad: `linear-gradient(to bottom, ${stops.join(', ')})`, avg };
}

export default function ServicesRows({ edge = ROWS_EDGE_DEFAULT }: { edge?: RowsEdge }) {
  const ref = useRef<HTMLElement>(null);

  // the edge blends: once each photo has loaded, and again when its box changes size (the crop changes with it) or the
  // edge option does (under changes the crop)
  useEffect(() => {
    const sec = ref.current;
    if (!sec) return;
    const offs: (() => void)[] = [];
    const ro = new ResizeObserver((entries) => entries.forEach((e) => paint(e.target as HTMLElement)));
    const paint = (box: HTMLElement) => {
      const img = box.querySelector('img');
      const row = box.closest<HTMLElement>('.svr-row');
      if (!img || !row || !img.complete) return;
      const got = sampleEdge(img, box);
      if (got) {
        row.style.setProperty('--edge', got.grad);
        row.style.setProperty('--tone', got.avg);
      }
      // ?rowsedge=glow paints the same, already loaded file, blurred
      if (img.currentSrc) row.style.setProperty('--glow', `url("${img.currentSrc}")`);
    };
    sec.querySelectorAll<HTMLElement>('.svr-photo').forEach((box) => {
      const img = box.querySelector('img');
      if (!img) return;
      const on = () => paint(box);
      img.addEventListener('load', on);
      offs.push(() => img.removeEventListener('load', on));
      if (img.complete) on();
      ro.observe(box);
    });
    return () => {
      ro.disconnect();
      offs.forEach((f) => f());
    };
  }, [edge]);

  useEffect(() => {
    const sec = ref.current;
    if (!sec || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // As on vooban.com (measured 2026-12-17): a row starts a third of the way in (in % of its width) when its top
      // is 80% down the screen, and slides out the whole time it crosses, reaching full width as its bottom leaves the
      // top, so the three always stand as a staircase. Phones start less far in (Vooban doesn't move on phones).
      // Desktop starts a third in, as on Vooban (owner, 2026-12-17: from 22%, where the bars moved only about 250px at
      // 1440, so neighbouring rows stood about 80px apart and seemed to come out at once; Vooban's move 423px, about
      // 130px apart). Measured on their live page the same day: linear, 0 at the row's top 80% down the screen, 1 as
      // its bottom leaves the top, which is what this already did.
      const start = () => (window.innerWidth < 861 ? 24 : 33.3);
      sec.querySelectorAll<HTMLElement>('.svr-row').forEach((row) => {
        gsap.fromTo(
          row,
          { '--in': start },
          {
            '--in': 0,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 80%', end: 'bottom top', scrub: 0.3, invalidateOnRefresh: true },
          },
        );
      });
    }, sec);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="svr" data-bg="paper" data-edge={edge} aria-labelledby="svr-h">
      <div className="w">
        <div className="svr-head">
          <h2 className="h2" id="svr-h">
            Lashes, brows and lips
          </h2>
          <p className="lead">
            Every appointment starts with your features, your skin and the look you want. Permanent makeup begins with a free consultation.
          </p>
        </div>
        <ol className="svr-list">
          {ROWS.map((r) => (
            <li className="svr-row" key={r.id} data-row={r.id}>
              <div className="svr-band">
                <span className="svr-bar" aria-hidden="true" />
                <span className="svr-edge" aria-hidden="true">
                  <i />
                </span>
                <div className="svr-photo">
                  <img
                    {...responsive(r.img, edge === 'under' ? PHOTO_SIZES_UNDER : edge === 'feather' ? PHOTO_SIZES_FEATHER : PHOTO_SIZES)}
                    alt={r.alt}
                    style={{ objectPosition: edge === 'under' ? r.upos : r.pos }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="svr-txt">
                <h3 className="svr-name">{r.name}</h3>
                <p>{r.text}</p>
                <a className="tl" href={`/services#${r.id}`}>
                  {r.link}
                </a>
              </div>
            </li>
          ))}
        </ol>
        <a className="btn btn-line svr-all" href="/services">
          All services, with photos
        </a>
      </div>
    </section>
  );
}
