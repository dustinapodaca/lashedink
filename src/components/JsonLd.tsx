import { SITE, SITE_URL } from '@/lib/site';

// Structured data for search engines and AI answers. Facts only: no ratings or prices.
export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${SITE_URL}/#studio`,
    name: SITE.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/og/studio.jpg`,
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
    sameAs: [SITE.instagram],
    founder: { '@type': 'Person', name: SITE.owner, jobTitle: SITE.role },
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: SITE.booking },
      name: 'Book an appointment',
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
