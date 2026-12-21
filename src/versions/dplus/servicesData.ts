import { GROUPS, SERVICES } from '@/seo/facts';

export type ServicePhoto = {
  src: string;
  alt: string;
  /* where the photo sits in an arch frame (CSS object-position); centred when left out. Lash photos are moved so the
     middle of the lash fan (not the iris) sits in the middle of the arch, as with the menu's Services photo (owner,
     2026-12-17). Measured lash spans: classic 21-81%, hybrid 23-82%, volume 30-86%; a square photo in the 4:5 arch can
     only bring 40-60% of its width to the centre. */
  archPos?: string;
};

export type ServiceFact = {
  label: string;
  value: string;
};

export type ServiceItemData = {
  id: string;
  group: 'lashes' | 'brows' | 'lips';
  name: string;
  about: string;
  ctaLabel: string;
  ctaHref: string;
  isExternal: boolean;
  facts: ServiceFact[];
  photos: ServicePhoto[];
};

export type ServiceGroupData = {
  id: 'lashes' | 'brows' | 'lips';
  name: string;
  about: string;
  factLine: string;
  coverImage: string;
  coverAlt: string;
  /* the photo in the Services hero's big arch (desktop) when it differs from coverImage */
  heroImage?: string;
  heroAlt?: string;
  heroPos?: string;
  /* reframe the hero photo: a CSS transform (shift, turn, zoom) and the point it works from (transform-origin) */
  heroZoom?: { transform: string; origin: string };
  services: ServiceItemData[];
};

export type RecentResultItem = {
  src: string;
  alt: string;
  cap: 'Lash extensions' | 'Brows' | 'Lip blush';
  category: 'lashes' | 'brows' | 'lips';
  eager?: boolean;
};

const BOOKING_URL = 'https://squareup.com/appointments/book/ZD47SF4KTBRZS';

const groupAbout = (id: 'lashes' | 'brows' | 'lips') =>
  GROUPS.find((g) => g.id === id)?.about ?? '';

const serviceAbout = (id: string) =>
  SERVICES.find((s) => s.id === id)?.about ?? '';

const LASH_FACTS: ServiceFact[] = [
  { label: 'Fills', value: 'Within 4 weeks' },
  { label: 'Before', value: 'Clean lashes, no waterproof makeup' },
];

const PMU_FACTS: ServiceFact[] = [
  { label: 'First session', value: '2 to 3 hours' },
  { label: 'Touch-up', value: '6 weeks later' },
];

