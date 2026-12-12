import type { MetadataRoute } from 'next';
import { ROUTES, SITE_URL } from '@/lib/site';
import LASTMOD from '@/seo/lastmod.json';

// lastmod is each page's last real content change (words, title, description, JSON-LD), kept in
// src/seo/lastmod.json by `npm run seo:lastmod` after a build. A date that moved on every build would teach
// search engines to ignore it. Commit lastmod.json with every deployed build.
const dates = LASTMOD as Record<string, { date: string }>;

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r === '/' ? '' : r}`,
    ...(dates[r] ? { lastModified: dates[r].date } : {}),
    changeFrequency: 'monthly',
    priority: r === '/' ? 1 : 0.7,
  }));
}
