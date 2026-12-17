// Info questions, opening and closing (owner, 2026-12-16): the answer's space grows open on a long soft ease and the
// answer rises out of a light blur a beat behind it; closing, the answer fades up and away and the space folds shut,
// a little quicker. Opening one closes the other at the same time, and the question you pressed holds still on
// screen while the other folds above it. Reduced motion: they open and close at once.
import gsap from 'gsap';

const motionOK = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function faqMove(
  opening: HTMLElement | null,
  closing: HTMLElement | null,
  anchor: HTMLElement | null,
  closed: () => void
) {
  if (!motionOK()) return closed();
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
  // a question folding shut above the one pressed would pull it up the screen: the page follows, so it stays put
  if (anchor && closing && closing.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING) {
    const y0 = anchor.getBoundingClientRect().top;
    tl.eventCallback('onUpdate', () => {
      const dy = anchor.getBoundingClientRect().top - y0;
      if (Math.abs(dy) > 0.5) window.scrollBy({ top: dy, behavior: 'instant' });
    });
  }
}
