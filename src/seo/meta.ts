import type { Metadata } from 'next';
import SEO from './routes.json';

// Every page's title, description, canonical and share card come from src/seo/routes.json, the one list that
// scripts/check-seo.mjs and the sitemap read too (2026-12-11, ported from .claude/site-kit for Next).
export type RoutePath = keyof typeof SEO.routes;

export function pageMeta(path: RoutePath): Metadata {
  const { title, description } = SEO.routes[path];
  const image = { url: SEO.ogImage, alt: SEO.ogImageAlt };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SEO.siteName, type: 'website', locale: 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
