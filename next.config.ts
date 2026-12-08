import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Instagram serves post images from its CDN.
    remotePatterns: [{ protocol: 'https', hostname: '**.cdninstagram.com' }, { protocol: 'https', hostname: '**.fbcdn.net' }],
  },
};

export default nextConfig;
