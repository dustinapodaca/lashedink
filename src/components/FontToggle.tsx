'use client';

import { useEffect, useState } from 'react';

// Text face comparison (2026-12-16), for the owner to compare on every page with ?font=satoshi|general|switzer|current.
// Satoshi is the default (my pick, 2026-12-16, until the owner picks); `current` is Jost, as before. HeadScript sets
// html[data-font] before first paint from ?font= or the last choice (localStorage), and site.css maps it to a face
// and its weights. Each button's name is set in its own face. Hiding the bar lasts for the tab; any ?font= brings it back.
const FACES = [
  { key: 'satoshi', name: 'Satoshi', css: 'var(--f-satoshi)' },
  { key: 'general', name: 'General Sans', css: 'var(--f-general)' },
  { key: 'switzer', name: 'Switzer', css: 'var(--f-switzer)' },
  { key: 'current', name: 'Jost', css: 'var(--f-jost)' },
] as const;
type FaceKey = (typeof FACES)[number]['key'];
const DEFAULT: FaceKey = 'satoshi';
const isFace = (k: string | null): k is FaceKey => !!k && FACES.some((f) => f.key === k);

export default function FontToggle() {
  const [face, setFace] = useState<FaceKey | null>(null);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const k = document.documentElement.getAttribute('data-font');
    setFace(isFace(k) ? k : DEFAULT);
    let off = false;
    try {
      off = sessionStorage.getItem('lashedink-font-bar') === 'off' && !new URLSearchParams(location.search).has('font');
    } catch {}
    setHidden(off);
  }, []);

  const pick = (k: FaceKey) => {
    setFace(k);
    document.documentElement.setAttribute('data-font', k);
    try {
      localStorage.setItem('lashedink-font', k);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set('font', k);
    history.replaceState(history.state, '', url);
    // Text widths change with the face: let ScrollTrigger and the pinned sections measure again once it has loaded.
    document.fonts.ready.then(() => requestAnimationFrame(() => window.dispatchEvent(new Event('resize'))));
  };

  const hide = () => {
    setHidden(true);
    try {
      sessionStorage.setItem('lashedink-font-bar', 'off');
    } catch {}
  };

  if (hidden || !face) return null;
  return (
    <aside className="font-toggle" aria-label="Compare text fonts">
      <span className="font-toggle-label">Text font</span>
      {FACES.map((f) => (
        <button
          key={f.key}
          type="button"
          aria-pressed={face === f.key}
          onClick={() => pick(f.key)}
          style={{ fontFamily: `${f.css}, system-ui, sans-serif` }}
        >
          {f.name}
        </button>
      ))}
      <button type="button" className="font-toggle-x" aria-label="Hide font switcher" onClick={hide}>
        ×
      </button>
    </aside>
  );
}
