// Photos behind the Home services section on desktop (901px and up), four per service (owner, 2026-12-14),
// for the owner to compare at /?lashbg=1..4&browbg=1..4&lipbg=1..4 and side by side at /compare/photos.
// current is the photo that was there (a before and after with the seam across the screen). It stays the
// default until the owner picks; 1 is my pick for each.
// The brows and lips photos are the "after" half of a stacked before and after, cut in assets/images-src/picks/cin-*.

export type CinemaPhoto = { img: string; alt: string; pos: string; note: string };
export type CinemaService = 'lashes' | 'brows' | 'lips';

export const CINEMA_PHOTO_KEYS = ['current', '1', '2', '3', '4'] as const;
export type CinemaPhotoKey = (typeof CINEMA_PHOTO_KEYS)[number];

export const CINEMA_PARAM: Record<CinemaService, string> = { lashes: 'lashbg', brows: 'browbg', lips: 'lipbg' };

export const CINEMA_PHOTOS: Record<CinemaService, Record<CinemaPhotoKey, CinemaPhoto>> = {
  lashes: {
    current: {
      img: '/images/tati/lash-cinema.jpg',
      alt: 'Lash extensions close-up, eyes open and closed',
      pos: '50% 60%',
      note: 'Before and after, eyes closed then open (1024px wide)',
    },
    '1': {
      img: '/images/instagram/lashes/lash-24.jpg',
      alt: 'Volume lash extensions on one eye, close-up',
      pos: '50% 50%',
      note: 'A full fan of volume lashes across the screen (1440px)',
    },
    '2': {
      img: '/images/tati/classic-3.jpg',
      alt: 'Classic lash extensions on a brown eye',
      pos: '50% 45%',
      note: 'Classic set, the eye sits between the words and the list. The sharpest photo (4032px); a black mask shows at the edge',
    },
    '3': {
      img: '/images/tati/hybrid-cover.jpg',
      alt: 'Hybrid lash extensions under a full brow',
      pos: '50% 62%',
      note: 'Hybrid set with the brow above it (1688px)',
    },
    '4': {
      img: '/images/tati/volume-1.jpg',
      alt: 'Volume lash extensions on a green eye',
      pos: '50% 35%',
      note: 'Volume set on a green eye; a mask strap crosses the corner (3024px)',
    },
  },
  brows: {
    current: {
      img: '/images/tati/brows-cinema.jpg',
      alt: 'Microblading brow before and after close-up',
      pos: '50% 40%',
      note: 'Before and after, with the seam across the screen (1024px)',
    },
    '1': {
      img: '/images/picks/cin-brows-powder3.jpg',
      alt: 'Powder brow arched above a brown eye',
      pos: '50% 50%',
      note: 'One clean arched powder brow above the eye (2017px)',
    },
    '2': {
      img: '/images/picks/cin-brows-brow28.jpg',
      alt: 'Shaped brow and lash extensions, close-up',
      pos: '50% 50%',
      note: 'A strong brow with lash extensions in the shot (2048px)',
    },
    '3': {
      img: '/images/picks/cin-brows-b2.jpg',
      alt: 'Powder brow on a client with eyes closed',
      pos: '50% 50%',
      note: 'A bold powder brow, eye closed (2048px)',
    },
    '4': {
      img: '/images/picks/cin-brows-powder4.jpg',
      alt: 'Powder brows on a client with eyes closed',
      pos: '50% 50%',
      note: 'Soft powder brows from a low angle (2048px)',
    },
  },
  lips: {
    current: {
      img: '/images/tati/lips-cinema.jpg',
      alt: 'Lip blush before and after, glossy red',
      pos: '50% 50%',
      note: 'Before and after, with the seam across the screen (1024px)',
    },
    '1': {
      img: '/images/picks/cin-lips-lip05.jpg',
      alt: 'Lip blush in a deep glossy red',
      pos: '50% 50%',
      note: 'Full glossy red lips across the middle (2048px)',
    },
    '2': {
      img: '/images/picks/cin-lips-lip04.jpg',
      alt: 'Lip blush in a warm red',
      pos: '50% 50%',
      note: 'Warm rose red that fills the frame (2048px)',
    },
    '3': {
      img: '/images/picks/cin-lips-lip03.jpg',
      alt: 'Lip blush in coral',
      pos: '50% 50%',
      note: 'A soft coral, matte (1877px)',
    },
    '4': {
      img: '/images/picks/cin-lips-lip08.jpg',
      alt: 'Lip blush in a soft glossy red',
      pos: '50% 50%',
      note: 'Soft red with the cupid’s bow in view (1440px)',
    },
  },
};

export const pickCinemaKey = (v: string | null): CinemaPhotoKey =>
  v && (CINEMA_PHOTO_KEYS as readonly string[]).includes(v) ? (v as CinemaPhotoKey) : 'current';
