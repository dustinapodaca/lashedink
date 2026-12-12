import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Every crawler is welcome, search and AI alike (2026-12-11): the AI search and answer bots are named so the intent
// is plain. Previews stay out of search through their noindex tag (layout.tsx), not here: a crawler blocked by
// robots.txt never sees the tag.
const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }, { userAgent: AI, allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
