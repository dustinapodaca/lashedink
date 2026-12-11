import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { VERSIONS } from '@/lib/versions';

// The /v2 and /dplus paths are the same pages as the public ones; keep crawlers on the public URLs.
// /compare.html is the owner's side-by-side viewer of the two versions.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: [...VERSIONS.map((v) => `/${v.key}`), '/compare.html'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
