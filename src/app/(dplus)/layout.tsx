import type { Metadata, Viewport } from 'next';
import HeadScript from '@/components/HeadScript';
import PageCover from '@/components/PageCover';
import { SITE_URL } from '@/lib/site';
import { ICONS } from '@/lib/icons';
import { Jost, Newsreader } from 'next/font/google';

// The two fonts are downloaded at build and served from this site (2026-12-11), so a visit makes no request to
// Google (privacy) and the text shows sooner. Same families and weight ranges as the old Google Fonts link.
const newsreader = Newsreader({ subsets: ['latin'], axes: ['opsz'], style: ['normal'], display: 'swap', variable: '--f-display' });
const jost = Jost({ subsets: ['latin'], display: 'swap', variable: '--f-text' });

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
    <html lang="en" className={`${newsreader.variable} ${jost.variable}`} suppressHydrationWarning>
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
