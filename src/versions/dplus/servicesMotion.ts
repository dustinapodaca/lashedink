// Services page motion for the three toggles (owner, 2026-12-16): switching a service tab (Classic to Volume),
// "See all photos" / "Hide photos", and the All / Lashes / Brows / Lips filter in Recent before and afters.
// The same language as the rest of the site: things leave quickly and arrive on a long soft ease-out
// (power4.out, the site's --ease-out), rising out of a light blur, photos one after another, the arch opening
// upwards as on About. Tab and filter markers slide to the new choice. Reduced motion: everything changes at once.
import gsap from 'gsap';

const EASE = 'power4.out';
const OUT = 'power2.out';

export const motionOK = () =>
  typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const shown = (el: Element | null | undefined): el is HTMLElement => !!el && el.getClientRects().length > 0;

/* ---------- service tabs ---------- */

function panelParts(panel: HTMLElement) {
  const copy = [...panel.querySelectorAll<HTMLElement>('.sv-lbk-copy > *')].filter(shown);
  const primary = panel.querySelector<HTMLElement>('.sv-lbk-primary');
  const secondary = panel.querySelector<HTMLElement>('.sv-lbk-secondary');
  const strip = panel.querySelector<HTMLElement>('.sv-lbk-mobile-strip');
  const drawer = panel.querySelector<HTMLElement>('.sv-lbk-drawer');
  return {
    copy,
    primary: shown(primary) ? primary : null,
    secondary: shown(secondary) ? secondary : null,
    figs: shown(strip) ? [...strip.querySelectorAll<HTMLElement>('figure')].slice(0, 3) : [],
    drawer: shown(drawer) ? drawer : null,
  };
}

/** The panel being left goes quickly, drifting a little the other way; then `done` swaps it. */
export function panelOut(panel: HTMLElement | null, dir: number, done: () => void) {
  if (!panel || !motionOK()) return done();
  const p = panelParts(panel);
  const media = [p.primary, p.secondary, p.drawer].filter(Boolean) as HTMLElement[];
  const tl = gsap.timeline();
  tl.to([...p.copy, ...p.figs], { autoAlpha: 0, x: -dir * 14, duration: 0.16, ease: OUT, overwrite: 'auto' }, 0);
  // opacity only on the photos: the small photo's scroll drift owns its transform
  tl.to(media, { autoAlpha: 0, duration: 0.16, ease: OUT, overwrite: 'auto' }, 0);
  // the new panel starts as the old one is almost gone, so there is no empty beat between them
  tl.call(done, [], 0.1);
}

/** Undo whatever panelOut left on a panel that is now hidden, so it shows normally next time. */
export function panelReset(panel: HTMLElement | null) {
  if (!panel) return;
  const all = panel.querySelectorAll<HTMLElement>('.sv-lbk-copy > *, .sv-lbk-mobile-strip figure, .sv-lbk-primary, .sv-lbk-drawer');
  gsap.killTweensOf(all);
  gsap.set(all, { clearProps: 'opacity,visibility,transform,filter,clipPath' });
  const sec = panel.querySelector<HTMLElement>('.sv-lbk-secondary');
  if (sec) gsap.set(sec, { clearProps: 'opacity,visibility' });
}

/** The new panel arrives: words rise out of a light blur one after another from the side you moved towards,
 *  the arch opens upwards with its photo settling, the small photo follows. */
