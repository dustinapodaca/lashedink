'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { responsive } from '@/lib/responsive';

// Home services as a pinned reel (owner, 2026-12-16), after a screen recording the owner sent of three variants of
// one scroll section. Three more values of Home's ?services= switch, each a whole version at every size:
//   arch         Variant 1: one arch in the middle. The next service's photo wipes up inside it, a fine line with
//                a dot traces round the arch as you go, and the words sit beside the arch, swapping sides (under
//                it on phones).
//   frames       Variant 3: a tall photo with a small one of the next service at its foot. Both wipe up together;
//                the words sit at the bottom left.
//   arch-frames  1 and 3 together: Variant 1's arch, line and words (beside it, swapping sides), with Variant 3's
//                photo of the next service as a larger rounded rectangle beside the arch, like the Services page on
//                desktop, on the side away from the words (owner, 2026-12-16; it was a small arch at first). Lips,
//                the last, gets a second lips photo there.
//                Phones and upright tablets: just the one arch, laid out as in arch (owner, 2026-12-16).
// All three move as in the recording (owner, 2026-12-16): the arch grows as it rises into place and shrinks as it
// leaves, every photo keeps drifting up inside its frame while it shows, and the words come in line by line from
// masks and leave upward.
// Without motion (reduced motion or no JS) the three services stand one after another, no pin.

export type ReelVariant = 'arch' | 'frames' | 'arch-frames';

const STEPS = [
  {
    id: 'lashes',
    name: 'Lashes',
    text: 'Classic, hybrid and volume extensions. Fills within 4 weeks, booked online.',
    link: 'Lash services',
    // The after half of old-site lash3, a before and after (owner, 2026-12-16; was d/lash-cover). 720 by 1440.
    img: '/images/picks/reel-lash3-after.jpg',
    alt: 'Lash extensions on a client looking up',
    pos: '50% 30%',
    // Sits a little lower in the arch (owner, 2026-12-16): the photo's box starts 5% above the frame, not 12%; its
    // drift (+2% to -8%) still never shows a gap at the top.
    top: '-5%',
  },
  {
    id: 'brows',
    name: 'Brows',
    text: 'Microblading, powder and combo brows, corrections, tint and lamination. Permanent makeup starts with a free consultation.',
    link: 'Brow services',
    // The old site's powderCover (powder brows on a client lying back), turned 30° counter-clockwise, cropped to the
    // near brow with the far one at the top and her nose out of frame, then mirrored so she faces the small photo
    // beside the arch (owner, 2026-12-16; was brow-28's bottom photo turned upright, before that the top of brow-32
    // and d/s-powder). 405 by 810, from a 1000px photo, so a little soft in the desktop arch. Made by hand from
    // assets/images-unused/old-site/powderCover.jpg: rotate -30°, extract left 321 top 239 width 405 height 810, flop.
    img: '/images/picks/reel-brow-powder30.jpg',
    alt: 'Powder brows on a client with her eyes closed',
    pos: '50% 50%',
  },
  {
    id: 'lips',
    name: 'Lips',
    text: 'Lip blush and lip neutralization. Every lip service begins with a free consultation.',
    link: 'Lip services',
    // The after half of tati/lips-1, a before and after (owner, 2026-12-16; was picks/cin-lips-lip05). 1024 by 2048.
    img: '/images/picks/reel-lips1-after.jpg',
    alt: 'Lip blush in a glossy red, close-up',
    pos: '50% 50%',
  },
] as const;

