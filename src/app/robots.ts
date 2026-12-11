import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { VERSIONS } from '@/lib/versions';

// The /v2 and /dplus paths are the same pages as the public ones; keep crawlers on the public URLs.
// /compare.html and /compare-desktop.html are the owner's side-by-side viewers of the two versions.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: [...VERSIONS.map((v) => `/${v.key}`), '/compare.html', '/compare-desktop.html'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
