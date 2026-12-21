'use client';

import React, { useEffect, useRef, useState } from 'react';
import { responsive, SLOT } from '@/lib/responsive';

export const ABOUT_HERO_OPTIONS = ['editorial', 'cinema', 'atelier', 'current'] as const;
export const ABOUT_STORY_OPTIONS = ['manifesto', 'sticky', 'pillars', 'current'] as const;
export const ABOUT_WORK_OPTIONS = ['reel', 'lookbook', 'spotlight', 'current'] as const;

export type AboutHeroOpt = (typeof ABOUT_HERO_OPTIONS)[number];
export type AboutStoryOpt = (typeof ABOUT_STORY_OPTIONS)[number];
export type AboutWorkOpt = (typeof ABOUT_WORK_OPTIONS)[number];

// The text under "One artist, private studio..." (2026-12-17), at /about?bio=. Home's Tatiana section now carries Tati's
// bio (owner's pick), so About says what Home doesn't: how an appointment goes and where. The owner found detail (three
// long parts) too much and asked for a happy medium, a few versions to pick from (2026-12-17). Facts only, from the site
// (Info FAQ and policies), her Square booking page (free consultation "so that I can make sure you are a good
// candidate", by phone if no previous permanent makeup) and the owner (seven-plus years). Nothing about her training or
// background is public, so none of these invent it. short is the default (owner picked it, 2026-12-17; was current).
const ABOUT_BIO_DEFAULT = 'short';
type Part = { h: string; p: string };
export const ABOUT_BIO = {
  current: { kind: 'paras', text: [
    'I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver. Every appointment is one-on-one, and I take the time to get the shape, density and healed color right.',
    'Every lash set is mapped to your eye shape and natural lash health, and every permanent makeup service starts with a free consultation so we can look at your skin, tone and any older work before booking.',
  ] },
  // two short paragraphs, no titles: how it starts, then where and who you'll see
  short: { kind: 'paras', text: [
    'Permanent makeup starts with a free consultation, in person or by phone, so I can check it’s right for your skin and see any older work. On the day, I map the shape to your features before any pigment goes in.',
    'I work from a private suite on South Bannock Street in Denver, one client at a time. Between touch-ups and lash fills, some of my clients have been coming back for years, so you’ll get to know me.',
  ] },
  // three titled parts, one or two sentences each (detail, cut to a third)
  titled: { kind: 'parts', parts: [
    { h: 'Me', p: 'I’m Tati. I’ve done lashes and permanent makeup for more than seven years, and some clients have been with me for years.' },
    { h: 'How I work', p: 'Permanent makeup starts with a free consultation, and I map every brow to your features before any pigment goes in.' },
    { h: 'The studio', p: 'A private suite on South Bannock Street in Denver. One client at a time, by appointment.' },
  ] },
  // a first permanent makeup visit in three steps
  steps: { kind: 'parts', parts: [
    { h: 'First, a consultation', p: 'Free, in person or by phone, so I can check permanent makeup is right for your skin and see any older work.' },
    { h: 'On the day', p: 'I map the shape to your features before any pigment goes in. Numbing cream keeps you comfortable.' },
    { h: 'Six weeks later', p: 'A touch-up perfects the color and density. After that, a yearly touch-up keeps it looking its best.' },
  ] },
  // one paragraph, set larger, spoken to someone new to it
  letter: { kind: 'letter', text: [
    'New to permanent makeup? We start with a free consultation, in person or by phone, and most clients say it feels no worse than tweezing. I work from a private suite on South Bannock Street in Denver, one client at a time, so you have my full attention from start to finish.',
  ] },
  // the first try, three long titled parts (owner: a little too much), kept to compare
  detail: { kind: 'parts', wide: true, parts: [
    { h: 'Me', p: 'I’m Tati, a licensed esthetician. I’ve been doing lashes and permanent makeup for more than seven years, and some of my clients have been coming to me for years. I work anywhere from soft and natural to bold and dramatic, as long as it suits you.' },
    { h: 'What goes into it', p: 'Permanent makeup starts with a free consultation to look at your skin, tone and any older work. On the day, I map your brows to your features before any pigment goes in, with numbing cream to keep you comfortable. A first session takes 2 to 3 hours, and a touch-up 6 weeks later perfects the color. Lash sets are mapped to your eye shape.' },
    { h: 'The studio', p: 'I work from a private studio suite on South Bannock Street in Denver, by appointment only and one client at a time, so it’s just the two of us, and a pink neon sign that reads “This is where the magic happens.”' },
  ] },
} as const satisfies Record<string, { kind: 'paras' | 'letter'; text: readonly string[] } | { kind: 'parts'; wide?: boolean; parts: readonly Part[] }>;
export const ABOUT_BIO_OPTIONS = ['current', 'short', 'titled', 'steps', 'letter', 'detail'] as const;
const ABOUT_BIO_LABELS: Record<(typeof ABOUT_BIO_OPTIONS)[number], string> = { current: 'Curr', short: 'Short', titled: 'Titled', steps: 'Steps', letter: 'Letter', detail: 'Detail' };
export type AboutBio = (typeof ABOUT_BIO_OPTIONS)[number];

