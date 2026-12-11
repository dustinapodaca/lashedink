import type { Metadata, Viewport } from 'next';
import HeadScript from '@/components/HeadScript';
import PageCover from '@/components/PageCover';
import JsonLd from '@/components/JsonLd';
import VersionSwitch from '@/components/VersionSwitch';
import { SITE_URL } from '@/lib/site';
import { ICONS } from '@/lib/icons';

// Root layout for version dplus (D with v2 parts, 2026-12-07). Each version has its own root layout so its CSS never mixes with
// the other's; moving between versions is a full page load.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...ICONS,
  openGraph: { siteName: 'Lashed.Ink', type: 'website', locale: 'en_US' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..600&family=Hanken+Grotesk:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <PageCover wordmark="/assets/d/logo-stacked-black.svg" />
        {children}
        <VersionSwitch current="dplus" />
        <JsonLd />
      </body>
    </html>
  );
}
