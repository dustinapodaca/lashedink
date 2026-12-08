import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { VERSIONS } from '@/lib/versions';

// The /v2, /d, /dplus and /ink paths are the same pages as the public ones; keep crawlers on the public URLs.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: VERSIONS.map((v) => `/${v.key}`) }, sitemap: `${SITE_URL}/sitemap.xml` };
}
