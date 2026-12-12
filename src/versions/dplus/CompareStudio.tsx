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

type Config = {
  hero: HeroOpt;
  results: ResultsOpt;
  services: ServicesOpt;
  proof: ProofOpt;
};

const PRESETS: { id: string; label: string; config: Config }[] = [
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
  current: 'Curr',
};

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop 1440', width: 1440, height: 900 },
  { id: 'tablet', label: 'Tablet 768', width: 768, height: 1024 },
  { id: 'mobile', label: 'Mobile 375', width: 375, height: 812 },
] as const;

const SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'results', label: 'Results' },
  { id: 'services', label: 'Services' },
  { id: 'tati', label: 'Tatiana' },
  { id: 'words', label: 'Reviews' },
  { id: 'before', label: 'Before you book' },
] as const;

type ViewportId = (typeof VIEWPORTS)[number]['id'];

function buildUrl(cfg: Config, section: string, withDock: boolean) {
  const sp = new URLSearchParams({
    hero: cfg.hero,
    results: cfg.results,
    services: cfg.services,
    proof: cfg.proof,
    switch: withDock ? 'on' : 'off',
  });
  if (withDock) sp.set('compare', '1');
  const hash = section && section !== 'hero' ? `#${section}` : '';
  return `/?${sp.toString()}${hash}`;
}

function matchPreset(cfg: Config) {
  const found = PRESETS.find(
    (p) =>
      p.config.hero === cfg.hero &&
      p.config.results === cfg.results &&
      p.config.services === cfg.services &&
      p.config.proof === cfg.proof
  );
  return found ? found.id : 'custom';
}

function ComparePane({
  label,
  config,
  onChange,
  viewport,
  section,
  jumpNonce,
  iframeRef,
  onScrollSync,
}: {
  label: string;
  config: Config;
  onChange: (next: Config) => void;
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

  const iframeSrc = buildUrl(config, section, false);
  const fullTabHref = buildUrl(config, section, true);
  const scaledHeight = Math.round(viewport.height * scale);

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
              value={matchPreset(config)}
              onChange={(e) => {
                const found = PRESETS.find((p) => p.id === e.target.value);
                if (found) onChange(found.config);
              }}
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
              {matchPreset(config) === 'custom' && <option value="custom">Custom mix</option>}
            </select>
          </div>
          <a className="cmp-open" href={fullTabHref} target="_blank" rel="noopener">
            Open full tab ↗
          </a>
        </div>
        <div className="cmp-pane-picks">
          <div className="cmp-pick">
            <span>Hero</span>
            <div className="cmp-pick-btns">
              {HERO_OPTIONS.map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={config.hero === v}
                  onClick={() => onChange({ ...config, hero: v })}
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
                  aria-pressed={config.services === v}
                  onClick={() => onChange({ ...config, services: v })}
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
                  aria-pressed={config.results === v}
                  onClick={() => onChange({ ...config, results: v })}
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
                  aria-pressed={config.proof === v}
                  onClick={() => onChange({ ...config, proof: v })}
                >
                  {LABELS[v] ?? v}
                </button>
              ))}
            </div>
          </div>
        </div>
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
  const [mode, setMode] = useState<'split' | 'single'>('split');
  const [viewportId, setViewportId] = useState<ViewportId>('desktop');
  const [syncScroll, setSyncScroll] = useState(true);
  const [section, setSection] = useState<string>('hero');
  const [jumpNonce, setJumpNonce] = useState(0);

  // Default side-by-side: Current Baseline on left vs Recommended (Arch+ · Marquee · Cinema · Rail) on right
  const [leftCfg, setLeftCfg] = useState<Config>({
    hero: 'current',
    results: 'marquee',
    services: 'sheets',
    proof: 'rail',
  });
  const [rightCfg, setRightCfg] = useState<Config>({
    hero: 'logo-arch',
    results: 'marquee',
    services: 'cinema',
    proof: 'rail',
  });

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

  const triggerJump = (id: string) => {
    setSection(id);
    setJumpNonce((n) => n + 1);
  };

  return (
    <div className="cmp-shell">
      <div>
        <header className="cmp-bar">
          <div className="cmp-brand">
            <strong>Lashed.Ink · Hero &amp; Services Compare</strong>
            <a href="/?compare=1">Open live site with dock</a>
          </div>
          <div className="cmp-controls">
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
          {SECTIONS.map((sec) => (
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
              label="Pane A (Left)"
              config={leftCfg}
              onChange={setLeftCfg}
              viewport={viewport}
              section={section}
              jumpNonce={jumpNonce}
              iframeRef={leftIframeRef}
              onScrollSync={(y) => mirrorScroll('left', y)}
            />
            <ComparePane
              label="Pane B (Right)"
              config={rightCfg}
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
            label="Live Explorer"
            config={rightCfg}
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
