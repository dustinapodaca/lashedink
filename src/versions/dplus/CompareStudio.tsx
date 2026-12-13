'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  HERO_OPTIONS,
  PROOF_OPTIONS,
  RESULTS_OPTIONS,
  SERVICES_OPTIONS,
  type HeroOpt,
  type ProofOpt,
  type ResultsOpt,
  type ServicesOpt,
} from './HomeExperience';
import {
  SVC_BEFORE_OPTIONS,
  SVC_GROUPS_OPTIONS,
  SVC_HERO_OPTIONS,
  SVC_RESULTS_OPTIONS,
  type SvcBeforeOpt,
  type SvcGroupsOpt,
  type SvcHeroOpt,
  type SvcResultsOpt,
} from './ServicesExperience';
import {
  ABOUT_HERO_OPTIONS,
  ABOUT_STORY_OPTIONS,
  ABOUT_WORK_OPTIONS,
  type AboutHeroOpt,
  type AboutStoryOpt,
  type AboutWorkOpt,
} from './AboutExperience';
import {
  INFO_FAQ_OPTIONS,
  INFO_HERO_OPTIONS,
  INFO_POLICIES_OPTIONS,
  INFO_PREP_OPTIONS,
  type InfoFaqOpt,
  type InfoHeroOpt,
  type InfoPoliciesOpt,
  type InfoPrepOpt,
} from './InfoExperience';
import { CONTACT_OPTIONS, type ContactOpt } from './ContactExperience';

type ComparePageKind = 'home' | 'services' | 'about' | 'info' | 'contact' | 'nav';

type NavOpt = 'atelier' | 'arch' | 'editorial';
type NavConfig = { mnav: NavOpt };
const NAV_OPTIONS: readonly NavOpt[] = ['atelier', 'arch', 'editorial'];

type HomeConfig = {
  hero: HeroOpt;
  results: ResultsOpt;
  services: ServicesOpt;
  proof: ProofOpt;
};

type ServicesConfig = {
  hero: SvcHeroOpt;
  groups: SvcGroupsOpt;
  results: SvcResultsOpt;
  before: SvcBeforeOpt;
};

type AboutConfig = {
  hero: AboutHeroOpt;
  story: AboutStoryOpt;
  work: AboutWorkOpt;
};

type InfoConfig = {
  hero: InfoHeroOpt;
  prep: InfoPrepOpt;
  faq: InfoFaqOpt;
  policies: InfoPoliciesOpt;
};

type ContactConfig = {
  layout: ContactOpt;
};

type AnyConfig = HomeConfig | ServicesConfig | AboutConfig | InfoConfig | ContactConfig | NavConfig;

const HOME_PRESETS: { id: string; label: string; config: HomeConfig }[] = [
  {
    id: 'cinema-pick',
    label: 'Recommended: Arch+ · Marquee · Cinema Services · Rail',
    config: { hero: 'logo-arch', results: 'marquee', services: 'cinema', proof: 'rail' },
  },
  {
    id: 'sheets-pick',
    label: 'Stacking Sheets: Mono Arch · Marquee · Sheets Services · Rail',
    config: { hero: 'logo-mono', results: 'marquee', services: 'sheets', proof: 'rail' },
  },
  {
    id: 'gallery-pick',
    label: 'Lookbook Gallery: Triptych · Marquee · Gallery Services · Rail',
    config: { hero: 'logo-triptych', results: 'marquee', services: 'gallery', proof: 'rail' },
  },
  {
    id: 'current',
    label: 'Current Baseline (Original)',
    config: { hero: 'current', results: 'current', services: 'current', proof: 'current' },
  },
];