// Drawn widths (measured 2026-12-16): the big frame is at most 430px wide on desktop and 78vw up to 900px; the small one about a third of it.
const FRAME_SIZES = '(max-width: 900px) 78vw, 430px';
const THUMB_SIZES = '(max-width: 900px) 24vw, 130px';
// arch-frames' rectangle: 68% of the frame's width on desktop (up to 286px), 3:4; not shown up to 900px.
const SIDE_SIZES = '300px';
// arch-frames' rectangle: a second photo of the same service, not the next one (owner, 2026-12-16). Every photo
// gets a true alt, as check:seo requires.
const SIDE_PHOTOS = [
  // lash-30 (owner, 2026-12-16; was lash-24). Square at 656px, so the frame shows its middle, eye a little right.
  { img: '/images/instagram/lashes/lash-30.jpg', pos: '56% 50%', cap: '', alt: 'Lash extensions on a blue eye, close-up' },
  // d/b1 (owner, 2026-12-16; was brow-12, before that picks/cin-brows-powder3): combo brows on a client lying back.
  // Square, so the frame shows its middle: her face, both brows, with the drift.
  { img: '/images/d/b1.jpg', pos: '52% 50%', cap: '', alt: 'Combo brows on a client with eyes closed' },
  // tati/lips-cinema (owner, 2026-12-16; was picks/cin-lips-lip03): before above, after below. Drawn only 8% taller
  // than its frame (`short`), just enough to drift up and down, instead of panning sideways at its frame's height
  // (owner, 2026-12-16). Nearly square, so its sides are trimmed.
  { img: '/images/tati/lips-cinema.jpg', pos: '50% 50%', cap: '', alt: 'Lip blush before and after, glossy red', short: true },
];

// The line round the arch, in the frame's own units (the frame is 2:3, so 200 x 300), 5 units outside its edge,
// from the bottom left, up, over the top and down the right.
const lineFor = (h: number) => `M -5 ${h} V 100 A 105 105 0 0 1 205 100 V ${h}`;
const LINE = lineFor(300);

// The reel's background (2026-12-16), for the owner to compare at /?reelbg=g1 ... g20|current: gradients between the
// About page's darkest brown (--photo-bg, #140F0C) and the cocoa it is now (#231B17), after dark sections on Mobbin
// (Clay and Daylight's spotlights, Assembly Coffee's warm floor light, Fey's glow from above, Ghost's horizon).
// g14, Margins, is the default (owner picked it, 2026-12-17; was g3, Spotlight, and before that g8, Vignette); `current` is the solid cocoa it was. `top` is the colour along each one's top
// edge, which the nav takes over the reel (data-bg, site.js), so there's no band under the nav.
export const REEL_BG = {
  g1: { name: 'Fall', top: 'dark' },
  g2: { name: 'Rise', top: 'cocoa' },
  g3: { name: 'Spotlight', top: 'cocoa' },
  g4: { name: 'Halo', top: 'cocoa' },
  g5: { name: 'Floor light', top: 'dark' },
  g6: { name: 'Glow above', top: 'dark' },
  g7: { name: 'Diagonal', top: 'dark' },
  g8: { name: 'Vignette', top: 'dark' },
  g9: { name: 'Horizon', top: 'dark' },
  g10: { name: 'Two lights', top: 'dark' },
  // Ten more (2026-12-17), after Mobbin; all cocoa along the top and bottom
  g11: { name: 'Dawn', top: 'cocoa' },
  g12: { name: 'Taupe', top: 'cocoa' },
  g13: { name: 'Grain', top: 'cocoa' },
  g14: { name: 'Margins', top: 'cocoa' },
  g15: { name: 'Echo', top: 'cocoa' },
  g16: { name: 'Blush', top: 'cocoa' },
  g17: { name: 'Mesh', top: 'cocoa' },
  g18: { name: 'Lamplight', top: 'cocoa' },
  g19: { name: 'Dots', top: 'cocoa' },
  g20: { name: 'Beam', top: 'cocoa' },
  current: { name: 'Solid cocoa', top: 'cocoa' },
} as const;
export type ReelBg = keyof typeof REEL_BG;
export const REEL_BG_OPTIONS = Object.keys(REEL_BG) as ReelBg[];
export const REEL_BG_DEFAULT: ReelBg = 'g14'; // owner, 2026-12-17 (was g3, before that g8, before that current)

