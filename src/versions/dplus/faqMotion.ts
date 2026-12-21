// Info questions, opening and closing (owner, 2026-12-16): the answer's space grows open on a long soft ease and the
// answer rises out of a light blur a beat behind it; closing, the answer fades up and away and the space folds shut,
// a little quicker. Opening one closes the other at the same time. The page itself never scrolls: holding the
// question pressed still while the other folded above it pulled the page up a little more with each question opened
// down the list (owner, 2026-12-16). On phones, opening one moves the page with it so the question and its answer
// end centred in the space under the nav (owner, 2026-12-16): one opened below the middle rises, one above it comes
// down, and an answer taller than the space ends with its question just under the nav.
// Touching, scrolling or a key during the move hands the page straight back. Reduced motion: at once.
import gsap from 'gsap';

const motionOK = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function faqMove(
  opening: HTMLElement | null,
  closing: HTMLElement | null,
  btn: HTMLElement | null,
  closed: () => void
) {
  const centre = btn && opening && window.matchMedia('(max-width: 767px)').matches ? centring(btn, opening, closing) : null;
  if (!motionOK()) {
    if (centre) window.scrollBy({ top: centre.shift, behavior: 'instant' });
    return closed();
  }
  // pressed again mid-move: start from where things are
  [opening, closing].forEach((el) => el && gsap.killTweensOf([el, ...el.children]));
  const tl = gsap.timeline({ onComplete: closed });
  if (opening) {
    const full = opening.offsetHeight;
    const pb = parseFloat(getComputedStyle(opening).paddingBottom);
    const text = opening.children;
    tl.fromTo(
      opening,
      { height: 0, paddingBottom: 0, overflow: 'hidden' },
      { height: full, paddingBottom: pb, duration: 0.55, ease: 'power4.out', clearProps: 'height,paddingBottom,overflow' },
      0
    );
    tl.fromTo(
      text,
      { autoAlpha: 0, y: 14, filter: 'blur(4px)' },
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power4.out', clearProps: 'opacity,visibility,transform,filter' },
      0.07
    );
  }
  if (closing) {
    tl.to(closing.children, { autoAlpha: 0, y: -6, filter: 'blur(2px)', duration: 0.16, ease: 'power2.out' }, 0);
    tl.to(closing, { height: 0, paddingBottom: 0, overflow: 'hidden', duration: 0.36, ease: 'power3.out' }, 0);
  }
  // made after the answers' moves, so each frame it measures them already drawn at that frame's size
  if (centre) follow(btn as HTMLElement, centre.from, centre.to);
}

/** Where the question pressed should end on screen so it and its answer sit centred under the nav. */
function centring(btn: HTMLElement, opening: HTMLElement, closing: HTMLElement | null) {
  const navH = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 0;
  const from = btn.getBoundingClientRect().top;
  // a question folding shut above this one lifts it by its answer's height
  const lift = closing && closing.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING ? closing.offsetHeight : 0;
  const landing = from - lift;
  const block = btn.offsetHeight + opening.offsetHeight;
  const space = window.innerHeight - navH;
  const target = block > space - 32 ? navH + 16 : navH + (space - block) / 2;
  if (Math.abs(landing - target) < 2) return null;
  return { from, to: target, shift: landing - target };
}

/** Moves the page so the question glides from where it was to where it should end, on the answer's own ease. */
function follow(btn: HTMLElement, from: number, to: number) {
  const ac = new AbortController();
  const stop = () => ac.abort();
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) =>
    window.addEventListener(ev, stop, { passive: true, signal: ac.signal })
  );
  const p = { t: 0 };
  const tween = gsap.to(p, {
    t: 1,
    duration: 0.55,
    ease: 'power4.out',
    onUpdate: () => {
      if (ac.signal.aborted) return void tween.kill();
      const dy = btn.getBoundingClientRect().top - (from + (to - from) * p.t);
      if (Math.abs(dy) > 0.5) window.scrollBy({ top: dy, behavior: 'instant' });
    },
    onComplete: stop,
  });
}