export function panelIn(panel: HTMLElement | null, dir: number) {
  if (!panel || !motionOK()) return;
  panel.style.animation = 'none'; // the CSS refocus for this panel would double up
  const p = panelParts(panel);
  const tl = gsap.timeline({ defaults: { ease: EASE, overwrite: 'auto' } });
  if (p.copy.length)
    tl.fromTo(
      p.copy,
      { autoAlpha: 0, x: dir * 24, filter: 'blur(3px)' },
      { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: 0.55, stagger: 0.05, clearProps: 'opacity,visibility,transform,filter' },
      0
    );
  if (p.primary) {
    const r = getComputedStyle(p.primary).borderRadius || '0px';
    const img = p.primary.querySelector('img');
    tl.fromTo(
      p.primary,
      { autoAlpha: 0, clipPath: `inset(24% 0% 0% 0% round ${r})` },
      { autoAlpha: 1, clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 0.75, clearProps: 'opacity,visibility,clipPath' },
      0
    );
    if (img) tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 0.9, clearProps: 'transform' }, 0);
  }
  if (p.secondary) {
    const img = p.secondary.querySelector('img');
    tl.fromTo(p.secondary, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, clearProps: 'opacity,visibility' }, 0.1);
    if (img) tl.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 0.9, clearProps: 'transform' }, 0.1);
  }
  if (p.figs.length)
    tl.fromTo(
      p.figs,
      { autoAlpha: 0, x: dir * 40 },
      { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.06, clearProps: 'opacity,visibility,transform' },
      0.06
    );
  if (p.drawer) tl.fromTo(p.drawer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, clearProps: 'opacity,visibility' }, 0.12);
}

/** The "01 / 03" count rolls to its new number. */
export function counterIn(el: Element | null | undefined, dir: number) {
  if (!shown(el as Element) || !motionOK()) return;
  gsap.fromTo(
    el as HTMLElement,
    { autoAlpha: 0, y: dir * 8 },
    { autoAlpha: 1, y: 0, duration: 0.45, ease: EASE, overwrite: 'auto', clearProps: 'opacity,visibility,transform' }
  );
}

/** The underline under the tabs (desktop) slides and stretches to the chosen tab. */
export function placeInk(tabs: HTMLElement | null, target: HTMLElement | null, animate: boolean) {
  const ink = tabs?.querySelector<HTMLElement>('.sv-hyb-ink');
  if (!tabs || !ink || !target) return;
  const vars = { x: target.offsetLeft, y: target.offsetTop + target.offsetHeight - 2, scaleX: target.offsetWidth };
  if (animate && motionOK()) gsap.to(ink, { ...vars, duration: 0.5, ease: EASE, overwrite: true });
  else if (!gsap.isTweening(ink)) gsap.set(ink, vars); // a slide already on its way ends in the same place
  tabs.classList.add('has-ink');
}

/* ---------- See all photos ---------- */

/** Opens the photo drawer: it grows open, its bar fades up, the photos follow one after another. The panel's
 *  row gap opens with it, so nothing below jumps. */
export function drawerIn(drawer: HTMLElement | null) {
  if (!drawer || !motionOK()) return;
  const panel = drawer.parentElement as HTMLElement;
  gsap.killTweensOf([drawer, panel]);
  gsap.set([drawer, panel], { clearProps: 'height,marginTop,paddingTop,overflow,opacity,visibility,rowGap' });
  const cs = getComputedStyle(drawer);
  const full = drawer.offsetHeight;
  const from = { h: 0, gap: 0, mt: 0, pt: 0 };
  const to = { h: full, gap: parseFloat(getComputedStyle(panel).rowGap) || 0, mt: parseFloat(cs.marginTop), pt: parseFloat(cs.paddingTop) };
  const bar = drawer.querySelector<HTMLElement>('.sv-drawer-bar');
  const strip = drawer.querySelector<HTMLElement>('.sv-drawer-strip');
  const right = strip ? strip.getBoundingClientRect().right : 0;
  const figs = strip ? [...strip.querySelectorAll<HTMLElement>('figure')].filter((f) => f.getBoundingClientRect().left < right) : [];
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.fromTo(panel, { rowGap: from.gap }, { rowGap: to.gap, duration: 0.6, clearProps: 'rowGap' }, 0);
  tl.fromTo(
    drawer,
    { height: from.h, marginTop: from.mt, paddingTop: from.pt, overflow: 'hidden', autoAlpha: 0 },
    { height: to.h, marginTop: to.mt, paddingTop: to.pt, autoAlpha: 1, duration: 0.6, clearProps: 'height,marginTop,paddingTop,overflow,opacity,visibility' },
    0
  );
  if (bar) tl.fromTo(bar, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.45, clearProps: 'opacity,visibility,transform' }, 0.05);
  if (figs.length)
    tl.fromTo(
      figs,
      { autoAlpha: 0, y: 28, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.05, clearProps: 'opacity,visibility,transform' },
      0.08
    );
}

