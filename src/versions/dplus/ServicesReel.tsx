'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { responsive } from '@/lib/responsive';

// Home services as a pinned reel (owner, 2026-12-16), after a screen recording the owner sent of three variants of
// one scroll section. Three more values of Home's ?services= switch, each a whole version at every size:
//   arch         Variant 1: one arch in the middle. The next service's photo wipes up inside it while the one
//                before drifts up, a fine line with a dot traces round the arch as you go, and the words sit
//                beside the arch, swapping sides (under it on phones).
//   frames       Variant 3: a tall photo with a small one of the next service at its foot. Both wipe up together;
//                the words at the bottom left slide up out of a mask.
//   arch-frames  1 and 3 together: Variant 1's arch, line and words (beside it, swapping sides), with Variant 3's
//                photo of the next service as a larger rounded rectangle beside the arch, like the Services page on
//                desktop, on the side away from the words (owner, 2026-12-16; it was a small arch at first). Lips,
//                the last, gets a second lips photo there.
//                Phones and upright tablets: just the one arch, laid out as in arch (owner, 2026-12-16).
// Without motion (reduced motion or no JS) the three services stand one after another, no pin.

export type ReelVariant = 'arch' | 'frames' | 'arch-frames';

const STEPS = [
  {
    id: 'lashes',
    name: 'Lashes',
    text: 'Classic, hybrid and volume extensions. Fills within 4 weeks, booked online.',
    link: 'Lash services',
    img: '/images/d/lash-cover.jpg',
    alt: 'Lash extensions on a brown eye, close-up',
    pos: '58% 50%',
  },
  {
    id: 'brows',
    name: 'Brows',
    text: 'Microblading, powder and combo brows, corrections, tint and lamination. Permanent makeup starts with a free consultation.',
    link: 'Brow services',
    img: '/images/d/s-powder.jpg',
    alt: 'Powder brows on a client with her eyes closed',
    pos: '40% 50%',
  },
  {
    id: 'lips',
    name: 'Lips',
    text: 'Lip blush and lip neutralization. Every lip service begins with a free consultation.',
    link: 'Lip services',
    img: '/images/picks/cin-lips-lip05.jpg',
    alt: 'Lip blush in a deep red, close-up',
    pos: '50% 50%',
  },
] as const;

// Drawn widths (measured 2026-12-16): the big frame is at most 430px wide on desktop and 78vw up to 900px; the small one about a third of it.
const FRAME_SIZES = '(max-width: 900px) 78vw, 430px';
const THUMB_SIZES = '(max-width: 900px) 24vw, 130px';
// arch-frames' rectangle: 66% of the frame's width on desktop (up to 284px); not shown up to 900px.
const SIDE_SIZES = '290px';
// arch-frames' rectangle for each service: the next service for lashes and brows, and for lips (nothing after it) a
// second lips photo, a soft coral beside the deep red in the arch (owner, 2026-12-16).
const SIDE_PHOTOS = [
  { img: STEPS[1].img, pos: STEPS[1].pos, cap: `Next: ${STEPS[1].name}` },
  { img: STEPS[2].img, pos: STEPS[2].pos, cap: `Next: ${STEPS[2].name}` },
  { img: '/images/picks/cin-lips-lip03.jpg', pos: '50% 50%', cap: '' },
];

// The line round the arch, in the frame's own units (the frame is 2:3, so 200 x 300), 5 units outside its edge,
// from the bottom left, up, over the top and down the right.
const LINE = 'M -5 300 V 100 A 105 105 0 0 1 205 100 V 300';

