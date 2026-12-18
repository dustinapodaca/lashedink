'use client';

import { useEffect } from 'react';

// Runs this version's prototype scripts once per page load, in the prototype's order:
// GSAP (where the page used it), the shared script, the page transition, then the page's own.
const PAGES: Record<string, () => Promise<{ default: () => void }>> = {
  index: () => import('./scripts/page-index.js'),
  services: () => import('./scripts/page-services.js'),
  info: () => import('./scripts/page-info.js'),
  contact: () => import('./scripts/page-contact.js'),
  about: () => import('./scripts/page-about.js'),
};

declare global {
  interface Window {
    __lashedRuntime?: boolean;
  }
}

export default function Runtime({ page, gsap, site }: { page: string | null; gsap: boolean; site: boolean }) {
  useEffect(() => {
    if (window.__lashedRuntime) return; // React dev mode runs effects twice
    window.__lashedRuntime = true;
    // All the files download at once (2026-12-17; they used to load one after another, three or four round trips
    // after the page appeared, each one holding up the lift of the page-transition cover). They still run in the
    // same order: GSAP, the shared script, the page transition, the page's own.
    const gsapP = gsap ? Promise.all([import('gsap'), import('gsap/ScrollTrigger')]) : null;
    const siteP = site ? import('./scripts/site.js') : null;
    const ptP = import('./scripts/pt.js');
    const pageP = page && PAGES[page] ? PAGES[page]() : null;
    (async () => {
      if (gsapP) {
        const [{ gsap: g }, { ScrollTrigger }] = await gsapP;
        Object.assign(window, { gsap: g, ScrollTrigger });
      }
      if (siteP) (await siteP).default();
      (await ptP).default();
      if (pageP) (await pageP).default();
    })();
  }, [page, gsap, site]);
  return null;
}
