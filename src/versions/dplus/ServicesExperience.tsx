'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { responsive, SLOT } from '@/lib/responsive';
import BrandDot from '@/components/BrandDot';
import InstagramIcon from '@/components/InstagramIcon';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { useSectionLinks } from './useSectionLinks';
import {
  counterIn,
  drawerGapReset,
  drawerIn,
  drawerOut,
  fetchAhead,
  fetchNow,
  panelIn,
  panelOut,
  panelPhotos,
  panelReset,
  placeInk,
  placePill,
  railIn,
  railOut,
  whenReady,
} from './servicesMotion';
import {
  BEFORE_PREP,
  RECENT_RESULTS,
  SERVICE_GROUPS,
  type ServiceGroupData,
  type ServiceItemData,
} from './servicesData';

// A 1x1 transparent GIF, for the <source> of a photo CSS hides at that width, so the browser downloads nothing for it
// there (2026-12-17: the Services hero's desktop arch was downloaded on phones, and the phone trio on desktop).
const NO_PHOTO = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

// How long a toggle may wait for its photos to be decoded before it moves, from the click (2026-12-17). Fetched
// ahead, they are ready well inside it; on a slow line the change goes ahead without them rather than stall.
const READY_MS = 280;

const RESULT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'lashes', label: 'Lashes' },
  { id: 'brows', label: 'Brows' },
  { id: 'lips', label: 'Lips' },
] as const;

export const SVC_HERO_OPTIONS = ['diptych', 'split-arch', 'cocoa-cinema', 'ledger', 'current'] as const;
export const SVC_GROUPS_OPTIONS = [
  'lookbook-tabs',
  'lookbook-folio',
  'lookbook-deck',
  'tabs-spread',
  'lookbook-spread',
  'stage',
  'cards',
  'current',
] as const;
export const SVC_RESULTS_OPTIONS = ['rail', 'lookbook', 'current'] as const;
export const SVC_BEFORE_OPTIONS = ['cards', 'tabs', 'current'] as const;

export type SvcHeroOpt = (typeof SVC_HERO_OPTIONS)[number];
export type SvcGroupsOpt = (typeof SVC_GROUPS_OPTIONS)[number];
export type SvcResultsOpt = (typeof SVC_RESULTS_OPTIONS)[number];
export type SvcBeforeOpt = (typeof SVC_BEFORE_OPTIONS)[number];

const BOOKING_URL = 'https://squareup.com/appointments/book/ZD47SF4KTBRZS';

const pick = <T extends readonly string[]>(
  val: string | null,
  allowed: T,
  fallback: T[number]
): T[number] => (val && (allowed as readonly string[]).includes(val) ? (val as T[number]) : fallback);

const photoCountLabel = (n: number) => `${n} ${n === 1 ? 'photo' : 'photos'}`;