export default function ServicesReel({ variant }: { variant: ReelVariant }) {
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
    const t = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const photos = gsap.utils.toArray<HTMLElement>('.rl-photo', sec);
        const imgs = photos.map((p) => p.querySelector('img'));
        const texts = gsap.utils.toArray<HTMLElement>('.rl-text-in', sec);
        const thumbEls = gsap.utils.toArray<HTMLElement>('.rl-thumb-photo', sec);
        const thumbBox = sec.querySelector<HTMLElement>('.rl-thumb');
        const caps = gsap.utils.toArray<HTMLElement>('.rl-thumb-cap span', sec);
        const line = sec.querySelector<SVGPathElement>('.rl-line-on');
        const dot = sec.querySelector<SVGCircleElement>('.rl-dot');
        const sidePics = gsap.utils.toArray<HTMLElement>('.rl-side-photo', sec);
        const sideCaps = gsap.utils.toArray<HTMLElement>('.rl-side-cap', sec);
        const slide = variant === 'frames';

        // Starting states: the first service shown, the others waiting below their masks.
        gsap.set(photos.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(imgs.slice(1), { yPercent: 8 });
        if (slide) gsap.set(texts.slice(1), { yPercent: 110, autoAlpha: 0 });
        else gsap.set(texts.slice(1), { y: 24, autoAlpha: 0 });
        if (thumbEls.length > 1) gsap.set(thumbEls.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
        if (caps.length > 1) gsap.set(caps.slice(1), { yPercent: 110 });
        if (sidePics.length > 1) gsap.set(sidePics.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
        if (sideCaps.length > 1) gsap.set(sideCaps.slice(1), { autoAlpha: 0 });

        // The first photo settles as the section comes up the screen.
        gsap.fromTo(
          imgs[0],
          { scale: 1.14 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sec,
              start: 'top bottom',
              end: () => `top top+=${navH()}`,
              scrub: true,
            },
          },
        );

        const total = line ? line.getTotalLength() : 0;
        const draw = (p: number) => {
          if (!line || !dot) return;
          line.style.strokeDashoffset = String(total * (1 - p));
          const pt = line.getPointAtLength(total * p);
          dot.setAttribute('cx', String(pt.x));
          dot.setAttribute('cy', String(pt.y));
          dot.style.opacity = p > 0.002 ? '1' : '0';
        };
        if (line) {
          line.style.strokeDasharray = String(total);
          draw(0);
        }

        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        // Each change takes 0.8 of a step, with a hold before and after; the timeline is 3 steps long.
        [1, 2].forEach((i) => {
          const at = i === 1 ? 0.6 : 1.6;
          tl.to(
            photos[i],
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.8,
              ease: 'power1.inOut',
            },
            at,
          );
          tl.to(imgs[i], { yPercent: 0, duration: 0.8, ease: 'power1.inOut' }, at);
          tl.to(imgs[i - 1], { yPercent: -8, duration: 0.8, ease: 'power1.inOut' }, at);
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
          if (slide) {
            tl.to(
              texts[i - 1],
              {
                yPercent: -110,
                autoAlpha: 0,
                duration: 0.4,
                ease: 'power2.in',
              },
              at,
            );
            tl.to(texts[i], { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, at + 0.35);
          } else {
            tl.to(texts[i - 1], { y: -24, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, at);
            tl.to(texts[i], { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, at + 0.4);
          }
          if (thumbBox) {
            // The small frame shows the service after the one in the big frame; after the last one it wipes away.
            if (thumbEls[i])
              tl.to(
                thumbEls[i],
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  duration: 0.8,
                  ease: 'power1.inOut',
                },
                at,
              );
            else
              tl.to(
                thumbBox,
                {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  duration: 0.7,
                  ease: 'power1.inOut',
                },
                at,
              );
            tl.to(caps[i - 1], { yPercent: -110, duration: 0.35, ease: 'power2.in' }, at);
            if (caps[i]) tl.to(caps[i], { yPercent: 0, duration: 0.4, ease: 'power2.out' }, at + 0.35);
          }
        });
        tl.set({}, {}, 3);

        ScrollTrigger.create({
          trigger: sec,
          start: () => `top top+=${navH()}`,
          end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
          pin: true,
          scrub: 0.4,
          animation: tl,
          invalidateOnRefresh: true,
          onUpdate: (self) => draw(self.progress),
        });
      }, sec);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 0);

    return () => {
      window.clearTimeout(t);
      ctx?.revert();
    };
  }, [variant]);

  return (
    <section ref={ref} className={`rl rl--${variant} on-cocoa`} data-bg="cocoa" aria-labelledby="rl-h">
      <h2 className="sr" id="rl-h">
        Lashes, brows and lips
      </h2>
      <div className="rl-stage">
        <div className="rl-frame">
          <div className={`rl-photos${arch ? ' rl-arch' : ''}`}>
            {STEPS.map((s, i) => (
              <div className="rl-photo" data-i={i} key={s.id}>
                <img {...responsive(s.img, FRAME_SIZES)} alt={s.alt} style={{ objectPosition: s.pos }} loading={i ? 'lazy' : undefined} />
              </div>
            ))}
          </div>
          {arch && (
            <svg className="rl-line" viewBox="0 0 200 300" aria-hidden="true">
              <path className="rl-line-on" d={LINE} />
              <circle className="rl-dot" r="2.6" cx="-5" cy="300" />
            </svg>
          )}
          {STEPS.map((s, i) => (
            <div className="rl-text" data-i={i} data-side={textSide(i)} key={s.id}>
              <div className="rl-text-in">
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <a className="tl" href={`/services#${s.id}`}>
                  {s.link}
                </a>
              </div>
            </div>
          ))}
          {sides &&
            SIDE_PHOTOS.map((s, i) => (
              <div className="rl-side" data-side={textSide(i) === 'l' ? 'r' : 'l'} aria-hidden="true" key={s.img}>
                <div className="rl-side-photo">
                  <img {...responsive(s.img, SIDE_SIZES)} alt="" style={{ objectPosition: s.pos }} loading="lazy" />
                </div>
                {s.cap && <p className="rl-side-cap">{s.cap}</p>}
              </div>
            ))}
          {thumbs && (
            <div className="rl-thumb-wrap" aria-hidden="true">
              <div className={`rl-thumb${arch ? ' rl-arch' : ''}`}>
                {STEPS.slice(1).map((s) => (
                  <div className="rl-thumb-photo" key={s.id}>
                    <img {...responsive(s.img, THUMB_SIZES)} alt="" style={{ objectPosition: s.pos }} loading="lazy" />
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
      </div>
    </section>
  );
}
