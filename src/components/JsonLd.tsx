import { SITE, SITE_URL } from '@/lib/site';
import SEO from '@/seo/routes.json';
import { FAQ, GROUPS, SERVICES } from '@/seo/facts';
import type { RoutePath } from '@/seo/meta';

// Structured data for search engines and AI answer engines (SEO, AEO, GEO). Facts only, all of them stated on
// the site: no ratings, reviews, prices or hours. One graph per page: the studio, the site and the page, plus
// breadcrumbs, the FAQ on /info and Tati on /about (2026-12-11).
const ID = { studio: `${SITE_URL}/#studio`, site: `${SITE_URL}/#website`, tati: `${SITE_URL}/about#tati` };
const url = (p: string) => `${SITE_URL}${p === '/' ? '/' : p}`;
const MAP = 'https://www.google.com/maps/search/?api=1&query=3333+S+Bannock+St+Suite+425+Englewood+CO+80110';

const studio = {
  '@type': 'BeautySalon',
  '@id': ID.studio,
  name: SITE.name,
  url: url('/'),
  description: SEO.routes['/'].description,
  image: `${SITE_URL}${SEO.ogImage}`,
  logo: `${SITE_URL}/assets/d/logo-stacked-black.svg`,
  telephone: SITE.phoneE164,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  },
  hasMap: MAP,
  // Englewood only in the real address; the studio is presented as Denver everywhere else (owner, 2026-12-16)
  areaServed: { '@type': 'City', name: 'Denver, Colorado' },
  sameAs: [SITE.instagram],
  founder: { '@id': ID.tati },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: GROUPS.map((g) => ({
      '@type': 'OfferCatalog',
      name: g.name,
      description: g.about,
      itemListElement: SERVICES.filter((s) => s.group === g.id).map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.about, url: `${url('/services')}#${s.id}`, provider: { '@id': ID.studio } },
      })),
    })),
  },
  potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: SITE.booking }, name: 'Book an appointment' },
};

const tati = {
  '@type': 'Person',
  '@id': ID.tati,
  name: SITE.owner,
  jobTitle: SITE.role,
  worksFor: { '@id': ID.studio },
  url: url('/about'),
  sameAs: [SITE.instagram],
};

const NAMES: Record<RoutePath, string> = { '/': 'Home', '/services': 'Services', '/about': 'About', '/info': 'Info', '/contact': 'Contact', '/privacy': 'Privacy', '/accessibility': 'Accessibility' };

export default function JsonLd({ path }: { path: RoutePath }) {
  const meta = SEO.routes[path];
  const page: Record<string, unknown> = {
    '@type': path === '/info' ? ['WebPage', 'FAQPage'] : path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage',
    '@id': `${url(path)}#page`,
    url: url(path),
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': ID.site },
    about: { '@id': path === '/about' ? ID.tati : ID.studio },
    inLanguage: 'en-US',
  };
  if (path === '/info') page.mainEntity = FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
  if (path !== '/') {
    page.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: url('/') },
        { '@type': 'ListItem', position: 2, name: NAMES[path], item: url(path) },
      ],
    };
  }
  const graph = [studio, { '@type': 'WebSite', '@id': ID.site, url: url('/'), name: SITE.name, publisher: { '@id': ID.studio }, inLanguage: 'en-US' }, page, tati];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}