export const SERVICE_GROUPS: ServiceGroupData[] = [
  {
    id: 'lashes',
    name: 'Lash extensions',
    about: groupAbout('lashes'),
    factLine: '',
    coverImage: '/images/d/lash-cover.jpg',
    coverAlt: 'Classic lashes, one eye close up',
    // Services hero arch: Volume lashes photo 13 of 36, fans on a closed eye (owner, 2026-12-17; was lash-cover)
    heroImage: '/images/instagram/lashes/lash-19.jpg',
    heroAlt: 'Close-up of volume fans on a closed eye',
    services: [
      {
        id: 'classic',
        group: 'lashes',
        name: 'Classic lashes',
        about: serviceAbout('classic'),
        ctaLabel: 'Book classic lashes',
        ctaHref: BOOKING_URL,
        isExternal: true,
        facts: LASH_FACTS,
        photos: [
          { src: '/images/d/lash-cover.jpg', alt: 'Classic lashes, one eye close up', archPos: '55% 50%' },
          { src: '/images/instagram/lashes/lash-27.jpg', alt: 'Classic lashes, side view of the lash line' },
          { src: '/images/d/s-classic.jpg', alt: 'Classic lashes, one eye close up, masked client' },
          { src: '/images/d/l1.jpg', alt: 'Classic lashes on a client lying back' },
          { src: '/images/instagram/lashes/lash-26.jpg', alt: 'Classic lashes with color at the outer corner' },
          { src: '/images/tati/classic-1.jpg', alt: 'Classic lashes before and after, brown eyes' },
          { src: '/images/tati/classic-2.jpg', alt: 'Classic lashes before and after, from the side' },
          { src: '/images/tati/classic-3.jpg', alt: 'Classic lashes on brown eyes' },
          { src: '/images/d/ba-lash2.jpg', alt: 'Classic lashes, one eye close up' },
          { src: '/images/d/l2.jpg', alt: 'Classic lashes, both eyes seen from above' },
          { src: '/images/instagram/lashes/lash-47.jpg', alt: 'Classic lashes before and after on mature skin' },
        ],
      },
      {
        id: 'hybrid',
        group: 'lashes',
        name: 'Hybrid lashes',
        about: serviceAbout('hybrid'),
        ctaLabel: 'Book hybrid lashes',
        ctaHref: BOOKING_URL,
        isExternal: true,
        facts: LASH_FACTS,
        photos: [
          { src: '/images/tati/hybrid-cover.jpg', alt: 'Hybrid lashes, one eye close up', archPos: '62% 50%' },
          { src: '/images/instagram/lashes/lash-07.jpg', alt: 'Hybrid lashes on a brown eye' },
          { src: '/images/instagram/lashes/lash-20.jpg', alt: 'Wispy hybrid lashes on a brown eye' },
          { src: '/images/instagram/lashes/lash-23.jpg', alt: 'Hybrid lashes on a green eye' },
          { src: '/images/instagram/lashes/lash-58.jpg', alt: 'Hybrid lashes on blue eyes, both eyes at an angle' },
          { src: '/images/tati/hybrid-1.jpg', alt: 'Hybrid lashes on green eyes, three views' },
          { src: '/images/tati/hybrid-2.jpg', alt: 'Hybrid lashes before and after, both eyes' },
          { src: '/images/tati/hybrid-3.jpg', alt: 'Hybrid lashes before and after, from above' },
          { src: '/images/d/s-hybrid.jpg', alt: 'Hybrid lashes, one eye from three angles' },
          { src: '/images/d/ba-lash1.jpg', alt: 'Hybrid lashes, before and after, both eyes' },
          { src: '/images/d/l3.jpg', alt: 'Hybrid lashes, side and front views' },
          { src: '/images/d/l4.jpg', alt: 'Hybrid lashes, before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-02.jpg', alt: 'Hybrid lashes, one eye from the side' },
          { src: '/images/instagram/lashes/lash-29.jpg', alt: 'Hybrid lashes, one eye' },
          { src: '/images/tati/hybrid-4.jpg', alt: 'Hybrid lashes before and after, brown eyes' },
          { src: '/images/instagram/lashes/lash-06.jpg', alt: 'Hybrid lashes, three views of both eyes' },
          { src: '/images/instagram/lashes/lash-17.jpg', alt: 'Hybrid lashes, three views of both eyes' },
          { src: '/images/instagram/lashes/lash-34.jpg', alt: 'Hybrid lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-39.jpg', alt: 'Hybrid lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-41.jpg', alt: 'Hybrid lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-48.jpg', alt: 'Hybrid lashes on blue eyes, before to after in three views' },
          { src: '/images/instagram/lashes/lash-59.jpg', alt: 'Hybrid lashes, one eye close up' },
          { src: '/images/instagram/lashes/lash-67.jpg', alt: 'Hybrid lashes from the side, with the brow' },
        ],
      },
      {
        id: 'volume',
        group: 'lashes',
        name: 'Volume lashes',
        about: serviceAbout('volume'),
        ctaLabel: 'Book volume lashes',
        ctaHref: BOOKING_URL,
        isExternal: true,
        facts: LASH_FACTS,
        photos: [
          { src: '/images/d/s-volume.jpg', alt: 'Volume lashes, one green eye close up', archPos: '90% 50%' },
          { src: '/images/instagram/lashes/lash-21.jpg', alt: 'Volume lashes, one eye' },
          { src: '/images/instagram/lashes/lash-30.jpg', alt: 'Volume lashes on a blue eye' },
          { src: '/images/instagram/lashes/lash-24.jpg', alt: 'Volume lashes, one eye' },
          { src: '/images/tati/volume-1.jpg', alt: 'Volume lashes before and after on green eyes' },
          { src: '/images/tati/volume-2.jpg', alt: 'Volume lashes before and after, full face' },
          { src: '/images/d/l5.jpg', alt: 'Volume lashes, before and after, full face' },
          { src: '/images/instagram/lashes/lash-01.jpg', alt: 'Wispy volume lashes on a green eye' },
          { src: '/images/instagram/lashes/lash-03.jpg', alt: 'Soft volume lashes on a green eye' },
          { src: '/images/instagram/lashes/lash-18.jpg', alt: 'Dramatic dark volume lashes' },
          { src: '/images/instagram/lashes/lash-13.jpg', alt: 'Dramatic dark volume lashes, two views' },
          { src: '/images/instagram/lashes/lash-25.jpg', alt: 'Dense volume lashes, two views' },
          { src: '/images/instagram/lashes/lash-19.jpg', alt: 'Close-up of volume fans on a closed eye' },
          { src: '/images/instagram/lashes/lash-09.jpg', alt: 'Volume lashes with blue color accents' },
          { src: '/images/instagram/lashes/lash-12.jpg', alt: 'Volume lashes on both eyes' },
          { src: '/images/instagram/lashes/lash-11.jpg', alt: 'Volume lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-15.jpg', alt: 'Volume lashes, three views of both eyes' },
          { src: '/images/instagram/lashes/lash-32.jpg', alt: 'Volume lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-33.jpg', alt: 'Dramatic volume lashes before and after' },
          { src: '/images/instagram/lashes/lash-35.jpg', alt: 'Volume lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-36.jpg', alt: 'Volume lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-38.jpg', alt: 'Volume lashes before and after, both eyes' },
          { src: '/images/instagram/lashes/lash-43.jpg', alt: 'Volume lashes before and after on brown eyes' },
          { src: '/images/instagram/lashes/lash-45.jpg', alt: 'Volume lashes before and after, from the side' },
          { src: '/images/instagram/lashes/lash-49.jpg', alt: 'Volume lashes before and after, eyes closed and open' },
          { src: '/images/instagram/lashes/lash-50.jpg', alt: 'Volume lashes on blue eyes, from above' },
          { src: '/images/instagram/lashes/lash-53.jpg', alt: 'Dramatic volume lashes from the side' },
          { src: '/images/instagram/lashes/lash-55.jpg', alt: 'Dense volume lashes on a closed eye, from the side' },
          { src: '/images/instagram/lashes/lash-56.jpg', alt: 'Volume lashes, three views of both eyes' },
          { src: '/images/instagram/lashes/lash-57.jpg', alt: 'Dramatic volume lashes on green eyes, two views' },
          { src: '/images/instagram/lashes/lash-60.jpg', alt: 'Volume lashes on green eyes from the side, two views' },
          { src: '/images/instagram/lashes/lash-62.jpg', alt: 'Volume lashes from above with eyes closed, two views' },
          { src: '/images/instagram/lashes/lash-63.jpg', alt: 'Volume lashes close up from the side, two views' },
          { src: '/images/instagram/lashes/lash-64.jpg', alt: 'Volume lashes on a closed eye, from the side' },
          { src: '/images/instagram/lashes/lash-65.jpg', alt: 'Volume lashes on a closed eye, close up' },
          { src: '/images/instagram/lashes/lash-66.jpg', alt: 'Dense volume lashes on a closed eye, from the side' },
        ],
      },
    ],
  },
  {
    id: 'brows',
    name: 'Brows',
    about: groupAbout('brows'),
    factLine: '',
    coverImage: '/images/tati/microblading-cover.jpg',
    coverAlt: 'Microblading before and after, full face',
    // Services hero arch: the owner's photo of a mapped brow (2026-12-17), assets/images-src/picks/brows-mapping.jpg,
    // cropped to 3:4 from 330,0 to 1540,1613 of the 1954x1950 original: both brows and eyes and the nose (owner asked
    // for more of her face), stopping above the Lashed.Ink watermark at the bottom. Was Home's brows-upward, zoomed
    // and turned. Home's hero Brows arch shows the same photo mirrored (brows-mapping-flip).
    heroImage: '/images/picks/brows-mapping.jpg',
    heroAlt: 'Brows mapped with white lines, client with her eyes closed',
    services: [
      {
        id: 'microblading',
        group: 'brows',
        name: 'Microblading',
        about: serviceAbout('microblading'),
        ctaLabel: 'Book a free consultation',
        ctaHref: '/contact?service=microblading',
        isExternal: false,
        facts: PMU_FACTS,
        photos: [
          // big arch: photo 15 of 41 (brow-42), small: the full-face before and after that was big (owner, 2026-12-17)
          { src: '/images/instagram/brows/brow-42.jpg', alt: 'Brows before and after, from the side' },
          { src: '/images/tati/microblading-cover.jpg', alt: 'Microblading before and after, full face' },
          { src: '/images/instagram/brows/brow-18.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-06.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-48.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-17.jpg', alt: 'Brows before and after' },
          { src: '/images/tati/microblading-1.jpg', alt: 'Microblading before and after, fine hair strokes' },
          { src: '/images/tati/microblading-2.jpg', alt: 'Microblading before and after, soft hair strokes' },
          { src: '/images/tati/microblading-3.jpg', alt: 'Microblading before and after, eyes open' },
          { src: '/images/tati/microblading-4.jpg', alt: 'Microblading before and after on blue eyes' },
          { src: '/images/instagram/brows/brow-01.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-05.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-26.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-21.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-29.jpg', alt: 'Brows before and after' },
          { src: '/images/tati/microblading-5.jpg', alt: 'Microblading before and after on a man' },
          { src: '/images/instagram/brows/brow-38.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-34.jpg', alt: 'One brow before and after' },
          { src: '/images/instagram/brows/brow-23.jpg', alt: 'Brows before and after on mature skin' },
          { src: '/images/instagram/brows/brow-52.jpg', alt: 'One brow before and after' },
          { src: '/images/instagram/brows/brow-24.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-46.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-61.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-64.jpg', alt: 'One brow before and after' },
          { src: '/images/instagram/brows/brow-59.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-65.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-32.jpg', alt: 'One brow before and after' },
          { src: '/images/instagram/brows/brow-22.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-11.jpg', alt: 'Brows before and after on mature skin' },
          { src: '/images/instagram/brows/brow-54.jpg', alt: 'Brows before and after on mature skin' },
          { src: '/images/instagram/brows/brow-25.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-37.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-12.jpg', alt: 'One brow in three stages' },
          { src: '/images/instagram/brows/brow-07.jpg', alt: 'Brows before and after, three stages' },
          { src: '/images/instagram/brows/brow-62.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/d/s-microblading.jpg', alt: 'Microblading, before and after, both brows' },
          { src: '/images/d/ba5.jpg', alt: 'Microblading, before and after, full face' },
          { src: '/images/d/ba2.jpg', alt: 'Microblading on an older client, before and after' },
          { src: '/images/d/b6.jpg', alt: 'Microblading, before and after, eyes closed' },
          { src: '/images/d/ba3.jpg', alt: 'Microblading, before and after, full face' },
          { src: '/images/d/b5.jpg', alt: 'Microblading, before and after, both brows' },
        ],
      },
      {
        id: 'powder',
        group: 'brows',
        name: 'Powder brows',
        about: serviceAbout('powder'),
        ctaLabel: 'Book a free consultation',
        ctaHref: '/contact?service=powder-brows',
        isExternal: false,
        facts: PMU_FACTS,
        photos: [
          // the client photo is the big one and the before-and-after the small one (owner, 2026-12-17; was the other way)
          { src: '/images/d/s-powder.jpg', alt: 'Powder brows on a client with eyes closed' },
          { src: '/images/tati/powder-cover.jpg', alt: 'Powder brows before and after, full face' },
          { src: '/images/instagram/brows/brow-47.jpg', alt: 'Brows before and after, bold shape' },
          { src: '/images/instagram/brows/brow-10.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-08.jpg', alt: 'Brows before and after' },
          // was photo 8 of Volume lashes; it shows brows, shaded like powder brows (owner, 2026-12-17)
          { src: '/images/d/g1.jpg', alt: 'Powder brows before and after, masked client from above' },
          { src: '/images/tati/powder-1.jpg', alt: 'Powder brows before and after, looking up' },
          { src: '/images/tati/powder-2.jpg', alt: 'Powder brows before and after, eyes closed' },
          { src: '/images/tati/powder-3.jpg', alt: 'Powder brows before and after, close up' },
          { src: '/images/tati/powder-4.jpg', alt: 'Powder brows, two views, eyes closed' },
          { src: '/images/instagram/brows/brow-40.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-16.jpg', alt: 'One brow before and after' },
        ],
      },
      {
        id: 'combo',
        group: 'brows',
        name: 'Combo brows',
        about: serviceAbout('combo'),
        ctaLabel: 'Book a free consultation',
        ctaHref: '/contact?service=combo-brows',
        isExternal: false,
        facts: PMU_FACTS,
        photos: [
          // big and small photos swapped, as with powder brows (owner, 2026-12-17; brow-51 was the big one)
          { src: '/images/instagram/brows/brow-28.jpg', alt: 'Brows before and after, with lash extensions' },
          { src: '/images/instagram/brows/brow-51.jpg', alt: 'Brows before and after, with lash extensions' },
          { src: '/images/instagram/brows/brow-60.jpg', alt: 'Brows before and after, with lash extensions' },
          { src: '/images/instagram/brows/brow-27.jpg', alt: 'Brows before and after' },
          { src: '/images/tati/combo-1.jpg', alt: 'Combo brows before and after, sparse to full' },
          { src: '/images/tati/combo-2.jpg', alt: 'Combo brows before and after, full face' },
          { src: '/images/tati/combo-3.jpg', alt: 'Combo brows before and after, eyes half closed' },
          { src: '/images/tati/combo-4.jpg', alt: 'Combo brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-43.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-35.jpg', alt: 'Brows before and after on mature skin' },
          { src: '/images/instagram/brows/brow-36.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-50.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-30.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-44.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-57.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-56.jpg', alt: 'Brows before and after, with eyeliner' },
          { src: '/images/instagram/brows/brow-39.jpg', alt: 'Brows before and after' },
          { src: '/images/instagram/brows/brow-14.jpg', alt: 'One brow in three stages' },
          { src: '/images/instagram/brows/brow-31.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/d/s-combo.jpg', alt: 'Combo brows, before and after, full face' },
          { src: '/images/d/ba4.jpg', alt: 'Combo brows, before and after, full face' },
          { src: '/images/d/b1.jpg', alt: 'Combo brows on a client with eyes closed' },
          { src: '/images/d/b2.jpg', alt: 'Combo brows, before and after, eyes closed' },
          { src: '/images/d/ba6.jpg', alt: 'Combo brows, before and after, both brows' },
          { src: '/images/d/b4.jpg', alt: 'Combo brows, before and after, both brows' },
          { src: '/images/tati/combo-5.jpg', alt: 'Combo brows before and after on mature skin' },
        ],
      },
      {
        id: 'corrections',
        group: 'brows',
        name: 'Corrections',
        about: serviceAbout('corrections'),
        ctaLabel: 'Book a free consultation',
        ctaHref: '/contact?service=correction',
        isExternal: false,
        facts: PMU_FACTS,
        photos: [
          { src: '/images/instagram/brows/brow-49.jpg', alt: 'Brows before and after, bold finish' },
          { src: '/images/instagram/brows/brow-55.jpg', alt: 'Brows before and after, eyes closed' },
          { src: '/images/instagram/brows/brow-74.jpg', alt: 'Old reddish brows, then lightened, then redone' },
          { src: '/images/instagram/brows/brow-33.jpg', alt: 'Brows before and after on mature skin' },
          { src: '/images/instagram/brows/brow-13.jpg', alt: 'One brow in three stages' },
        ],
      },
      {
        id: 'tint',
        group: 'brows',
        name: 'Brow tint and lamination',
        about: serviceAbout('tint'),
        ctaLabel: 'Book brow tint and lamination',
        ctaHref: BOOKING_URL,
        isExternal: true,
        facts: [],
        photos: [
          // Big arch = brow lamination (Instagram lash-04, framed from its left edge so the whole brow fits), small =
          // brow tint, a new photo from the owner (2026-12-17)
          { src: '/images/instagram/lashes/lash-04.jpg', alt: 'Laminated brows and lash extensions, close-up', archPos: '0% 50%' },
          { src: '/images/picks/brow-tint-full-face.jpg', alt: 'Brow tint and lash extensions, full face' },
          { src: '/images/tati/tint-header.jpg', alt: 'Brow tint and lashes, before and after' },
          { src: '/images/tati/tint-1.jpg', alt: 'Brow tint before and after, full face' },
          { src: '/images/tati/tint-2.jpg', alt: 'Brow lamination and lashes, before and after' },
          { src: '/images/tati/tint-3.jpg', alt: 'Brow tint and lashes before and after, side view' },
          { src: '/images/d/b3.jpg', alt: 'Brow tint before and after, eyes closed' },
          { src: '/images/tati/tint-4.jpg', alt: 'Brow tint before and after, with a face mask' },
        ],
      },
    ],
  },
  {
    id: 'lips',
    name: 'Lips',
    about: groupAbout('lips'),
    factLine: '',
    coverImage: '/images/instagram/lips/lip-04.jpg',
    coverAlt: 'Lip blush before and after, warm red',
    // Services hero arch: the before and after from the small rectangle in Home's services section (owner,
    // 2026-12-17; tried reel-lips1-after first, was lip-04). Nearly square, so the arch trims its sides.
    heroImage: '/images/tati/lips-cinema.jpg',
    heroAlt: 'Lip blush before and after, glossy red',
    services: [
      {
        id: 'lip-blush',
        group: 'lips',
        name: 'Lip blush',
        about: serviceAbout('lip-blush'),
        ctaLabel: 'Book a free consultation',
        ctaHref: '/contact?service=lip-blush',
        isExternal: false,
        facts: PMU_FACTS,
        photos: [
          { src: '/images/instagram/lips/lip-04.jpg', alt: 'Lip blush before and after, warm red' },
          { src: '/images/d/g2.jpg', alt: 'Lip blush, before and after, close up' },
          { src: '/images/instagram/lips/lip-09.jpg', alt: 'Finished lip blush, glossy red' },
          { src: '/images/instagram/lips/lip-08.jpg', alt: 'Lip blush before and after in red' },
          { src: '/images/tati/lips-1.jpg', alt: 'Lip blush before and after, glossy red' },
          { src: '/images/tati/lips-2.jpg', alt: 'Lip blush before and after, bold red' },
          { src: '/images/d/s-lipblush.jpg', alt: 'Lip blush, before and after, full face' },
          { src: '/images/instagram/lips/lip-06.jpg', alt: 'Lip blush before and after, soft rose' },
          { src: '/images/instagram/lips/lip-03.jpg', alt: 'Lip blush before and after, coral' },
          { src: '/images/instagram/lips/lip-01.jpg', alt: 'Lip blush before and after, red' },
          { src: '/images/instagram/lips/lip-05.jpg', alt: 'Lip blush before and after, deep red' },
          { src: '/images/instagram/lips/lip-02.jpg', alt: 'Lip blush before and after, from the side' },
          { src: '/images/instagram/lips/lip-07.jpg', alt: 'Lip blush before and after in deep red' },
        ],
      },
      {
        id: 'lip-neutralization',
        group: 'lips',
        name: 'Lip neutralization',
        about: serviceAbout('lip-neutralization'),
        ctaLabel: 'Book a free consultation',
        ctaHref: '/contact?service=lip-neutralization',
        isExternal: false,
        facts: PMU_FACTS,
        photos: [
          { src: '/images/d/s-darklip.jpg', alt: 'Lip neutralization, before and after, close up' },
        ],
      },
    ],
  },
];

