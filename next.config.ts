import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Tati's photo sorting form (2026-12-21): static files in public/photo-sort/, not linked from the site.
  async rewrites() {
    return [{ source: '/photo-sort', destination: '/photo-sort/index.html' }];
  },
  images: {
    // Instagram serves post images from its CDN.
    remotePatterns: [{ protocol: 'https', hostname: '**.cdninstagram.com' }, { protocol: 'https', hostname: '**.fbcdn.net' }],
  },
};

export default nextConfig;
