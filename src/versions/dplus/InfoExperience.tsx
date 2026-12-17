'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
// /info shows the first-person wording; structured data and /llms.txt use FAQ and POLICIES as they are (2026-12-13)
import { FAQ_ON_PAGE as FAQ, POLICIES_ON_PAGE as POLICIES } from '@/seo/facts';
import { responsive, SLOT } from '@/lib/responsive';
import { useSectionLinks } from './useSectionLinks';
import { faqMove } from './faqMotion';
import InfoFindStudio, { FIND_LABELS, INFO_FIND_OPTIONS, type InfoFindOpt } from './InfoFindStudio';

export const INFO_HERO_OPTIONS = ['index', 'cocoa-guide', 'compact', 'current'] as const;
export const INFO_PREP_OPTIONS = ['tabs', 'cards', 'split', 'current'] as const;
export const INFO_FAQ_OPTIONS = ['split', 'filter', 'grid', 'current'] as const;
export const INFO_POLICIES_OPTIONS = ['cocoa', 'ledger', 'cards', 'current'] as const;

export type InfoHeroOpt = (typeof INFO_HERO_OPTIONS)[number];
export type InfoPrepOpt = (typeof INFO_PREP_OPTIONS)[number];
export type InfoFaqOpt = (typeof INFO_FAQ_OPTIONS)[number];
export type InfoPoliciesOpt = (typeof INFO_POLICIES_OPTIONS)[number];

const pick = <T extends readonly string[]>(
  val: string | null,
  allowed: T,
  fallback: T[number]
): T[number] => (val && (allowed as readonly string[]).includes(val) ? (val as T[number]) : fallback);

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=3333+S+Bannock+St+Suite+425+Englewood+CO';

const LASH_PREP = [
  { key: '48 hrs before', text: 'No waterproof eye makeup for 48 hours and no caffeine for 3 hours before.' },
  { key: 'Arrival', text: 'Come with clean lashes.' },
  { key: '4-week fills', text: 'Fills must be within 4 weeks. After that, even by a day, it’s booked as a full set.' },
];

const PMU_PREP = [
  {
    key: 'Free consultation',
    text: 'I approve every permanent makeup appointment personally, starting with a free consultation in person or by phone.',
  },
  {
    key: 'Previous work',
    text: 'Have previous permanent makeup? Send clear photos with no makeup or filters before booking.',
  },
  { key: '48 hrs before', text: 'Avoid blood thinners for 48 hours and caffeine for 24 hours before.' },
];

const HEAL_SHOTS = [
  {
    src: '/images/instagram/brows/brow-19.jpg',
    alt: 'Brows before, after the first session, 6 weeks healed and after the touch-up',
    cap: 'Before, first session, 6 weeks healed, touch-up',
    stage: '6 weeks + touch-up',
  },
  {
    src: '/images/instagram/brows/brow-20.jpg',
    alt: 'Brows before, after the first session, 5 weeks healed and after a second session',
    cap: 'Before, first session, 5 weeks healed, second session',
    stage: '5 weeks + second session',
  },
  {
    // old-site gallery img11 (owner, 2026-12-16; brow-03 was one photo three times). Its three stages cut to
    // strips and stacked square, labels kept, so it fits the square cards like the other two.
    src: '/images/picks/heal-brows-img11.jpg',
    alt: 'Faded brows redone with microblading, then shading',
    cap: 'Before, microblading, microblading and shading',
    stage: 'Faded work redone',
  },
];

const FAQ_TOPICS = ['all', 'timing', 'comfort', 'longevity'] as const;
type FaqTopic = (typeof FAQ_TOPICS)[number];

const faqTopicFor = (q: string): Exclude<FaqTopic, 'all'> => {
  const l = q.toLowerCase();
  if (l.includes('hurt')) return 'comfort';
  if (l.includes('how long does permanent') || l.includes('how often')) return 'longevity';
  return 'timing';
};

const POLICY_CALLOUTS: Record<string, string> = {
  'Grace period': '15 min',
  Cancelling: '24 hrs',
  'No-shows': '100%',
  'Permanent makeup': 'Free consult',
  'Lash fills': '4 weeks',
  'No refunds': 'Resolution',
};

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

