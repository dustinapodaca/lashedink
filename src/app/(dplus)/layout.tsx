import type { Metadata, Viewport } from 'next';
import HeadScript from '@/components/HeadScript';
import PageCover from '@/components/PageCover';
import FontToggle from '@/components/FontToggle';
import { SITE_URL } from '@/lib/site';
import { ICONS } from '@/lib/icons';
import localFont from 'next/font/local';

// Self-hosted fonts inside src/app/fonts/ so dev and production builds never depend on Google Fonts or internet access.
const fragmentSerif = localFont({
  src: [
    { path: '../fonts/PPFragment-SerifRegular.otf', weight: '400', style: 'normal' },
    { path: '../fonts/PPFragment-SerifLightItalic.otf', weight: '300', style: 'italic' },
  ],
  display: 'swap',
  variable: '--f-display',
  fallback: ['Iowan Old Style', 'Georgia', 'serif'],
});
// Text face: Satoshi (default) or Jost, switched by ?font= and FontToggle (owner, 2026-12-16; General Sans and Switzer
// were dropped the same day, tag fonts-general-switzer-option). site.css picks one through html[data-font] and sets
// its weights. Each face is loaded twice from the same file with a different size-adjust: one step larger on desktop
// (owner, 2026-12-16), and the earlier size on phones and tablets up to 900px (owner, 2026-12-16). Both Satoshi faces
// preload, so they share one URL and the file downloads once; Jost doesn't preload.
const jost = localFont({
  src: '../fonts/Jost-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  preload: false,
  // 106%: one size step larger, so its lines run as long as Satoshi's at 102% (owner, 2026-12-16).
  declarations: [{ prop: 'size-adjust', value: '106%' }],
  variable: '--f-jost',
  fallback: ['Avenir Next', 'system-ui', 'sans-serif'],
});
const satoshi = localFont({
  src: '../fonts/Satoshi-Variable.woff2',
  weight: '300 900',
  style: 'normal',
  display: 'swap',
  // 102%: one step larger than Jost-length lines (96.2%), about 17px to 18px for body text (owner, 2026-12-16).
  declarations: [{ prop: 'size-adjust', value: '102%' }],
  variable: '--f-satoshi',
  fallback: ['Avenir Next', 'system-ui', 'sans-serif'],
});
// The sizes they had before the step up, for screens up to 900px: Satoshi 96.2% (a line as long as Jost's), Jost 100%.
const satoshiMobile = localFont({
  src: '../fonts/Satoshi-Variable.woff2',
  weight: '300 900',
  style: 'normal',
  display: 'swap',
  // Preloaded like the desktop face, so both point at the same file URL and it downloads once.
  declarations: [{ prop: 'size-adjust', value: '96.2%' }],
  variable: '--f-satoshi-m',
  fallback: ['Avenir Next', 'system-ui', 'sans-serif'],
});
const jostMobile = localFont({
  src: '../fonts/Jost-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--f-jost-m',
  fallback: ['Avenir Next', 'system-ui', 'sans-serif'],
});

// Root layout for the site (D+, the only version since 2026-12-11; v2 and the version switch were removed, tag v2-final-2026-12-11).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...ICONS,
  openGraph: { siteName: 'Lashed.Ink', type: 'website', locale: 'en_US' },
  // Netlify deploy previews and branch deploys stay out of search; production (CONTEXT=production) and local builds don't
  ...(process.env.CONTEXT && process.env.CONTEXT !== 'production' ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fragmentSerif.variable} ${jost.variable} ${jostMobile.variable} ${satoshi.variable} ${satoshiMobile.variable}`} suppressHydrationWarning>
      <head>
        <HeadScript />
      </head>
      <body suppressHydrationWarning>
        <PageCover wordmark="/assets/d/logo-stacked-black.svg" />
        {children}
        <FontToggle />
      </body>
    </html>
  );
}