function ZoomIcon() {
  return (
    <span className="zm" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h6v6" />
        <path d="M9 21H3v-6" />
        <path d="m21 3-7 7" />
        <path d="m3 21 7-7" />
      </svg>
    </span>
  );
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function ServicesExperience() {
  const [hero, setHero] = useState<SvcHeroOpt>('split-arch');
  const [groups, setGroups] = useState<SvcGroupsOpt>('lookbook-tabs');
  const [results, setResults] = useState<SvcResultsOpt>('rail');
  const [before, setBefore] = useState<SvcBeforeOpt>('cards');
  const [showDock, setShowDock] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);

  // Interactive states across variants
  const [heroPreview, setHeroPreview] = useState<'lashes' | 'brows' | 'lips' | 'before'>('lashes');
  const [activeChapter, setActiveChapter] = useState<'lashes' | 'brows' | 'lips' | 'before'>('lashes');

  // Tabs-spread (new A) active service per group + expandable filmstrip
  const [tabsActiveByGroup, setTabsActiveByGroup] = useState<Record<string, string>>({
    lashes: 'classic',
    brows: 'microblading',
    lips: 'lip-blush',
  });
  const [expandedTabsFilmstrip, setExpandedTabsFilmstrip] = useState<Record<string, boolean>>({});

  // Lookbook-spread (new B) expandable full gallery strip
  const [expandedLookbookStrip, setExpandedLookbookStrip] = useState<Record<string, boolean>>({});

  // Lookbook-folio photo-pair index per group
  const [folioPairIdx, setFolioPairIdx] = useState<Record<string, number>>({
    lashes: 0,
    brows: 0,
    lips: 0,
  });

  // Stage (1B) active service + photo index per group
  const [stageServiceByGroup, setStageServiceByGroup] = useState<Record<string, string>>({
    lashes: 'classic',
    brows: 'microblading',
    lips: 'lip-blush',
  });
  const [stagePhotoIdx, setStagePhotoIdx] = useState<Record<string, number>>({
    lashes: 0,
    brows: 0,
    lips: 0,
  });

  // Cards (1A) expanded gallery drawers
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  // Current accordions
  const [openCurrentByGroup, setOpenCurrentByGroup] = useState<Record<string, string | null>>({
    lashes: 'classic',
    brows: null,
    lips: null,
  });

  // Results (2A / 2B)
  const [resultFilter, setResultFilter] = useState<'all' | 'lashes' | 'brows' | 'lips'>('all');
  const [lookbookExpanded, setLookbookExpanded] = useState(false);
  const [baPaused, setBaPaused] = useState(false);

  // Before you book (3A)
  const [beforeTab, setBeforeTab] = useState<'lashes' | 'pmu'>('lashes');

  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const baTrackRef = useRef<HTMLDivElement>(null);
  const baRowRef = useRef<HTMLDivElement>(null);
  const baHeadRef = useRef<HTMLHeadingElement>(null);
  const baPausedRef = useRef(false);

  // Motion for the three toggles (owner, 2026-12-16); the moves themselves are in servicesMotion.ts.
  // A tab or filter click lets the old content leave first, then switches; the layout effects below bring
  // the new content in once React has drawn it.
  const tabMove = useRef<{ grp: string; dir: number; from: string; to: string } | null>(null);
  const tabOut = useRef<Record<string, string>>({});
  const drawerMove = useRef<string | null>(null);
  const drawerClosing = useRef<Record<string, boolean>>({});
  const railMove = useRef(false);
  const railPending = useRef<'all' | 'lashes' | 'brows' | 'lips' | null>(null);
  const filterWrapRef = useRef<HTMLDivElement>(null);

  const switchTab = (grp: ServiceGroupData, svcId: string, btn: HTMLElement) => {
    const ids = grp.services.map((s) => s.id);
    const shownId = tabsActiveByGroup[grp.id] ?? ids[0];
    const target = tabOut.current[grp.id] ?? shownId;
    if (svcId === target) return;
    const dir = ids.indexOf(svcId) > ids.indexOf(target) ? 1 : -1;
    placeInk(btn.closest<HTMLElement>('.sv-hyb-tabs'), btn, true);
    const leaving = tabOut.current[grp.id] !== undefined;
    tabOut.current[grp.id] = svcId;
    const t0 = performance.now();
    fetchNow(panelPhotos(document.getElementById(svcId)), 'high');
    if (leaving) return; // already on its way out: the switch below picks up the latest choice
    panelOut(document.getElementById(shownId), dir, () => {
      // the new panel's photos decoded first (fetched ahead, they usually already are), so none pops in
      const photos = panelPhotos(document.getElementById(tabOut.current[grp.id]));
      fetchNow(photos, 'high');
      whenReady(photos, READY_MS - (performance.now() - t0)).then(() => {
        const to = tabOut.current[grp.id];
        delete tabOut.current[grp.id];
        tabMove.current = { grp: grp.id, dir: ids.indexOf(to) > ids.indexOf(shownId) ? 1 : -1, from: shownId, to };
        // drawn at once, so the new panel starts arriving the moment the old one has gone
        flushSync(() => setTabsActiveByGroup((prev) => ({ ...prev, [grp.id]: to })));
      });
    });
  };

  // a pointer or focus reaching a tab: its photos start downloading at once
  const tabIntent = (svcId: string) => fetchNow(panelPhotos(document.getElementById(svcId)), 'high');

  // the photo drawer's first photos (all a wide screen shows, and one more), fetched as the pointer reaches its button
  const DRAWER_FIRST = 5;
  const drawerIntent = (svc: ServiceItemData) =>
    fetchAhead(svc.photos.slice(0, DRAWER_FIRST).map((p) => responsive(p.src, SLOT.strip) as { src: string }), 'high');
  const drawerT0 = useRef(0);

  // a filter's first photos, fetched as the pointer reaches its pill
  const RAIL_FIRST = 6;
  const railIntent = (id: 'all' | 'lashes' | 'brows' | 'lips', priority: 'high' | 'low' = 'high') =>
    fetchAhead(
      (id === 'all' ? RECENT_RESULTS : RECENT_RESULTS.filter((r) => r.category === id))
        .slice(0, RAIL_FIRST)
        .map((r) => responsive(r.src, SLOT.baDplus) as { src: string }),
      priority
    );
  const railT0 = useRef(0);

  const toggleDrawer = (svcId: string, open: boolean, panel: HTMLElement | null) => {
    if (open) {
      const drawer = panel?.querySelector<HTMLElement>('.sv-lbk-drawer') ?? null;
      if (drawerClosing.current[svcId]) {
        // pressed again while it folds away: it opens back up from where it is
        delete drawerClosing.current[svcId];
        drawerIn(drawer);
        return;
      }
      drawerClosing.current[svcId] = true;
      drawerOut(drawer, () => {
        if (!drawerClosing.current[svcId]) return;
        delete drawerClosing.current[svcId];
        setExpandedLookbookStrip((prev) => ({ ...prev, [svcId]: false }));
      });
      return;
    }
    drawerMove.current = svcId;
    drawerT0.current = performance.now();
    setExpandedLookbookStrip((prev) => ({ ...prev, [svcId]: true }));
  };

  const switchFilter = (id: 'all' | 'lashes' | 'brows' | 'lips', btn: HTMLElement) => {
    const target = railPending.current ?? resultFilter;
    if (id === target) return;
    placePill(filterWrapRef.current, btn, true);
    const leaving = railPending.current !== null;
    railPending.current = id;
    railT0.current = performance.now();
    railIntent(id);
    if (leaving) return;
    railOut(railRef.current, () => {
      const to = railPending.current ?? id;
      railPending.current = null;
      railMove.current = true;
      flushSync(() => setResultFilter(to));
    });
  };

  // a new tab: the panel left keeps nothing from its exit, the new one comes in, the count rolls
  useLayoutEffect(() => {
    const m = tabMove.current;
    if (!m) return;
    tabMove.current = null;
    panelReset(document.getElementById(m.from));
    panelIn(document.getElementById(m.to), m.dir);
    counterIn(document.getElementById(m.grp)?.querySelector('.sv-hyb-counter'), m.dir);
  }, [tabsActiveByGroup]);

  // the tab underline and the filter fill sit on the current choice, and follow it when the layout changes
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const place = () => {
      root.querySelectorAll<HTMLElement>('.sv-hyb-tabs').forEach((tabs) => {
        if (tabs.querySelector('.sv-hyb-ink') && !Object.keys(tabOut.current).length)
          placeInk(tabs, tabs.querySelector<HTMLElement>('[aria-selected="true"]'), false);
      });
      const wrap = filterWrapRef.current;
      if (wrap && railPending.current === null) placePill(wrap, wrap.querySelector<HTMLElement>('[aria-pressed="true"]'), false);
    };
    place();
    const ro = new ResizeObserver(place);
    root.querySelectorAll('.sv-hyb-tabs, .sv-filter-wrap').forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [groups, results, tabsActiveByGroup, resultFilter]);

  // See all photos: the drawer just drawn opens; a panel whose drawer just closed gets its gap back
  useLayoutEffect(() => {
    drawerGapReset(rootRef.current);
    const id = drawerMove.current;
    if (!id) return;
    drawerMove.current = null;
    const drawer = document.getElementById(id)?.querySelector<HTMLElement>('.sv-lbk-drawer') ?? null;
    if (!drawer) return;
    // held folded (as drawerIn starts it) until its first photos are decoded, then it opens
    const photos = [...drawer.querySelectorAll<HTMLImageElement>('.sv-drawer-strip img')].slice(0, DRAWER_FIRST);
    if (photos.every((im) => im.complete && im.naturalWidth)) return drawerIn(drawer);
    gsap.set(drawer, { height: 0, marginTop: 0, paddingTop: 0, overflow: 'hidden', autoAlpha: 0 });
    if (drawer.parentElement) gsap.set(drawer.parentElement, { rowGap: 0 });
    whenReady(photos, READY_MS - (performance.now() - drawerT0.current)).then(() => {
      if (drawer.isConnected) drawerIn(drawer);
    });
  }, [expandedLookbookStrip]);

  // a new filter: the rail starts at its first photo and the new set comes in
  useLayoutEffect(() => {
    if (!railMove.current) return;
    railMove.current = false;
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollLeft = 0;
    // the photos in view come in once they're decoded (held hidden, as railIn starts them, until then)
    const right = rail.getBoundingClientRect().right;
    const vis = [...rail.querySelectorAll<HTMLElement>('.sv-rail-row > figure')].filter((f) => f.getBoundingClientRect().left < right);
    const photos = vis.flatMap((f) => [...f.querySelectorAll<HTMLImageElement>('img')]);
    fetchNow(photos, 'high');
    if (photos.every((im) => im.complete && im.naturalWidth)) return railIn(rail);
    gsap.set(vis, { autoAlpha: 0 });
    whenReady(photos, READY_MS - (performance.now() - railT0.current)).then(() => railIn(rail));
  }, [resultFilter]);

  // Photos for the toggles fetched ahead, at low priority, once the page has loaded and a section is within a screen
  // of view: each group's other tabs, and each filter's first photos. Not on Save-Data.
  useEffect(() => {
    if (groups !== 'lookbook-tabs' && groups !== 'lookbook-deck') return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    let io: IntersectionObserver | null = null;
    let idle = 0;
    const start = () => {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            io?.unobserve(e.target);
            if (e.target.id === 'results') {
              RESULT_FILTERS.forEach((f) => railIntent(f.id, 'low'));
              continue;
            }
            e.target.querySelectorAll<HTMLElement>('.sv-hyb-panel[hidden]').forEach((panel) => fetchNow(panelPhotos(panel), 'low'));
          }
        },
        { rootMargin: '100% 0px' }
      );
      document.querySelectorAll('.sv-lbk-band, #results.sv-results-rail').forEach((el) => io?.observe(el));
    };
    const ric = 'requestIdleCallback' in window; // not in older Safari
    const later = () => {
      idle = ric ? window.requestIdleCallback(start, { timeout: 2000 }) : window.setTimeout(start, 600);
    };
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    return () => {
      window.removeEventListener('load', later);
      if (ric) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  useEffect(() => {
    baPausedRef.current = baPaused;
  }, [baPaused]);

  // Read URL params client-side so /services remains statically prerenderable
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const hasExplicit =
      sp.has('hero') ||
      sp.has('groups') ||
      sp.has('results') ||
      sp.has('before') ||
      sp.get('compare') === '1';

    setHero(pick(sp.get('hero'), SVC_HERO_OPTIONS, 'split-arch'));
    setGroups(pick(sp.get('groups'), SVC_GROUPS_OPTIONS, 'lookbook-tabs'));
    setResults(pick(sp.get('results'), SVC_RESULTS_OPTIONS, 'rail'));
    setBefore(pick(sp.get('before'), SVC_BEFORE_OPTIONS, 'cards'));
    if (sp.get('switch') !== 'off' && hasExplicit) {
      setShowDock(true);
    }
  }, []);

  const syncUrl = (next: {
    hero?: SvcHeroOpt;
    groups?: SvcGroupsOpt;
    results?: SvcResultsOpt;
    before?: SvcBeforeOpt;
  }) => {
    const h = next.hero ?? hero;
    const g = next.groups ?? groups;
    const r = next.results ?? results;
    const b = next.before ?? before;
    const sp = new URLSearchParams(window.location.search);
    sp.set('hero', h);
    sp.set('groups', g);
    sp.set('results', r);
    sp.set('before', b);
    if (showDock) sp.set('compare', '1');
    const qs = sp.toString();
    window.history.replaceState(null, '', `${window.location.pathname}?${qs}${window.location.hash}`);
  };

  // Notify site.js when options change so nav color & ScrollTrigger update immediately
  useEffect(() => {
    const t = window.setTimeout(() => {
      window.dispatchEvent(new Event('dplus:layout'));
      window.dispatchEvent(new Event('dplus:nav'));
    }, 30);
    return () => window.clearTimeout(t);
  }, [hero, groups, results, before]);

  // In-page links and deep links (#lashes, #before, #classic, #microblading...) land their heading the same
  // distance under the top bar (2026-12-13). A service's hash opens that service first, then scrolls to it, or
  // to its group when the layout has no row for it.
  useSectionLinks((hash) => {
    for (const grp of SERVICE_GROUPS) {
      const match = grp.services.find((s) => s.id === hash);
      if (match) {
        setTabsActiveByGroup((prev) => ({ ...prev, [grp.id]: match.id }));
        setFolioPairIdx((prev) => ({ ...prev, [grp.id]: 0 }));
        setStageServiceByGroup((prev) => ({ ...prev, [grp.id]: match.id }));
        setStagePhotoIdx((prev) => ({ ...prev, [grp.id]: 0 }));
        setExpandedCards((prev) => ({ ...prev, [match.id]: true }));
        setOpenCurrentByGroup((prev) => ({ ...prev, [grp.id]: match.id }));
        return [match.id, grp.id];
      }
    }
  });

  // Authored scroll motion for diptych hero, cocoa-cinema hero, and lookbook-spread secondary frames
  useEffect(() => {
    const win = window as Window & {
      gsap?: {
        fromTo: (
          t: Element | NodeListOf<Element>,
          from: Record<string, unknown>,
          to: Record<string, unknown>
        ) => { kill?: () => void };
        to: (t: Element, vars: Record<string, unknown>) => { kill?: () => void };
        context: (fn: () => void, scope?: Element) => { revert: () => void };
      };
      ScrollTrigger?: unknown;
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !win.gsap || !win.ScrollTrigger || !rootRef.current) return;

    const ctx = win.gsap.context(() => {
      if (hero === 'diptych') {
        const media = rootRef.current?.querySelector('.sv-diptych-media');
        if (media) {
          win.gsap?.fromTo(
            media,
            { scale: 1.05 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.sv-hero-diptych',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      if (hero === 'cocoa-cinema') {
        const cards = rootRef.current?.querySelectorAll('.sv-cinema-card');
        cards?.forEach((card, idx) => {
          win.gsap?.to(card, {
            y: idx === 1 ? -22 : -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '.sv-hero-cinema',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }

      if (
        (groups === 'lookbook-spread' || groups === 'lookbook-tabs' || groups === 'lookbook-deck') &&
        window.matchMedia('(min-width: 901px)').matches
      ) {
        const secondaryFrames = rootRef.current?.querySelectorAll('.sv-lbk-secondary');
        secondaryFrames?.forEach((frame) => {
          if (frame.closest('[hidden]')) return;
          win.gsap?.fromTo(
            frame,
            { y: 20 },
            {
              y: -20,
              ease: 'none',
              scrollTrigger: {
                // Measured on the photo pair, not the whole row: "See all photos" opens a drawer below
                // the photos that makes the row taller, and the refresh after it made this photo jump
                // (owner, 2026-12-16). The pair keeps its size and place, so the drift stays put.
                trigger: frame.closest('.sv-lbk-media') ?? frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }
    }, rootRef.current);
    return () => ctx.revert();
  }, [hero, groups, tabsActiveByGroup]);

  // Track active chapter for cocoa-cinema sticky category bar
  useEffect(() => {
    if (hero !== 'cocoa-cinema' || !('IntersectionObserver' in window)) return;
    const ids: Array<'lashes' | 'brows' | 'lips' | 'before'> = ['lashes', 'brows', 'lips', 'before'];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveChapter(visible.target.id as 'lashes' | 'brows' | 'lips' | 'before');
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [hero, groups, before]);

  // Current #baRow continuous drift loop (managed with full cleanup)
  useEffect(() => {
    if (results !== 'current') return;
    const row = baRowRef.current;
    const track = baTrackRef.current;
    const head = baHeadRef.current;
    if (!row || !track || !head) return;

    let edge = 0;
    const setEdge = () => {
      edge = Math.round(head.getBoundingClientRect().left);
      track.style.setProperty('--ba-edge', `${edge}px`);
    };
    setEdge();
    window.addEventListener('resize', setEdge);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => window.removeEventListener('resize', setEdge);
    }

    const orig = Array.from(row.children) as HTMLElement[];
    const n = orig.length;
    const clones: HTMLElement[] = [];
    orig.forEach((f, i) => {
      const c = f.cloneNode(true) as HTMLElement;
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('button').forEach((b) => {
        b.tabIndex = -1;
        b.removeAttribute('data-lb');
        b.addEventListener('click', () => {
          const targetBtn = orig[i]?.querySelector('button');
          if (targetBtn) targetBtn.click();
        });
      });
      row.appendChild(c);
      clones.push(c);
    });
    track.classList.add('ba-on');

    const period = () => (row.children[n] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft;
    const SPEED = 0.25;
    const REST = 1500;
    let pos = track.scrollLeft;
    let setTo = -1;
    let userUntil = 0;
    let boost = 0;
    let hover = false;
    let focus = false;
    let drag: { x: number; s: number } | null = null;
    let moved = false;
    let seen = true;
    let lastY = window.scrollY;
    let last = performance.now();
    let rafId = 0;

    const apply = () => {
      const whole = Math.floor(pos);
      setTo = whole;
      track.scrollLeft = whole;
      row.style.transform = `translate3d(${(-(pos - whole)).toFixed(2)}px,0,0)`;
    };
    const byHand = () => {
      userUntil = performance.now() + REST;
      pos = track.scrollLeft;
      row.style.transform = 'none';
    };

    const onScroll = () => {
      if (Math.abs(track.scrollLeft - setTo) > 1) byHand();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button) return;
      drag = { x: e.clientX, s: track.scrollLeft };
      moved = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        track.classList.add('dragging');
      }
      if (moved) {
        track.scrollLeft = drag.s - dx;
        byHand();
      }
    };
    const onPointerUp = () => {
      if (!drag) return;
      drag = null;
      track.classList.remove('dragging');
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onEnter = () => {
      hover = true;
    };
    const onLeave = () => {
      hover = false;
    };
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as Element | null;
      if (target?.matches(':focus-visible')) {
        focus = true;
        byHand();
      }
    };
    const onFocusOut = () => {
      focus = false;
    };
    const lbd = document.querySelector('dialog#lb');
    const onLbClose = () => {
      focus = false;
      userUntil = 0;
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('wheel', byHand, { passive: true });
    track.addEventListener('touchstart', byHand, { passive: true });
    track.addEventListener('touchmove', byHand, { passive: true });
    track.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    track.addEventListener('click', onClickCapture, true);
    track.addEventListener('dragstart', onDragStart);
    row.addEventListener('mouseenter', onEnter);
    row.addEventListener('mouseleave', onLeave);
    row.addEventListener('focusin', onFocusIn);
    row.addEventListener('focusout', onFocusOut);
    lbd?.addEventListener('close', onLbClose);

    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
      seen = es[0]?.isIntersecting ?? true;
    }) : null;
    io?.observe(track);

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const y = window.scrollY;
      const v = (Math.abs(y - lastY) / Math.max(dt, 1)) * 1000;
      lastY = y;
      boost = Math.max(boost * 0.92, Math.min(3, v / 600));
      if (seen && !hover && !focus && !baPausedRef.current && !drag && now > userUntil) {
        pos += ((SPEED + boost) * dt) / 16.67;
        const p = period();
        if (p > 0) {
          if (pos >= edge + p) pos -= p;
          const max = track.scrollWidth - track.clientWidth;
          if (pos > max) pos -= p;
        }
        apply();
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('resize', setEdge);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('wheel', byHand);
      track.removeEventListener('touchstart', byHand);
      track.removeEventListener('touchmove', byHand);
      track.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      track.removeEventListener('click', onClickCapture, true);
      track.removeEventListener('dragstart', onDragStart);
      row.removeEventListener('mouseenter', onEnter);
      row.removeEventListener('mouseleave', onLeave);
      row.removeEventListener('focusin', onFocusIn);
      row.removeEventListener('focusout', onFocusOut);
      lbd?.removeEventListener('close', onLbClose);
      track.classList.remove('ba-on', 'dragging');
      row.style.transform = '';
      clones.forEach((c) => c.remove());
    };
  }, [results]);

  const filteredResults = useMemo(() => {
    if (resultFilter === 'all') return RECENT_RESULTS;
    return RECENT_RESULTS.filter((r) => r.category === resultFilter);
  }, [resultFilter]);

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollCardStrip = (id: string, dir: -1 | 1) => {
    const el = document.querySelector(`[data-strip-id="${id}"]`);
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.7));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const renderCta = (svc: ServiceItemData, className = 'btn btn-ink') =>
    svc.isExternal ? (
      <a className={className} href={svc.ctaHref} target="_blank" rel="noopener">
        {svc.ctaLabel}
      </a>
    ) : (
      <a className={className} href={svc.ctaHref}>
        {svc.ctaLabel}
      </a>
    );

  const activeDiptychGroup = SERVICE_GROUPS.find((g) => g.id === heroPreview) ?? SERVICE_GROUPS[0];

  return (
    <div ref={rootRef} className="sv-root">
      {/* =========================================================
          HERO VARIANTS
          ========================================================= */}
      {hero === 'diptych' && (
        <section className="sv-hero-diptych" data-bg="sand" aria-label="Services">
          <div className="sv-diptych-grid">
            <div className="sv-diptych-visual">
              <div className="sv-diptych-media">
                {SERVICE_GROUPS.map((grp) => (
                  <img
                    key={grp.id}
                    {...responsive(grp.coverImage, SLOT.menuPic)}
                    alt={grp.coverAlt}
                    className={heroPreview === grp.id ? 'on' : ''}
                    loading="eager"
                  />
                ))}
              </div>
              <div className="sv-diptych-overlay">
                <div className="sv-diptych-pills" role="group" aria-label="Preview category">
                  {SERVICE_GROUPS.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      className="sv-diptych-pill"
                      aria-pressed={heroPreview === grp.id}
                      onClick={() => setHeroPreview(grp.id)}
                    >
                      {grp.id === 'lashes' ? 'Lashes' : grp.name}
                    </button>
                  ))}
                </div>
                <a className="sv-diptych-jump" href={`#${activeDiptychGroup.id}`}>
                  <span>{activeDiptychGroup.name}</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="sv-diptych-copy">
              <h1 className="h1">
                Services
              </h1>
              <p className="lead">
                Lash extensions book directly online. Permanent makeup for brows and lips starts with a free consultation.
              </p>
              <nav className="sv-diptych-nav" aria-label="Service groups">
                {SERVICE_GROUPS.map((grp) => {
                  const isCurrent = heroPreview === grp.id;
                  return (
                    <a
                      key={grp.id}
                      href={`#${grp.id}`}
                      className={`sv-diptych-link ${isCurrent ? 'is-on' : ''}`}
                      onMouseEnter={() => setHeroPreview(grp.id)}
                      onFocus={() => setHeroPreview(grp.id)}
                    >
                      <span className="sv-diptych-name">{grp.name}</span>
                      <span className="sv-diptych-meta">
                        {grp.id === 'lashes' ? 'Book online' : 'Free consultation'}
                      </span>
                    </a>
                  );
                })}
              </nav>
              <div className="sv-diptych-foot">
                <a className="tl" href="#before">
                  Before you book
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {hero === 'split-arch' && (
        <section className="sv-hero-split" data-bg="sand" aria-label="Services">
          <div className="w sv-split-grid">
            <div className="sv-split-copy">
              <h1 className="h1">
                Services
              </h1>
              <p className="lead">
                Lash extensions book directly online. Permanent makeup for brows and lips starts with a free consultation.
              </p>
              <nav className="sv-index" aria-label="Service groups">
                <a
                  href="#lashes"
                  className={heroPreview === 'lashes' ? 'is-on' : undefined}
                  onMouseEnter={() => setHeroPreview('lashes')}
                  onFocus={() => setHeroPreview('lashes')}
                >
                  <span className="sv-idx-t">
                    Lash extensions
                    <BrandDot className="sv-idx-dot" />
                  </span>
                  <span className="sv-idx-c">3 sets</span>
                </a>
                <a
                  href="#brows"
                  className={heroPreview === 'brows' ? 'is-on' : undefined}
                  onMouseEnter={() => setHeroPreview('brows')}
                  onFocus={() => setHeroPreview('brows')}
                >
                  <span className="sv-idx-t">
                    Brows
                    <BrandDot className="sv-idx-dot" />
                  </span>
                  <span className="sv-idx-c">5 techniques</span>
                </a>
                <a
                  href="#lips"
                  className={heroPreview === 'lips' ? 'is-on' : undefined}
                  onMouseEnter={() => setHeroPreview('lips')}
                  onFocus={() => setHeroPreview('lips')}
                >
                  <span className="sv-idx-t">
                    Lips
                    <BrandDot className="sv-idx-dot" />
                  </span>
                  <span className="sv-idx-c">2 treatments</span>
                </a>
                <a
                  href="#before"
                  className={heroPreview === 'before' ? 'is-on' : undefined}
                  onMouseEnter={() => setHeroPreview('before')}
                  onFocus={() => setHeroPreview('before')}
                >
                  <span className="sv-idx-t">
                    Before you book
                    <BrandDot className="sv-idx-dot" />
                  </span>
                  <span className="sv-idx-c">Prep &amp; policies</span>
                </a>
              </nav>
            </div>
            <div className="sv-split-visual" aria-hidden="true">
              <div className="arch sv-split-arch">
                {/* hidden at 900px and under (CSS), where these sources hand the browser nothing to download */}
                {SERVICE_GROUPS.map((grp) => (
                  <picture key={grp.id}>
                    <source media="(max-width: 900px)" srcSet={NO_PHOTO} />
                    <img
                      {...responsive(grp.heroImage ?? grp.coverImage, SLOT.menuPic)}
                      alt={grp.heroAlt ?? grp.coverAlt}
                      style={
                        grp.heroPos || grp.heroZoom
                          ? {
                              objectPosition: grp.heroPos,
                              transform: grp.heroZoom ? `scale(${grp.heroZoom.scale})` : undefined,
                              transformOrigin: grp.heroZoom?.origin,
                            }
                          : undefined
                      }
                      className={heroPreview === grp.id ? 'on' : ''}
                      loading="eager"
                      fetchPriority={grp.id === SERVICE_GROUPS[0].id ? 'high' : 'low'}
                    />
                  </picture>
                ))}
                {/* Before you book: Tatiana getting ready, pulling on her gloves (owner, 2026-12-17; the arch kept the
                    last group's photo before) */}
                <picture>
                  <source media="(max-width: 900px)" srcSet={NO_PHOTO} />
                  <img
                    {...responsive('/images/d/tati-gloves.jpg', SLOT.menuPic)}
                    alt="Tatiana Herran pulling on her gloves before an appointment"
                    className={`sv-split-before ${heroPreview === 'before' ? 'on' : ''}`}
                    loading="eager"
                    fetchPriority="low"
                  />
                </picture>
              </div>
            </div>
            <div className="sv-mobile-trio">
              {SERVICE_GROUPS.map((grp) => (
                <a key={grp.id} className="sv-trio-tile" href={`#${grp.id}`}>
                  <div className="arch sv-trio-arch">
                    {/* phones and tablets only (CSS): on wider screens this source downloads nothing */}
                    <picture>
                      <source media="(min-width: 901px)" srcSet={NO_PHOTO} />
                      <img {...responsive(grp.coverImage, SLOT.svcTrio)} alt={grp.coverAlt} loading="eager" />
                    </picture>
                  </div>
                  <span>{grp.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {hero === 'cocoa-cinema' && (
        <>
          <section className="sv-hero-cinema on-cocoa" data-bg="cocoa" aria-label="Services">
            <div className="w sv-cinema-top">
              <div>
                <h1 className="h1">
                  Services
                </h1>
                <p className="lead">
                  Lash extensions book directly online. Permanent makeup for brows and lips starts with a free consultation.
                </p>
              </div>
              <div className="sv-cinema-acts">
                <a className="btn btn-cream" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book lashes
                </a>
                <a className="btn btn-line" href="/contact">
                  Free consultation
                </a>
              </div>
            </div>
            <div className="w sv-cinema-cards">
              {SERVICE_GROUPS.map((grp) => (
                <a key={grp.id} className="sv-cinema-card" href={`#${grp.id}`}>
                  <div className="arch sv-cinema-arch">
                    <img {...responsive(grp.coverImage, SLOT.strip)} alt={grp.coverAlt} loading="eager" />
                  </div>
                  <div className="sv-cinema-meta">
                    <span>{grp.name}</span>
                    <span>{grp.services.length} options</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
          <nav className="sv-sticky-bar" data-bg="paper" aria-label="Service chapters">
            <div className="w sv-sticky-inner">
              {(
                [
                  { id: 'lashes', label: 'Lash extensions' },
                  { id: 'brows', label: 'Brows' },
                  { id: 'lips', label: 'Lips' },
                  { id: 'before', label: 'Before you book' },
                ] as const
              ).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={activeChapter === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </>
      )}

      {hero === 'ledger' && (
        <section className="sv-hero-ledger" data-bg="paper" aria-label="Services">
          <div className="w ph-head sv-ledger-head">
            <h1 className="h1">
              Services
            </h1>
            <p className="lead">
              Lash extensions book directly online. Permanent makeup for brows and lips starts with a free consultation.
            </p>
            <nav className="jump sv-ledger-jump" aria-label="Service groups">
              <a className="tl" href="#lashes">
                Lash extensions
              </a>
              <a className="tl" href="#brows">
                Brows
              </a>
              <a className="tl" href="#lips">
                Lips
              </a>
              <a className="tl" href="#before">
                Before you book
              </a>
            </nav>
          </div>
          <div className="w sv-ledger-strip">
            {SERVICE_GROUPS.map((grp) => (
              <a key={grp.id} className="sv-ledger-card" href={`#${grp.id}`}>
                <div className="ph sv-ledger-ph">
                  <img {...responsive(grp.coverImage, SLOT.strip)} alt={grp.coverAlt} loading="eager" />
                </div>
                <div className="sv-ledger-cap">
                  <span>{grp.name}</span>
                  <span>{grp.services.length} services</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {hero === 'current' && (
        <div className="w ph-head" data-bg="paper">
          <h1 className="h1">Services</h1>
          <p className="lead">
            Lash extensions book directly online. Permanent makeup for brows and lips starts with a free consultation.
          </p>
          <nav className="jump" aria-label="Service groups">
            <a className="tl" href="#lashes">Lash extensions</a>
            <a className="tl" href="#brows">Brows</a>
            <a className="tl" href="#lips">Lips</a>
            <a className="tl" href="#before">Before you book</a>
          </nav>
        </div>
      )}

      {/* =========================================================
          SERVICE GROUPS VARIANTS
          ========================================================= */}
      {(groups === 'lookbook-tabs' || groups === 'lookbook-deck') &&
        SERVICE_GROUPS.map((grp) => {
          const isFlip = grp.id === 'brows';
          const bg = 'paper';
          const activeId = tabsActiveByGroup[grp.id] ?? grp.services[0].id;
          const activeIdx = Math.max(
            0,
            grp.services.findIndex((s) => s.id === activeId)
          );
          const stripPrefix = groups === 'lookbook-tabs' ? 'ht' : 'hd';

          return (
            <section
              key={grp.id}
              id={grp.id}
              data-bg={bg}
              className={`sv-lbk-band sv-bg-${bg}`}
              aria-labelledby={`${grp.id}-h`}
            >
              <div className="w">
                <div className="sgrp-head sv-lbk-head">
                  <h2 className="h2" id={`${grp.id}-h`}>
                    {grp.name}
                  </h2>
                  <div>
                    <p>{grp.about}</p>
                    {grp.factLine && <span className="fact">{grp.factLine}</span>}
                  </div>
                </div>

                {groups === 'lookbook-tabs' ? (
                  <div className="sv-hyb-bar">
                    <div className="sv-hyb-tabs" role="tablist" aria-label={`${grp.name} options`}>
                      <span className="sv-hyb-ink" aria-hidden="true" />
                      {grp.services.map((svc) => {
                        const isSelected = svc.id === activeId;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            className="sv-hyb-tab"
                            onClick={(e) => switchTab(grp, svc.id, e.currentTarget)}
                            onPointerEnter={() => tabIntent(svc.id)}
                            onPointerDown={() => tabIntent(svc.id)}
                            onFocus={() => tabIntent(svc.id)}
                          >
                            <span>{svc.name}</span>
                            <BrandDot className="sv-hyb-dot" />
                          </button>
                        );
                      })}
                    </div>
                    <span className="sv-hyb-counter sv-count" aria-live="polite">
                      {String(activeIdx + 1).padStart(2, '0')} / {String(grp.services.length).padStart(2, '0')}
                    </span>
                  </div>
                ) : (
                  <div className="sv-deck-bar" role="tablist" aria-label={`${grp.name} options`}>
                    {grp.services.map((svc) => {
                      const isSelected = svc.id === activeId;
                      const thumb = svc.photos[0];
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          className="sv-deck-card"
                          onClick={(e) => switchTab(grp, svc.id, e.currentTarget)}
                          onPointerEnter={() => tabIntent(svc.id)}
                          onPointerDown={() => tabIntent(svc.id)}
                          onFocus={() => tabIntent(svc.id)}
                        >
                          <span className="sv-deck-thumb" aria-hidden="true">
                            <img {...responsive(thumb.src, SLOT.strip)} alt="" loading="lazy" />
                          </span>
                          <span className="sv-deck-meta">
                            <strong>{svc.name}</strong>
                            <span>{photoCountLabel(svc.photos.length)}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {grp.services.map((svc) => {
                  const isActive = svc.id === activeId;
                  const primary = svc.photos[0];
                  const secondary = svc.photos[1];
                  const stripOpen = Boolean(expandedLookbookStrip[svc.id]);

                  return (
                    <article
                      key={svc.id}
                      id={svc.id}
                      role="tabpanel"
                      hidden={!isActive}
                      className={`sv-hyb-panel ${isFlip ? 'sv-hyb-flip' : ''} ${isActive ? 'is-live' : ''}`}
                    >
                      <div className="sv-lbk-copy">
                        <div className="sv-lbk-title-row">
                          <h3 className="h3">{svc.name}</h3>
                          <span className="sv-count">{photoCountLabel(svc.photos.length)}</span>
                        </div>
                        <p className="sv-lbk-desc">{svc.about}</p>
                        {svc.facts.length > 0 && (
                          <dl className="sv-tech-facts">
                            {svc.facts.map((f) => (
                              <div key={f.label}>
                                <dt>{f.label}</dt>
                                <dd>{f.value}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {svc.photos.length > 2 && (
                          <div className="acts sv-item-acts">
                            <button
                              type="button"
                              className="btn btn-line sv-gallery-btn"
                              aria-expanded={stripOpen}
                              onClick={(e) => toggleDrawer(svc.id, stripOpen, e.currentTarget.closest('article'))}
                              onPointerEnter={() => drawerIntent(svc)}
                              onPointerDown={() => drawerIntent(svc)}
                              onFocus={() => drawerIntent(svc)}
                            >
                              {stripOpen ? 'Hide photos' : `See all ${photoCountLabel(svc.photos.length)}`}
                            </button>
                          </div>
                        )}
                      </div>

                      <div className={`sv-lbk-media ${secondary ? '' : 'is-single'}`} data-lb-set>
                        <button
                          type="button"
                          className="zoom arch sv-lbk-primary"
                          data-lb
                          data-cap={svc.name}
                          aria-label={`Enlarge ${svc.name}: ${primary.alt}`}
                        >
                          <img {...responsive(primary.src, SLOT.strip)} style={primary.archPos ? { objectPosition: primary.archPos } : undefined} alt={primary.alt} loading="lazy" />
                          <ZoomIcon />
                        </button>
                        {secondary && (
                          <button
                            type="button"
                            className="zoom sv-lbk-secondary"
                            data-lb
                            data-cap={svc.name}
                            aria-label={`Enlarge ${svc.name}: ${secondary.alt}`}
                          >
                            <img {...responsive(secondary.src, SLOT.strip)} alt={secondary.alt} loading="lazy" />
                            <ZoomIcon />
                          </button>
                        )}
                      </div>

                      {/* Mobile & tablet swipeable strip (CSS hides on desktop >= 901px) */}
                      <div className="sv-card-strip sv-lbk-mobile-strip" data-lb-set role="region" aria-label={`${svc.name} photos`}>
                        {svc.photos.map((p, pIdx) => (
                          <figure key={`${svc.id}-${stripPrefix}m-${pIdx}`}>
                            <button
                              type="button"
                              className="zoom sv-card-ph"
                              data-lb
                              data-cap={svc.name}
                              aria-label={`Enlarge: ${p.alt}`}
                            >
                              <img {...responsive(p.src, SLOT.svcStripM)} alt={p.alt} loading="lazy" />
                              <ZoomIcon />
                            </button>
                          </figure>
                        ))}
                      </div>

                      {stripOpen && (
                        <div className="sv-drawer sv-lbk-drawer">
                          <div className="sv-drawer-bar">
                            <span>
                              {svc.name} ({photoCountLabel(svc.photos.length)})
                            </span>
                            <div className="sv-stage-arrows">
                              <button
                                type="button"
                                className="ib sv-arrow-btn"
                                aria-label={`Scroll ${svc.name} photos left`}
                                onClick={() => scrollCardStrip(`${stripPrefix}-${svc.id}`, -1)}
                              >
                                <ChevronLeft />
                              </button>
                              <button
                                type="button"
                                className="ib sv-arrow-btn"
                                aria-label={`Scroll ${svc.name} photos right`}
                                onClick={() => scrollCardStrip(`${stripPrefix}-${svc.id}`, 1)}
                              >
                                <ChevronRight />
                              </button>
                            </div>
                          </div>
                          <div
                            className="strip sv-drawer-strip"
                            data-strip-id={`${stripPrefix}-${svc.id}`}
                            data-lb-set
                            tabIndex={0}
                            role="region"
                            aria-label={`${svc.name} photos`}
                          >
                            {svc.photos.map((p, pIdx) => (
                              <figure key={`${svc.id}-${stripPrefix}d-${pIdx}`}>
                                <button
                                  type="button"
                                  className="zoom ph"
                                  data-lb
                                  data-cap={svc.name}
                                  aria-label={`Enlarge: ${p.alt}`}
                                >
                                  <img
                                    {...responsive(p.src, SLOT.strip)}
                                    alt={p.alt}
                                    loading={pIdx < DRAWER_FIRST ? 'eager' : 'lazy'}
                                  />
                                  <ZoomIcon />
                                </button>
                              </figure>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

      {groups === 'lookbook-folio' &&
        SERVICE_GROUPS.map((grp) => {
          const bg = 'paper';
          const activeId = tabsActiveByGroup[grp.id] ?? grp.services[0].id;
          const activeSvc = grp.services.find((s) => s.id === activeId) ?? grp.services[0];
          const totalPhotos = activeSvc.photos.length;
          const pairStart = (folioPairIdx[grp.id] ?? 0) % totalPhotos;
          const primary = activeSvc.photos[pairStart];
          const secondary = totalPhotos > 1 ? activeSvc.photos[(pairStart + 1) % totalPhotos] : undefined;
          const pairEnd = secondary ? ((pairStart + 1) % totalPhotos) + 1 : pairStart + 1;

          return (
            <section
              key={grp.id}
              id={grp.id}
              data-bg={bg}
              className={`sv-lbk-band sv-bg-${bg}`}
              aria-labelledby={`${grp.id}-h`}
            >
              <div className="w">
                <div className="sgrp-head sv-lbk-head">
                  <h2 className="h2" id={`${grp.id}-h`}>
                    {grp.name}
                  </h2>
                  <div>
                    <p>{grp.about}</p>
                    {grp.factLine && <span className="fact">{grp.factLine}</span>}
                  </div>
                </div>

                <div className="sv-folio-grid">
                  <div className="sv-folio-index">
                    {grp.services.map((svc, idx) => {
                      const isActive = svc.id === activeSvc.id;
                      return (
                        <div className="sv-folio-item" id={svc.id} key={svc.id}>
                          <button
                            type="button"
                            className="sv-folio-btn"
                            aria-expanded={isActive}
                            onClick={() => {
                              setTabsActiveByGroup((prev) => ({ ...prev, [grp.id]: svc.id }));
                              setFolioPairIdx((prev) => ({ ...prev, [grp.id]: 0 }));
                            }}
                          >
                            <span className="sv-folio-btn-l">
                              <span className="sv-folio-num sv-count">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="h3 sv-folio-name">
                                {svc.name}
                                <BrandDot className="sv-folio-dot" />
                              </span>
                            </span>
                            <span className="sv-count sv-folio-count">
                              {photoCountLabel(svc.photos.length)}
                            </span>
                          </button>

                          {isActive && (
                            <div className="sv-folio-body sv-refocus">
                              <p className="sv-lbk-desc">{svc.about}</p>
                              {svc.facts.length > 0 && (
                                <dl className="sv-tech-facts">
                                  {svc.facts.map((f) => (
                                    <div key={f.label}>
                                      <dt>{f.label}</dt>
                                      <dd>{f.value}</dd>
                                    </div>
                                  ))}
                                </dl>
                              )}
                              {/* Mobile & tablet swipeable strip (CSS hides on desktop >= 901px) */}
                              <div className="sv-card-strip sv-folio-mobile-strip" data-lb-set role="region" aria-label={`${svc.name} photos`}>
                                {svc.photos.map((p, pIdx) => (
                                  <figure key={`${svc.id}-fm-${pIdx}`}>
                                    <button
                                      type="button"
                                      className="zoom sv-card-ph"
                                      data-lb
                                      data-cap={svc.name}
                                      aria-label={`Enlarge: ${p.alt}`}
                                    >
                                      <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                                      <ZoomIcon />
                                    </button>
                                  </figure>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="sv-folio-stage">
                    <div
                      key={`${activeSvc.id}-${pairStart}`}
                      className={`sv-lbk-media sv-refocus ${secondary ? '' : 'is-single'}`}
                      data-lb-set
                    >
                      <button
                        type="button"
                        className="zoom arch sv-lbk-primary"
                        data-lb
                        data-cap={activeSvc.name}
                        aria-label={`Enlarge ${activeSvc.name}: ${primary.alt}`}
                      >
                        <img {...responsive(primary.src, SLOT.strip)} style={primary.archPos ? { objectPosition: primary.archPos } : undefined} alt={primary.alt} />
                        <ZoomIcon />
                      </button>
                      {secondary && (
                        <button
                          type="button"
                          className="zoom sv-lbk-secondary"
                          data-lb
                          data-cap={activeSvc.name}
                          aria-label={`Enlarge ${activeSvc.name}: ${secondary.alt}`}
                        >
                          <img {...responsive(secondary.src, SLOT.strip)} alt={secondary.alt} />
                          <ZoomIcon />
                        </button>
                      )}
                    </div>

                    <div className="sv-folio-bar">
                      <div>
                        <strong>{activeSvc.name}</strong>
                        <span className="sv-count">
                          {secondary
                            ? `Photos ${pairStart + 1}–${pairEnd} of ${totalPhotos}`
                            : `Photo 1 of ${totalPhotos}`}
                        </span>
                      </div>
                      {totalPhotos > 2 && (
                        <div className="sv-stage-arrows">
                          <button
                            type="button"
                            className="ib sv-arrow-btn"
                            aria-label={`Previous ${activeSvc.name} photos`}
                            onClick={() =>
                              setFolioPairIdx((prev) => ({
                                ...prev,
                                [grp.id]: ((prev[grp.id] ?? 0) - 2 + totalPhotos) % totalPhotos,
                              }))
                            }
                          >
                            <ChevronLeft />
                          </button>
                          <button
                            type="button"
                            className="ib sv-arrow-btn"
                            aria-label={`Next ${activeSvc.name} photos`}
                            onClick={() =>
                              setFolioPairIdx((prev) => ({
                                ...prev,
                                [grp.id]: ((prev[grp.id] ?? 0) + 2) % totalPhotos,
                              }))
                            }
                          >
                            <ChevronRight />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

      {groups === 'tabs-spread' &&
        SERVICE_GROUPS.map((grp) => {
          const bg = 'paper';
          const activeId = tabsActiveByGroup[grp.id] ?? grp.services[0].id;
          return (
            <section
              key={grp.id}
              id={grp.id}
              data-bg={bg}
              className={`sv-tabs-band sv-bg-${bg}`}
              aria-labelledby={`${grp.id}-h`}
            >
              <div className="w">
                <div className="sgrp-head">
                  <h2 className="h2" id={`${grp.id}-h`}>
                    {grp.name}
                  </h2>
                  <div>
                    <p>{grp.about}</p>
                    {grp.factLine && <span className="fact">{grp.factLine}</span>}
                  </div>
                </div>

                <div className="sv-tech-bar" role="tablist" aria-label={`${grp.name} options`}>
                  {grp.services.map((svc) => {
                    const isSelected = svc.id === activeId;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className="sv-tech-tab"
                        onClick={() =>
                          setTabsActiveByGroup((prev) => ({ ...prev, [grp.id]: svc.id }))
                        }
                      >
                        {svc.name}
                      </button>
                    );
                  })}
                </div>

                {grp.services.map((svc) => {
                  const isActive = svc.id === activeId;
                  const filmOpen = Boolean(expandedTabsFilmstrip[svc.id]);
                  const previewPhotos = svc.photos.slice(0, 3);
                  return (
                    <div
                      key={svc.id}
                      id={svc.id}
                      role="tabpanel"
                      hidden={!isActive}
                      className={`sv-tech-panel ${isActive ? 'is-live' : ''}`}
                    >
                      <div className="sv-tech-grid">
                        <div className="sv-tech-info">
                          <h3 className="h3">{svc.name}</h3>
                          <p className="sv-tech-desc">{svc.about}</p>
                          {svc.facts.length > 0 && (
                            <dl className="sv-tech-facts">
                              {svc.facts.map((f) => (
                                <div key={f.label}>
                                  <dt>{f.label}</dt>
                                  <dd>{f.value}</dd>
                                </div>
                              ))}
                            </dl>
                          )}
                          {svc.photos.length > 3 && (
                            <div className="sv-tech-more">
                              <button
                                type="button"
                                className="btn btn-line sv-gallery-btn"
                                aria-expanded={filmOpen}
                                onClick={() =>
                                  setExpandedTabsFilmstrip((prev) => ({
                                    ...prev,
                                    [svc.id]: !filmOpen,
                                  }))
                                }
                              >
                                {filmOpen
                                  ? 'Hide full gallery'
                                  : `Browse all ${photoCountLabel(svc.photos.length)}`}
                              </button>
                            </div>
                          )}
                        </div>

                        <div
                          className={`sv-mosaic ${previewPhotos.length === 1 ? 'is-single' : previewPhotos.length === 2 ? 'is-pair' : ''}`}
                          data-lb-set
                        >
                          {previewPhotos.map((p, idx) => (
                            <button
                              key={`${svc.id}-m-${idx}`}
                              type="button"
                              className={`zoom sv-mosaic-shot ${idx === 0 ? 'arch sv-mosaic-lead' : 'sv-mosaic-sub'}`}
                              data-lb
                              data-cap={svc.name}
                              aria-label={`Enlarge ${svc.name}: ${p.alt}`}
                            >
                              <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading={idx === 0 ? 'eager' : 'lazy'} />
                              <ZoomIcon />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Mobile & tablet swipeable strip (CSS hides on desktop >= 901px) */}
                      <div className="sv-card-strip sv-tabs-mobile-strip" data-lb-set role="region" aria-label={`${svc.name} photos`}>
                        {svc.photos.map((p, idx) => (
                          <figure key={`${svc.id}-tm-${idx}`}>
                            <button
                              type="button"
                              className="zoom sv-card-ph"
                              data-lb
                              data-cap={svc.name}
                              aria-label={`Enlarge: ${p.alt}`}
                            >
                              <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                              <ZoomIcon />
                            </button>
                          </figure>
                        ))}
                      </div>

                      {filmOpen && (
                        <div className="sv-drawer">
                          <div className="sv-drawer-bar">
                            <span>
                              {svc.name} ({photoCountLabel(svc.photos.length)})
                            </span>
                            <div className="sv-stage-arrows">
                              <button
                                type="button"
                                className="ib sv-arrow-btn"
                                aria-label={`Scroll ${svc.name} photos left`}
                                onClick={() => scrollCardStrip(`tab-${svc.id}`, -1)}
                              >
                                <ChevronLeft />
                              </button>
                              <button
                                type="button"
                                className="ib sv-arrow-btn"
                                aria-label={`Scroll ${svc.name} photos right`}
                                onClick={() => scrollCardStrip(`tab-${svc.id}`, 1)}
                              >
                                <ChevronRight />
                              </button>
                            </div>
                          </div>
                          <div
                            className="strip sv-drawer-strip"
                            data-strip-id={`tab-${svc.id}`}
                            data-lb-set
                            tabIndex={0}
                            role="region"
                            aria-label={`${svc.name} full gallery`}
                          >
                            {svc.photos.map((p, idx) => (
                              <figure key={`${svc.id}-tf-${idx}`}>
                                <button
                                  type="button"
                                  className="zoom ph"
                                  data-lb
                                  data-cap={svc.name}
                                  aria-label={`Enlarge: ${p.alt}`}
                                >
                                  <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                                  <ZoomIcon />
                                </button>
                              </figure>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

      {groups === 'lookbook-spread' &&
        SERVICE_GROUPS.map((grp) => {
          const bg = 'paper';
          return (
            <section
              key={grp.id}
              id={grp.id}
              data-bg={bg}
              className={`sv-lbk-band sv-bg-${bg}`}
              aria-labelledby={`${grp.id}-h`}
            >
              <div className="w">
                <div className="sgrp-head sv-lbk-head">
                  <h2 className="h2" id={`${grp.id}-h`}>
                    {grp.name}
                  </h2>
                  <div>
                    <p>{grp.about}</p>
                    {grp.factLine && <span className="fact">{grp.factLine}</span>}
                  </div>
                </div>

                <div className="sv-lbk-rows">
                  {grp.services.map((svc, idx) => {
                    const isFlip = idx % 2 === 1;
                    const primary = svc.photos[0];
                    const secondary = svc.photos[1];
                    const stripOpen = Boolean(expandedLookbookStrip[svc.id]);
                    return (
                      <article
                        key={svc.id}
                        id={svc.id}
                        className={`sv-lbk-row ${isFlip ? 'sv-lbk-flip' : ''}`}
                      >
                        <div className="sv-lbk-copy">
                          <div className="sv-lbk-title-row">
                            <h3 className="h3">{svc.name}</h3>
                            <span className="sv-count">{photoCountLabel(svc.photos.length)}</span>
                          </div>
                          <p className="sv-lbk-desc">{svc.about}</p>
                          {svc.facts.length > 0 && (
                            <dl className="sv-tech-facts">
                              {svc.facts.map((f) => (
                                <div key={f.label}>
                                  <dt>{f.label}</dt>
                                  <dd>{f.value}</dd>
                                </div>
                              ))}
                            </dl>
                          )}
                          {svc.photos.length > 2 && (
                            <div className="acts sv-item-acts">
                              <button
                                type="button"
                                className="btn btn-line sv-gallery-btn"
                                aria-expanded={stripOpen}
                                onClick={() =>
                                  setExpandedLookbookStrip((prev) => ({
                                    ...prev,
                                    [svc.id]: !stripOpen,
                                  }))
                                }
                              >
                                {stripOpen
                                  ? 'Hide photos'
                                  : `See all ${photoCountLabel(svc.photos.length)}`}
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="sv-lbk-media" data-lb-set>
                          <button
                            type="button"
                            className="zoom arch sv-lbk-primary"
                            data-lb
                            data-cap={svc.name}
                            aria-label={`Enlarge ${svc.name}: ${primary.alt}`}
                          >
                            <img {...responsive(primary.src, SLOT.strip)} style={primary.archPos ? { objectPosition: primary.archPos } : undefined} alt={primary.alt} loading="lazy" />
                            <ZoomIcon />
                          </button>
                          {secondary && (
                            <button
                              type="button"
                              className="zoom sv-lbk-secondary"
                              data-lb
                              data-cap={svc.name}
                              aria-label={`Enlarge ${svc.name}: ${secondary.alt}`}
                            >
                              <img {...responsive(secondary.src, SLOT.strip)} alt={secondary.alt} loading="lazy" />
                              <ZoomIcon />
                            </button>
                          )}
                        </div>

                        {/* Mobile & tablet swipeable strip (CSS hides on desktop >= 901px) */}
                        <div className="sv-card-strip sv-lbk-mobile-strip" data-lb-set role="region" aria-label={`${svc.name} photos`}>
                          {svc.photos.map((p, pIdx) => (
                            <figure key={`${svc.id}-lm-${pIdx}`}>
                              <button
                                type="button"
                                className="zoom sv-card-ph"
                                data-lb
                                data-cap={svc.name}
                                aria-label={`Enlarge: ${p.alt}`}
                              >
                                <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                                <ZoomIcon />
                              </button>
                            </figure>
                          ))}
                        </div>

                        {stripOpen && (
                          <div className="sv-drawer sv-lbk-drawer">
                            <div className="sv-drawer-bar">
                              <span>
                                {svc.name} ({photoCountLabel(svc.photos.length)})
                              </span>
                              <div className="sv-stage-arrows">
                                <button
                                  type="button"
                                  className="ib sv-arrow-btn"
                                  aria-label={`Scroll ${svc.name} photos left`}
                                  onClick={() => scrollCardStrip(`lbk-${svc.id}`, -1)}
                                >
                                  <ChevronLeft />
                                </button>
                                <button
                                  type="button"
                                  className="ib sv-arrow-btn"
                                  aria-label={`Scroll ${svc.name} photos right`}
                                  onClick={() => scrollCardStrip(`lbk-${svc.id}`, 1)}
                                >
                                  <ChevronRight />
                                </button>
                              </div>
                            </div>
                            <div
                              className="strip sv-drawer-strip"
                              data-strip-id={`lbk-${svc.id}`}
                              data-lb-set
                              tabIndex={0}
                              role="region"
                              aria-label={`${svc.name} photos`}
                            >
                              {svc.photos.map((p, pIdx) => (
                                <figure key={`${svc.id}-ld-${pIdx}`}>
                                  <button
                                    type="button"
                                    className="zoom ph"
                                    data-lb
                                    data-cap={svc.name}
                                    aria-label={`Enlarge: ${p.alt}`}
                                  >
                                    <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                                    <ZoomIcon />
                                  </button>
                                </figure>
                              ))}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

      {groups === 'stage' &&
        SERVICE_GROUPS.map((grp) => {
          const bg = 'paper';
          const activeId = stageServiceByGroup[grp.id] ?? grp.services[0].id;
          const activeSvc = grp.services.find((s) => s.id === activeId) ?? grp.services[0];
          const photoIdx = Math.min(stagePhotoIdx[grp.id] ?? 0, activeSvc.photos.length - 1);
          const currentPhoto = activeSvc.photos[photoIdx] ?? activeSvc.photos[0];

          return (
            <section
              key={grp.id}
              id={grp.id}
              data-bg={bg}
              className={`sv-stage-band sv-bg-${bg}`}
              aria-labelledby={`${grp.id}-h`}
            >
              <div className="w sv-stage-grid">
                <div className="sv-stage-left">
                  <div className="sv-stage-head">
                    <h2 className="h2" id={`${grp.id}-h`}>
                      {grp.name}
                    </h2>
                    <p>{grp.about}</p>
                    {grp.factLine && <span className="fact">{grp.factLine}</span>}
                  </div>

                  {/* Desktop sticky visual stage (CSS hides below 901px so mobile/tablet use card strips) */}
                  <div className="sv-stage-frame" data-lb-set>
                    <button
                      type="button"
                      className="zoom arch sv-stage-arch"
                      data-lb
                      data-cap={activeSvc.name}
                      aria-label={`Enlarge ${activeSvc.name}: ${currentPhoto.alt}`}
                    >
                      <img
                        {...responsive(currentPhoto.src, SLOT.menuPic)}
                        alt={currentPhoto.alt}
                        loading="eager"
                      />
                      <ZoomIcon />
                    </button>
                    <div className="sv-stage-bar">
                      <span className="sv-stage-label">
                        {activeSvc.name} · {photoIdx + 1} / {activeSvc.photos.length}
                      </span>
                      {activeSvc.photos.length > 1 && (
                        <div className="sv-stage-arrows">
                          <button
                            type="button"
                            className="ib sv-arrow-btn"
                            aria-label={`Previous ${activeSvc.name} photo`}
                            onClick={() =>
                              setStagePhotoIdx((prev) => ({
                                ...prev,
                                [grp.id]: (photoIdx - 1 + activeSvc.photos.length) % activeSvc.photos.length,
                              }))
                            }
                          >
                            <ChevronLeft />
                          </button>
                          <button
                            type="button"
                            className="ib sv-arrow-btn"
                            aria-label={`Next ${activeSvc.name} photo`}
                            onClick={() =>
                              setStagePhotoIdx((prev) => ({
                                ...prev,
                                [grp.id]: (photoIdx + 1) % activeSvc.photos.length,
                              }))
                            }
                          >
                            <ChevronRight />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="sv-stage-list">
                  {grp.services.map((svc) => {
                    const isActive = svc.id === activeSvc.id;
                    return (
                      <article
                        key={svc.id}
                        id={svc.id}
                        className={`sv-stage-item ${isActive ? 'is-active' : ''}`}
                        onMouseEnter={() => {
                          if (!isActive) {
                            setStageServiceByGroup((prev) => ({ ...prev, [grp.id]: svc.id }));
                            setStagePhotoIdx((prev) => ({ ...prev, [grp.id]: 0 }));
                          }
                        }}
                      >
                        <div className="sv-stage-item-top">
                          <button
                            type="button"
                            className="sv-stage-select"
                            aria-pressed={isActive}
                            onClick={() => {
                              setStageServiceByGroup((prev) => ({ ...prev, [grp.id]: svc.id }));
                              setStagePhotoIdx((prev) => ({ ...prev, [grp.id]: 0 }));
                            }}
                          >
                            <h3 className="h3">{svc.name}</h3>
                            <span className="sv-count">{photoCountLabel(svc.photos.length)}</span>
                          </button>
                          <p className="sv-item-desc">{svc.about}</p>
                        </div>

                        {/* Mobile & tablet swipeable strip (hidden on desktop >= 901px) */}
                        <div className="sv-card-strip" data-lb-set role="region" aria-label={`${svc.name} photos`}>
                          {svc.photos.map((p, idx) => (
                            <figure key={`${svc.id}-m-${idx}`}>
                              <button
                                type="button"
                                className="zoom sv-card-ph"
                                data-lb
                                data-cap={svc.name}
                                aria-label={`Enlarge: ${p.alt}`}
                              >
                                <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                                <ZoomIcon />
                              </button>
                            </figure>
                          ))}
                        </div>

                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

      {groups === 'cards' &&
        SERVICE_GROUPS.map((grp) => {
          const bg = 'paper';
          return (
            <section
              key={grp.id}
              id={grp.id}
              data-bg={bg}
              className={`sv-cards-band sv-bg-${bg}`}
              aria-labelledby={`${grp.id}-h`}
            >
              <div className="w">
                <div className="sgrp-head">
                  <h2 className="h2" id={`${grp.id}-h`}>
                    {grp.name}
                  </h2>
                  <div>
                    <p>{grp.about}</p>
                    {grp.factLine && <span className="fact">{grp.factLine}</span>}
                  </div>
                </div>
                <div className="sv-cards-list">
                  {grp.services.map((svc) => {
                    const isOpen = Boolean(expandedCards[svc.id]);
                    const lead = svc.photos[0];
                    return (
                      <article key={svc.id} id={svc.id} className="sv-card-row">
                        <div className="sv-card-main">
                          <div className="sv-card-thumb-wrap" data-lb-set>
                            <button
                              type="button"
                              className="zoom sv-card-thumb"
                              data-lb
                              data-cap={svc.name}
                              aria-label={`Enlarge ${svc.name}: ${lead.alt}`}
                            >
                              <img {...responsive(lead.src, SLOT.strip)} alt={lead.alt} loading="lazy" />
                              <ZoomIcon />
                            </button>
                          </div>
                          <div className="sv-card-info">
                            <h3 className="h3">{svc.name}</h3>
                            <p>{svc.about}</p>
                            {svc.photos.length > 1 && (
                              <div className="acts sv-card-acts">
                                <button
                                  type="button"
                                  className="btn btn-line sv-gallery-btn"
                                  aria-expanded={isOpen}
                                  onClick={() =>
                                    setExpandedCards((prev) => ({ ...prev, [svc.id]: !isOpen }))
                                  }
                                >
                                  {isOpen ? 'Hide photos' : `See all ${photoCountLabel(svc.photos.length)}`}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                        {isOpen && (
                          <div className="sv-drawer">
                            <div className="sv-drawer-bar">
                              <span>{svc.name} gallery ({svc.photos.length})</span>
                              <div className="sv-stage-arrows">
                                <button
                                  type="button"
                                  className="ib sv-arrow-btn"
                                  aria-label={`Scroll ${svc.name} photos left`}
                                  onClick={() => scrollCardStrip(svc.id, -1)}
                                >
                                  <ChevronLeft />
                                </button>
                                <button
                                  type="button"
                                  className="ib sv-arrow-btn"
                                  aria-label={`Scroll ${svc.name} photos right`}
                                  onClick={() => scrollCardStrip(svc.id, 1)}
                                >
                                  <ChevronRight />
                                </button>
                              </div>
                            </div>
                            <div
                              className="strip sv-drawer-strip"
                              data-strip-id={svc.id}
                              data-lb-set
                              tabIndex={0}
                              role="region"
                              aria-label={`${svc.name} photos`}
                            >
                              {svc.photos.map((p, idx) => (
                                <figure key={`${svc.id}-d-${idx}`}>
                                  <button
                                    type="button"
                                    className="zoom ph"
                                    data-lb
                                    data-cap={svc.name}
                                    aria-label={`Enlarge: ${p.alt}`}
                                  >
                                    <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                                    <ZoomIcon />
                                  </button>
                                </figure>
                              ))}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

      {groups === 'current' &&
        SERVICE_GROUPS.map((grp: ServiceGroupData) => (
          <section key={grp.id} className="w sgrp" id={grp.id} data-bg="paper" data-one aria-labelledby={`${grp.id}-h`}>
            <div className="sgrp-head">
              <h2 className="h2" id={`${grp.id}-h`}>
                {grp.name}
              </h2>
              <div>
                <p>{grp.about}</p>
                {grp.factLine && <span className="fact">{grp.factLine}</span>}
              </div>
            </div>
            {grp.services.map((svc) => {
              const isOpen = openCurrentByGroup[grp.id] === svc.id;
              return (
                <details key={svc.id} className={`item ${isOpen ? 'is-open' : ''}`} id={svc.id} open={isOpen}>
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenCurrentByGroup((prev) => ({
                        ...prev,
                        [grp.id]: isOpen ? null : svc.id,
                      }));
                    }}
                  >
                    <span className="n">{svc.name}</span>
                    <span className="d">{svc.about}</span>
                    <span className="pm" aria-hidden="true"></span>
                  </summary>
                  <div className="item-b">
                    <div className="strip" tabIndex={0} role="region" aria-label={`${svc.name} photos`}>
                      {svc.photos.map((p, idx) => (
                        <figure key={`${svc.id}-c-${idx}`}>
                          <div className="ph">
                            <img {...responsive(p.src, SLOT.strip)} alt={p.alt} loading="lazy" />
                          </div>
                        </figure>
                      ))}
                    </div>
                    {svc.facts.length > 0 && (
                      <dl className="facts">
                        {svc.facts.map((f) => (
                          <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <div className="acts item-acts">
                      {renderCta(svc)}
                      <a className="tl" href="#before">
                        Before you book
                      </a>
                    </div>
                  </div>
                </details>
              );
            })}
          </section>
        ))}

      {/* =========================================================
          RECENT BEFORE & AFTERS VARIANTS (Default locked: rail)
          ========================================================= */}
      {results === 'rail' && (
        <section className="results sv-results-rail" id="results" data-bg="paper" data-lb-set aria-labelledby="r-h">
          <div className="w sv-rail-head">
            <div>
              <h2 className="h2" id="r-h">
                Recent before and afters
              </h2>
              {/* the fill slides to the chosen filter: a dark pill under a copy of the labels in the light colour,
                  clipped to the pill (owner, 2026-12-16) */}
              <div className="sv-filter-wrap" ref={filterWrapRef}>
                <div className="sv-filter-row" role="group" aria-label="Filter recent results">
                  {RESULT_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className="sv-filter-pill"
                      aria-pressed={resultFilter === f.id}
                      onClick={(e) => switchFilter(f.id, e.currentTarget)}
                      onPointerEnter={() => railIntent(f.id)}
                      onPointerDown={() => railIntent(f.id)}
                      onFocus={() => railIntent(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="sv-filter-thumb" aria-hidden="true" />
                <div className="sv-filter-row sv-filter-on" aria-hidden="true">
                  {RESULT_FILTERS.map((f) => (
                    <span key={f.id} className="sv-filter-pill">
                      {f.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="results-acts">
              <div className="sv-stage-arrows">
                <button
                  type="button"
                  className="ib sv-arrow-btn"
                  aria-label="Scroll results left"
                  onClick={() => scrollRail(-1)}
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  className="ib sv-arrow-btn"
                  aria-label="Scroll results right"
                  onClick={() => scrollRail(1)}
                >
                  <ChevronRight />
                </button>
              </div>
              {/* the Instagram logo in place of the "More on Instagram" link: beside the arrows on tablet and desktop,
                  beside the heading on phones, where the arrows go (owner, 2026-12-13) */}
              <a className="ib sv-ig-icon" href="https://www.instagram.com/lashed.ink/" aria-label="Lashed.Ink on Instagram">
                <InstagramIcon size={20} className="" />
              </a>
            </div>
          </div>
          <div className="sv-rail-track" ref={railRef}>
            <div className="sv-rail-row">
              {/* keyed by photo, so a photo in both sets keeps its loaded <img> and a new one gets a fresh one (an
                  <img> reused for another photo kept showing the old one until the new one arrived) */}
              {filteredResults.map((item) => (
                <figure key={item.src}>
                  <button
                    type="button"
                    className="zoom"
                    data-lb
                    data-cap={item.cap}
                    aria-label={`Enlarge: ${item.alt}`}
                  >
                    <img
                      {...responsive(item.src, SLOT.baDplus)}
                      alt={item.alt}
                      loading={item.eager ? 'eager' : 'lazy'}
                    />
                    <ZoomIcon />
                  </button>
                  <figcaption>{item.cap}</figcaption>
                </figure>
              ))}
              {/* after the last photo, a card that carries on to Instagram (owner, 2026-12-13) */}
              <figure className="sv-ig-end">
                <a href="https://www.instagram.com/lashed.ink/">
                  <InstagramIcon size={40} className="" />
                  <span className="sv-ig-end-t">More on Instagram</span>
                  <span className="sv-ig-end-h">@lashed.ink</span>
                </a>
              </figure>
            </div>
          </div>
        </section>
      )}

      {results === 'lookbook' && (
        <section className="results sv-results-lookbook" id="results" data-bg="sand" data-lb-set aria-labelledby="r-h">
          <div className="w">
            <div className="results-head">
              <h2 className="h2" id="r-h">
                Recent before and afters
              </h2>
              <div className="results-acts">
                <a className="tl" href="https://www.instagram.com/lashed.ink/">
                  More on Instagram
                </a>
              </div>
            </div>
            <div className="sv-lookbook-grid">
              {(lookbookExpanded ? RECENT_RESULTS : RECENT_RESULTS.slice(0, 8)).map((item, idx) => (
                <figure key={`lbk-${idx}`} className={idx % 4 === 0 ? 'sv-lbk-tall' : ''}>
                  <button
                    type="button"
                    className="zoom"
                    data-lb
                    data-cap={item.cap}
                    aria-label={`Enlarge: ${item.alt}`}
                  >
                    <img
                      {...responsive(item.src, SLOT.baDplus)}
                      alt={item.alt}
                      loading={item.eager ? 'eager' : 'lazy'}
                    />
                    <ZoomIcon />
                  </button>
                  <figcaption>{item.cap}</figcaption>
                </figure>
              ))}
            </div>
            <div className="sv-lookbook-foot">
              <button
                type="button"
                className="btn btn-line"
                onClick={() => setLookbookExpanded((v) => !v)}
              >
                {lookbookExpanded ? 'Show fewer' : `View all ${RECENT_RESULTS.length} results`}
              </button>
            </div>
          </div>
        </section>
      )}

      {results === 'current' && (
        <section className="results" id="results" data-bg="paper" data-lb-set aria-labelledby="r-h">
          <div className="w results-head">
            <h2 className="h2" id="r-h" ref={baHeadRef}>
              Recent before and afters
            </h2>
            <div className="results-acts">
              <button
                className="ib ba-pause"
                id="baPause"
                type="button"
                onClick={() => setBaPaused((p) => !p)}
              >
                <span className="sr" id="baPauseL">
                  {baPaused ? 'Play the moving photos' : 'Pause the moving photos'}
                </span>
                <span className="i-pause" hidden={baPaused}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                </span>
                <span className="i-play" hidden={!baPaused}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M7 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L8.5 4.64A1 1 0 0 0 7 5.5z" />
                  </svg>
                </span>
              </button>
              <a className="tl" href="https://www.instagram.com/lashed.ink/">
                More on Instagram
              </a>
            </div>
          </div>
          <div className="ba-track" ref={baTrackRef}>
            <div className="ba-row" id="baRow" ref={baRowRef}>
              {RECENT_RESULTS.map((item, idx) => (
                <figure key={`curr-res-${idx}`}>
                  <button
                    type="button"
                    className="zoom"
                    data-lb
                    data-cap={item.cap}
                    aria-label={`Enlarge: ${item.alt}`}
                  >
                    <img
                      {...responsive(item.src, SLOT.baDplus)}
                      alt={item.alt}
                      loading={item.eager ? 'eager' : 'lazy'}
                    />
                    <ZoomIcon />
                  </button>
                  <figcaption>{item.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          BEFORE YOU BOOK VARIANTS (Default locked: cards)
          ========================================================= */}
      {before === 'cards' && (
        <section className="byb-band sv-byb-cards" id="before" data-bg="sand" aria-labelledby="byb-h">
          <div className="w">
            <div className="sv-byb-cards-head">
              <div>
                <h2 className="h2" id="byb-h">
                  Before you book
                </h2>
                <p className="lead">A few details before your visit.</p>
              </div>
              <div className="acts">
                <a className="btn btn-ink" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book on Square
                </a>
                <a className="tl" href="/info">
                  Full FAQ and policies
                </a>
              </div>
            </div>
            <div className="sv-byb-grid">
              <div className="sv-byb-card">
                <h3>Lash extensions</h3>
                <dl className="sv-readiness">
                  {BEFORE_PREP.lashes.map((item) => (
                    <div key={item.text}>
                      <dt>{item.key}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="sv-byb-card">
                <h3>Permanent makeup</h3>
                <dl className="sv-readiness">
                  {BEFORE_PREP.pmu.map((item) => (
                    <div key={item.text}>
                      <dt>{item.key}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="sv-byb-card">
                <h3>Studio policies</h3>
                <dl className="sv-readiness">
                  {BEFORE_PREP.policies.map((item) => (
                    <div key={item.text}>
                      <dt>{item.key}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      )}

      {before === 'tabs' && (
        <section className="byb-band sv-byb-tabs" id="before" data-bg="sand" aria-labelledby="byb-h">
          <div className="w byb">
            <div className="byb-h">
              <h2 className="h2" id="byb-h">
                Before you book
              </h2>
              <p className="lead">A few details before your visit.</p>
              <div className="acts">
                {beforeTab === 'lashes' ? (
                  <a className="btn btn-ink" href={BOOKING_URL} target="_blank" rel="noopener">
                    Book lashes on Square
                  </a>
                ) : (
                  <a className="btn btn-ink" href="/contact">
                    Book a free consultation
                  </a>
                )}
                <a className="tl" href="/info">
                  Full FAQ and policies
                </a>
              </div>
            </div>
            <div className="sv-byb-right">
              <div className="sv-tab-bar" role="tablist" aria-label="Appointment prep">
                <button
                  type="button"
                  role="tab"
                  aria-selected={beforeTab === 'lashes'}
                  className="sv-tab-btn"
                  onClick={() => setBeforeTab('lashes')}
                >
                  Lash extensions
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={beforeTab === 'pmu'}
                  className="sv-tab-btn"
                  onClick={() => setBeforeTab('pmu')}
                >
                  Permanent makeup
                </button>
              </div>
              <div className="sv-tab-panel" key={beforeTab}>
                <ul className="check">
                  {(beforeTab === 'lashes' ? BEFORE_PREP.lashes : BEFORE_PREP.pmu).map((item) => (
                    <li key={item.text}>{item.text}</li>
                  ))}
                </ul>
              </div>
              <div className="sv-policies-block">
                <h3>Studio policies</h3>
                <ul className="check">
                  {BEFORE_PREP.policies.map((item) => (
                    <li key={item.text}>{item.text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {before === 'current' && (
        <section className="byb-band" id="before" data-bg="sand" aria-labelledby="byb-h">
          <div className="w byb">
            <div className="byb-h">
              <h2 className="h2" id="byb-h">
                Before you book
              </h2>
              <p className="lead">A few things to know first. Then booking is one tap.</p>
              <div className="acts">
                <a className="btn btn-ink" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book on Square
                </a>
                <a className="tl" href="/info">
                  Full FAQ and policies
                </a>
              </div>
            </div>
            <div className="byb-list">
              <div>
                <h3>Lash extensions</h3>
                <ul className="check">
                  {BEFORE_PREP.lashes.map((item) => (
                    <li key={item.text}>{item.text}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Permanent makeup</h3>
                <ul className="check">
                  {BEFORE_PREP.pmu.map((item) => (
                    <li key={item.text}>{item.text}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Policies</h3>
                <ul className="check">
                  {BEFORE_PREP.policies.map((item) => (
                    <li key={item.text}>{item.text}</li>
                  ))}
                </ul>
              </div>
              <div className="acts byb-end">
                <a className="btn btn-ink" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book on Square
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          FLOATING OPTION DOCK (?compare=1)
          ========================================================= */}
      {showDock && !dockDismissed && (
        <aside className="opt-dock" aria-label="Services option switcher">
          <div className="opt-dock-row">
            <div className="opt-dock-groups">
              <div className="opt-group">
                <span>Hero</span>
                <div className="opt-pills">
                  {SVC_HERO_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={hero === v}
                      onClick={() => {
                        setHero(v);
                        syncUrl({ hero: v });
                      }}
                    >
                      {v === 'diptych'
                        ? 'Diptych'
                        : v === 'split-arch'
                          ? 'Split Arch'
                          : v === 'cocoa-cinema'
                            ? 'Cocoa'
                            : v === 'ledger'
                              ? 'Ledger'
                              : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>Services</span>
                <div className="opt-pills">
                  {SVC_GROUPS_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={groups === v}
                      onClick={() => {
                        setGroups(v);
                        syncUrl({ groups: v });
                      }}
                    >
                      {v === 'lookbook-tabs'
                        ? 'Lookbook Tabs'
                        : v === 'lookbook-folio'
                          ? 'Folio'
                          : v === 'lookbook-deck'
                            ? 'Visual Deck'
                            : v === 'tabs-spread'
                              ? 'Studio Tabs'
                              : v === 'lookbook-spread'
                                ? 'Lookbook'
                                : v === 'stage'
                                  ? 'Stage'
                                  : v === 'cards'
                                    ? 'Cards'
                                    : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>Results</span>
                <div className="opt-pills">
                  {SVC_RESULTS_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={results === v}
                      onClick={() => {
                        setResults(v);
                        syncUrl({ results: v });
                      }}
                    >
                      {v === 'rail' ? 'Rail' : v === 'lookbook' ? 'Lookbook' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>Before</span>
                <div className="opt-pills">
                  {SVC_BEFORE_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={before === v}
                      onClick={() => {
                        setBefore(v);
                        syncUrl({ before: v });
                      }}
                    >
                      {v === 'cards' ? 'Cards' : v === 'tabs' ? 'Tabs' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="opt-dock-links">
              <a className="opt-dock-link" href="/compare?page=services">
                Compare side-by-side
              </a>
              <button
                type="button"
                className="opt-dock-close"
                aria-label="Hide option bar"
                onClick={() => setDockDismissed(true)}
              >
                ×
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