export const RECENT_RESULTS: RecentResultItem[] = [
  { src: '/images/instagram/lashes/lash-33.jpg', alt: 'Lashes before and after: a full, dramatic volume set on brown eyes', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-04.jpg', alt: 'Brows before and after: fuller, defined brows over dark, open eyes', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lips/lip-01.jpg', alt: 'Lip blush before and after: muted rose lips to a saturated red', cap: 'Lip blush', category: 'lips' },
  { src: '/images/instagram/lashes/lash-43.jpg', alt: 'Lashes before and after: a soft, dense set on brown eyes', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-47.jpg', alt: 'Brows before and after: bold, sharply shaped brows with a lash set', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lashes/lash-48.jpg', alt: 'Lashes before and after on blue eyes, in three steps', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-28.jpg', alt: 'Brows before and after: dark, full brows over striking eyes', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lashes/lash-41.jpg', alt: 'Lashes before and after: a wispy set on brown eyes', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-02.jpg', alt: 'Brows before and after, both brows, eyes open', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lashes/lash-39.jpg', alt: 'Lashes before and after: a full set on brown eyes', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-18.jpg', alt: 'Brows before and after: soft, even brows, eyes open', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lips/lip-04.jpg', alt: 'Lip blush before and after: muted lips to a warm coral', cap: 'Lip blush', category: 'lips' },
  { src: '/images/instagram/brows/brow-10.jpg', alt: 'Brows before and after with a lash set, hazel eyes', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lashes/lash-49.jpg', alt: 'Lashes before and after: eyes closed, then open with a full set', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-17.jpg', alt: 'Brows before and after, blue eye', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/brows/brow-56.jpg', alt: 'Brows before and after: a bold, defined brow with winged liner', cap: 'Brows', category: 'brows' },
  { src: '/images/d/ba-lash1.jpg', alt: 'Lashes before and after on dark brown eyes', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-51.jpg', alt: 'Brows before and after, with a lash set', cap: 'Brows', category: 'brows' },
  { src: '/images/picks/ba-brow4.jpg', alt: 'Brows before and after: clean, even healed brows', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lips/lip-03.jpg', alt: 'Lip blush before and after: pale lips to soft coral', cap: 'Lip blush', category: 'lips' },
  { src: '/images/instagram/lashes/lash-32.jpg', alt: 'Lashes before and after: a full set on brown eyes', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-60.jpg', alt: 'Brows before and after with a lash set, eyes open', cap: 'Brows', category: 'brows' },
  { src: '/images/instagram/lashes/lash-36.jpg', alt: 'Lashes before and after on a green eye', cap: 'Lash extensions', category: 'lashes' },
  { src: '/images/instagram/brows/brow-06.jpg', alt: 'Brows before and after: soft, natural brows, eyes open', cap: 'Brows', category: 'brows' },
];

export const BEFORE_PREP = {
  lashes: [
    { key: '48 hrs before', text: 'No waterproof eye makeup for 48 hours and no caffeine for 3 hours before.' },
    { key: 'Arrival', text: 'Come with clean lashes.' },
    { key: '4-week fills', text: 'Fills must be within 4 weeks. After that, even by a day, it’s booked as a full set.' },
  ],
  pmu: [
    { key: 'Free consultation', text: 'I approve every permanent makeup appointment personally. Reach out for a free consultation in person or by phone.' },
    { key: 'Previous work', text: 'Have previous permanent makeup? Send clear photos with no makeup or filters before booking.' },
    { key: '48 hrs before', text: 'Avoid blood thinners for 48 hours and caffeine for 24 hours before.' },
  ],
  policies: [
    { key: '15-min grace', text: '15-minute grace period, then the appointment is cancelled and 50% is charged.' },
    { key: '24-hr notice', text: 'Cancel or reschedule at least 24 hours ahead, or 50% is charged. No-shows are charged 100%.' },
    { key: 'No refunds', text: 'No refunds.' },
    { key: 'Resolution', text: 'I’ll always work with you to make sure you’re happy with your results.' },
  ],
} as const;