/** Closes it a little quicker, folding away with the row gap; `done` then removes it. */
export function drawerOut(drawer: HTMLElement | null, done: () => void) {
  if (!drawer || !motionOK()) return done();
  const panel = drawer.parentElement as HTMLElement;
  gsap.killTweensOf([drawer, panel, ...drawer.querySelectorAll('*')]);
  // the panel keeps its folded gap until the drawer is gone (drawerGapReset, once React has removed it)
  const tl = gsap.timeline({ defaults: { duration: 0.34, ease: 'power3.out' }, onComplete: done });
  tl.to(panel, { rowGap: 0 }, 0);
  tl.to(drawer, { height: 0, marginTop: 0, paddingTop: 0, overflow: 'hidden', autoAlpha: 0 }, 0);
}

/** Gives a panel whose drawer has gone its own row gap back. */
export function drawerGapReset(root: HTMLElement | null) {
  root?.querySelectorAll<HTMLElement>('.sv-hyb-panel').forEach((panel) => {
    if (panel.style.rowGap && !panel.querySelector('.sv-lbk-drawer')) gsap.set(panel, { clearProps: 'rowGap' });
  });
}

/* ---------- Recent before and afters filter ---------- */

/** The filled pill slides to the chosen filter: a dark pill moves under a copy of the labels drawn in the
 *  light colour, and that copy is clipped to the pill, so each letter changes colour exactly as the fill passes it.
 *  Both are drawn from the same four numbers each frame, so the light labels can never lag the dark pill (owner,
 *  2026-12-16: tweening the clip as text sometimes left it behind, an empty dark pill until it snapped across). */