export default function ServicesReel({ variant, bg = REEL_BG_DEFAULT }: { variant: ReelVariant; bg?: ReelBg }) {
  const ref = useRef<HTMLElement>(null);
  const arch = variant !== 'frames';
  const thumbs = variant === 'frames';
  const sides = variant === 'arch-frames';
  // Which side the words take for each service: Variant 1's swap in arch and arch-frames, always left in frames.
  const textSide = (i: number) => (variant !== 'frames' && i === 1 ? 'r' : 'l');

  useEffect(() => {
    const sec = ref.current;
    if (!sec || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const navH = () => document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 68;

    // Built a tick after Home's own triggers (the hero pin above this one), then sorted, so each pin measures
    // with the ones above it in place.
    let ctx: gsap.Context | undefined;
    let onRefresh: (() => void) | undefined;
    const t = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const art = sec.querySelector<HTMLElement>('.rl-art');
        const photos = gsap.utils.toArray<HTMLElement>('.rl-photo', sec);
        const imgs = photos.map((p) => p.querySelector('img'));
        const texts = gsap.utils.toArray<HTMLElement>('.rl-text-in', sec);
        const lines = texts.map((el) => Array.from(el.querySelectorAll<HTMLElement>('.rl-l')));
        const thumbEls = gsap.utils.toArray<HTMLElement>('.rl-thumb-photo', sec);
        const thumbImgs = thumbEls.map((p) => p.querySelector('img'));
        const thumbBox = sec.querySelector<HTMLElement>('.rl-thumb');
        const caps = gsap.utils.toArray<HTMLElement>('.rl-thumb-cap span', sec);
        const line = sec.querySelector<SVGPathElement>('.rl-line-on');
        const dot = sec.querySelector<SVGCircleElement>('.rl-dot');
        const sidePics = gsap.utils.toArray<HTMLElement>('.rl-side-photo', sec);
        const sideImgs = sidePics.map((p) => p.querySelector('img'));
        const sideCaps = gsap.utils.toArray<HTMLElement>('.rl-side-cap', sec);

        // Starting states: the first photo shown, the others waiting below their masks; no words until the arch
        // has settled.
        gsap.set(photos.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(texts, { autoAlpha: 0 });
        gsap.set(lines.flat(), { yPercent: 110 });
        if (thumbEls.length > 1) gsap.set(thumbEls.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
        if (caps.length > 1) gsap.set(caps.slice(1), { yPercent: 110 });
        if (sidePics.length > 1) gsap.set(sidePics.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
        if (sideCaps.length > 1) gsap.set(sideCaps.slice(1), { autoAlpha: 0 });

        // The line follows the frame's real shape: 2:3 on phones, a longer 4:7 arch on desktop (owner, 2026-12-16).
        // Drawn in a box 200 wide; the arch's top is a half circle, so only the bottom of the path moves.
        const frame = sec.querySelector<HTMLElement>('.rl-frame');
        const svg = line?.ownerSVGElement;
        let total = 0;
        let lastP = 0;
        const fitLine = () => {
          if (!line || !svg || !frame || !frame.offsetWidth) return;
          const h = Math.round((200 * frame.offsetHeight) / frame.offsetWidth);
          svg.setAttribute('viewBox', `0 0 200 ${h}`);
          line.setAttribute('d', lineFor(h));
          total = line.getTotalLength();
          line.style.strokeDasharray = String(total);
        };
        fitLine();
        const draw = (p: number) => {
          lastP = p;
          if (!line || !dot) return;
          line.style.strokeDashoffset = String(total * (1 - p));
          const pt = line.getPointAtLength(total * p);
          dot.setAttribute('cx', String(pt.x));
          dot.setAttribute('cy', String(pt.y));
          dot.style.opacity = p > 0.002 ? '1' : '0';
        };
        if (line) draw(0);
        onRefresh = () => {
          fitLine();
          draw(lastP);
        };
        ScrollTrigger.addEventListener('refresh', onRefresh);

        // The words, line by line (title, text, link), each sliding up out of its own mask; they leave upward.
        const wordsIn = (tl: gsap.core.Timeline, i: number, at: number) => {
          tl.set(texts[i], { autoAlpha: 1 }, at);
          tl.fromTo(lines[i], { yPercent: 110 }, { yPercent: 0, duration: 0.42, stagger: 0.07, ease: 'power3.out' }, at);
        };
        const wordsOut = (tl: gsap.core.Timeline, i: number, at: number) => {
          tl.to(lines[i], { yPercent: -110, duration: 0.28, stagger: 0.04, ease: 'power2.in' }, at);
          tl.set(texts[i], { autoAlpha: 0 }, at + 0.4);
        };
        // A photo keeps drifting up inside its frame for as long as it shows, not only while the next one wipes in.
        const drift = (tl: gsap.core.Timeline, el: Element | null, from: number, to: number, start: number, end: number) => {
          if (el) tl.fromTo(el, { yPercent: from }, { yPercent: to, duration: end - start, ease: 'none', immediateRender: false }, start);
        };

        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        wordsIn(tl, 0, 0.05);
        // Each change takes 0.8 of a step. Every service holds on screen for about half a step after its words are in,
        // before the next photo wipes in (owner, 2026-12-16; the words used to finish arriving just as the next change
        // began). The timeline is 3.9 steps long, the pin as long again in proportion, so a change scrolls at the same
        // pace as before and only the holds are longer.
        const AT = [0, 1.1, 2.6];
        const END = 3.9;
        // The photos drift more slowly inside their frames (owner, 2026-12-16): over the longer time each is on
        // screen, and a shorter way, about half the speed they had.
        drift(tl, imgs[0], 2, -6, 0, AT[1] + 0.8);
        drift(tl, imgs[1], 6, -6, AT[1], AT[2] + 0.8);
        drift(tl, imgs[2], 6, -2, AT[2], END);
        drift(tl, thumbImgs[0], 5, -5, 0, AT[1] + 0.8);
        drift(tl, thumbImgs[1], 5, -5, AT[1], AT[2] + 0.8);
        drift(tl, sideImgs[0], 3, -5, 0, AT[1] + 0.45);
        drift(tl, sideImgs[1], 5, -5, AT[1] + 0.3, AT[2] + 0.45);
        // lips-cinema is drawn only 8% taller than its frame (top -4%), so it drifts within that: 3.5% of its height
        // each way, about 15px on desktop (owner, 2026-12-16; it used to pan sideways).
        if ('short' in SIDE_PHOTOS[2]) drift(tl, sideImgs[2], 3.5, -3.5, AT[2] + 0.3, END);
        else drift(tl, sideImgs[2], 5, -3, AT[2] + 0.3, END);
        [1, 2].forEach((i) => {
          const at = AT[i];
          tl.to(photos[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power1.inOut' }, at);
          wordsOut(tl, i - 1, at);
          wordsIn(tl, i, at + 0.42);
          if (sidePics.length) {
            // arch-frames: the rectangle beside the arch leaves downward (its top edge falls), clear of the words
            // coming in on that side, and the next one, on the other side, wipes up.
            tl.to(sidePics[i - 1], { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.45, ease: 'power2.in' }, at);
            tl.to(sideCaps[i - 1], { autoAlpha: 0, duration: 0.25 }, at);
            if (sidePics[i]) {
              tl.to(sidePics[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.out' }, at + 0.3);
              if (sideCaps[i]) tl.to(sideCaps[i], { autoAlpha: 1, duration: 0.3 }, at + 0.6);
            }
          }
          if (thumbBox) {
            // frames: the small frame shows the service after the one in the big frame; after the last it wipes away.
            if (thumbEls[i]) tl.to(thumbEls[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power1.inOut' }, at);
            else tl.to(thumbBox, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'power1.inOut' }, at);
            tl.to(caps[i - 1], { yPercent: -110, duration: 0.35, ease: 'power2.in' }, at);
            if (caps[i]) tl.to(caps[i], { yPercent: 0, duration: 0.4, ease: 'power2.out' }, at + 0.35);
          }
        });
        tl.set({}, {}, END);

        // On phones the pin's length is measured once per screen width: the address bar changes the height
        // as the visitor scrolls, and a length measured from it would jump the reel to another service when the reel
        // is measured again (HomeExperience, --vhr; owner, 2026-12-16).
        let lenW = 0;
        let lenH = 0;
        const coarse = window.matchMedia('(pointer: coarse)').matches;
        // 0.8 of a screen per step, as when the timeline was 3 steps over 2.4 screens
        const PER = (2.4 / 3) * END;
        const pinLen = () => {
          if (!coarse) return window.innerHeight * PER;
          if (window.innerWidth !== lenW || !lenH) {
            lenW = window.innerWidth;
            lenH = window.innerHeight;
          }
          return lenH * PER;
        };
        const pin = ScrollTrigger.create({
          trigger: sec,
          start: () => `top top+=${navH()}`,
          end: () => `+=${Math.round(pinLen())}`,
          pin: true,
          scrub: 0.4,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: (self) => draw(self.progress),
        });

        // The arch (with its line and the photo beside it) comes in as the section rises into place: it glides up
        // from lower down and settles, at full size, and as it scrolls away it glides on up, the way in reversed. On
        // every screen (owner, 2026-12-16; it grew from 60% and shrank to 75% before). The words keep their place.
        if (art) {
          const enter = { trigger: sec, start: 'top bottom', end: () => `top top+=${navH()}`, scrub: 0.3 };
          const leave = { trigger: sec, start: () => pin.end, end: () => pin.end + sec.offsetHeight + navH(), scrub: 0.3 };
          gsap.fromTo(art, { yPercent: 28 }, { yPercent: 0, ease: 'none', scrollTrigger: enter });
          gsap.fromTo(art, { yPercent: 0 }, { yPercent: -28, ease: 'none', immediateRender: false, scrollTrigger: leave });
        }
      }, sec);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 0);

    return () => {
      window.clearTimeout(t);
      if (onRefresh) ScrollTrigger.removeEventListener('refresh', onRefresh);
      ctx?.revert();
    };
  }, [variant]);

  // Decode ahead (2026-12-17): the reel's photos sit stacked and clipped, so the browser would only decode each one
  // the moment it wipes in, and a big photo can stutter that first frame. About a screen and a half before the reel
  // arrives, the lazy ones start loading and every photo shown at this width is decoded, off the main thread.
  useEffect(() => {
    const sec = ref.current;
    if (!sec || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        sec.querySelectorAll('img').forEach((im) => {
          if (!im.getClientRects().length) return; // not shown at this width (the side frames on phones)
          im.loading = 'eager';
          im.decode().catch(() => {});
        });
      },
      { rootMargin: '150% 0px' }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, [variant]);

  return (
    <section ref={ref} className={`rl rl--${variant} on-cocoa`} data-bg={REEL_BG[bg].top} data-reelbg={bg} aria-labelledby="rl-h">
      <h2 className="sr" id="rl-h">
        Lashes, brows and lips
      </h2>
      <div className="rl-stage">
        <div className="rl-frame">
          <div className="rl-art">
            <div className={`rl-photos${arch ? ' rl-arch' : ''}`}>
              {STEPS.map((s, i) => (
                <div className="rl-photo" data-i={i} key={s.id}>
                  <img {...responsive(s.img, FRAME_SIZES)} alt={s.alt} style={{ objectPosition: s.pos, top: 'top' in s ? s.top : undefined }} loading={i ? 'lazy' : undefined} fetchPriority={i ? undefined : 'low'} />
                </div>
              ))}
            </div>
            {arch && (
              <svg className="rl-line" viewBox="0 0 200 300" aria-hidden="true">
                <path className="rl-line-on" d={LINE} />
                <circle className="rl-dot" r="2.6" cx="-5" cy="300" />
              </svg>
            )}
            {sides &&
              SIDE_PHOTOS.map((s, i) => (
                <div className="rl-side" data-side={textSide(i) === 'l' ? 'r' : 'l'} aria-hidden="true" key={s.img}>
                  <div className={'short' in s ? 'rl-side-photo rl-side-photo--short' : 'rl-side-photo'}>
                    <img {...responsive(s.img, SIDE_SIZES)} alt={s.alt} style={{ objectPosition: s.pos }} loading="lazy" />
                  </div>
                  {s.cap && <p className="rl-side-cap">{s.cap}</p>}
                </div>
              ))}
            {thumbs && (
              <div className="rl-thumb-wrap" aria-hidden="true">
                <div className="rl-thumb">
                  {STEPS.slice(1).map((s) => (
                    <div className="rl-thumb-photo" key={s.id}>
                      <img {...responsive(s.img, THUMB_SIZES)} alt={s.alt} style={{ objectPosition: s.pos }} loading="lazy" />
                    </div>
                  ))}
                </div>
                <p className="rl-thumb-cap">
                  {STEPS.slice(1).map((s) => (
                    <span key={s.id}>Next: {s.name}</span>
                  ))}
                </p>
              </div>
            )}
          </div>
          {STEPS.map((s, i) => (
            <div className="rl-text" data-i={i} data-side={textSide(i)} key={s.id}>
              <div className="rl-text-in">
                <div className="rl-m">
                  <h3 className="rl-l">{s.name}</h3>
                </div>
                <div className="rl-m">
                  <p className="rl-l">{s.text}</p>
                </div>
                <div className="rl-m">
                  <a className="tl rl-l" href={`/services#${s.id}`}>
                    {s.link}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
