import type { Metadata } from 'next';

// Tab and home-screen icons (2026-12-10): the L from the wordmark on the hero's paper colour, built by
// assets/tools/make-icons.mjs from public/favicon-v2.svg. The -v2 names are on purpose: browsers and Google
// cache icons by URL, so a changed icon gets new names. /favicon.ico keeps its name as the fallback.
export const ICONS: Pick<Metadata, 'icons' | 'manifest'> = {
  icons: {
    icon: [
      { url: '/favicon-v2.svg', type: 'image/svg+xml' },
      { url: '/favicon-v2-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-v2-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64' },
    ],
    apple: '/apple-touch-icon-v2.png',
  },
  manifest: '/manifest.json',
};