type PillBox = { x: number; y: number; w: number; h: number };
const pillAt = new WeakMap<HTMLElement, PillBox>();
export function placePill(wrap: HTMLElement | null, target: HTMLElement | null, animate: boolean) {
  const on = wrap?.querySelector<HTMLElement>('.sv-filter-on');
  const thumb = wrap?.querySelector<HTMLElement>('.sv-filter-thumb');
  if (!wrap || !on || !thumb || !target) return;
  // measured on the copy's pill, to the fraction of a pixel (the button itself may still be scaled from the press)
  const i = [...(target.parentElement?.children ?? [])].indexOf(target);
  const pill = on.children[i] as HTMLElement | undefined;
  if (!pill) return;
  const o = on.getBoundingClientRect(), r = pill.getBoundingClientRect();
  const to: PillBox = { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
  const W = o.width, H = o.height;
  const draw = (b: PillBox) => {
    thumb.style.transform = `translate(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px)`;
    thumb.style.width = `${b.w.toFixed(2)}px`;
    thumb.style.height = `${b.h.toFixed(2)}px`;
    on.style.clipPath = `inset(${b.y.toFixed(2)}px ${(W - b.x - b.w).toFixed(2)}px ${(H - b.y - b.h).toFixed(2)}px ${b.x.toFixed(2)}px round 999px)`;
  };
  let box = pillAt.get(wrap);
  if (!box) {
    box = { ...to };
    pillAt.set(wrap, box);
  }
  if (animate && motionOK()) {
    gsap.to(box, { ...to, duration: 0.5, ease: EASE, overwrite: true, onUpdate: () => draw(box as PillBox) });
  } else if (!gsap.isTweening(box)) {
    Object.assign(box, to);
    draw(box);
  }
  wrap.classList.add('has-clip');
}

const railFigs = (rail: HTMLElement) => [...rail.querySelectorAll<HTMLElement>('.sv-rail-row > figure')];

/** The photos in view slip away to the left; `done` then switches the filter. */
export function railOut(rail: HTMLElement | null, done: () => void) {
  if (!rail || !motionOK()) return done();
  const vr = rail.getBoundingClientRect();
  const vis = railFigs(rail).filter((f) => {
    const r = f.getBoundingClientRect();
    return r.right > vr.left && r.left < vr.right;
  });
  if (!vis.length) return done();
  const tl = gsap.timeline();
  tl.to(vis, { autoAlpha: 0, x: -16, duration: 0.18, ease: OUT, stagger: 0.02, overwrite: 'auto' });
  tl.call(done, [], tl.duration() * 0.7); // the new set starts as the old one is almost gone
}

/** The new set comes in from the right, one after another. */
export function railIn(rail: HTMLElement | null) {
  if (!rail) return;
  const figs = railFigs(rail);
  gsap.killTweensOf(figs);
  gsap.set(figs, { clearProps: 'opacity,visibility,transform' });
  if (!motionOK()) return;
  const right = rail.getBoundingClientRect().right;
  const vis = figs.filter((f) => f.getBoundingClientRect().left < right);
  gsap.fromTo(
    vis,
    { autoAlpha: 0, x: 48 },
    { autoAlpha: 1, x: 0, duration: 0.65, ease: EASE, stagger: 0.06, clearProps: 'opacity,visibility,transform' }
  );
}

/* ---------- photos ready before they move (2026-12-17) ----------
   A tab, the photo drawer and a filter used to start their photos downloading at the moment they started moving in,
   so a photo still on its way popped in partway through (owner, 2026-12-17). Now the photos a change will show are
   fetched ahead (at low priority when their section nears the screen, and at high priority when a pointer or focus
   reaches the control), and each change waits, briefly, for them to be decoded before it moves. */

/** A tab panel's photos at this width: the arch and the small photo on desktop, the first few of the swipe strip
 *  on phones and tablets. Read from the panel showing in the same group, since a hidden panel has no layout. */
export function panelPhotos(panel: HTMLElement | null): HTMLImageElement[] {
  if (!panel) return [];
  const live = panel.parentElement?.querySelector<HTMLElement>('.sv-hyb-panel.is-live:not([hidden])');
  const desk = live ? shown(live.querySelector('.sv-lbk-primary')) : window.matchMedia('(min-width: 901px)').matches;
  if (desk) return [...panel.querySelectorAll<HTMLImageElement>('.sv-lbk-primary img, .sv-lbk-secondary img')];
  // as many as the strip shows at once, and the next one, for a swipe
  const strip = live?.querySelector<HTMLElement>('.sv-lbk-mobile-strip');
  const seen = strip ? [...strip.querySelectorAll('figure')].filter((f) => (f as HTMLElement).offsetLeft - strip.offsetLeft < strip.clientWidth).length : 2;
  return [...panel.querySelectorAll<HTMLImageElement>('.sv-lbk-mobile-strip img')].slice(0, Math.min(4, seen + 1));
}

/** Starts lazy photos already on the page downloading now, at the given priority. */
export function fetchNow(imgs: HTMLImageElement[], priority: 'high' | 'low') {
  for (const im of imgs) {
    if (im.loading !== 'lazy') continue;
    im.fetchPriority = priority;
    im.loading = 'eager';
  }
}

/** Fetches a photo that isn't on the page yet (the drawer's, another filter's), with the same srcset and sizes
 *  its <img> will have, so the browser picks the same file and the <img> finds it ready. Each is fetched once. */
const fetched = new Set<string>();
export function fetchAhead(pics: { src: string; srcSet?: string; sizes?: string }[], priority: 'high' | 'low') {
  for (const p of pics) {
    const key = `${p.srcSet ?? p.src}|${p.sizes ?? ''}`;
    if (fetched.has(key)) continue;
    fetched.add(key);
    const im = new Image();
    im.fetchPriority = priority;
    if (p.sizes) im.sizes = p.sizes;
    if (p.srcSet) im.srcset = p.srcSet;
    im.src = p.src;
  }
}

/** Resolves once the photos are downloaded and decoded, or after `ms`, whichever is first. */
export function whenReady(imgs: HTMLImageElement[], ms: number): Promise<void> {
  if (!imgs.length || ms <= 0) return Promise.resolve();
  const all = Promise.all(imgs.map((im) => im.decode().catch(() => {})));
  return Promise.race([all.then(() => {}), new Promise<void>((r) => setTimeout(r, ms))]);
}
