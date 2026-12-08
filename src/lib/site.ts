// Studio facts, confirmed by Tati. Never add ratings, prices, credentials or results that she
// hasn't confirmed.
export const SITE = {
  name: 'Lashed.Ink',
  owner: 'Tatiana Herran',
  role: 'Licensed esthetician',
  phone: '(303) 210-7403',
  phoneE164: '+13032107403',
  email: 'tatiana_herran@live.com',
  street: '3333 S Bannock St, Suite 425',
  city: 'Englewood',
  region: 'CO',
  postalCode: '80110',
  country: 'US',
  booking: 'https://squareup.com/appointments/book/ZD47SF4KTBRZS',
  instagram: 'https://www.instagram.com/lashed.ink/',
  instagramHandle: '@lashed.ink',
  byAppointment: true,
} as const;

// Netlify sets URL to the site's main address in every build.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'http://localhost:3000').replace(/\/$/, '');

export const ROUTES = ['/', '/services', '/about', '/info', '/contact'] as const;
