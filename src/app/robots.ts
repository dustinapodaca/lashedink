import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// The /v2 and /d paths are the same pages as the public ones; keep crawlers on the public URLs.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/v2', '/d'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
