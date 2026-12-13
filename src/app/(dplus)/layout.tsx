import type { Metadata, Viewport } from 'next';
import HeadScript from '@/components/HeadScript';
import PageCover from '@/components/PageCover';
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
const jost = localFont({
  src: '../fonts/Jost-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--f-text',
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
    <html lang="en" className={`${fragmentSerif.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <HeadScript />
      </head>
      <body suppressHydrationWarning>
        <PageCover wordmark="/assets/d/logo-stacked-black.svg" />
        {children}
      </body>
    </html>
  );
}