const BOOKING_URL = 'https://squareup.com/appointments/book/ZD47SF4KTBRZS';

const pick = <T extends readonly string[]>(
  val: string | null,
  allowed: T,
  fallback: T[number]
): T[number] => (val && (allowed as readonly string[]).includes(val) ? (val as T[number]) : fallback);

const AT_WORK = [
  { src: '/images/instagram/lashes/lash-05.jpg', alt: 'Lashes being placed with tweezers over under-eye pads', cap: 'Lashes placed with tweezers' },
  { src: '/images/instagram/brows/brow-15.jpg', alt: 'Brow mapped with string, then the finished brow', cap: 'Brow mapping, then the finished brow' },
  { src: '/images/instagram/lashes/lash-22.jpg', alt: 'Client resting with eyes closed on under-eye pads during a lash set', cap: 'Eyes rest closed on pads' },
  { src: '/images/instagram/brows/brow-72.jpg', alt: 'Brushing finished brows with a spoolie', cap: 'Brushing the brows', pos: '80% 50%' },
  { src: '/images/instagram/lashes/lash-08.jpg', alt: 'A fresh lash set brushed through with a spoolie', cap: 'Brushing through a fresh set' },
  { src: '/images/instagram/studio/studio-02.jpg', alt: 'A drawn brow beside a permanent makeup machine', cap: 'A brow sketch and the machine' },
  { src: '/images/instagram/lashes/lash-69.jpg', alt: 'A lash set from above on under-eye pads', cap: 'On under-eye pads' },
  { src: '/images/instagram/lashes/lash-77.jpg', alt: 'Brushing the brow with a spoolie after a lash set', cap: 'Brushing through' },
  { src: '/images/instagram/lashes/lash-68.jpg', alt: 'Lid lifted to show volume fans, on an under-eye pad', cap: 'Checking the fans' },
  { src: '/images/instagram/lashes/lash-70.jpg', alt: 'A lash set on pads, then finished', cap: 'On pads, then finished' },
] as const;

const STUDIO_PILLARS = [
  {
    title: 'Private one-on-one',
    text: 'Every appointment is one-on-one in a quiet Denver suite, with time to get the shape and healed color right.',
  },
  {
    title: 'Mapped to your natural lashes',
    text: 'Every lash set is mapped to your eye shape and natural lash health, never a one-size-fits-all curl.',
  },
  {
    title: 'Free PMU consultation',
    text: 'Every permanent makeup service starts with a free consultation so we can look at your skin, tone and any older work before booking.',
  },
] as const;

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

