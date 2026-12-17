// Footer backgrounds (2026-12-16), for the owner to compare at any page's ?footbg=f1..f10 (or ?footbg=current).
// The pick is kept in localStorage, like ?font=, so it follows from page to page; HeadScript puts it on <html> as
// data-footbg before the first paint. The looks are in site.css (html[data-footbg]). Every one starts from the
// footer's own top colour, so the brown round the page card as the footer rises still matches it.
// f4, Vignette, is the default (owner picked it, 2026-12-16); `current` is the solid cocoa it was.
export const FOOT_BG = {
  current: 'Solid cocoa',
  f1: 'Sink',
  f2: 'Ember floor',
  f3: 'Spotlight',
  f4: 'Vignette',
  f5: 'Corner glows',
  f6: 'Wine',
  f7: 'Dusk',
  f8: 'Rose hint',
  f9: 'Two lights',
  f10: 'Horizon',
} as const;

export type FootBg = keyof typeof FOOT_BG;
export const FOOT_BG_OPTIONS = Object.keys(FOOT_BG) as FootBg[];
export const FOOT_BG_DEFAULT: FootBg = 'f4'; // owner, 2026-12-16 (was current)
export const FOOT_BG_KEY = 'lashedink-footbg';