export default function InfoExperience() {
  const [hero, setHero] = useState<InfoHeroOpt>('cocoa-guide');
  const [prep, setPrep] = useState<InfoPrepOpt>('tabs');
  const [faq, setFaq] = useState<InfoFaqOpt>('grid');
  const [policies, setPolicies] = useState<InfoPoliciesOpt>('cocoa');
  // Finding the studio card: `caption` is the default (owner picked it, 2026-12-13)
  const [find, setFind] = useState<InfoFindOpt>('caption');
  // #prep, #after, #faq and #policies land their heading the same distance under the top bar (2026-12-13)
  useSectionLinks();
  const [showDock, setShowDock] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);

  const [prepTab, setPrepTab] = useState<'lashes' | 'pmu'>('lashes');
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  // the question folding shut stays drawn until it has (faqMotion.ts, owner 2026-12-16)
  const [faqClosing, setFaqClosing] = useState<string | null>(null);
  const faqStep = useRef<{ open: string | null; close: string | null; anchor: HTMLElement } | null>(null);
  const toggleFaq = (q: string, btn: HTMLElement) => {
    const next = openFaq === q ? null : q;
    faqStep.current = { open: next, close: openFaq, anchor: btn };
    setFaqClosing(openFaq);
    setOpenFaq(next);
  };
  useLayoutEffect(() => {
    const m = faqStep.current;
    if (!m) return;
    faqStep.current = null;
    const ans = (q: string | null) =>
      q ? document.querySelector<HTMLElement>(`.in-faq-row[data-q="${CSS.escape(q)}"] .in-faq-ans`) : null;
    faqMove(ans(m.open), ans(m.close), m.anchor, () => setFaqClosing(null));
  }, [openFaq, faqClosing]);
  const [faqTopic, setFaqTopic] = useState<FaqTopic>('all');
  const [activeToc, setActiveToc] = useState<string>('prep');

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const hasExplicit =
      sp.has('hero') ||
      sp.has('prep') ||
      sp.has('faq') ||
      sp.has('policies') ||
      sp.has('find') ||
      sp.get('compare') === '1';

    setHero(pick(sp.get('hero'), INFO_HERO_OPTIONS, 'cocoa-guide'));
    setPrep(pick(sp.get('prep'), INFO_PREP_OPTIONS, 'tabs'));
    setFaq(pick(sp.get('faq'), INFO_FAQ_OPTIONS, 'grid'));
    setPolicies(pick(sp.get('policies'), INFO_POLICIES_OPTIONS, 'cocoa'));
    setFind(pick(sp.get('find'), INFO_FIND_OPTIONS, 'caption'));
    if (sp.get('switch') !== 'off' && hasExplicit) {
      setShowDock(true);
    }
  }, []);

  const syncUrl = (next: {
    hero?: InfoHeroOpt;
    prep?: InfoPrepOpt;
    faq?: InfoFaqOpt;
    policies?: InfoPoliciesOpt;
    find?: InfoFindOpt;
  }) => {
    const h = next.hero ?? hero;
    const p = next.prep ?? prep;
    const f = next.faq ?? faq;
    const pol = next.policies ?? policies;
    const sp = new URLSearchParams(window.location.search);
    sp.set('hero', h);
    sp.set('prep', p);
    sp.set('faq', f);
    sp.set('policies', pol);
    sp.set('find', next.find ?? find);
    if (showDock) sp.set('compare', '1');
    window.history.replaceState(null, '', `${window.location.pathname}?${sp.toString()}${window.location.hash}`);
  };

  useEffect(() => {
    const t = window.setTimeout(() => {
      window.dispatchEvent(new Event('dplus:layout'));
      window.dispatchEvent(new Event('dplus:nav'));
    }, 30);
    return () => window.clearTimeout(t);
  }, [hero, prep, faq, policies, find]);

  // Active TOC observer for current baseline
  useEffect(() => {
    if (hero !== 'current' && prep !== 'current') return;
    if (!('IntersectionObserver' in window)) return;
    const blocks = document.querySelectorAll('.block');
    if (!blocks.length) return;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting && e.target.id) {
            setActiveToc(e.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [hero, prep, faq, policies]);

  const filteredFaq = useMemo(() => {
    if (faqTopic === 'all') return FAQ;
    return FAQ.filter(({ q }) => faqTopicFor(q) === faqTopic);
  }, [faqTopic]);

  return (
    <>
      {/* =========================================================
          HERO OPTIONS
          ========================================================= */}
      {hero === 'index' && (
        <section className="in-hero-band" data-bg="paper" aria-label="Info">
          <div className="w in-hero-grid">
            <div className="in-hero-copy">
              <h1 className="h1">
                Info
              </h1>
              <p className="lead">
                How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
              </p>
            </div>
            <div className="in-hero-side">
              <nav className="in-ch-list" aria-label="On this page">
                <a href="#prep">Before your appointment</a>
                <a href="#after">After your appointment</a>
                <a href="#faq">Questions</a>
                <a href="#policies">Policies</a>
              </nav>
              <a className="in-ask-card" href="/contact">
                <div className="arch in-ask-arch">
                  <img {...responsive('/images/d/tati-smile.jpg', SLOT.ask)} alt="Tatiana Herran" />
                </div>
                <span>Something not covered here? Send me a message.</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {hero === 'cocoa-guide' && (
        <>
          <section className="in-cocoa-hero in-hero-desktop" data-bg="paper" aria-label="Info">
            <div className="w in-cocoa-top">
              <div>
                <h1 className="h1">
                  Info
                </h1>
                <p className="lead">
                  How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
                </p>
              </div>
              <a className="btn btn-ink" href="/contact">
                Ask me
              </a>
            </div>
            <nav className="w in-cocoa-cards" aria-label="On this page">
              <a href="#prep" className="in-cocoa-card">
                <strong>Before your appointment</strong>
                <span>Lash &amp; PMU prep + directions</span>
              </a>
              <a href="#after" className="in-cocoa-card">
                <strong>After your appointment</strong>
                <span>4 to 6 week healing timeline</span>
              </a>
              <a href="#faq" className="in-cocoa-card">
                <strong>Questions</strong>
                <span>{FAQ.length} common answers</span>
              </a>
              <a href="#policies" className="in-cocoa-card">
                <strong>Policies</strong>
                <span>Grace period, cancelling, fills</span>
              </a>
            </nav>
          </section>
          <section className="in-hero-band in-hero-mobile" data-bg="paper" aria-label="Info">
            <div className="w in-hero-grid">
              <div className="in-hero-copy">
                <p className="h1">Info</p>
                <p className="lead">
                  How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
                </p>
              </div>
              <div className="in-hero-side">
                <nav className="in-ch-list" aria-label="On this page">
                  <a href="#prep">Before your appointment</a>
                  <a href="#after">After your appointment</a>
                  <a href="#faq">Questions</a>
                  <a href="#policies">Policies</a>
                </nav>
              </div>
            </div>
          </section>
        </>
      )}

      {hero === 'compact' && (
        <>
          <div className="w ph-head" data-bg="paper" style={{ paddingBottom: '28px' }}>
            <h1 className="h1">
              Info
            </h1>
            <p className="lead">
              How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
            </p>
          </div>
        </>
      )}

      {hero === 'current' && (
        <div className="w ph-head" data-bg="paper">
          <h1 className="h1">Info</h1>
          <p className="lead">
            How to get ready, what to expect after, and the studio policies. Anything not here, just ask.
          </p>
          <div className="rule draw" aria-hidden="true"></div>
        </div>
      )}

      {/* =========================================================
          PREP & HEALING OPTIONS (#prep + #after)
          ========================================================= */}
      {prep === 'tabs' && (
        <>
          <section className="in-band in-bg-sand" id="prep" data-bg="sand" aria-labelledby="prep-h">
            <div className="w in-prep-grid">
              <div>
                <h2 className="h2" id="prep-h">
                  Before your appointment
                </h2>
                <div className="in-tab-bar" role="tablist" aria-label="Appointment preparation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={prepTab === 'lashes'}
                    className="in-tab-btn"
                    onClick={() => setPrepTab('lashes')}
                  >
                    Lash extensions
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={prepTab === 'pmu'}
                    className="in-tab-btn"
                    onClick={() => setPrepTab('pmu')}
                  >
                    Permanent makeup
                  </button>
                </div>
                <div className="in-refocus" key={prepTab}>
                  <ul className="check">
                    {(prepTab === 'lashes' ? LASH_PREP : PMU_PREP).map((line) => (
                      <li key={line.text}>{line.text}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {find === 'current' ? (
                <div className="in-find-card in-zoom-wrap" data-lb-set>
                  <button
                    type="button"
                    className="zoom"
                    data-lb
                    data-cap="Finding the studio"
                    aria-label="Enlarge: The Lashed.Ink studio entrance with the name on the wall"
                  >
                    <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.small)} alt="The Lashed.Ink studio entrance with the name on the wall" loading="lazy" />
                    <ZoomIcon />
                  </button>
                  <div>
                    <h3>Finding the studio</h3>
                    <p>3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.</p>
                  </div>
                  <a className="tl" href={DIRECTIONS_URL}>
                    Get directions
                  </a>
                </div>
              ) : (
                <div className="in-zoom-wrap">
                  <InfoFindStudio variant={find} directionsUrl={DIRECTIONS_URL} />
                </div>
              )}
            </div>
          </section>

          <section className="in-band in-bg-paper" id="after" data-bg="paper" data-lb-set aria-labelledby="after-h">
            <div className="w">
              <h2 className="h2" id="after-h">
                After your appointment
              </h2>
              <p className="after-lead" style={{ marginTop: '16px' }}>
                Brows look darker and bolder at first, then soften as they heal. They’re fully healed in 4 to 6 weeks, and a touch-up 6 weeks after the first session perfects the color and density.
              </p>
              <div className="in-heal-grid">
                {HEAL_SHOTS.map((shot) => (
                  <figure key={shot.src} className="in-zoom-wrap">
                    <button type="button" className="zoom" data-lb data-cap={shot.cap} aria-label={`Enlarge: ${shot.alt}`}>
                      <img {...responsive(shot.src, SLOT.small)} alt={shot.alt} loading="lazy" />
                      <ZoomIcon />
                    </button>
                    <figcaption>{shot.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {prep === 'cards' && (
        <>
          <section className="in-band in-bg-paper" id="prep" data-bg="paper" aria-labelledby="prep-h">
            <div className="w">
              <h2 className="h2" id="prep-h">
                Before your appointment
              </h2>
              <div className="in-hub-prep">
                <div className="in-hub-card">
                  <h3>Lash extensions</h3>
                  <dl className="in-readiness">
                    {LASH_PREP.map((item) => (
                      <div key={item.text}>
                        <dt>{item.key}</dt>
                        <dd>{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="in-hub-card">
                  <h3>Permanent makeup</h3>
                  <dl className="in-readiness">
                    {PMU_PREP.map((item) => (
                      <div key={item.text}>
                        <dt>{item.key}</dt>
                        <dd>{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div className="in-hub-find in-zoom-wrap" data-lb-set>
                <button
                  type="button"
                  className="zoom"
                  data-lb
                  data-cap="Finding the studio"
                  aria-label="Enlarge: The Lashed.Ink studio entrance with the name on the wall"
                >
                  <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.small)} alt="The Lashed.Ink studio entrance with the name on the wall" loading="lazy" />
                  <ZoomIcon />
                </button>
                <div>
                  <h3 style={{ font: '400 22px/1.2 var(--display)', marginBottom: '6px' }}>Finding the studio</h3>
                  <p style={{ color: 'var(--ink-2)' }}>3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.</p>
                </div>
                <a className="btn btn-line" href={DIRECTIONS_URL}>
                  Get directions
                </a>
              </div>
            </div>
          </section>

          <section className="in-band in-bg-sand" id="after" data-bg="sand" data-lb-set aria-labelledby="after-h">
            <div className="w">
              <h2 className="h2" id="after-h">
                After your appointment
              </h2>
              <p className="after-lead" style={{ marginTop: '16px' }}>
                Brows look darker and bolder at first, then soften as they heal. They’re fully healed in 4 to 6 weeks, and a touch-up 6 weeks after the first session perfects the color and density.
              </p>
              <div className="in-heal-grid">
                {HEAL_SHOTS.map((shot) => (
                  <figure key={shot.src} className="in-zoom-wrap in-heal-card">
                    <button type="button" className="zoom" data-lb data-cap={shot.cap} aria-label={`Enlarge: ${shot.alt}`}>
                      <img {...responsive(shot.src, SLOT.small)} alt={shot.alt} loading="lazy" />
                      <ZoomIcon />
                    </button>
                    <figcaption>
                      <strong>{shot.stage}</strong>
                      <span>{shot.cap}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {prep === 'split' && (
        <>
          <section className="in-band in-bg-sand" id="prep" data-bg="sand" aria-labelledby="prep-h">
            <div className="w in-split-sec">
              <div className="in-split-head">
                <h2 className="h2" id="prep-h">
                  Before your appointment
                </h2>
                <p style={{ marginTop: '12px', color: 'var(--ink-2)' }}>
                  Follow these steps so pigment settles evenly and lash retention stays strong.
                </p>
              </div>
              <div className="in-split-body">
                <div className="prep">
                  <div>
                    <h3>Lash extensions</h3>
                    <ul className="check">
                      {LASH_PREP.map((line) => (
                        <li key={line.text}>{line.text}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Permanent makeup</h3>
                    <ul className="check">
                      {PMU_PREP.map((line) => (
                        <li key={line.text}>{line.text}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="in-hub-find in-zoom-wrap" data-lb-set>
                  <button
                    type="button"
                    className="zoom"
                    data-lb
                    data-cap="Finding the studio"
                    aria-label="Enlarge: The Lashed.Ink studio entrance with the name on the wall"
                  >
                    <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.small)} alt="The Lashed.Ink studio entrance with the name on the wall" loading="lazy" />
                    <ZoomIcon />
                  </button>
                  <div>
                    <h3 style={{ font: '400 22px/1.2 var(--display)', marginBottom: '6px' }}>Finding the studio</h3>
                    <p style={{ color: 'var(--ink-2)' }}>3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.</p>
                  </div>
                  <a className="tl" href={DIRECTIONS_URL}>
                    Get directions
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="in-band in-bg-paper" id="after" data-bg="paper" data-lb-set aria-labelledby="after-h">
            <div className="w in-split-sec">
              <div className="in-split-head">
                <h2 className="h2" id="after-h">
                  After your appointment
                </h2>
                <p style={{ marginTop: '12px', color: 'var(--ink-2)' }}>
                  Brows look darker and bolder at first, then soften as they heal. They’re fully healed in 4 to 6 weeks, and a touch-up 6 weeks after the first session perfects the color and density.
                </p>
              </div>
              <div className="in-heal-grid">
                {HEAL_SHOTS.map((shot) => (
                  <figure key={shot.src} className="in-zoom-wrap">
                    <button type="button" className="zoom" data-lb data-cap={shot.cap} aria-label={`Enlarge: ${shot.alt}`}>
                      <img {...responsive(shot.src, SLOT.small)} alt={shot.alt} loading="lazy" />
                      <ZoomIcon />
                    </button>
                    <figcaption>{shot.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {prep === 'current' && (
        <div className="w info" data-bg="paper" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
          <nav className="toc" aria-label="On this page">
            <a href="#prep" className={activeToc === 'prep' ? 'on' : ''}>
              Before your appointment
            </a>
            <a href="#after" className={activeToc === 'after' ? 'on' : ''}>
              After your appointment
            </a>
            <a href="#faq" className={activeToc === 'faq' ? 'on' : ''}>
              Questions
            </a>
            <a href="#policies" className={activeToc === 'policies' ? 'on' : ''}>
              Policies
            </a>
            <a href="/contact">Ask me</a>
            <figure className="ask">
              <div className="arch">
                <img {...responsive('/images/d/tati-smile.jpg', SLOT.ask)} alt="Tatiana Herran" loading="lazy" />
              </div>
              <figcaption>
                {'Something not covered here? '}
                <a href="/contact">Send me a message.</a>
              </figcaption>
            </figure>
          </nav>
          <div>
            <section className="block" id="prep">
              <h2 className="h2">Before your appointment</h2>
              <div className="prep">
                <div>
                  <h3>Lash extensions</h3>
                  <ul className="check">
                    {LASH_PREP.map((line) => (
                      <li key={line.text}>{line.text}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Permanent makeup</h3>
                  <ul className="check">
                    {PMU_PREP.map((line) => (
                      <li key={line.text}>{line.text}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="find">
                <figure>
                  <div className="ph">
                    <img {...responsive('/images/instagram/studio/studio-01.jpg', SLOT.small)} alt="The Lashed.Ink studio entrance with the name on the wall" loading="lazy" />
                  </div>
                </figure>
                <div>
                  <h3>Finding the studio</h3>
                  <p>3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.</p>
                  <a className="tl" href={DIRECTIONS_URL}>
                    Get directions
                  </a>
                </div>
              </div>
            </section>
            <section className="block" id="after">
              <h2 className="h2">After your appointment</h2>
              <p className="after-lead">
                Brows look darker and bolder at first, then soften as they heal. They’re fully healed in 4 to 6 weeks, and a touch-up 6 weeks after the first session perfects the color and density.
              </p>
              <div className="heal">
                {HEAL_SHOTS.map((shot) => (
                  <figure key={shot.src}>
                    <div className="ph">
                      <img {...responsive(shot.src, SLOT.small)} alt={shot.alt} loading="lazy" />
                    </div>
                    <figcaption>{shot.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* =========================================================
          QUESTIONS (FAQ) OPTIONS (#faq)
          ========================================================= */}
      {faq === 'split' && (
        <section className="in-band in-bg-sand" id="faq" data-bg="sand" aria-labelledby="faq-h">
          <div className="w in-faq-split">
            <div className="in-faq-left">
              <h2 className="h2" id="faq-h">
                Questions
              </h2>
              <p>Common questions on healing, touch-ups, and timing.</p>
              <div className="acts">
                <a className="btn btn-ink" href="/contact">
                  Ask me
                </a>
              </div>
            </div>
            <div className="in-faq-list">
              {FAQ.map(({ q, a }) => {
                const isOpen = openFaq === q;
                return (
                  <div className="in-faq-row" key={q}>
                    <button
                      type="button"
                      className="in-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : q)}
                    >
                      <span>{q}</span>
                      <span className="in-faq-pm" aria-hidden="true"></span>
                    </button>
                    {isOpen && (
                      <div className="in-faq-ans in-refocus">
                        <p>{a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {faq === 'filter' && (
        <section className="in-band in-bg-paper" id="faq" data-bg="paper" aria-labelledby="faq-h">
          <div className="w">
            <div className="in-faq-filter-head">
              <div>
                <h2 className="h2" id="faq-h">
                  Questions
                </h2>
                <div className="in-filter-row" role="group" aria-label="Filter questions">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'timing', label: 'Timing & Healing' },
                      { id: 'comfort', label: 'Comfort & Prep' },
                      { id: 'longevity', label: 'Longevity' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className="in-pill"
                      aria-pressed={faqTopic === t.id}
                      onClick={() => setFaqTopic(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <a className="tl" href="/contact">
                Ask me a question
              </a>
            </div>
            <div className="in-faq-list in-refocus" key={faqTopic}>
              {filteredFaq.map(({ q, a }) => {
                const isOpen = openFaq === q;
                return (
                  <div className="in-faq-row" key={q}>
                    <button
                      type="button"
                      className="in-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : q)}
                    >
                      <span>{q}</span>
                      <span className="in-faq-pm" aria-hidden="true"></span>
                    </button>
                    {isOpen && (
                      <div className="in-faq-ans in-refocus">
                        <p>{a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {faq === 'grid' && (
        <section className="in-band in-bg-paper" id="faq" data-bg="paper" aria-labelledby="faq-h">
          <div className="w">
            <h2 className="h2" id="faq-h" style={{ marginBottom: '28px' }}>
              Questions
            </h2>
            <div className="in-hub-faq-grid">
              {[FAQ.slice(0, Math.ceil(FAQ.length / 2)), FAQ.slice(Math.ceil(FAQ.length / 2))].map((col, colIdx) => (
                <div className="in-hub-faq-col" key={colIdx}>
                  {col.map(({ q, a }) => {
                    const isOpen = openFaq === q;
                    return (
                      <div className="in-faq-row" key={q} data-q={q}>
                        <button
                          type="button"
                          className="in-faq-btn"
                          aria-expanded={isOpen}
                          onClick={(e) => toggleFaq(q, e.currentTarget)}
                        >
                          <span>{q}</span>
                          <span className="in-faq-pm" aria-hidden="true"></span>
                        </button>
                        {(isOpen || faqClosing === q) && (
                          <div className="in-faq-ans">
                            <p>{a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {faq === 'current' && (
        <section className="in-band in-bg-paper" id="faq" data-bg="paper" data-one aria-labelledby="faq-h">
          <div className="w">
            <h2 className="h2" id="faq-h" style={{ marginBottom: '28px' }}>
              Questions
            </h2>
            {FAQ.map(({ q, a }) => {
              const isOpen = openFaq === q;
              return (
                <details className={`qa ${isOpen ? 'is-open' : ''}`} key={q} open={isOpen}>
                  <summary
                    aria-expanded={isOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenFaq(isOpen ? null : q);
                    }}
                  >
                    <span>{q}</span>
                    <span className="pm" aria-hidden="true"></span>
                  </summary>
                  <p>{a}</p>
                </details>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================
          POLICIES OPTIONS (#policies)
          ========================================================= */}
      {policies === 'cocoa' && (
        <section className="in-band in-bg-sand" id="policies" data-bg="sand" aria-labelledby="pol-h">
          <div className="w">
            <h2 className="h2" id="pol-h">
              Policies
            </h2>
            <dl className="in-pol-grid">
              {POLICIES.map(({ name, text }) => (
                <div className="in-pol-item" key={name}>
                  <dt>{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {policies === 'ledger' && (
        <section className="in-band in-bg-sand" id="policies" data-bg="sand" aria-labelledby="pol-h">
          <div className="w">
            <h2 className="h2" id="pol-h">
              Policies
            </h2>
            <dl className="in-ledger-list">
              {POLICIES.map(({ name, text }) => (
                <div className="in-ledger-row" key={name}>
                  <dt>{name}</dt>
                  <dd className="in-ledger-callout">{POLICY_CALLOUTS[name] ?? ''}</dd>
                  <dd className="in-ledger-text">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {policies === 'cards' && (
        <section className="in-band in-bg-paper" id="policies" data-bg="paper" aria-labelledby="pol-h">
          <div className="w">
            <h2 className="h2" id="pol-h">
              Policies
            </h2>
            <dl className="in-pol-cards">
              {POLICIES.map(({ name, text }) => (
                <div className="in-pol-card" key={name}>
                  <dt>
                    <span>{name}</span>
                    {POLICY_CALLOUTS[name] && <small>{POLICY_CALLOUTS[name]}</small>}
                  </dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {policies === 'current' && (
        <section className="in-band in-bg-paper" id="policies" data-bg="paper" aria-labelledby="pol-h">
          <div className="w">
            <h2 className="h2" id="pol-h" style={{ marginBottom: '28px' }}>
              Policies
            </h2>
            <ul className="pol">
              {POLICIES.map(({ name, text }) => (
                <li key={name}>
                  <b>{name}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {showDock && !dockDismissed && (
        <aside className="opt-dock opt-dock-wide" aria-label="Info option switcher">
          <div className="opt-dock-row">
            <div className="opt-dock-groups">
              <div className="opt-group">
                <span>Hero</span>
                <div className="opt-pills">
                  {INFO_HERO_OPTIONS.map((v) => (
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
                      {v === 'index' ? 'Index' : v === 'cocoa-guide' ? 'Cocoa' : v === 'compact' ? 'Sticky' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>Prep</span>
                <div className="opt-pills">
                  {INFO_PREP_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={prep === v}
                      onClick={() => {
                        setPrep(v);
                        syncUrl({ prep: v });
                      }}
                    >
                      {v === 'tabs' ? 'Tabs' : v === 'cards' ? 'Cards' : v === 'split' ? 'Split' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>FAQ</span>
                <div className="opt-pills">
                  {INFO_FAQ_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={faq === v}
                      onClick={() => {
                        setFaq(v);
                        syncUrl({ faq: v });
                      }}
                    >
                      {v === 'split' ? 'Split' : v === 'filter' ? 'Filter' : v === 'grid' ? 'Grid' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>Policies</span>
                <div className="opt-pills">
                  {INFO_POLICIES_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={policies === v}
                      onClick={() => {
                        setPolicies(v);
                        syncUrl({ policies: v });
                      }}
                    >
                      {v === 'cocoa' ? 'Cocoa' : v === 'ledger' ? 'Ledger' : v === 'cards' ? 'Cards' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              {prep === 'tabs' && (
                <div className="opt-group">
                  <span>Studio card</span>
                  <div className="opt-pills">
                    {INFO_FIND_OPTIONS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className="opt-pill"
                        aria-pressed={find === v}
                        onClick={() => {
                          setFind(v);
                          syncUrl({ find: v });
                        }}
                      >
                        {FIND_LABELS[v]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="opt-dock-links">
              <a className="opt-dock-link" href="/compare?page=info">
                Compare side-by-side
              </a>
              <button type="button" className="opt-dock-close" aria-label="Hide option bar" onClick={() => setDockDismissed(true)}>
                ×
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