export default function AboutExperience() {
  const [hero, setHero] = useState<AboutHeroOpt>('atelier');
  const [story, setStory] = useState<AboutStoryOpt>('manifesto');
  const [work, setWork] = useState<AboutWorkOpt>('reel');
  const [bio, setBio] = useState<AboutBio>(ABOUT_BIO_DEFAULT);
  const [showDock, setShowDock] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);
  const [spotIdx, setSpotIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const workTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const hasExplicit =
      sp.has('hero') || sp.has('story') || sp.has('work') || sp.has('bio') || sp.get('compare') === '1';

    setHero(pick(sp.get('hero'), ABOUT_HERO_OPTIONS, 'atelier'));
    setStory(pick(sp.get('story'), ABOUT_STORY_OPTIONS, 'manifesto'));
    setWork(pick(sp.get('work'), ABOUT_WORK_OPTIONS, 'reel'));
    setBio(pick(sp.get('bio'), ABOUT_BIO_OPTIONS, ABOUT_BIO_DEFAULT));
    if (sp.get('switch') !== 'off' && hasExplicit) {
      setShowDock(true);
    }
  }, []);

  const syncUrl = (next: { hero?: AboutHeroOpt; story?: AboutStoryOpt; work?: AboutWorkOpt }) => {
    const h = next.hero ?? hero;
    const s = next.story ?? story;
    const w = next.work ?? work;
    const sp = new URLSearchParams(window.location.search);
    sp.set('hero', h);
    sp.set('story', s);
    sp.set('work', w);
    if (showDock) sp.set('compare', '1');
    window.history.replaceState(null, '', `${window.location.pathname}?${sp.toString()}${window.location.hash}`);
  };

  useEffect(() => {
    const t = window.setTimeout(() => {
      window.dispatchEvent(new Event('dplus:layout'));
      window.dispatchEvent(new Event('dplus:nav'));
    }, 30);
    return () => window.clearTimeout(t);
  }, [hero, story, work, bio]);

  // GSAP portrait drift, cinema pullback, manifesto brighten, lookbook offset parallax
  useEffect(() => {
    const win = window as Window & {
      gsap?: {
        fromTo: (t: Element, from: Record<string, unknown>, to: Record<string, unknown>) => void;
        to: (t: Element, vars: Record<string, unknown>) => void;
        context: (fn: () => void, scope?: Element) => { revert: () => void };
      };
      ScrollTrigger?: unknown;
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !win.gsap || !win.ScrollTrigger || !rootRef.current) return;

    const ctx = win.gsap.context(() => {
      const img = rootRef.current?.querySelector('#tatiImg');
      const port = rootRef.current?.querySelector('#portrait');
      if (img && port && (port.closest('section') as HTMLElement | null)?.offsetParent !== null) {
        win.gsap?.to(img, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: { trigger: port, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
      const cinMedia = rootRef.current?.querySelector('.ab-cin-media');
      if (cinMedia && (cinMedia.closest('section') as HTMLElement | null)?.offsetParent !== null) {
        win.gsap?.fromTo(
          cinMedia,
          { scale: 1.05 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.ab-cin-hero', start: 'top top', end: 'bottom top', scrub: true },
          }
        );
      }
      const say = rootRef.current?.querySelector('.ab-ed-say');
      if (say) {
        win.gsap?.fromTo(
          say,
          { opacity: 0.45 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: say, start: 'top 85%', end: 'top 45%', scrub: true },
          }
        );
      }
      if (work === 'lookbook' && window.matchMedia('(min-width: 901px)').matches) {
        rootRef.current?.querySelectorAll('.ab-lbk-sub').forEach((el) => {
          win.gsap?.fromTo(
            el,
            { y: 18 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: { trigger: el.closest('.ab-lbk-pair') ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });
      }
    }, rootRef.current);
    return () => ctx.revert();
  }, [hero, story, work]);

  const scrollWork = (dir: -1 | 1) => {
    const el = workTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, Math.round(el.clientWidth * 0.72)), behavior: 'smooth' });
  };

  const activeWork = AT_WORK[spotIdx] ?? AT_WORK[0];

  return (
    <div ref={rootRef} className="w">
      {/* =========================================================
          HERO OPTIONS (All Dark Theme)
          ========================================================= */}
      {hero === 'editorial' && (
        <section className="ab-ed-hero" aria-labelledby="h1">
          <div className="ab-ed-copy">
            <h1 className="h1" id="h1">
              Tatiana
              <br />
              Herran
            </h1>
            <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            <div className="acts">
              <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                Book with me
              </a>
              <a className="btn btn-line" href="/services">
                See services
              </a>
            </div>
          </div>
          <figure className="ab-ed-portrait" id="portrait">
            <div className="arch">
              <img id="tatiImg" {...responsive('/images/d/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" />
            </div>
          </figure>
        </section>
      )}

      {hero === 'cinema' && (
        <section className="ab-cin-hero" aria-labelledby="h1">
          <div className="ab-cin-media" id="portrait">
            <img id="tatiImg" {...responsive('/images/d/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" />
          </div>
          <div className="ab-cin-scrim" aria-hidden="true" />
          <div className="ab-cin-copy">
            <h1 className="h1" id="h1">
              Tatiana
              <br />
              Herran
            </h1>
            <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
          </div>
        </section>
      )}

      {hero === 'atelier' && (
        <>
          <section className="ab-center-hero ab-hero-desktop" aria-labelledby="h1">
            <div className="ab-center-head">
              <h1 className="h1" id="h1">
                Tatiana Herran
              </h1>
              <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            </div>
            <div className="ab-center-stage">
              <span className="ab-center-note">Private studio</span>
              <figure className="ab-center-arch" id="portrait">
                <div className="arch">
                  <img id="tatiImg" {...responsive('/images/d/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" />
                </div>
              </figure>
              <span className="ab-center-note r">Denver, CO</span>
            </div>
          </section>
          <section className="ab-cin-hero ab-hero-mobile" aria-labelledby="h1-m">
            <div className="ab-cin-media">
              <img {...responsive('/images/d/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" />
            </div>
            <div className="ab-cin-scrim" aria-hidden="true" />
            <div className="ab-cin-copy">
              <p className="h1" id="h1-m">
                Tatiana
                <br />
                Herran
              </p>
              <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            </div>
          </section>
        </>
      )}

      {hero === 'current' && (
        <section className="ab" aria-labelledby="h1">
          <div>
            <h1 className="h1" id="h1">
              Tatiana
              <br />
              Herran
            </h1>
            <div className="rule draw" style={{ marginTop: '40px' }} aria-hidden="true"></div>
            <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
          </div>
          <figure className="portrait" id="portrait">
            <div className="arch">
              <img id="tatiImg" {...responsive('/images/d/tati-smile.jpg', SLOT.portraitV2)} alt="Tatiana Herran in her studio" />
            </div>
          </figure>
        </section>
      )}

      {/* =========================================================
          STORY & STUDIO OPTIONS
          ========================================================= */}
      {story === 'manifesto' && (
        <>
          <section className="ab-ed-say-band" aria-label="My story">
            <p className="ab-ed-say">One artist, private studio, by appointment in Denver, Colorado.</p>
            {(() => {
              const v = ABOUT_BIO[bio];
              if (v.kind === 'parts')
                return (
                  <div className={`ab-ed-story ab-ed-detail${'wide' in v && v.wide ? ' is-wide' : ''}`}>
                    {v.parts.map((x) => (
                      <div key={x.h}>
                        <h2>{x.h}</h2>
                        <p>{x.p}</p>
                      </div>
                    ))}
                  </div>
                );
              return (
                <div className={`ab-ed-story${v.kind === 'letter' ? ' ab-ed-letter' : ''}`}>
                  {v.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              );
            })()}
          </section>
          <section className="ab-ed-studio" data-lb-set aria-label="The studio">
            <figure className="a in-zoom-wrap">
              <button type="button" className="zoom ph" data-lb data-cap="The studio in Denver" aria-label="Enlarge: Tati getting ready for a lash appointment in the studio">
                <img {...responsive('/images/d/tati-gloves.jpg', SLOT.studioV2)} alt="Tati getting ready for a lash appointment in the studio" loading="lazy" />
                <ZoomIcon />
              </button>
              <figcaption>The studio in Denver</figcaption>
            </figure>
            <figure className="b in-zoom-wrap">
              <button type="button" className="zoom ph" data-lb data-cap="The studio" aria-label="Enlarge: Pink neon sign in the studio reading This is where the magic happens">
                <img {...responsive('/images/d/neon-sign.jpg', SLOT.studioV2)} alt="Pink neon sign in the studio reading This is where the magic happens" loading="lazy" />
                <ZoomIcon />
              </button>
              <figcaption>The neon sign in the studio</figcaption>
            </figure>
          </section>
        </>
      )}

      {story === 'sticky' && (
        <section className="ab-sticky-band" aria-label="My story and studio">
          <div className="ab-sticky-left">
            <p className="say">One artist, private studio, by appointment in Denver.</p>
            <p className="ab-sticky-note">Licensed esthetician in Denver.</p>
            <div className="acts" style={{ marginTop: '24px' }}>
              <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                Book with me
              </a>
              <a className="btn btn-line" href="/services">
                See services
              </a>
            </div>
          </div>
          <div className="ab-sticky-right">
            <div className="ab-sticky-prose">
              <p>
                I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver. Every appointment is one-on-one, and I take the time to get the shape, density and healed color right.
              </p>
              <p>
                Every lash set is mapped to your eye shape and natural lash health, and every permanent makeup service starts with a free consultation so we can look at your skin, tone and any older work before booking.
              </p>
            </div>
            <div className="ab-sticky-photos" data-lb-set>
              <figure className="in-zoom-wrap">
                <button type="button" className="zoom ph" data-lb data-cap="The studio in Denver" aria-label="Enlarge: Tati getting ready for a lash appointment in the studio">
                  <img {...responsive('/images/d/tati-gloves.jpg', SLOT.studioV2)} alt="Tati getting ready for a lash appointment in the studio" loading="lazy" />
                  <ZoomIcon />
                </button>
                <figcaption>The studio in Denver</figcaption>
              </figure>
              <figure className="in-zoom-wrap">
                <button type="button" className="zoom ph" data-lb data-cap="The studio" aria-label="Enlarge: Pink neon sign in the studio reading This is where the magic happens">
                  <img {...responsive('/images/d/neon-sign.jpg', SLOT.studioV2)} alt="Pink neon sign in the studio reading This is where the magic happens" loading="lazy" />
                  <ZoomIcon />
                </button>
                <figcaption>The neon sign in the studio</figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      {story === 'pillars' && (
        <section className="ab-pillars-band" aria-label="Studio approach">
          <div className="ab-pillars-grid">
            {STUDIO_PILLARS.map((item) => (
              <div className="ab-pillar" key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="ab-ed-studio" data-lb-set aria-label="The studio">
            <figure className="a in-zoom-wrap">
              <button type="button" className="zoom ph" data-lb data-cap="The studio in Denver" aria-label="Enlarge: Tati getting ready for a lash appointment in the studio">
                <img {...responsive('/images/d/tati-gloves.jpg', SLOT.studioV2)} alt="Tati getting ready for a lash appointment in the studio" loading="lazy" />
                <ZoomIcon />
              </button>
              <figcaption>The studio in Denver</figcaption>
            </figure>
            <figure className="b in-zoom-wrap">
              <button type="button" className="zoom ph" data-lb data-cap="The studio" aria-label="Enlarge: Pink neon sign in the studio reading This is where the magic happens">
                <img {...responsive('/images/d/neon-sign.jpg', SLOT.studioV2)} alt="Pink neon sign in the studio reading This is where the magic happens" loading="lazy" />
                <ZoomIcon />
              </button>
              <figcaption>The neon sign in the studio</figcaption>
            </figure>
          </div>
        </section>
      )}

      {story === 'current' && (
        <>
          <section className="story" aria-label="My story">
            <p className="say">One artist, private studio, by appointment in Denver.</p>
            <div className="txt">
              <p>
                I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver. Every appointment is one-on-one, and I take the time to get the shape, density and healed color right.
              </p>
              <p>
                Every lash set is mapped to your eye shape and natural lash health, and every permanent makeup service starts with a free consultation so we can look at your skin, tone and any older work before booking.
              </p>
              <div className="acts">
                <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                  Book with me
                </a>
                <a className="btn btn-line" href="/services">
                  See services
                </a>
              </div>
            </div>
          </section>
          <section className="studio" aria-label="The studio">
            <figure className="a rise">
              <div className="ph">
                <img {...responsive('/images/d/tati-gloves.jpg', SLOT.studioV2)} alt="Tati getting ready for a lash appointment in the studio" loading="lazy" />
              </div>
              <figcaption>The studio in Denver</figcaption>
            </figure>
            <figure className="b rise">
              <div className="ph">
                <img {...responsive('/images/d/neon-sign.jpg', SLOT.studioV2)} alt="Pink neon sign in the studio reading This is where the magic happens" loading="lazy" />
              </div>
              <figcaption>The neon sign in the studio</figcaption>
            </figure>
          </section>
        </>
      )}

      {/* =========================================================
          AT WORK OPTIONS
          ========================================================= */}
      {work === 'reel' && (
        <section className="ab-work-band" data-lb-set aria-labelledby="work-h">
          <div className="ab-work-head">
            <h2 className="h3" id="work-h">
              At work
            </h2>
            <div className="ab-work-arrows">
              <button type="button" className="ib in-arrow-btn" aria-label="Scroll work photos left" onClick={() => scrollWork(-1)}>
                <ChevronLeft />
              </button>
              <button type="button" className="ib in-arrow-btn" aria-label="Scroll work photos right" onClick={() => scrollWork(1)}>
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="ab-work-track" ref={workTrackRef} tabIndex={0} role="region" aria-label="Photos of me at work">
            <div className="ab-work-row">
              {AT_WORK.map((item) => (
                <figure key={item.src} className="in-zoom-wrap">
                  <button type="button" className="zoom ph" data-lb data-cap={item.cap} aria-label={`Enlarge: ${item.alt}`}>
                    <img
                      {...responsive(item.src, SLOT.work)}
                      alt={item.alt}
                      loading="lazy"
                      style={'pos' in item && item.pos ? { objectPosition: item.pos } : undefined}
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

      {work === 'lookbook' && (
        <section className="ab-work-band" data-lb-set aria-labelledby="work-h">
          <h2 className="h3" id="work-h" style={{ marginBottom: '28px' }}>
            At work
          </h2>
          <div className="ab-lbk-grid">
            {[0, 2, 4, 6, 8].map((startIdx) => {
              const first = AT_WORK[startIdx];
              const second = AT_WORK[startIdx + 1];
              const flip = (startIdx / 2) % 2 === 1;
              return (
                <div className={`ab-lbk-pair ${flip ? 'is-flip' : ''}`} key={first.src}>
                  <figure className="ab-lbk-main in-zoom-wrap">
                    <button type="button" className="zoom ph" data-lb data-cap={first.cap} aria-label={`Enlarge: ${first.alt}`}>
                      <img
                        {...responsive(first.src, SLOT.work)}
                        alt={first.alt}
                        loading="lazy"
                        style={'pos' in first && first.pos ? { objectPosition: first.pos } : undefined}
                      />
                      <ZoomIcon />
                    </button>
                    <figcaption>{first.cap}</figcaption>
                  </figure>
                  {second && (
                    <figure className="ab-lbk-sub in-zoom-wrap">
                      <button type="button" className="zoom ph" data-lb data-cap={second.cap} aria-label={`Enlarge: ${second.alt}`}>
                        <img
                          {...responsive(second.src, SLOT.work)}
                          alt={second.alt}
                          loading="lazy"
                          style={'pos' in second && second.pos ? { objectPosition: second.pos } : undefined}
                        />
                        <ZoomIcon />
                      </button>
                      <figcaption>{second.cap}</figcaption>
                    </figure>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {work === 'spotlight' && (
        <section className="ab-work-band" data-lb-set aria-labelledby="work-h">
          <div className="ab-work-head">
            <h2 className="h3" id="work-h">
              At work
            </h2>
            <div className="ab-work-arrows">
              <button
                type="button"
                className="ib in-arrow-btn"
                aria-label="Previous work photo"
                onClick={() => setSpotIdx((i) => (i - 1 + AT_WORK.length) % AT_WORK.length)}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                className="ib in-arrow-btn"
                aria-label="Next work photo"
                onClick={() => setSpotIdx((i) => (i + 1) % AT_WORK.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="ab-spot-grid">
            <div className="ab-spot-stage in-refocus" key={activeWork.src}>
              <button
                type="button"
                className="zoom arch ab-spot-arch"
                data-lb
                data-cap={activeWork.cap}
                aria-label={`Enlarge: ${activeWork.alt}`}
              >
                <img
                  {...responsive(activeWork.src, SLOT.work)}
                  alt={activeWork.alt}
                  style={'pos' in activeWork && activeWork.pos ? { objectPosition: activeWork.pos } : undefined}
                />
                <ZoomIcon />
              </button>
              <div className="ab-spot-meta">
                <span>{activeWork.cap}</span>
                <span className="sv-count">
                  {spotIdx + 1} / {AT_WORK.length}
                </span>
              </div>
            </div>
            <div className="ab-spot-thumbs" role="group" aria-label="Select process photo">
              {AT_WORK.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  className="ab-spot-thumb"
                  aria-pressed={spotIdx === idx}
                  aria-label={item.cap}
                  onClick={() => setSpotIdx(idx)}
                >
                  <img
                    {...responsive(item.src, SLOT.work)}
                    alt={item.alt}
                    loading="lazy"
                    style={'pos' in item && item.pos ? { objectPosition: item.pos } : undefined}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {work === 'current' && (
        <section className="work" aria-labelledby="work-h">
          <h2 className="h3" id="work-h">
            At work
          </h2>
          <div className="work-row" tabIndex={0} role="region" aria-label="Photos of me at work">
            {AT_WORK.map((item) => (
              <figure key={item.src}>
                <div className="ph">
                  <img
                    {...responsive(item.src, SLOT.work)}
                    alt={item.alt}
                    loading="lazy"
                    style={'pos' in item && item.pos ? { objectPosition: item.pos } : undefined}
                  />
                </div>
                <figcaption>{item.cap}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="facts">
        <div>
          <b>The studio</b>
          3333 S Bannock St, Suite 425, Englewood. Private and by appointment only.
        </div>
        <div>
          <b>Consultations</b>
          Every permanent makeup service starts with a free consultation, in person or by phone.
        </div>
        <div>
          <b>Questions</b>
          <a href="/info">Read the FAQ</a>
          {' or '}
          <a href="/contact">send a message</a>.
        </div>
      </div>

      {showDock && !dockDismissed && (
        <aside className="opt-dock" aria-label="About option switcher">
          <div className="opt-dock-row">
            <div className="opt-dock-groups">
              <div className="opt-group">
                <span>Hero</span>
                <div className="opt-pills">
                  {ABOUT_HERO_OPTIONS.map((v) => (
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
                      {v === 'editorial' ? 'Split Arch' : v === 'cinema' ? 'Full-Bleed' : v === 'atelier' ? 'Centered' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <span>Story</span>
                <div className="opt-pills">
                  {ABOUT_STORY_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={story === v}
                      onClick={() => {
                        setStory(v);
                        syncUrl({ story: v });
                      }}
                    >
                      {v === 'manifesto' ? 'Manifesto' : v === 'sticky' ? 'Sticky' : v === 'pillars' ? 'Pillars' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
              {story === 'manifesto' && (
                <div className="opt-group">
                  <span>Bio</span>
                  <div className="opt-pills">
                    {ABOUT_BIO_OPTIONS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className="opt-pill"
                        aria-pressed={bio === v}
                        onClick={() => {
                          setBio(v);
                          const sp = new URLSearchParams(window.location.search);
                          sp.set('bio', v);
                          window.history.replaceState(null, '', `${window.location.pathname}?${sp.toString()}${window.location.hash}`);
                        }}
                      >
                        {ABOUT_BIO_LABELS[v]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="opt-group">
                <span>At Work</span>
                <div className="opt-pills">
                  {ABOUT_WORK_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="opt-pill"
                      aria-pressed={work === v}
                      onClick={() => {
                        setWork(v);
                        syncUrl({ work: v });
                      }}
                    >
                      {v === 'reel' ? 'Reel' : v === 'lookbook' ? 'Lookbook' : v === 'spotlight' ? 'Spotlight' : 'Curr'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="opt-dock-links">
              <a className="opt-dock-link" href="/compare?page=about">
                Compare side-by-side
              </a>
              <button type="button" className="opt-dock-close" aria-label="Hide option bar" onClick={() => setDockDismissed(true)}>
                ×
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
