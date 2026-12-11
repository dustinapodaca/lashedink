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
    (async () => {
      if (gsap) {
        const [{ gsap: g }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
        Object.assign(window, { gsap: g, ScrollTrigger });
      }
      if (site) (await import('./scripts/site.js')).default();
      (await import('./scripts/pt.js')).default();
      if (page && PAGES[page]) (await PAGES[page]()).default();
    })();
  }, [page, gsap, site]);
  return null;
}
