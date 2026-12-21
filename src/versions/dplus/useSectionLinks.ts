'use client';

import { useEffect, useRef } from 'react';

// In-page links (#prep, #lashes, #before...) on Services and Info land the section's heading the same distance
// under the top bar on every section and at every width (owner, 2026-12-13). Before, each link stopped at its
// section's top, and the space above each heading differs, so headings landed anywhere from 87px to 174px under
// the bar. The scroll re-measures the heading every frame, so photos loading or pinned sections settling on the
// way can't leave it short. Reduced motion jumps straight there.

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Distance from the bottom of the top bar to the heading: 32px on phones, up to 56px on wide screens */
const gapBelowNav = () => Math.round(Math.min(56, Math.max(32, window.innerWidth * 0.04)));

/**
 * Where the link lands, in viewport pixels: the top of the section's heading row (the heading and whatever sits
 * beside it, such as an intro that starts higher on wide screens), or for a single row (an open service) the row
 */
function anchorTop(target: HTMLElement): number {
  if (target.matches('details, summary, h1, h2, h3')) return target.getBoundingClientRect().top;
  const heading = target.querySelector<HTMLElement>('h2, h3');
  if (!heading) return target.getBoundingClientRect().top;
  const row = heading.parentElement && heading.parentElement !== target ? [...heading.parentElement.children] : [heading];
  return Math.min(...row.map((el) => el.getBoundingClientRect()).filter((r) => r.height > 0).map((r) => r.top));
}

function yFor(target: HTMLElement): number {
  const nav = document.querySelector<HTMLElement>('.nav');
  const navH = nav ? nav.getBoundingClientRect().height : 68;
  const y = anchorTop(target) + window.scrollY - navH - gapBelowNav();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(Math.round(y), max));
}

let cancelRunning: (() => void) | null = null;

export function scrollToSection(target: HTMLElement) {
  cancelRunning?.();
  const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const focus = () => {
    // focus goes to the section so Tab and screen readers carry on from there; site.css hides its outline
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  if (instant) {
    window.scrollTo({ top: yFor(target), behavior: 'instant' as ScrollBehavior });
    focus();
    return;
  }
  const from = window.scrollY;
  const dist = Math.abs(yFor(target) - from);
  const duration = Math.min(1100, 380 + dist * 0.22);
  const start = performance.now();
  let raf = 0;
  let settled = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    ['wheel', 'touchstart', 'keydown'].forEach((e) => window.removeEventListener(e, stop));
    cancelRunning = null;
  };
  // the visitor scrolling takes over from the link
  ['wheel', 'touchstart', 'keydown'].forEach((e) => window.addEventListener(e, stop, { passive: true }));
  cancelRunning = stop;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const to = yFor(target);
    window.scrollTo({ top: Math.round(from + (to - from) * easeInOut(t)), behavior: 'instant' as ScrollBehavior });
    if (t < 1) {
      raf = requestAnimationFrame(step);
      return;
    }
    // hold on the heading for a few frames in case anything above it is still settling
    if (Math.abs(window.scrollY - to) > 1) settled = 0;
    else settled += 1;
    if (settled < 6 && now - start < duration + 1500) raf = requestAnimationFrame(step);
    else {
      stop();
      focus();
    }
  };
  raf = requestAnimationFrame(step);
}

/**
 * Sends every in-page link on the page through scrollToSection, plus back/forward and a link opened with a hash.
 * `onHash` lets a page act on the hash first (Services opens the named service) and name the elements to try,
 * first found wins.
 */
export function useSectionLinks(onHash?: (id: string) => string[] | void) {
  const onHashRef = useRef(onHash);
  onHashRef.current = onHash;

  useEffect(() => {
    const go = (id: string) => {
      const ids = onHashRef.current?.(id) || [id];
      // a frame for any state the page set to render first
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = ids.map((i) => document.getElementById(i)).find(Boolean);
          if (el) scrollToSection(el);
        }),
      );
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a || a.classList.contains('skip')) return;
      const id = decodeURIComponent(a.getAttribute('href')!.slice(1));
      if (!id || (!document.getElementById(id) && !onHashRef.current)) return;
      e.preventDefault();
      if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      go(id);
    };
    const onPop = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) go(id);
    };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    // opened with a hash: after fonts and the page's scroll set-up have settled
    const first = window.location.hash ? window.setTimeout(onPop, 350) : 0;
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
      window.clearTimeout(first);
      cancelRunning?.();
    };
  }, []);
}
