'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './styles/option-bar.css';

// The option switcher as one bar across the bottom of the screen (owner, 2026-12-17: the home dock had grown to nine
// rows of pills, 367px tall at 1440, covering the hero). One button per section of the page, each showing what is
// picked in it; it opens a panel above the bar with that section's options as pills, the default marked. One panel
// at a time; Escape or a click outside closes it. The page gets bottom padding the bar's height while it shows, so
// the bar never covers the end of the footer. Home uses it (HomeExperience); the other pages' small docks could too.

export type BarOption = { value: string; label: string; title?: string };
export type BarField = {
  label: string;
  value: string;
  def?: string; // the default, marked in the panel
  options: BarOption[];
  onPick: (value: string) => void;
};
export type BarSection = { id: string; label: string; fields: BarField[] };
export type BarLink = { href: string; label: string };

const labelOf = (f: BarField) => f.options.find((o) => o.value === f.value)?.label ?? f.value;

export default function OptionBar({
  sections,
  links = [],
  onClose,
}: {
  sections: BarSection[];
  links?: BarLink[];
  onClose: () => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [panelX, setPanelX] = useState(0);
  const barRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // keep the end of the page clear of the bar
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const set = () => (document.body.style.paddingBottom = `${bar.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(bar);
    return () => {
      ro.disconnect();
      document.body.style.paddingBottom = '';
    };
  }, []);

  // the panel sits above its button, kept inside the screen
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const btn = btnRefs.current[open];
      const panel = panelRef.current;
      if (!btn || !panel) return;
      const b = btn.getBoundingClientRect();
      const w = panel.offsetWidth;
      setPanelX(Math.max(8, Math.min(b.left, window.innerWidth - w - 8)));
    };
    place();
    window.addEventListener('resize', place);
    const scroller = barRef.current?.querySelector('.ob-sections');
    scroller?.addEventListener('scroll', place);
    return () => {
      window.removeEventListener('resize', place);
      scroller?.removeEventListener('scroll', place);
    };
  }, [open, sections]);

  // Escape or a click outside the bar and panel closes the panel
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        btnRefs.current[open]?.focus();
        setOpen(null);
      }
    };
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (barRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(null);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', down);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', down);
    };
  }, [open]);

  const current = sections.find((s) => s.id === open);

  return (
    <>
      {current && (
        <div
          ref={panelRef}
          className="ob-panel"
          id={`ob-panel-${current.id}`}
          role="dialog"
          aria-label={`${current.label} options`}
          style={{ left: panelX }}
        >
          {current.fields.map((f) => (
            <div className="ob-field" key={f.label}>
              <span className="ob-field-label">{f.label}</span>
              <div className="ob-pills">
                {f.options.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className="ob-pill"
                    aria-pressed={f.value === o.value}
                    title={o.title}
                    onClick={() => f.onPick(o.value)}
                  >
                    {o.label}
                    {f.def === o.value && <span className="ob-def"> · default</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {/* in development, Next's "N" badge sits at the bottom left; the bar starts clear of it */}
      <aside ref={barRef} className="ob" data-dev={process.env.NODE_ENV === 'development' ? '' : undefined} aria-label="Compare design options">
        <span className="ob-title">Options</span>
        <div className="ob-sections">
          {sections.map((s) => (
            <button
              key={s.id}
              ref={(el) => {
                btnRefs.current[s.id] = el;
              }}
              type="button"
              className="ob-sec"
              aria-expanded={open === s.id}
              aria-controls={open === s.id ? `ob-panel-${s.id}` : undefined}
              onClick={() => setOpen(open === s.id ? null : s.id)}
            >
              <span className="ob-sec-label">{s.label}</span>
              <span className="ob-sec-value">{s.fields[0] ? labelOf(s.fields[0]) : ''}</span>
              {s.fields.length > 1 && <span className="ob-sec-more">+{s.fields.length - 1}</span>}
              <svg className="ob-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M2 6.5 5 3.5l3 3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
        <div className="ob-end">
          {links.map((l) => (
            <a key={l.href} className="ob-link" href={l.href}>
              {l.label}
            </a>
          ))}
          <button type="button" className="ob-close" aria-label="Hide option switcher" onClick={onClose}>
            ×
          </button>
        </div>
      </aside>
    </>
  );
}