const SERVICES_PRESETS: { id: string; label: string; config: ServicesConfig }[] = [
  {
    id: 'svc-lookbook-tabs',
    label: 'Lookbook Tabs (Default): Split Arch · Lookbook Tabs · Rail · Cards',
    config: { hero: 'split-arch', groups: 'lookbook-tabs', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-lookbook-folio',
    label: 'Lookbook Folio: Diptych · Folio · Rail · Cards',
    config: { hero: 'diptych', groups: 'lookbook-folio', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-lookbook-deck',
    label: 'Visual Deck: Diptych · Visual Deck · Rail · Cards',
    config: { hero: 'diptych', groups: 'lookbook-deck', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-tabs-spread',
    label: 'Studio Tabs: Diptych · Studio Tabs · Rail · Cards',
    config: { hero: 'diptych', groups: 'tabs-spread', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-lookbook-spread',
    label: 'Editorial Lookbook: Diptych · Lookbook · Rail · Cards',
    config: { hero: 'diptych', groups: 'lookbook-spread', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-stage',
    label: 'Sticky Stage: Split Arch · Stage · Rail · Cards',
    config: { hero: 'split-arch', groups: 'stage', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-cocoa',
    label: 'Cocoa Cards: Cocoa · Cards · Rail · Cards',
    config: { hero: 'cocoa-cinema', groups: 'cards', results: 'rail', before: 'cards' },
  },
  {
    id: 'svc-current',
    label: 'Current Baseline (Original)',
    config: { hero: 'current', groups: 'current', results: 'current', before: 'current' },
  },
];

const ABOUT_PRESETS: { id: string; label: string; config: AboutConfig }[] = [
  {
    id: 'ab-default',
    label: 'Default: Centered / Cinema · Manifesto · Reel',
    config: { hero: 'atelier', story: 'manifesto', work: 'reel' },
  },
  {
    id: 'ab-editorial',
    label: 'Editorial Dark: Split Arch · Manifesto · Reel',
    config: { hero: 'editorial', story: 'manifesto', work: 'reel' },
  },
  {
    id: 'ab-cinema',
    label: 'Cinema Spotlight: Full-Bleed · Sticky · Spotlight',
    config: { hero: 'cinema', story: 'sticky', work: 'spotlight' },
  },
  {
    id: 'ab-atelier',
    label: 'Atelier Pillars: Centered · Pillars · Lookbook',
    config: { hero: 'atelier', story: 'pillars', work: 'lookbook' },
  },
  {
    id: 'ab-current',
    label: 'Current Baseline (Original)',
    config: { hero: 'current', story: 'current', work: 'current' },
  },
];

const INFO_PRESETS: { id: string; label: string; config: InfoConfig }[] = [
  {
    id: 'in-default',
    label: 'Default: Cocoa · Tabs · Grid · Cocoa',
    config: { hero: 'cocoa-guide', prep: 'tabs', faq: 'grid', policies: 'cocoa' },
  },
  {
    id: 'in-chapters',
    label: 'Guided Chapters: Index · Tabs · Split · Cocoa',
    config: { hero: 'index', prep: 'tabs', faq: 'split', policies: 'cocoa' },
  },
  {
    id: 'in-cocoa',
    label: 'Cocoa Guide + Filter: Cocoa · Split · Filter · Ledger',
    config: { hero: 'cocoa-guide', prep: 'split', faq: 'filter', policies: 'ledger' },
  },
  {
    id: 'in-hub',
    label: 'Quick Cards + Ledger: Sticky · Cards · Grid · Cards',
    config: { hero: 'compact', prep: 'cards', faq: 'grid', policies: 'cards' },
  },
  {
    id: 'in-current',
    label: 'Current Baseline (Original)',
    config: { hero: 'current', prep: 'current', faq: 'current', policies: 'current' },
  },
];

const CONTACT_PRESETS: { id: string; label: string; config: ContactConfig }[] = [
  { id: 'ct-editorial-sheet', label: 'Editorial Sheet (Default)', config: { layout: 'editorial-sheet' } },
  { id: 'ct-studio-split', label: 'Studio Split', config: { layout: 'studio-split' } },
  { id: 'ct-concierge', label: 'Dark Concierge', config: { layout: 'concierge' } },
  { id: 'ct-two-path', label: 'Dual Path (Lashes vs PMU)', config: { layout: 'two-path' } },
  { id: 'ct-current', label: 'Current Baseline (Original)', config: { layout: 'current' } },
];

const NAV_PRESETS: { id: string; label: string; config: NavConfig }[] = [
  { id: 'nav-atelier', label: 'Option 1: Atelier Index (Default)', config: { mnav: 'atelier' } },
  { id: 'nav-arch', label: 'Option 2: Arch Twin', config: { mnav: 'arch' } },
  { id: 'nav-editorial', label: 'Option 3: Editorial Sheet + Pills', config: { mnav: 'editorial' } },
];

const LABELS: Record<string, string> = {
  'logo-arch': 'Arch+',
  'logo-mono': 'Mono',
  'logo-triptych': 'Triptych',
  marquee: 'Marquee',
  depth: 'Depth',
  cinema: 'Cinema',
  sheets: 'Sheets',
  gallery: 'Gallery',
  rail: 'Rail',
  scale: 'Scale',
  diptych: 'Diptych',
  'split-arch': 'Split Arch',
  'cocoa-cinema': 'Cocoa',
  ledger: 'Ledger',
  'lookbook-tabs': 'Lookbook Tabs',
  'lookbook-folio': 'Folio',
  'lookbook-deck': 'Visual Deck',
  'tabs-spread': 'Studio Tabs',
  'lookbook-spread': 'Lookbook',
  stage: 'Stage',
  cards: 'Cards',
  lookbook: 'Lookbook',
  tabs: 'Tabs',
  editorial: 'Split Arch',
  atelier: 'Centered',
  manifesto: 'Manifesto',
  sticky: 'Sticky',
  pillars: 'Pillars',
  reel: 'Reel',
  spotlight: 'Spotlight',
  index: 'Index',
  'cocoa-guide': 'Cocoa',
  compact: 'Sticky',
  split: 'Split',
  filter: 'Filter',
  grid: 'Grid',
  cocoa: 'Cocoa',
  'studio-split': 'Studio Split',
  'editorial-sheet': 'Editorial',
  concierge: 'Concierge',
  'two-path': 'Dual Path',
  current: 'Curr',
};

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop 1440', width: 1440, height: 900 },
  { id: 'tablet', label: 'Tablet 768', width: 768, height: 1024 },
  { id: 'mobile', label: 'Mobile 375', width: 375, height: 812 },
] as const;

const SECTIONS_BY_PAGE: Record<ComparePageKind, readonly { id: string; label: string }[]> = {
  home: [
    { id: 'hero', label: 'Hero' },
    { id: 'results', label: 'Results' },
    { id: 'services', label: 'Services' },
    { id: 'tati', label: 'Tatiana' },
    { id: 'words', label: 'Reviews' },
    { id: 'before', label: 'Before you book' },
  ],
  services: [
    { id: 'hero', label: 'Hero' },
    { id: 'lashes', label: 'Lashes' },
    { id: 'brows', label: 'Brows' },
    { id: 'lips', label: 'Lips' },
    { id: 'results', label: 'Results' },
    { id: 'before', label: 'Before you book' },
  ],
  about: [
    { id: 'hero', label: 'Top' },
    { id: 'work-h', label: 'At work' },
  ],
  info: [
    { id: 'hero', label: 'Top' },
    { id: 'prep', label: 'Before' },
    { id: 'after', label: 'After' },
    { id: 'faq', label: 'Questions' },
    { id: 'policies', label: 'Policies' },
  ],
  contact: [{ id: 'hero', label: 'Top' }],
  nav: [{ id: 'hero', label: 'Open Menu' }],
};

const PAGE_LABELS: Record<ComparePageKind, string> = {
  home: 'Home',
  services: 'Services',
  about: 'About',
  info: 'Info',
  contact: 'Contact',
  nav: 'Mobile Nav',
};

type ViewportId = (typeof VIEWPORTS)[number]['id'];

function buildUrl(page: ComparePageKind, cfg: AnyConfig, section: string, withDock: boolean) {
  const hash = section && section !== 'hero' ? `#${section}` : '';
  if (page === 'services') {
    const sc = cfg as ServicesConfig;
    const sp = new URLSearchParams({
      hero: sc.hero,
      groups: sc.groups,
      results: sc.results,
      before: sc.before,
      switch: withDock ? 'on' : 'off',
    });
    if (withDock) sp.set('compare', '1');
    return `/services?${sp.toString()}${hash}`;
  }
  if (page === 'about') {
    const ac = cfg as AboutConfig;
    const sp = new URLSearchParams({
      hero: ac.hero,
      story: ac.story,
      work: ac.work,
      switch: withDock ? 'on' : 'off',
    });
    if (withDock) sp.set('compare', '1');
    return `/about?${sp.toString()}${hash}`;
  }
  if (page === 'info') {
    const ic = cfg as InfoConfig;
    const sp = new URLSearchParams({
      hero: ic.hero,
      prep: ic.prep,
      faq: ic.faq,
      policies: ic.policies,
      switch: withDock ? 'on' : 'off',
    });
    if (withDock) sp.set('compare', '1');
    return `/info?${sp.toString()}${hash}`;
  }
  if (page === 'contact') {
    const cc = cfg as ContactConfig;
    const sp = new URLSearchParams({
      layout: cc.layout,
      switch: withDock ? 'on' : 'off',
    });
    if (withDock) sp.set('compare', '1');
    return `/contact?${sp.toString()}${hash}`;
  }
  if (page === 'nav') {
    const nc = cfg as NavConfig;
    const sp = new URLSearchParams({
      mnav: nc.mnav,
      openMenu: '1',
      switch: withDock ? 'on' : 'off',
    });
    return `/?${sp.toString()}`;
  }
  const hc = cfg as HomeConfig;
  const sp = new URLSearchParams({
    hero: hc.hero,
    results: hc.results,
    services: hc.services,
    proof: hc.proof,
    switch: withDock ? 'on' : 'off',
  });
  if (withDock) sp.set('compare', '1');
  return `/?${sp.toString()}${hash}`;
}

function matchPreset(page: ComparePageKind, cfg: AnyConfig) {
  if (page === 'services') {
    const sc = cfg as ServicesConfig;
    return (
      SERVICES_PRESETS.find(
        (p) =>
          p.config.hero === sc.hero &&
          p.config.groups === sc.groups &&
          p.config.results === sc.results &&
          p.config.before === sc.before
      )?.id ?? 'custom'
    );
  }
  if (page === 'about') {
    const ac = cfg as AboutConfig;
    return (
      ABOUT_PRESETS.find(
        (p) => p.config.hero === ac.hero && p.config.story === ac.story && p.config.work === ac.work
      )?.id ?? 'custom'
    );
  }
  if (page === 'info') {
    const ic = cfg as InfoConfig;
    return (
      INFO_PRESETS.find(
        (p) =>
          p.config.hero === ic.hero &&
          p.config.prep === ic.prep &&
          p.config.faq === ic.faq &&
          p.config.policies === ic.policies
      )?.id ?? 'custom'
    );
  }
  if (page === 'contact') {
    const cc = cfg as ContactConfig;
    return CONTACT_PRESETS.find((p) => p.config.layout === cc.layout)?.id ?? 'custom';
  }
  if (page === 'nav') {
    const nc = cfg as NavConfig;
    return NAV_PRESETS.find((p) => p.config.mnav === nc.mnav)?.id ?? 'custom';
  }
  const hc = cfg as HomeConfig;
  return (
    HOME_PRESETS.find(
      (p) =>
        p.config.hero === hc.hero &&
        p.config.results === hc.results &&
        p.config.services === hc.services &&
        p.config.proof === hc.proof
    )?.id ?? 'custom'
  );
}

function ComparePane({
  page,
  label,
  config,
  onChange,
  viewport,
  section,
  jumpNonce,
  iframeRef,
  onScrollSync,
}: {
  page: ComparePageKind;
  label: string;
  config: AnyConfig;
  onChange: (next: AnyConfig) => void;
  viewport: (typeof VIEWPORTS)[number];
  section: string;
  jumpNonce: number;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  onScrollSync?: (scrollY: number) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const el = wrapRef.current;
      if (!el) return;
      const availW = Math.max(280, el.clientWidth - 24);
      setScale(Math.min(1, availW / viewport.width));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [viewport.width]);

  useEffect(() => {
    if (!jumpNonce) return;
    const win = iframeRef.current?.contentWindow;
    const doc = iframeRef.current?.contentDocument;
    if (!win || !doc) return;
    if (section === 'hero') {
      win.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = doc.getElementById(section);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [section, jumpNonce, iframeRef]);

  const iframeSrc = buildUrl(page, config, section, false);
  const fullTabHref = buildUrl(page, config, section, true);
  const scaledHeight = Math.round(viewport.height * scale);
  const presets =
    page === 'services'
      ? SERVICES_PRESETS
      : page === 'about'
        ? ABOUT_PRESETS
        : page === 'info'
          ? INFO_PRESETS
          : page === 'contact'
            ? CONTACT_PRESETS
            : page === 'nav'
              ? NAV_PRESETS
              : HOME_PRESETS;

  const attachScrollListener = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win || !onScrollSync) return;
    win.addEventListener('scroll', () => onScrollSync(win.scrollY), { passive: true });
  };

  return (
    <section className="cmp-pane" aria-label={label}>
      <div className="cmp-pane-head">
        <div className="cmp-pane-top">
          <div className="cmp-pane-title">
            <b>{label}</b>
            <select
              className="cmp-preset"
              aria-label={`${label} preset`}
              value={matchPreset(page, config)}
              onChange={(e) => {
                const found = presets.find((p) => p.id === e.target.value);
                if (found) onChange(found.config);
              }}
            >
              {presets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
              {matchPreset(page, config) === 'custom' && <option value="custom">Custom mix</option>}
            </select>
          </div>
          <a className="cmp-open" href={fullTabHref} target="_blank" rel="noopener">
            Open full tab ↗
          </a>
        </div>
        {page === 'home' && (
          <div className="cmp-pane-picks">
            <div className="cmp-pick">
              <span>Hero</span>
              <div className="cmp-pick-btns">
                {HERO_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as HomeConfig).hero === v}
                    onClick={() => onChange({ ...(config as HomeConfig), hero: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Services</span>
              <div className="cmp-pick-btns">
                {SERVICES_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as HomeConfig).services === v}
                    onClick={() => onChange({ ...(config as HomeConfig), services: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Results</span>
              <div className="cmp-pick-btns">
                {RESULTS_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as HomeConfig).results === v}
                    onClick={() => onChange({ ...(config as HomeConfig), results: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Proof</span>
              <div className="cmp-pick-btns">
                {PROOF_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as HomeConfig).proof === v}
                    onClick={() => onChange({ ...(config as HomeConfig), proof: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {page === 'services' && (
          <div className="cmp-pane-picks">
            <div className="cmp-pick">
              <span>Hero</span>
              <div className="cmp-pick-btns">
                {SVC_HERO_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as ServicesConfig).hero === v}
                    onClick={() => onChange({ ...(config as ServicesConfig), hero: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Services</span>
              <div className="cmp-pick-btns">
                {SVC_GROUPS_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as ServicesConfig).groups === v}
                    onClick={() => onChange({ ...(config as ServicesConfig), groups: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Results</span>
              <div className="cmp-pick-btns">
                {SVC_RESULTS_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as ServicesConfig).results === v}
                    onClick={() => onChange({ ...(config as ServicesConfig), results: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Before</span>
              <div className="cmp-pick-btns">
                {SVC_BEFORE_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as ServicesConfig).before === v}
                    onClick={() => onChange({ ...(config as ServicesConfig), before: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {page === 'about' && (
          <div className="cmp-pane-picks">
            <div className="cmp-pick">
              <span>Hero</span>
              <div className="cmp-pick-btns">
                {ABOUT_HERO_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as AboutConfig).hero === v}
                    onClick={() => onChange({ ...(config as AboutConfig), hero: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Story</span>
              <div className="cmp-pick-btns">
                {ABOUT_STORY_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as AboutConfig).story === v}
                    onClick={() => onChange({ ...(config as AboutConfig), story: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>At Work</span>
              <div className="cmp-pick-btns">
                {ABOUT_WORK_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as AboutConfig).work === v}
                    onClick={() => onChange({ ...(config as AboutConfig), work: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {page === 'info' && (
          <div className="cmp-pane-picks">
            <div className="cmp-pick">
              <span>Hero</span>
              <div className="cmp-pick-btns">
                {INFO_HERO_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as InfoConfig).hero === v}
                    onClick={() => onChange({ ...(config as InfoConfig), hero: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Prep</span>
              <div className="cmp-pick-btns">
                {INFO_PREP_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as InfoConfig).prep === v}
                    onClick={() => onChange({ ...(config as InfoConfig), prep: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>FAQ</span>
              <div className="cmp-pick-btns">
                {INFO_FAQ_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as InfoConfig).faq === v}
                    onClick={() => onChange({ ...(config as InfoConfig), faq: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
            <div className="cmp-pick">
              <span>Policies</span>
              <div className="cmp-pick-btns">
                {INFO_POLICIES_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as InfoConfig).policies === v}
                    onClick={() => onChange({ ...(config as InfoConfig), policies: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {page === 'contact' && (
          <div className="cmp-pane-picks">
            <div className="cmp-pick">
              <span>Layout</span>
              <div className="cmp-pick-btns">
                {CONTACT_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as ContactConfig).layout === v}
                    onClick={() => onChange({ layout: v })}
                  >
                    {LABELS[v] ?? v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {page === 'nav' && (
          <div className="cmp-pane-picks">
            <div className="cmp-pick">
              <span>Mobile Menu</span>
              <div className="cmp-pick-btns">
                {NAV_OPTIONS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={(config as NavConfig).mnav === v}
                    onClick={() => onChange({ mnav: v })}
                  >
                    {v === 'atelier' ? 'Atelier Index' : v === 'arch' ? 'Arch Twin' : 'Editorial Pills'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="cmp-frame-wrap" ref={wrapRef}>
        <div style={{ width: Math.round(viewport.width * scale), height: scaledHeight }}>
          <div
            className="cmp-frame-scaler"
            style={{
              width: viewport.width,
              height: viewport.height,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <iframe
              ref={iframeRef}
              title={`${label} preview`}
              src={iframeSrc}
              width={viewport.width}
              height={viewport.height}
              onLoad={attachScrollListener}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CompareStudio() {
  const [page, setPage] = useState<ComparePageKind>('home');
  const [mode, setMode] = useState<'split' | 'single'>('split');
  const [viewportId, setViewportId] = useState<ViewportId>('desktop');
  const [syncScroll, setSyncScroll] = useState(true);
  const [section, setSection] = useState<string>('hero');
  const [jumpNonce, setJumpNonce] = useState(0);

  const [homeLeftCfg, setHomeLeftCfg] = useState<HomeConfig>({
    hero: 'current',
    results: 'marquee',
    services: 'sheets',
    proof: 'rail',
  });
  const [homeRightCfg, setHomeRightCfg] = useState<HomeConfig>({
    hero: 'logo-arch',
    results: 'marquee',
    services: 'cinema',
    proof: 'rail',
  });

  const [svcLeftCfg, setSvcLeftCfg] = useState<ServicesConfig>({
    hero: 'split-arch',
    groups: 'lookbook-tabs',
    results: 'rail',
    before: 'cards',
  });
  const [svcRightCfg, setSvcRightCfg] = useState<ServicesConfig>({
    hero: 'diptych',
    groups: 'lookbook-folio',
    results: 'rail',
    before: 'cards',
  });

  const [aboutLeftCfg, setAboutLeftCfg] = useState<AboutConfig>({
    hero: 'atelier',
    story: 'manifesto',
    work: 'reel',
  });
  const [aboutRightCfg, setAboutRightCfg] = useState<AboutConfig>({
    hero: 'cinema',
    story: 'sticky',
    work: 'spotlight',
  });

  const [infoLeftCfg, setInfoLeftCfg] = useState<InfoConfig>({
    hero: 'cocoa-guide',
    prep: 'tabs',
    faq: 'grid',
    policies: 'cocoa',
  });
  const [infoRightCfg, setInfoRightCfg] = useState<InfoConfig>({
    hero: 'cocoa-guide',
    prep: 'cards',
    faq: 'filter',
    policies: 'ledger',
  });

  const [contactLeftCfg, setContactLeftCfg] = useState<ContactConfig>({ layout: 'editorial-sheet' });
  const [contactRightCfg, setContactRightCfg] = useState<ContactConfig>({ layout: 'concierge' });

  const [navLeftCfg, setNavLeftCfg] = useState<NavConfig>({ mnav: 'atelier' });
  const [navRightCfg, setNavRightCfg] = useState<NavConfig>({ mnav: 'arch' });

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const p = sp.get('page');
    if (p === 'services' || p === 'about' || p === 'info' || p === 'contact' || p === 'nav' || p === 'home') {
      setPage(p);
      if (p === 'nav') setViewportId('mobile');
    }
  }, []);

  const switchPage = (next: ComparePageKind) => {
    setPage(next);
    setSection('hero');
    setJumpNonce(0);
    if (next === 'nav') setViewportId('mobile');
    else if (page === 'nav') setViewportId('desktop');
    const sp = new URLSearchParams(window.location.search);
    if (next === 'home') sp.delete('page');
    else sp.set('page', next);
    const qs = sp.toString();
    window.history.replaceState(null, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
  };

  const leftIframeRef = useRef<HTMLIFrameElement>(null);
  const rightIframeRef = useRef<HTMLIFrameElement>(null);
  const syncingRef = useRef<'left' | 'right' | null>(null);
  const syncTimerRef = useRef<number | null>(null);

  const mirrorScroll = (source: 'left' | 'right', y: number) => {
    if (!syncScroll || mode !== 'split') return;
    if (syncingRef.current && syncingRef.current !== source) return;
    syncingRef.current = source;
    const targetWin = (source === 'left' ? rightIframeRef : leftIframeRef).current?.contentWindow;
    if (targetWin && Math.abs(targetWin.scrollY - y) > 2) {
      targetWin.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    }
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => {
      syncingRef.current = null;
    }, 60);
  };

  const viewport = VIEWPORTS.find((v) => v.id === viewportId) ?? VIEWPORTS[0];
  const sections = SECTIONS_BY_PAGE[page];

  const triggerJump = (id: string) => {
    setSection(id);
    setJumpNonce((n) => n + 1);
  };

  const getLeftCfg = (): AnyConfig =>
    page === 'services'
      ? svcLeftCfg
      : page === 'about'
        ? aboutLeftCfg
        : page === 'info'
          ? infoLeftCfg
          : page === 'contact'
            ? contactLeftCfg
            : page === 'nav'
              ? navLeftCfg
              : homeLeftCfg;

  const getRightCfg = (): AnyConfig =>
    page === 'services'
      ? svcRightCfg
      : page === 'about'
        ? aboutRightCfg
        : page === 'info'
          ? infoRightCfg
          : page === 'contact'
            ? contactRightCfg
            : page === 'nav'
              ? navRightCfg
              : homeRightCfg;

  const setLeftCfg = (next: AnyConfig) => {
    if (page === 'services') setSvcLeftCfg(next as ServicesConfig);
    else if (page === 'about') setAboutLeftCfg(next as AboutConfig);
    else if (page === 'info') setInfoLeftCfg(next as InfoConfig);
    else if (page === 'contact') setContactLeftCfg(next as ContactConfig);
    else if (page === 'nav') setNavLeftCfg(next as NavConfig);
    else setHomeLeftCfg(next as HomeConfig);
  };

  const setRightCfg = (next: AnyConfig) => {
    if (page === 'services') setSvcRightCfg(next as ServicesConfig);
    else if (page === 'about') setAboutRightCfg(next as AboutConfig);
    else if (page === 'info') setInfoRightCfg(next as InfoConfig);
    else if (page === 'contact') setContactRightCfg(next as ContactConfig);
    else if (page === 'nav') setNavRightCfg(next as NavConfig);
    else setHomeRightCfg(next as HomeConfig);
  };

  return (
    <div className="cmp-shell">
      <div>
        <header className="cmp-bar">
          <div className="cmp-brand">
            <strong>Lashed.Ink · Design Compare</strong>
            <a href={page === 'home' ? '/?compare=1' : page === 'nav' ? '/?mnav=atelier&openMenu=1' : `/${page}?compare=1`}>
              Open live {PAGE_LABELS[page]} {page === 'nav' ? '' : 'with dock'}
            </a>
          </div>
          <div className="cmp-controls">
            <div className="cmp-seg" role="group" aria-label="Page to compare">
              {(['home', 'services', 'about', 'info', 'contact', 'nav'] as const).map((p) => (
                <button key={p} type="button" aria-pressed={page === p} onClick={() => switchPage(p)}>
                  {PAGE_LABELS[p]}
                </button>
              ))}
            </div>
            <div className="cmp-seg" role="group" aria-label="Comparison layout">
              <button type="button" aria-pressed={mode === 'split'} onClick={() => setMode('split')}>
                Side-by-side
              </button>
              <button type="button" aria-pressed={mode === 'single'} onClick={() => setMode('single')}>
                Single
              </button>
            </div>
            {mode === 'split' && (
              <div className="cmp-seg" role="group" aria-label="Scroll sync">
                <button type="button" aria-pressed={syncScroll} onClick={() => setSyncScroll((s) => !s)}>
                  {syncScroll ? 'Scroll synced' : 'Sync scroll'}
                </button>
              </div>
            )}
            <div className="cmp-seg" role="group" aria-label="Preview viewport">
              {VIEWPORTS.map((vp) => (
                <button
                  key={vp.id}
                  type="button"
                  aria-pressed={viewportId === vp.id}
                  onClick={() => setViewportId(vp.id)}
                >
                  {vp.label}
                </button>
              ))}
            </div>
          </div>
        </header>
        <nav className="cmp-jumps" aria-label="Jump both previews to section">
          <span>Jump to section:</span>
          {sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className="cmp-jump"
              aria-pressed={section === sec.id}
              onClick={() => triggerJump(sec.id)}
            >
              {sec.label}
            </button>
          ))}
        </nav>
      </div>
      <main className={`cmp-stage ${mode}`}>
        {mode === 'split' ? (
          <>
            <ComparePane
              page={page}
              label="Pane A (Left)"
              config={getLeftCfg()}
              onChange={setLeftCfg}
              viewport={viewport}
              section={section}
              jumpNonce={jumpNonce}
              iframeRef={leftIframeRef}
              onScrollSync={(y) => mirrorScroll('left', y)}
            />
            <ComparePane
              page={page}
              label="Pane B (Right)"
              config={getRightCfg()}
              onChange={setRightCfg}
              viewport={viewport}
              section={section}
              jumpNonce={jumpNonce}
              iframeRef={rightIframeRef}
              onScrollSync={(y) => mirrorScroll('right', y)}
            />
          </>
        ) : (
          <ComparePane
            page={page}
            label="Live Explorer"
            config={getRightCfg()}
            onChange={setRightCfg}
            viewport={viewport}
            section={section}
            jumpNonce={jumpNonce}
            iframeRef={rightIframeRef}
          />
        )}
      </main>
    </div>
  );
}
