'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { responsive, SLOT, srcSetUpTo } from '@/lib/responsive';
import BrandDot from '@/components/BrandDot';
import InstagramIcon from '@/components/InstagramIcon';
import ServicesReel, { REEL_BG, REEL_BG_DEFAULT, REEL_BG_OPTIONS, type ReelBg } from './ServicesReel';
import dynamic from 'next/dynamic';
import ServicesRows, { ROWS_EDGE, ROWS_EDGE_DEFAULT, ROWS_EDGE_OPTIONS, type RowsEdge } from './ServicesRows';
import { FOOT_BG, FOOT_BG_DEFAULT, FOOT_BG_KEY, FOOT_BG_OPTIONS, type FootBg } from '@/lib/footBg';
import { CINEMA_PARAM, CINEMA_PHOTOS, CINEMA_PHOTO_KEYS, pickCinemaKey, type CinemaPhotoKey, type CinemaService } from './cinemaPhotos';

// Home scrollytelling round 2 (2026-12-12), tailored to owner direction:
//   - Kept: logo-first hero simplicity (no nav logo at scroll 0), Results=marquee, Proof=rail
//   - Focus: refined evolutions of current hero + 3 brand-new editorial Services experiences
// Defaults (2026-12-12): hero=logo-arch, results=marquee, services=cinema, proof=rail.
// Phone hero options (owner, 2026-12-13): the arch hero with the brows and lashes work back on phones, at
// /?hero=arch-fan|arch-badges|arch-pair|arch-cycle. Each is logo-arch exactly from 681px up. arch-badges is the default
// (owner, 2026-12-13); /?hero=logo-arch is the single phone arch from before.
export const HERO_OPTIONS = ['logo-arch', 'arch-fan', 'arch-badges', 'arch-pair', 'arch-cycle', 'logo-mono', 'logo-triptych', 'current'] as const;
const ARCH_PHONE = ['arch-fan', 'arch-badges', 'arch-pair', 'arch-cycle'] as const;
const isArchPhone = (h: string): h is (typeof ARCH_PHONE)[number] => (ARCH_PHONE as readonly string[]).includes(h);
export const RESULTS_OPTIONS = ['marquee', 'depth', 'current'] as const;
// Pinned reels after the owner's screen recording (2026-12-16): arch (its Variant 1), frames (Variant 3), arch-frames
// (the two together), in ServicesReel.tsx. arch-frames is the default (owner picked it, 2026-12-16); cinema was before.
export const SERVICES_OPTIONS = ['cinema', 'arch', 'frames', 'arch-frames', 'rows', 'sheets', 'gallery', 'current'] as const;
export const PROOF_OPTIONS = ['rail', 'scale', 'current'] as const;
// How the brows and lashes arches come in after Tati (owner, 2026-12-14), at /?sides=fan|peek|bloom|unfold|current.
// peek is the default (owner picked it, 2026-12-14); current is the flat rise inside each arch, like Tati's photo.
export const SIDES_OPTIONS = ['fan', 'peek', 'bloom', 'unfold', 'current'] as const;

export type HeroOpt = (typeof HERO_OPTIONS)[number];
export type ResultsOpt = (typeof RESULTS_OPTIONS)[number];
export type ServicesOpt = (typeof SERVICES_OPTIONS)[number];
export type ProofOpt = (typeof PROOF_OPTIONS)[number];
export type SidesOpt = (typeof SIDES_OPTIONS)[number];

const DEFAULTS = {
  hero: 'arch-badges' as HeroOpt, // owner picked badges for phones, 2026-12-13 (desktop is logo-arch exactly)
  results: 'marquee' as ResultsOpt,
  services: 'arch-frames' as ServicesOpt, // owner picked arch-frames, 2026-12-16 (was cinema)
  proof: 'rail' as ProofOpt,
  sides: 'peek' as SidesOpt, // owner picked peek, 2026-12-14
};

// The review cards' background (2026-12-16), for the owner to compare at /?reviewbg=g1 ... g6|current: a very slight
// gradient from the paper the cards are now into the site's nude tan (--sand), in six ways. `current` (flat paper)
// stays the default until the owner picks one. The gradients are in styles/options.css (.words-rail[data-reviewbg]).
export const REVIEW_BG = {
  g1: 'Rise',
  g2: 'Foot',
  g3: 'Corner',
  g4: 'Diagonal',
  g5: 'Glow',
  g6: 'Crown',
  current: 'Flat',
} as const;
export type ReviewBg = keyof typeof REVIEW_BG;
export const REVIEW_BG_OPTIONS = Object.keys(REVIEW_BG) as ReviewBg[];
const REVIEW_BG_DEFAULT: ReviewBg = 'current';

// The review cards themselves (2026-12-17), for the owner to compare at /?reviewcard=c1 ... c4|current, after he
// found the gradients above still flat. While one is set it takes over from ?reviewbg. c5, Tan outline, is the default
// (owner picked it, 2026-12-17); `current` is the plain outlined card from before. The looks are in styles/options.css (.words-rail[data-reviewcard]).
export const REVIEW_CARD = {
  c1: 'Tan',
  c2: 'Cocoa',
  c3: 'Header',
  c4: 'Mixed',
  c5: 'Tan outline', // c1 as an outline, no pink in the card, the reviewer's initial at the foot (owner, 2026-12-17)
  // hybrids (2026-12-17): the big quote mark and the initial-and-stars row on paper, no solid tan or cocoa (owner)
  h1: 'Outline',
  h2: 'Lifted',
  h3: 'Signed',
  h4: 'Bubble',
  current: 'Plain',
} as const;
export type ReviewCard = keyof typeof REVIEW_CARD;
export const REVIEW_CARD_OPTIONS = Object.keys(REVIEW_CARD) as ReviewCard[];
// The big quote mark on the default card (2026-12-17), for the owner to compare at /?quotemark=q1 ... q4|current:
// black (current) read too intense; he wants it elegant and minimal, keeping the tan initials. Styles in
// styles/options.css (.words-rail[data-quotemark]). q3, Small taupe, is the default (owner picked it, 2026-12-17).
export const QUOTE_MARK = {
  q1: 'Taupe', // same size, the site's taupe (--line-strong)
  q2: 'Small', // black, about half the size
  q3: 'Small taupe', // half the size, taupe
  q4: 'Outline', // half the size, a thin taupe outline
  current: 'Black',
} as const;
export type QuoteMark = keyof typeof QUOTE_MARK;
export const QUOTE_MARK_OPTIONS = Object.keys(QUOTE_MARK) as QuoteMark[];
const QUOTE_MARK_DEFAULT: QuoteMark = 'q3'; // owner picked Small taupe, 2026-12-17 (was current, black)

// The line under the hero headline (2026-12-17), for the owner to compare at /?herocopy=current|warm|welcome|together.
// The owner found the current line cold and picked welcome (2026-12-17). "More than seven years"
// is from the owner (2026-12-17); Tati's bio text said over 5 when she wrote it.
export const HERO_COPY = {
  current: 'I’m Tatiana Herran, a licensed esthetician. Lash extensions book online; permanent makeup begins with a free consultation.',
  warm: 'I’m Tatiana Herran, a licensed esthetician in Denver. Soft and natural or bold, I’ll help you find the look that feels like you.',
  welcome: 'Hi, I’m Tati. For more than seven years I’ve helped people feel confident with lashes, brows and lips made for their features.',
  together: 'I’m Tati, a licensed esthetician in Denver. Tell me what you love and what you’d change, and we’ll plan your look together.',
} as const;
export type HeroCopy = keyof typeof HERO_COPY;
export const HERO_COPY_OPTIONS = Object.keys(HERO_COPY) as HeroCopy[];
const HERO_COPY_DEFAULT: HeroCopy = 'welcome'; // owner picked Welcome, 2026-12-17 (was current)
const HERO_COPY_LABELS: Record<HeroCopy, string> = { current: 'Curr', warm: 'Warm', welcome: 'Welcome', together: 'Together' };

// The Tatiana Herran section's two paragraphs (2026-12-17), at /?tati=current|tati. tati is a short version of the bio
// Tati liked (her own text, rewritten plain; the full version is on About at /about?bio=tati). tati is the default (owner, 2026-12-17).
const TATI_COPY = {
  current: [
    'I’m a licensed esthetician specializing in permanent makeup and eyelash extensions in Denver. Every appointment is one-on-one in a private studio.',
    'Whether you want a soft classic set or full-density brows and lip blush, I map every service to your natural features and skin type so the healed work holds up cleanly.',
  ],
  tati: [
    'I’m a licensed esthetician in Denver, specializing in permanent makeup and eyelash extensions, with more than seven years behind me. What I love most is helping people feel confident in their own features.',
    'I work anywhere from soft and natural to bold and dramatic. Every appointment is one-on-one in my private studio, and every look is planned around your face, so it still looks like you.',
  ],
} as const;
export type TatiCopy = keyof typeof TATI_COPY;
export const TATI_COPY_OPTIONS = Object.keys(TATI_COPY) as TatiCopy[];
const TATI_COPY_DEFAULT: TatiCopy = 'tati'; // owner picked Tati's bio, 2026-12-17 (was current)
const REVIEW_CARD_DEFAULT: ReviewCard = 'c5'; // owner picked c5, Tan outline, 2026-12-17 (was current)
// how long a quote is, so the short ones can be set larger (every style but c3 and current)
const quoteLen = (q: string) => (q.length <= 45 ? 's' : q.length <= 70 ? 'm' : 'l');

const BOOKING_URL = 'https://squareup.com/appointments/book/ZD47SF4KTBRZS';
const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Lashed+Ink/@39.6557629,-104.9904676,17z/data=!4m8!3m7!1s0x876c7d6b4d0b6541:0x7fdc41c1838006f1!8m2!3d39.6557629!4d-104.9904676!9m1!1b1';

type ServiceItem = {
  id: string;
  group: 'lashes' | 'brows' | 'lips';
  groupLabel: string;
  name: string;
  desc: string;
  img: string;
  alt: string;
  pos?: string;
};

const SERVICE_GROUPS: {
  id: 'lashes' | 'brows' | 'lips';
  label: string;
  note: string;
  tone: 'sand' | 'linen' | 'cocoa';
  ctaLabel: string;
  ctaHref: string;
  ctaExternal: boolean;
}[] = [
  {
    id: 'lashes',
    label: 'Lashes',
    note: 'Fills within 4 weeks. Come with clean lashes. Book directly online.',
    tone: 'sand',
    ctaLabel: 'Book lashes on Square',
    ctaHref: BOOKING_URL,
    ctaExternal: true,
  },
  {
    id: 'brows',
    label: 'Brows',
    note: 'Permanent makeup starts with a free consultation. First session 2 to 3 hours, touch-up 6 weeks later.',
    tone: 'linen',
    ctaLabel: 'Request free brow consult',
    ctaHref: '/contact',
    ctaExternal: false,
  },
  {
    id: 'lips',
    label: 'Lips',
    note: 'Permanent makeup for tone and definition. Every lip service begins with a free consultation.',
    tone: 'cocoa',
    ctaLabel: 'Request free lip consult',
    ctaHref: '/contact',
    ctaExternal: false,
  },
];

const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'classic',
    group: 'lashes',
    groupLabel: 'Lashes',
    name: 'Classic lashes',
    desc: 'One extension on each natural lash. The most natural option, in place of mascara.',
    img: '/images/d/lash-cover.jpg',
    alt: 'Classic lashes close-up on a brown eye',
    pos: '50% 45%',
  },
  {
    id: 'hybrid',
    group: 'lashes',
    groupLabel: 'Lashes',
    name: 'Hybrid lashes',
    desc: 'Classic lashes mixed with light volume fans for texture and fullness without full drama.',
    img: '/images/instagram/lashes/lash-07.jpg',
    alt: 'Hybrid lashes on a brown eye',
    pos: '60% 50%',
  },
  {
    id: 'volume',
    group: 'lashes',
    groupLabel: 'Lashes',
    name: 'Volume lashes',
    desc: 'Several fine extensions fanned on each natural lash. The fullest, fluffiest look in the studio.',
    img: '/images/d/s-volume.jpg',
    alt: 'Volume lashes, one green eye close up',
  },
  {
    id: 'microblading',
    group: 'brows',
    groupLabel: 'Brows',
    name: 'Microblading',
    desc: 'Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.',
    img: '/images/instagram/brows/brow-18.jpg',
    alt: 'Brows before and after, soft and even',
    pos: '40% 50%',
  },
  {
    id: 'powder',
    group: 'brows',
    groupLabel: 'Brows',
    name: 'Powder brows',
    desc: 'Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.',
    img: '/images/picks/home-cover-powder.jpg',
    alt: 'Powder brows, close-up with eyes closed',
  },
  {
    id: 'combo',
    group: 'brows',
    groupLabel: 'Brows',
    name: 'Combo brows',
    desc: 'Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.',
    img: '/images/instagram/brows/brow-51.jpg',
    alt: 'Brows before and after, with lash extensions',
    pos: '60% 50%',
  },
  {
    id: 'corrections',
    group: 'brows',
    groupLabel: 'Brows',
    name: 'Corrections',
    desc: 'Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.',
    img: '/images/instagram/brows/brow-49.jpg',
    alt: 'Brow correction before and after',
    pos: '60% 50%',
  },
  {
    id: 'tint',
    group: 'brows',
    groupLabel: 'Brows',
    name: 'Brow tint and lamination',
    desc: 'Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.',
    img: '/images/picks/hero-brows.jpg',
    alt: 'Laminated brow and lash extensions close-up',
    pos: '42% 48%',
  },
  {
    id: 'lip-blush',
    group: 'lips',
    groupLabel: 'Lips',
    name: 'Lip blush',
    desc: 'Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.',
    img: '/images/instagram/lips/lip-04.jpg',
    alt: 'Lip blush before and after, warm red',
  },
  {
    id: 'lip-neutralization',
    group: 'lips',
    groupLabel: 'Lips',
    name: 'Lip neutralization',
    desc: 'Gradually neutralizes dark or uneven pigment on the lips over a few sessions.',
    img: '/images/d/s-darklip.jpg',
    alt: 'Lip neutralization, before and after, close up',
  },
];

const RESULTS_SHOWCASE = [
  {
    img: '/images/d/lash-cover.jpg',
    alt: 'Classic lash extensions, clean close-up of a brown eye',
    title: 'Classic lashes',
    category: 'Lashes',
    slot: SLOT.wide,
  },
  {
    img: '/images/picks/brows-upward.jpg',
    alt: 'Brows and lash extensions, close-up of a client looking up',
    title: 'Brows & lashes',
    category: 'Brows',
    slot: SLOT.half,
  },
  {
    img: '/images/instagram/lips/lip-04.jpg',
    alt: 'Lip blush before and after, warm rose tone',
    title: 'Lip blush',
    category: 'Lips',
    slot: SLOT.third,
  },
  {
    img: '/images/d/s-volume.jpg',
    alt: 'Volume lash extensions, close-up on a green eye',
    title: 'Volume lashes',
    category: 'Lashes',
    slot: SLOT.half,
  },
  {
    img: '/images/picks/home-cover-powder.jpg',
    alt: 'Powder brows close-up with eyes closed',
    title: 'Powder brows',
    category: 'Brows',
    slot: SLOT.half,
  },
  {
    img: '/images/d/s-lipblush.jpg',
    alt: 'Lip blush before and after, full face comparison',
    title: 'Lip blush before & after',
    category: 'Lips',
    slot: SLOT.half,
  },
] as const;

const REVIEWS = [
  {
    quote: 'Hands down the best lash artist in Denver!',
    author: 'Rachel S.',
    context: 'Lash extensions for almost four years',
  },
  {
    quote: 'I also gained so much knowledge about skin and permanent makeup from Tatiana.',
    author: 'Marissa P.',
    context: 'Correction',
  },
  {
    quote: 'My brows have held up for 4+ years.',
    author: 'Deidre H.',
    context: 'Microblading and lashes',
  },
  {
    quote: 'Extremely detail oriented, responsive, professional & so sweet.',
    author: 'Summer V.',
    context: 'Google review',
  },
  {
    quote: 'Tatiana is by far the most talented, she’s like an artist.',
    author: 'Heidi S.',
    context: 'Lash extensions',
  },
  {
    quote: 'I cannot say enough positive things about Tatiana. She is beyond kind and thorough.',
    author: 'Jess C.',
    context: 'Google review',
  },
] as const;

const OPT_LABELS: Record<string, string> = {
  'logo-arch': 'Arch+',
  'arch-fan': 'Phone: fan',
  'arch-badges': 'Phone: badges',
  'arch-pair': 'Phone: pair',
  'arch-cycle': 'Phone: cycle',
  'logo-mono': 'Mono',
  'logo-triptych': 'Triptych',
  marquee: 'Marquee',
  depth: 'Depth',
  cinema: 'Cinema',
  sheets: 'Sheets',
  gallery: 'Gallery',
  arch: 'Arch reel',
  frames: 'Frames reel',
  'arch-frames': 'Arch + frames',
  rows: 'Arch rows',
  rail: 'Rail',
  scale: 'Scale',
  current: 'Curr',
  fan: 'Fan',
  peek: 'Peek',
  bloom: 'Bloom',
  unfold: 'Unfold',
};

function pickOpt<T extends readonly string[]>(value: string | null, allowed: T, fallback: T[number]): T[number] {
  if (value && (allowed as readonly string[]).includes(value)) {
    return value as T[number];
  }
  return fallback;
}

function StaticStars() {
  return (
    <span className="stars stars--static" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" width="16" height="16">
          <path
            className="f"
            d="M12 2.8l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.36l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93z"
          />
        </svg>
      ))}
    </span>
  );
}

// the reviewer's initial in a tan circle, the name, five stars and "Google" (review card styles c3 and h1 to h4)
// c5 leaves the stars and "Google" out (stars={false}), so no pink is in the card (owner, 2026-12-17)
function ReviewerMark({ author, context, stars = true }: { author: string; context?: string; stars?: boolean }) {
  return (
    <>
      <span className="rv-init" aria-hidden="true">
        {author.charAt(0)}
      </span>
      <span className="rv-who">
        <strong>{author}</strong>
        {stars && (
          <span className="rv-src">
            <StaticStars />
            <span>Google</span>
          </span>
        )}
        {context && <span className="rv-ctx">{context}</span>}
      </span>
    </>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function ChevronIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
    </svg>
  );
}

declare global {
  interface Window {
    __heroEnd?: number;
  }
}

// The hero's side arches as drawn (measured 2026-12-17): about 29vw on phones (the badges), 21vw from there to 1380px,
// then 290px. SLOT.arch (80vw on phones) had 3x phones download the 1200px files for 109px arches.
const HERO_SIDE_SIZES = '(max-width: 600px) 29vw, (max-width: 1380px) 21vw, 290px';

// The options bar only shows for a link with an option in it (the owner's and the client's comparisons), so it and its
// CSS download then, not for every visitor (2026-12-17).
const OptionBar = dynamic(() => import('./OptionBar'), { ssr: false });

// The results marquee's tiles are all one size (measured 2026-12-17): 312px at 390, 353px at 768, 380px at 1024, 420px
// from about 1140px. The wide/half/third slots asked for 90vw, 72vw or 44vw on phones, so some tiles came too big and
// the 44vw ones too small (soft).
const RESULTS_TILE_SIZES = '(max-width: 600px) 80vw, (max-width: 900px) 46vw, (max-width: 1140px) 37vw, 420px';

export default function HomeExperience({ instagramSlot }: { instagramSlot: React.ReactNode }) {
  const [hero, setHero] = useState<HeroOpt>(DEFAULTS.hero);
  const [results, setResults] = useState<ResultsOpt>(DEFAULTS.results);
  const [services, setServices] = useState<ServicesOpt>(DEFAULTS.services);
  const [proof, setProof] = useState<ProofOpt>(DEFAULTS.proof);
  const [sides, setSides] = useState<SidesOpt>(DEFAULTS.sides);
  // ?reelbg= (2026-12-16): the services reel's background; the options and default are in ServicesReel.tsx.
  const [reelBg, setReelBg] = useState<ReelBg>(REEL_BG_DEFAULT);
  // ?reviewbg= (2026-12-16): the review cards' background; the options are REVIEW_BG above.
  const [reviewBg, setReviewBg] = useState<ReviewBg>(REVIEW_BG_DEFAULT);
  // ?reviewcard= (2026-12-17): the review cards' look; the options are REVIEW_CARD above.
  const [reviewCard, setReviewCard] = useState<ReviewCard>(REVIEW_CARD_DEFAULT);
  // ?quotemark= (2026-12-17): the big quote mark's look on the default card; the options are QUOTE_MARK above.
  const [quoteMark, setQuoteMark] = useState<QuoteMark>(QUOTE_MARK_DEFAULT);
  const [heroCopy, setHeroCopy] = useState<HeroCopy>(HERO_COPY_DEFAULT);
  const [tatiCopy, setTatiCopy] = useState<TatiCopy>(TATI_COPY_DEFAULT);
  // ?rowsedge= (2026-12-17): where each photo meets the tan in ?services=rows; the options are in ServicesRows.tsx.
  const [rowsEdge, setRowsEdge] = useState<RowsEdge>(ROWS_EDGE_DEFAULT);
  // ?footbg= (2026-12-16): the footer's background, on every page; HeadScript sets it before paint, the dock here changes it.
  const [footBg, setFootBg] = useState<FootBg>(FOOT_BG_DEFAULT);
  // which photo sits behind each service in the cinema section (cinemaPhotos.ts, owner 2026-12-14)
  const [cinemaPhoto, setCinemaPhoto] = useState<Record<CinemaService, CinemaPhotoKey>>({ lashes: 'current', brows: 'current', lips: 'current' });
  const [showDock, setShowDock] = useState(false);

  // Scrollytelling & interactive states
  const [heroLive, setHeroLive] = useState(false);
  const [reelProg, setReelProg] = useState(20);
  const [cinemaIdx, setCinemaIdx] = useState<0 | 1 | 2>(0);
  const [sheetOpen, setSheetOpen] = useState<Record<'lashes' | 'brows' | 'lips', string>>({
    lashes: 'classic',
    brows: 'microblading',
    lips: 'lip-blush',
  });
  const [galActiveGroup, setGalActiveGroup] = useState<'lashes' | 'brows' | 'lips'>('lashes');
  const [curSvcIdx, setCurSvcIdx] = useState(0);
  const [curQuoteIdx, setCurQuoteIdx] = useState(0);
  const [pairPage, setPairPage] = useState(0);
  const [wordsRailProg, setWordsRailProg] = useState(36);

  const mainRef = useRef<HTMLElement>(null);
  const cinemaStRef = useRef<ScrollTrigger | null>(null);
  const reelViewportRef = useRef<HTMLDivElement>(null);
  const wordsRailRef = useRef<HTMLDivElement>(null);

  // Read URL params on mount & popstate so SSR stays 100% static
  useEffect(() => {
    const syncFromUrl = () => {
      const sp = new URLSearchParams(window.location.search);
      const h = pickOpt(sp.get('hero'), HERO_OPTIONS, DEFAULTS.hero);
      const r = pickOpt(sp.get('results'), RESULTS_OPTIONS, DEFAULTS.results);
      const s = pickOpt(sp.get('services'), SERVICES_OPTIONS, DEFAULTS.services);
      const p = pickOpt(sp.get('proof'), PROOF_OPTIONS, DEFAULTS.proof);
      setHero(h);
      setResults(r);
      setServices(s);
      setProof(p);
      setSides(pickOpt(sp.get('sides'), SIDES_OPTIONS, DEFAULTS.sides));
      setReelBg(pickOpt(sp.get('reelbg'), REEL_BG_OPTIONS, REEL_BG_DEFAULT));
      setReviewBg(pickOpt(sp.get('reviewbg'), REVIEW_BG_OPTIONS, REVIEW_BG_DEFAULT));
      setReviewCard(pickOpt(sp.get('reviewcard'), REVIEW_CARD_OPTIONS, REVIEW_CARD_DEFAULT));
      setRowsEdge(pickOpt(sp.get('rowsedge'), ROWS_EDGE_OPTIONS, ROWS_EDGE_DEFAULT));
      setQuoteMark(pickOpt(sp.get('quotemark'), QUOTE_MARK_OPTIONS, QUOTE_MARK_DEFAULT));
      setHeroCopy(pickOpt(sp.get('herocopy'), HERO_COPY_OPTIONS, HERO_COPY_DEFAULT));
      setTatiCopy(pickOpt(sp.get('tati'), TATI_COPY_OPTIONS, TATI_COPY_DEFAULT));
      setFootBg(pickOpt(document.documentElement.getAttribute('data-footbg'), FOOT_BG_OPTIONS, FOOT_BG_DEFAULT));
      setCinemaPhoto({
        lashes: pickCinemaKey(sp.get(CINEMA_PARAM.lashes)),
        brows: pickCinemaKey(sp.get(CINEMA_PARAM.brows)),
        lips: pickCinemaKey(sp.get(CINEMA_PARAM.lips)),
      });
      const hasPhotoParam = Object.values(CINEMA_PARAM).some((k) => sp.has(k));
      const hasAnyParam = sp.has('hero') || sp.has('results') || sp.has('services') || sp.has('proof') || sp.has('sides') || sp.has('reelbg') || sp.has('reviewbg') || sp.has('reviewcard') || sp.has('rowsedge') || sp.has('quotemark') || sp.has('herocopy') || sp.has('tati') || sp.has('footbg') || hasPhotoParam;
      const sw = sp.get('switch');
      setShowDock(sw !== 'off' && (sp.get('compare') === '1' || hasAnyParam));
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // Phones: the address bar hides as the visitor scrolls and the screen gets 50 to 90px taller (and shorter again
  // when it comes back). Only the services reel follows that, through --vhr (styles/services-reel.css); the hero
  // stays at 100svh, since measuring there snapped the page mid-scroll (owner, 2026-12-16). The reel is measured
  // again when scrolling stops in Recent work with the reel still below the screen, so nothing moves in view, and
  // while the reel is on screen only when the screen gets shorter (the bar came back on the way up), so its words
  // and links stay in view; a taller screen there just shows more of the reel's dark spacer below it.
  useEffect(() => {
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    const root = document.documentElement;
    let w = window.innerWidth;
    // What the reel is sized to: 100svh (the screen with the bar showing) until --vhr is set.
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
    document.body.appendChild(probe);
    const svh = () => probe.offsetHeight || window.innerHeight;
    let applied = 0; // 0: not set
    let t = 0;
    const apply = (h: number) => {
      applied = h;
      root.style.setProperty('--vhr', `${h}px`);
      ScrollTrigger.refresh();
    };
    const check = () => {
      const reel = document.querySelector<HTMLElement>('.rl');
      const results = document.getElementById('results');
      if (!reel || !results) return;
      const h = window.innerHeight;
      const now = applied || svh();
      const spacer = (reel.closest('.pin-spacer') as HTMLElement | null) ?? reel;
      const sp = spacer.getBoundingClientRect();
      const reelBelow = sp.top >= h;
      const reelInView = sp.top < h && sp.bottom > 0;
      if (reelBelow && results.getBoundingClientRect().top < h) {
        if (Math.abs(h - now) >= 24) apply(h);
      } else if (reelInView && h < now - 8) {
        apply(h);
      }
    };
    const settle = () => {
      if (window.innerWidth !== w) {
        // Turned sideways: back to svh, and ScrollTrigger measures again by itself.
        w = window.innerWidth;
        applied = 0;
        root.style.removeProperty('--vhr');
        return;
      }
      window.clearTimeout(t);
      t = window.setTimeout(check, 220);
    };
    window.addEventListener('resize', settle);
    window.addEventListener('scroll', settle, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', settle);
      window.removeEventListener('scroll', settle);
      root.style.removeProperty('--vhr');
      probe.remove();
    };
  }, []);

  // GSAP ScrollTrigger timelines cleanly managed inside gsap.context()
  useEffect(() => {
    document.body.dataset.hero = hero;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !mainRef.current) {
      window.dispatchEvent(new Event('dplus:layout'));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const navH = () => document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 68;

    const ctx = gsap.context(() => {
      /* --- LOGO-FIRST HERO EVOLUTIONS (logo-arch | logo-mono | logo-triptych) --- */
      const archBase = hero === 'logo-arch' || isArchPhone(hero);
      const cycleArch = hero === 'arch-cycle';
      if (archBase || hero === 'logo-mono' || hero === 'logo-triptych') {
        const el = document.getElementById('hero');
        const media = el?.querySelector<HTMLElement>('.hl-media');
        const img = media?.querySelector<HTMLElement>('img');
        const slot = el?.querySelector<HTMLElement>('[data-center-slot]');
        const stage = slot?.parentElement;
        const leftSide = el?.querySelector<HTMLElement>('[data-side="l"]');
        const rightSide = el?.querySelector<HTMLElement>('[data-side="r"]');
        const topHead = el?.querySelector<HTMLElement>('.hl-top');
        const shade = el?.querySelector<HTMLElement>('.hl-shade');
        const stackLines = el?.querySelectorAll<HTMLElement>('.hl-stack > .say-l');
        const tailLines = el?.querySelectorAll<HTMLElement>('.hl-say-in > .say-l');
        const allSayLines = el?.querySelectorAll<HTMLElement>('.hl-say .say-l');

        if (el && media && img && slot && stage) {
          const isTriptych = hero === 'logo-triptych';
          const IW = 2000;
          const IH = 1018;
          const FX = 0.53;
          const ibox = () => {
            const op = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
            return { l: img.offsetLeft, t: img.offsetTop, w: img.offsetWidth, h: img.offsetHeight, px: op[0], py: op[1] };
          };
          const s0h = () => {
            const sh = Math.max(el.offsetWidth / IW, el.offsetHeight / IH);
            return Math.min(1.3, Math.max(0.7, (0.55 * slot.offsetWidth) / (250 * sh)));
          };
          const S0 = () => {
            const b = ibox();
            const sc = Math.max(b.w / IW, b.h / IH);
            const sh = Math.max(el.offsetWidth / IW, el.offsetHeight / IH);
            return (s0h() * sh) / sc;
          };
          const FY = () => (s0h() < 1.1 ? 0.47 : 0.4);
          const box = () => {
            const t = stage.offsetTop + slot.offsetTop;
            const l = stage.offsetLeft + slot.offsetLeft;
            const w = slot.offsetWidth;
            const h = slot.offsetHeight;
            return { t, l, w, h, r: Math.max(0, el.offsetWidth - (l + w)), b: Math.max(0, el.offsetHeight - (t + h)) };
          };
          const closedClip = () => {
            const a = box();
            const rad = isTriptych ? 16 : Math.round(a.w / 2);
            return `inset(${a.t}px ${a.r}px ${a.b}px ${a.l}px round ${rad}px ${rad}px 0px 0px)`;
          };
          const focus = () => {
            const b = ibox();
            const sc = Math.max(b.w / IW, b.h / IH);
            const dw = IW * sc;
            const dh = IH * sc;
            const ex = b.l + FX * dw + (b.w - dw) * b.px;
            const ey = b.t + FY() * dh + (b.h - dh) * b.py;
            const a = box();
            return { o: `${ex - b.l}px ${ey - b.t}px`, dx: a.l + a.w / 2 - ex, dy: a.t + a.h * 0.45 - ey };
          };

          let getOpenRatio = () => 0;
          const mm = gsap.matchMedia();
          mm.add(
            {
              isMobile: '(max-width: 680px)',
              isDesktop: '(min-width: 681px)',
            },
            (context) => {
              const { isMobile } = context.conditions ?? {};
              if (stackLines?.length) gsap.set(stackLines, { y: 16, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' });
              if (tailLines?.length) gsap.set(tailLines, { y: 12, opacity: 0 });

              let sayOpen = false;
              let sayAnim: gsap.core.Animation | null = null;

              const playSay = () => {
                sayAnim?.kill();
                const st = gsap.timeline();
                const stackOffsets = [0, 0.09, 0.18, 0.30];
                stackLines?.forEach((node, i) => {
                  st.fromTo(
                    node,
                    { y: 16, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
                    {
                      y: 0,
                      opacity: 1,
                      clipPath: 'inset(0% 0% 0% 0%)',
                      duration: i === 3 ? 0.54 : 0.50,
                      ease: 'expo.out',
                      overwrite: 'auto',
                    },
                    stackOffsets[i] ?? i * 0.09
                  );
                });
                const tailOffsets = [0.40, 0.48];
                tailLines?.forEach((node, i) => {
                  st.fromTo(
                    node,
                    { y: 12, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.46, ease: 'power3.out', overwrite: 'auto' },
                    tailOffsets[i] ?? 0.40 + i * 0.08
                  );
                });
                sayAnim = st;
              };

              const hideSay = () => {
                sayAnim?.kill();
                if (!allSayLines?.length) return;
                sayAnim = gsap.to(allSayLines, {
                  opacity: 0,
                  y: 8,
                  duration: 0.16,
                  ease: 'power2.out',
                  overwrite: 'auto',
                  onComplete: () => {
                    if (stackLines?.length) gsap.set(stackLines, { clipPath: 'inset(0% 0% 100% 0%)' });
                  },
                });
              };

              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: el,
                  start: () => `top top+=${navH()}`,
                  end: '+=95%',
                  pin: true,
                  scrub: true,
                  refreshPriority: 3,
                  invalidateOnRefresh: true,
                  onRefresh: (s) => {
                    window.__heroEnd = s.end;
                  },
                  onUpdate: (self) => {
                    if (!sayOpen && self.progress >= 0.46) {
                      sayOpen = true;
                      setHeroLive(true);
                      playSay();
                    } else if (sayOpen && self.progress < 0.46) {
                      sayOpen = false;
                      setHeroLive(false);
                      hideSay();
                    } else if (sayOpen && self.progress > 0.92 && sayAnim?.isActive()) {
                      sayAnim.timeScale(1.8);
                    }
                    const nextBg = self.progress > 0.30 ? 'dark' : 'paper';
                    if (el.dataset.bg !== nextBg) {
                      el.dataset.bg = nextBg;
                      window.dispatchEvent(new Event('dplus:nav'));
                    }
                  },
                },
              });

              tl.fromTo(
                media,
                { clipPath: closedClip },
                { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)', ease: 'power2.inOut', duration: 0.48 },
                0
              ).fromTo(
                img,
                {
                  scale: S0,
                  // on phones Tati sits 10px left of the arch's centre line (owner, 2026-12-13)
                  x: () => focus().dx - (isMobile && archBase ? 10 : 0),
                  y: () => focus().dy,
                  transformOrigin: () => focus().o,
                },
                { scale: 1, x: 0, y: 0, ease: 'power2.inOut', duration: 0.48 },
                0
              );

              if (isMobile) {
                tl.fromTo(
                  img,
                  { objectPosition: '56% 18%' },
                  { objectPosition: '46% 18%', ease: 'power2.inOut', duration: 0.48 },
                  0
                );
              }

              if (leftSide) {
                tl.to(
                  leftSide,
                  { xPercent: cycleArch && isMobile ? 0 : -135, y: isTriptych ? 40 : 0, opacity: 0, ease: 'power2.in', duration: cycleArch && isMobile ? 0.16 : 0.36 },
                  0
                );
              }
              if (rightSide) {
                tl.to(
                  rightSide,
                  { xPercent: cycleArch && isMobile ? 0 : 135, y: isTriptych ? 40 : 0, opacity: 0, ease: 'power2.in', duration: cycleArch && isMobile ? 0.16 : 0.36 },
                  0
                );
              }
              if (topHead) tl.to(topHead, { y: -32, opacity: 0, ease: 'power1.in', duration: 0.24 }, 0);
              if (shade) tl.to(shade, { opacity: 1, duration: 0.24 }, 0.20);
              tl.to({}, { duration: 0.52 }, 0.48);

              getOpenRatio = () => tl.getChildren()[0]?.ratio ?? 0;

              return () => {
                sayAnim?.kill();
              };
            }
          );

          if (archBase || hero === 'logo-mono') {
            const riseEl = el.querySelector<HTMLElement>('.hl-rise');
            const sideArches = el.querySelectorAll<HTMLElement>('.hl-side .arch');
            const sideCaps = el.querySelectorAll<HTMLElement>('.hl-side-cap, .hl-mono-note');
            const wordEl = el.querySelector<HTMLElement>('.hl-word');
            const tagSubs = el.querySelectorAll<HTMLElement>('.hl-tag, .hl-sub');
            const up = { p: 0 };
            const riseTo = () => {
              if (!riseEl) return;
              const a = box();
              const from = a.t + a.h;
              const to = a.t * (1 - getOpenRatio());
              riseEl.style.clipPath = `inset(${(from + (to - from) * up.p).toFixed(2)}px 0px 0px 0px)`;
            };
            if (tagSubs.length) gsap.set(tagSubs, { y: 14, opacity: 0 });
            // Tati's arch rises first and the side arches follow together (phones 2026-12-13, desktop 2026-12-14).
            // Their hidden state is set here, before hl-in lifts the CSS one: a fromTo later in the timeline left them
            // showing on reloads and return visits (the owner's Android, 2026-12-13)
            const phoneLate = el.classList.contains('hl-ph') && window.matchMedia('(max-width: 680px)').matches;
            // desktop too (owner, 2026-12-14): the side arches come up after Tati with the same flat rise, and their
            // hidden state is set here as well (on the built site a fromTo's start wasn't applied until the tween
            // began, so they showed for ~0.7s on reloads and return visits, then vanished and rose)
            // ?sides= (owner, 2026-12-14): how the side arches come in. Measured before anything moves: each arch's
            // box and its offset from Tati's centre line (s is -1 for the left arch, 1 for the right).
            const trio = el.querySelector<HTMLElement>('.hl-trio');
            const sc = slot.getBoundingClientRect();
            const geo = Array.from(sideArches).map((a) => {
              const r = a.getBoundingClientRect();
              const dx = sc.left + sc.width / 2 - (r.left + r.width / 2);
              return { a, r, dx, s: dx > 0 ? -1 : 1, img: a.querySelector<HTMLElement>('img') };
            });
            // fan and peek come out from behind Tati: on desktop the arches sit a layer below her photo (cut to her
            // arch) until they're out. On phones the badges overlap her corners in front, so they stay in front and
            // start no further in than her edge.
            const behind = !phoneLate && (sides === 'fan' || sides === 'peek');
            if (sideArches.length) {
              gsap.set(sideArches, sides === 'current' ? { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 } : { clipPath: 'none', opacity: 0 });
              if (behind && trio) gsap.set(trio, { zIndex: 1 });
              geo.forEach(({ a, r, dx, s, img: im }) => {
                if (sides === 'fan') {
                  // swung in toward Tati round a hub below her centre line, like a closed hand of cards
                  const K = r.height * 1.2;
                  const th = (Math.atan(Math.abs(dx) / (K + r.height / 2)) * 180) / Math.PI;
                  gsap.set(a, { transformOrigin: `${r.width / 2 + dx}px ${r.height + K}px`, rotation: -s * th * (phoneLate ? 0.55 : 1) });
                  if (phoneLate) gsap.set(a, { clipPath: 'inset(100% 0% 0% 0%)' });
                } else if (sides === 'peek') {
                  // desktop: tucked behind Tati, centred on her; phones: just under the hero's bottom edge
                  gsap.set(a, phoneLate ? { yPercent: 104 } : { x: dx });
                } else if (sides === 'bloom') {
                  // the frame grows up from its baseline over a photo that stays still (counter-scaled)
                  gsap.set(a, { transformOrigin: '50% 100%', scale: 0.2 });
                  if (im) gsap.set(im, { transformOrigin: '50% 100%', scale: 5 });
                } else if (sides === 'unfold') {
                  // edge-on, hinged on the side next to Tati, opening out like a door
                  gsap.set(a, { transformOrigin: s < 0 ? '100% 50%' : '0% 50%', transformPerspective: 900, rotationY: s < 0 ? -88 : 88 });
                }
              });
            }
            // the pills stay centred in their arches at any width (owner, 2026-12-14). GSAP reads an element's transform
            // the first time it sets one; here that is while the pre-intro CSS (translateY(8px), no translateX(-50%)) is
            // still on, so on the built site it took x as 0 and every pill sat half its width to the right. The centring
            // is now set as xPercent -50: half the pill's own width, whatever the font or the window does.
            if (sideCaps.length) gsap.set(sideCaps, { opacity: 0, y: 8 });
            const pills = el.querySelectorAll<HTMLElement>('.hl-side-cap');
            if (pills.length) gsap.set(pills, { xPercent: -50, x: 0 });
            el.classList.add('hl-in');
            const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
            if (wordEl) {
              intro.fromTo(wordEl, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut' });
            }
            if (tagSubs.length) {
              intro.fromTo(tagSubs, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 }, '-=0.45');
            }
            if (riseEl) {
              // same moment Tati rose at before, when the side arches led her by 0.06s
              intro.addLabel('rise', '-=0.64');
              intro.fromTo(
                up,
                { p: 0 },
                {
                  p: 1,
                  duration: 1.0,
                  onStart: riseTo,
                  onUpdate: riseTo,
                  onComplete: () => {
                    riseEl.style.clipPath = 'none';
                  },
                },
                'rise'
              );
              // on phones Tati's arch waits for her photo (at most 2.5s), so it never rises empty and the small
              // arches, whose photos are lighter and arrive first, never come in ahead of her
              const heroImg = img as HTMLImageElement;
              if (phoneLate && !(heroImg.complete && heroImg.naturalWidth > 0)) {
                const ready = new Promise<void>((res) => {
                  heroImg.addEventListener('load', () => res(), { once: true });
                  heroImg.addEventListener('error', () => res(), { once: true });
                  window.setTimeout(res, 2500);
                });
                intro.addPause('rise', () => {
                  void ready.then(() => intro.resume());
                });
              }
            }
            if (sideArches.length) {
              // both rise together the way Tati's photo does: a flat edge moving up inside the badge's own arch (its
              // border-radius), not a rounded clip that reshapes as it grows and reads as closing in from the sides
              // (owner, 2026-12-14)
              intro.set(sideArches, { opacity: 1 }, '<+0.42');
              if (sides === 'current') {
                intro.to(sideArches, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, onComplete: () => gsap.set(sideArches, { clipPath: 'none' }) }, '<');
              } else if (sides === 'fan') {
                intro.to(sideArches, { rotation: 0, duration: 1.15, ease: 'expo.out' }, '<');
                if (phoneLate) intro.to(sideArches, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.out', onComplete: () => gsap.set(sideArches, { clipPath: 'none' }) }, '<');
              } else if (sides === 'peek') {
                // out with a little overshoot, the way the menu's eye comes out from behind its line
                // phones: straight up and settle, no overshoot past their place (owner, 2026-12-14)
                intro.to(sideArches, phoneLate ? { yPercent: 0, duration: 0.8, ease: 'expo.out' } : { x: 0, duration: 0.95, ease: 'back.out(1.4)' }, '<');
              } else if (sides === 'bloom') {
                const k = { v: 0.2 };
                intro.to(k, {
                  v: 1,
                  duration: 0.95,
                  ease: 'back.out(1.3)',
                  onUpdate: () => {
                    geo.forEach(({ a, img: im }) => {
                      gsap.set(a, { scale: k.v });
                      if (im) gsap.set(im, { scale: 1 / k.v });
                    });
                  },
                }, '<');
              } else if (sides === 'unfold') {
                intro.to(sideArches, { rotationY: 0, duration: 1.2, ease: 'expo.out' }, '<');
              }
              if (behind && trio) intro.call(() => gsap.set(trio, { clearProps: 'zIndex' }));
            }
            if (sideCaps.length) {
              intro.to(sideCaps, { opacity: 1, y: 0, duration: 0.45 }, '-=0.5');
            }
          }
        }
      }

      /* --- HERO: CURRENT (Original 3-Arch Pinned Baseline) --- */
      if (hero === 'current') {
        const archC = document.getElementById('archC');
        const arches = document.getElementById('arches');
        const el = document.getElementById('hero');
        const media = document.getElementById('heroMedia');
        const rise = document.getElementById('heroRise');
        const img = media?.querySelector<HTMLElement>('img');
        const archL = arches?.querySelector<HTMLElement>('.arch.l');
        const archR = arches?.querySelector<HTMLElement>('.arch.r');
        if (archC && arches && el && media && rise && img && archL && archR) {
          el.classList.add('gsap-live');
          const IW = 2000;
          const IH = 1018;
          const FX = 0.53;
          const ibox = () => {
            const op = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
            return { l: img.offsetLeft, t: img.offsetTop, w: img.offsetWidth, h: img.offsetHeight, px: op[0], py: op[1] };
          };
          const s0h = () => {
            const sh = Math.max(el.offsetWidth / IW, el.offsetHeight / IH);
            return Math.min(1.3, Math.max(0.7, (0.55 * archC.offsetWidth) / (250 * sh)));
          };
          const S0 = () => {
            const b = ibox();
            const sc = Math.max(b.w / IW, b.h / IH);
            const sh = Math.max(el.offsetWidth / IW, el.offsetHeight / IH);
            return (s0h() * sh) / sc;
          };
          const FY = () => (s0h() < 1.1 ? 0.47 : 0.4);
          const box = () => {
            const t = arches.offsetTop + archC.offsetTop;
            const l = arches.offsetLeft + archC.offsetLeft;
            const w = archC.offsetWidth;
            const h = archC.offsetHeight;
            return { t, l, w, h, r: el.offsetWidth - (l + w), b: el.offsetHeight - (t + h) };
          };
          const clip = () => {
            const a = box();
            const rad = a.w / 2;
            return `inset(${a.t}px ${a.r}px ${a.b}px ${a.l}px round ${rad}px ${rad}px 0px 0px)`;
          };
          const focus = () => {
            const b = ibox();
            const sc = Math.max(b.w / IW, b.h / IH);
            const dw = IW * sc;
            const dh = IH * sc;
            const ex = b.l + FX * dw + (b.w - dw) * b.px;
            const ey = b.t + FY() * dh + (b.h - dh) * b.py;
            const a = box();
            return { o: `${ex - b.l}px ${ey - b.t}px`, dx: a.l + a.w / 2 - ex, dy: a.t + a.h * 0.45 - ey };
          };
          gsap.set('.hero-say .say-l', { y: 24, opacity: 0 });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: () => `top top+=${navH()}`,
              end: '+=110%',
              pin: true,
              scrub: true,
              refreshPriority: 3,
              invalidateOnRefresh: true,
              onRefresh: (s) => {
                window.__heroEnd = s.end;
              },
              onUpdate: (self) => {
                const nextBg = self.progress > 0.32 ? 'dark' : 'paper';
                if (el.dataset.bg !== nextBg) {
                  el.dataset.bg = nextBg;
                  window.dispatchEvent(new Event('dplus:nav'));
                }
              },
            },
          });
          tl.fromTo(media, { clipPath: clip }, { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)', ease: 'power2.inOut', duration: 0.55 }, 0)
            .fromTo(img, { scale: S0, x: () => focus().dx, y: () => focus().dy, transformOrigin: () => focus().o }, { scale: 1, x: 0, y: 0, ease: 'power2.inOut', duration: 0.55 }, 0)
            .to(archL, { x: () => -(arches.offsetLeft + archL.offsetLeft + archL.offsetWidth + 40), ease: 'power2.in', duration: 0.42 }, 0)
            .to(archR, { x: () => el.offsetWidth - (arches.offsetLeft + archR.offsetLeft) + 40, ease: 'power2.in', duration: 0.42 }, 0)
            .to('#heroTop', { yPercent: -25, ease: 'power1.in', duration: 0.25 }, 0)
            .to('#heroTop', { opacity: 0, ease: 'power1.out', duration: 0.16 }, 0)
            .to('#heroShade', { opacity: 1, duration: 0.2 }, 0.3)
            .to('.hero-say .say-l', { y: 0, opacity: 1, stagger: 0.06, duration: 0.22, ease: 'power2.out' }, 0.38)
            .to({}, { duration: 0.18 });
          gsap.set('.hero-word,.arches .arch.l,.arches .arch.r,.hero-rise', { clipPath: 'none' });
          gsap.set('.hero-tag,.hero-sub,.arches figcaption', { opacity: 1, y: 0 });
        }
      }

      /* --- RESULTS: MARQUEE (Pinned Horizontal Editorial Reel on Desktop only >= 1025px) --- */
      if (results === 'marquee') {
        const res = document.getElementById('results');
        const track = res?.querySelector<HTMLElement>('.res-reel-track');
        if (res && track) {
          const reelMm = gsap.matchMedia();
          reelMm.add('(min-width: 1025px)', () => {
            const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
            gsap.to(track, {
              x: () => -dist(),
              ease: 'none',
              scrollTrigger: {
                trigger: res,
                start: () => `top top+=${navH()}`,
                end: () => `+=${Math.max(420, dist())}`,
                pin: true,
                scrub: true,
                refreshPriority: 2,
                invalidateOnRefresh: true,
                onUpdate: (self) => setReelProg(Math.round(18 + self.progress * 82)),
              },
            });
          });
        }
      }

      /* --- RESULTS: DEPTH (Counter-Parallax Contact Sheet) --- */
      if (results === 'depth' && window.innerWidth >= 861) {
        const res = document.getElementById('results');
        const colL = res?.querySelector<HTMLElement>('.res-depth-col[data-col="l"]');
        const colR = res?.querySelector<HTMLElement>('.res-depth-col[data-col="r"]');
        if (res && colL && colR) {
          gsap.fromTo(colL, { y: 20 }, { y: -24, ease: 'none', scrollTrigger: { trigger: res, start: 'top bottom', end: 'bottom top', scrub: true } });
          gsap.fromTo(colR, { y: 56 }, { y: -42, ease: 'none', scrollTrigger: { trigger: res, start: 'top bottom', end: 'bottom top', scrub: true } });
          res.querySelectorAll<HTMLElement>('.res-depth-card img').forEach((im) => {
            gsap.fromTo(im, { scale: 1.07 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im, start: 'top bottom', end: 'center center', scrub: true } });
          });
        }
      }

      /* --- SERVICES: CINEMA (Face Formula Full-Bleed Atmospheric Stage) --- */
      if (services === 'cinema') {
        const svc = document.querySelector<HTMLElement>('.svc-cinema-desktop');
        if (svc) {
          const cinemaMm = gsap.matchMedia();
          cinemaMm.add('(min-width: 901px)', () => {
            const st = ScrollTrigger.create({
              trigger: svc,
              start: () => `top top+=${navH()}`,
              end: '+=300%',
              pin: true,
              scrub: true,
              refreshPriority: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const nextIdx = (self.progress < 0.333 ? 0 : self.progress < 0.667 ? 1 : 2) as 0 | 1 | 2;
                setCinemaIdx((prev) => (prev === nextIdx ? prev : nextIdx));
              },
            });
            cinemaStRef.current = st;
            return () => {
              cinemaStRef.current = null;
            };
          });
        }
      } else {
        cinemaStRef.current = null;
      }

      /* --- SERVICES: SHEETS (Sticky Stacking Category Sheets — Subtle Depth Scale) --- */
      if (services === 'sheets' && window.innerWidth >= 861) {
        const sheets = Array.from(document.querySelectorAll<HTMLElement>('.svc-sheet'));
        sheets.forEach((sheet, i) => {
          const next = sheets[i + 1];
          if (!next) return;
          gsap.to(sheet, {
            scale: 0.96,
            filter: 'brightness(0.93)',
            ease: 'none',
            scrollTrigger: {
              trigger: next,
              start: 'top 85%',
              end: () => `top top+=${navH() + 24}`,
              scrub: true,
            },
          });
        });
      }

      /* --- SERVICES: GALLERY (Subtle Scroll-Reveal Lift on 2-Up Lookbook Cards) --- */
      if (services === 'gallery') {
        document.querySelectorAll<HTMLElement>('.svc-gal-card').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0.5 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: { trigger: card, start: 'top 88%', once: true },
            }
          );
        });
      }

      /* --- TATIANA PORTRAIT PARALLAX DRIFT & ARCH REVEAL --- */
      const tatiFig = document.querySelector<HTMLElement>('.tati-p');
      if (tatiFig) {
        ScrollTrigger.create({
          trigger: tatiFig,
          start: 'top 92%',
          once: true,
          onEnter: () => tatiFig.classList.add('in'),
        });
      }
      if (document.getElementById('tatiImg') && document.getElementById('tatiFrame')) {
        gsap.fromTo(
          '#tatiImg',
          { yPercent: -10 },
          { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#tatiFrame', start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      }

      /* --- PROOF: SCALE (Scroll-Reveal Lift on 2-Quote Pair) --- */
      if (proof === 'scale') {
        const sec = document.getElementById('words');
        const items = sec?.querySelectorAll<HTMLElement>('.words-scale-item');
        if (sec && items?.length) {
          gsap.fromTo(
            items,
            { y: 20, scale: 0.97, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              stagger: 0.08,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: { trigger: sec, start: 'top 80%', once: true },
            }
          );
        }
      }
    }, mainRef);

    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event('dplus:layout'));
    }, 60);

    return () => {
      window.clearTimeout(t);
      cinemaStRef.current = null;
      ctx.revert();
    };
  }, [hero, results, services, proof, sides]);

  // Track active group in Services Gallery sticky aside
  useEffect(() => {
    if (services !== 'gallery' || !('IntersectionObserver' in window)) return;
    const heads = Array.from(document.querySelectorAll<HTMLElement>('.svc-gal-group[data-grp]'));
    if (!heads.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const g = (e.target as HTMLElement).dataset.grp as 'lashes' | 'brows' | 'lips';
            if (g) setGalActiveGroup(g);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [services]);

  const updatePhoto = (svc: CinemaService, val: CinemaPhotoKey) => {
    const url = new URL(window.location.href);
    url.searchParams.set(CINEMA_PARAM[svc], val);
    url.searchParams.set('compare', '1');
    window.history.replaceState({}, '', url.toString());
    setCinemaPhoto((prev) => ({ ...prev, [svc]: val }));
    setShowDock(true);
  };

  const updateParam = (key: 'hero' | 'results' | 'services' | 'proof' | 'sides' | 'reelbg' | 'reviewbg' | 'reviewcard' | 'rowsedge' | 'quotemark' | 'herocopy' | 'tati' | 'footbg', val: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set(key, val);
    url.searchParams.set('compare', '1');
    window.history.replaceState({}, '', url.toString());
    if (key === 'hero') setHero(val as HeroOpt);
    if (key === 'results') setResults(val as ResultsOpt);
    if (key === 'services') setServices(val as ServicesOpt);
    if (key === 'proof') setProof(val as ProofOpt);
    if (key === 'sides') setSides(val as SidesOpt);
    if (key === 'reelbg') setReelBg(val as ReelBg);
    if (key === 'reviewbg') setReviewBg(val as ReviewBg);
    if (key === 'reviewcard') setReviewCard(val as ReviewCard);
    if (key === 'rowsedge') setRowsEdge(val as RowsEdge);
    if (key === 'quotemark') setQuoteMark(val as QuoteMark);
    if (key === 'herocopy') setHeroCopy(val as HeroCopy);
    if (key === 'tati') setTatiCopy(val as TatiCopy);
    if (key === 'footbg') {
      setFootBg(val as FootBg);
      try { localStorage.setItem(FOOT_BG_KEY, val); } catch {}
      if (val === FOOT_BG_DEFAULT) document.documentElement.removeAttribute('data-footbg');
      else document.documentElement.setAttribute('data-footbg', val);
    }
    setShowDock(true);
  };

  const jumpCinema = (idx: 0 | 1 | 2) => {
    setCinemaIdx(idx);
    const st = cinemaStRef.current;
    if (st && window.innerWidth >= 901) {
      const targetProgress = idx === 0 ? 0.167 : idx === 1 ? 0.5 : 0.833;
      window.scrollTo({ top: st.start + (st.end - st.start) * targetProgress, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleRailScroll = (el: HTMLDivElement | null, setter: (v: number) => void, minPct: number) => {
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setter(100);
      return;
    }
    const pct = minPct + (el.scrollLeft / max) * (100 - minPct);
    setter(Math.min(100, Math.max(minPct, Math.round(pct))));
  };

  const scrollRailBy = (el: HTMLDivElement | null, dir: -1 | 1) => {
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.78), behavior: 'smooth' });
  };

  const activeCinemaGroup = SERVICE_GROUPS[cinemaIdx];
  const activeCinemaItems = SERVICE_ITEMS.filter((i) => i.group === activeCinemaGroup.id);

  const pairPages = [
    [REVIEWS[0], REVIEWS[1]],
    [REVIEWS[2], REVIEWS[3]],
    [REVIEWS[4], REVIEWS[5]],
  ];
  const activePair = pairPages[pairPage % pairPages.length];

  return (
    <>
      <main id="main" ref={mainRef}>
        {/* ================= HERO WRAPPER ================= */}
        <div key={`hero-wrap-${hero}`}>
          {(hero === 'logo-arch' || isArchPhone(hero)) && (
            <section className={`hl-arch${isArchPhone(hero) ? ` hl-ph hl-ph-${hero.slice(5)}` : ''}`} id="hero" data-bg="paper" aria-labelledby="h1">
              <div className="hl-top">
                <h1 id="h1">
                  <img className="hl-word" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
                </h1>
                <p className="hl-tag">Cosmetic Artistry</p>
                <p className="hl-sub">Lash extensions and permanent makeup <span className="sub-place">in Denver, Colorado</span></p>
              </div>
              <div className="hl-trio" aria-hidden="true">
                <figure className="hl-side" data-side="l">
                  <div className="arch">
                    <img
                      {...responsive('/images/picks/hero-brows.jpg', HERO_SIDE_SIZES)}
                      alt="Laminated brow and lash extensions close-up"
                      style={{ objectPosition: '42% 48%' }}
                    />
                    <span className="hl-side-cap">Brows</span>
                  </div>
                </figure>
                <div className="hl-center-slot" data-center-slot />
                <figure className="hl-side" data-side="r">
                  <div className="arch">
                    <img
                      {...responsive('/images/d/lash-cover.jpg', HERO_SIDE_SIZES)}
                      alt="Classic lash extensions close-up on a brown eye"
                      style={{ objectPosition: '50% 45%' }}
                    />
                    <span className="hl-side-cap">Lashes</span>
                  </div>
                </figure>
              </div>
              <div className="hl-media" aria-hidden="true">
                <div className="hl-rise">
                  {/* Tati's photo is the hero's largest image and the intro waits for it on phones, so it downloads first
                      (2026-12-17). React preloads plain <img>s itself but not one inside <picture>, so the two preloads
                      are written here (React moves them into <head> because they have an href; browsers use the srcset), each for the widths its <source> or <img> serves. */}
                  <link rel="preload" as="image" href={responsive('/images/d/band-mirror.jpg').src} media="(max-width: 860px)" imageSizes={SLOT.heroDplus} imageSrcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} fetchPriority="high" />
                  <link rel="preload" as="image" href={responsive('/images/d/band-mirror.jpg').src} media="(min-width: 861px)" imageSizes={SLOT.heroDplus} imageSrcSet={responsive('/images/d/band-mirror.jpg', SLOT.heroDplus).srcSet} fetchPriority="high" />
                  <picture>
                    <source media="(max-width: 860px)" sizes={SLOT.heroDplus} srcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} />
                    <img
                      {...responsive('/images/d/band-mirror.jpg', SLOT.heroDplus)}
                      alt="Tatiana Herran placing lash extensions in her studio"
                      fetchPriority="high"
                    />
                  </picture>
                </div>
                <div className="hl-shade" />
              </div>
              <div className={`hl-say${heroLive ? ' live' : ''}`}>
                <div className="w">
                  <div className="hl-say-in">
                    <h2 className="hl-stack">
                      <span className="say-l">Lashes</span>{' '}
                      <span className="say-l">Brows</span>{' '}
                      <span className="say-l">Lips</span>{' '}
                      <span className="say-l hl-stack-end">Shaped to you.</span>
                    </h2>
                    <p className="say-l">{HERO_COPY[heroCopy]}</p>
                    <div className="acts say-l">
                      <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                        Book an appointment
                      </a>
                      <a className="tl" href="#services">
                        See services
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {hero === 'logo-mono' && (
            <section className="hl-mono" id="hero" data-bg="paper" aria-labelledby="h1">
              <div className="hl-top">
                <h1 id="h1">
                  <img className="hl-word" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
                </h1>
                <p className="hl-tag">Cosmetic Artistry</p>
                <p className="hl-sub">Lash extensions and permanent makeup <span className="sub-place">in Denver, Colorado</span></p>
              </div>
              <div className="hl-mono-stage" aria-hidden="true">
                <p className="hl-mono-note" data-side="l">
                  Lashes · Brows · Lips
                </p>
                <div className="hl-mono-slot" data-center-slot />
                <p className="hl-mono-note r" data-side="r">
                  Scroll to explore ↓
                </p>
              </div>
              <div className="hl-media" aria-hidden="true">
                <div className="hl-rise">
                  {/* Tati's photo is the hero's largest image and the intro waits for it on phones, so it downloads first
                      (2026-12-17). React preloads plain <img>s itself but not one inside <picture>, so the two preloads
                      are written here (React moves them into <head> because they have an href; browsers use the srcset), each for the widths its <source> or <img> serves. */}
                  <link rel="preload" as="image" href={responsive('/images/d/band-mirror.jpg').src} media="(max-width: 860px)" imageSizes={SLOT.heroDplus} imageSrcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} fetchPriority="high" />
                  <link rel="preload" as="image" href={responsive('/images/d/band-mirror.jpg').src} media="(min-width: 861px)" imageSizes={SLOT.heroDplus} imageSrcSet={responsive('/images/d/band-mirror.jpg', SLOT.heroDplus).srcSet} fetchPriority="high" />
                  <picture>
                    <source media="(max-width: 860px)" sizes={SLOT.heroDplus} srcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} />
                    <img
                      {...responsive('/images/d/band-mirror.jpg', SLOT.heroDplus)}
                      alt="Tatiana Herran placing lash extensions in her studio"
                      fetchPriority="high"
                    />
                  </picture>
                </div>
                <div className="hl-shade" />
              </div>
              <div className={`hl-say${heroLive ? ' live' : ''}`}>
                <div className="w">
                  <div className="hl-say-in">
                    <h2 className="hl-stack">
                      <span className="say-l">Lashes</span>{' '}
                      <span className="say-l">Brows</span>{' '}
                      <span className="say-l">Lips</span>{' '}
                      <span className="say-l hl-stack-end">Shaped to you.</span>
                    </h2>
                    <p className="say-l">
                      I’m Tatiana Herran, a licensed esthetician. Private studio, by appointment only in Denver, CO.
                    </p>
                    <div className="acts say-l">
                      <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                        Book an appointment
                      </a>
                      <a className="tl" href="#services">
                        See services
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {hero === 'logo-triptych' && (
            <section className="hl-trip" id="hero" data-bg="paper" aria-labelledby="h1">
              <div className="hl-top">
                <h1 id="h1">
                  <img className="hl-word" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
                </h1>
                <p className="hl-tag">Cosmetic Artistry</p>
                <p className="hl-sub">Lash extensions and permanent makeup <span className="sub-place">in Denver, Colorado</span></p>
              </div>
              <div className="hl-trip-trio" aria-hidden="true">
                <figure className="hl-trip-side" data-side="l">
                  <img
                    {...responsive('/images/picks/brows-upward.jpg', SLOT.half)}
                    alt="Brows and lash extensions close-up"
                    style={{ objectPosition: '50% 40%' }}
                  />
                  <span className="hl-side-cap">Brows</span>
                </figure>
                <div className="hl-trip-center" data-center-slot />
                <figure className="hl-trip-side" data-side="r">
                  <img
                    {...responsive('/images/d/lash-cover.jpg', SLOT.half)}
                    alt="Classic lash extensions close-up"
                    style={{ objectPosition: '50% 45%' }}
                  />
                  <span className="hl-side-cap">Lashes</span>
                </figure>
              </div>
              <div className="hl-media" aria-hidden="true">
                <div className="hl-rise">
                  {/* Tati's photo is the hero's largest image and the intro waits for it on phones, so it downloads first
                      (2026-12-17). React preloads plain <img>s itself but not one inside <picture>, so the two preloads
                      are written here (React moves them into <head> because they have an href; browsers use the srcset), each for the widths its <source> or <img> serves. */}
                  <link rel="preload" as="image" href={responsive('/images/d/band-mirror.jpg').src} media="(max-width: 860px)" imageSizes={SLOT.heroDplus} imageSrcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} fetchPriority="high" />
                  <link rel="preload" as="image" href={responsive('/images/d/band-mirror.jpg').src} media="(min-width: 861px)" imageSizes={SLOT.heroDplus} imageSrcSet={responsive('/images/d/band-mirror.jpg', SLOT.heroDplus).srcSet} fetchPriority="high" />
                  <picture>
                    <source media="(max-width: 860px)" sizes={SLOT.heroDplus} srcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} />
                    <img
                      {...responsive('/images/d/band-mirror.jpg', SLOT.heroDplus)}
                      alt="Tatiana Herran placing lash extensions in her studio"
                      fetchPriority="high"
                    />
                  </picture>
                </div>
                <div className="hl-shade" />
              </div>
              <div className={`hl-say${heroLive ? ' live' : ''}`}>
                <div className="w">
                  <div className="hl-say-in">
                    <h2 className="hl-stack">
                      <span className="say-l">Lashes</span>{' '}
                      <span className="say-l">Brows</span>{' '}
                      <span className="say-l">Lips</span>{' '}
                      <span className="say-l hl-stack-end">Shaped to you.</span>
                    </h2>
                    <p className="say-l">
                      I’m Tatiana Herran, a licensed esthetician. Lash extensions book online; permanent makeup begins with a free consultation.
                    </p>
                    <div className="acts say-l">
                      <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                        Book an appointment
                      </a>
                      <a className="tl" href="#services">
                        See services
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {hero === 'current' && (
            <>
              <section className="hero hero-current" id="hero" data-bg="paper" aria-labelledby="h1">
                <div className="hero-top" id="heroTop">
                  <h1 id="h1">
                    <img className="hero-word" src="/assets/d/wordmark-black.svg" alt="Lashed.Ink" width={492} height={114} />
                  </h1>
                  <p className="hero-tag">Cosmetic Artistry</p>
                  <p className="hero-sub">Lash extensions and permanent makeup <span className="sub-place">in Denver, Colorado</span></p>
                </div>
                <div className="arches" id="arches">
                  <figure className="arch l" style={{ '--op': '35% 50%' } as React.CSSProperties}>
                    <img {...responsive('/images/picks/hero-brows.jpg', SLOT.arch)} alt="Laminated brow and lash extensions, close-up" />
                    <figcaption>Brows</figcaption>
                  </figure>
                  <figure className="arch c" id="archC" style={{ '--op': '53% 40%' } as React.CSSProperties}>
                    <img {...responsive('/images/d/band-mirror.jpg', SLOT.archC)} alt="Tatiana Herran placing lash extensions" />
                  </figure>
                  <figure className="arch r" style={{ '--op': '20% 50%' } as React.CSSProperties}>
                    <img {...responsive('/images/d/s-classic.jpg', SLOT.arch)} alt="Classic lash extensions" />
                    <figcaption>Lashes</figcaption>
                  </figure>
                </div>
                <div className="hero-media" id="heroMedia" aria-hidden="true">
                  <div className="hero-rise" id="heroRise">
                    <picture>
                      <source media="(max-width: 860px)" sizes={SLOT.heroDplus} srcSet={srcSetUpTo('/images/d/band-mirror.jpg', 2400)} />
                      <img {...responsive('/images/d/band-mirror.jpg', SLOT.heroDplus)} alt="Tatiana Herran placing lash extensions in her studio" />
                    </picture>
                  </div>
                  <div className="hero-shade" id="heroShade"></div>
                </div>
                <div className="hero-say" id="heroSay">
                  <div className="w">
                    <div className="in">
                      <h2 className="say-l">Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
                      <p className="say-l">
                        I’m Tatiana Herran, a licensed esthetician specializing in lashes, brows and lips. Precise work and natural results, by appointment in Denver, CO.
                      </p>
                      <div className="acts say-l">
                        <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                          Book an appointment
                        </a>
                        <a className="tl" href="#services">
                          See services
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className="say-static hero-current-static" aria-label="About the studio" data-bg="dark">
                <img {...responsive('/images/d/band-mirror.jpg', SLOT.band)} alt="Tatiana Herran placing lash extensions in her studio" />
                <div className="w">
                  <div className="in">
                    <h2>Where skilled hands and an eye for detail create beauty that enhances your individuality.</h2>
                    <p>
                      I’m Tatiana Herran, a licensed esthetician specializing in lashes, brows and lips. Precise work and natural results, by appointment in Denver, CO.
                    </p>
                    <div className="acts">
                      <a className="btn btn-light" href={BOOKING_URL} target="_blank" rel="noopener">
                        Book an appointment
                      </a>
                      <a className="tl" href="#services">
                        See services
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>

        {/* ================= RESULTS WRAPPER (Default: Marquee) ================= */}
        <div key={`results-wrap-${results}`}>
          {results === 'marquee' && (
            <section className="res-reel" id="results" data-bg="paper" data-lb-set aria-labelledby="res-h">
              <div className="w res-reel-head">
                <h2 className="h2" id="res-h">
                  Recent work from the studio
                </h2>
                <a className="tl" href="/services#results">
                  More before and afters
                </a>
              </div>
              <div
                className="res-reel-viewport"
                ref={reelViewportRef}
                onScroll={() => handleRailScroll(reelViewportRef.current, setReelProg, 20)}
              >
                <div className="res-reel-track">
                  {RESULTS_SHOWCASE.map((item) => (
                    <figure className="res-reel-item" key={item.img}>
                      <button type="button" className="zoom ph" data-lb data-cap={item.title} aria-label={`Enlarge: ${item.title}`}>
                        <img {...responsive(item.img, RESULTS_TILE_SIZES)} alt={item.alt} loading="lazy" />
                      </button>
                      <figcaption className="res-reel-meta">
                        <strong>{item.title}</strong>
                        <span>{item.category}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
              <div className="w res-reel-foot">
                <div className="rail-bar" aria-hidden="true">
                  <i style={{ width: `${reelProg}%` }} />
                </div>
                <span className="small muted">Scroll or swipe to browse · Tap any photo to enlarge</span>
              </div>
            </section>
          )}

          {results === 'depth' && (
            <section className="w res-depth" id="results" data-bg="paper" data-lb-set aria-labelledby="res-h">
              <div className="res-depth-head">
                <h2 className="h2" id="res-h">
                  Recent work from the studio
                </h2>
                <div>
                  <p>Unretouched lashes, brows and lip blush from recent appointments. Tap any photo to enlarge.</p>
                  <a className="tl" href="/services#results">
                    More before and afters
                  </a>
                </div>
              </div>
              <div className="res-depth-grid">
                <div className="res-depth-col" data-col="l">
                  <figure className="res-depth-card lead-shot">
                    <button type="button" className="zoom ph" data-lb data-cap="Classic lash extensions" aria-label="Enlarge: Classic lash extensions">
                      <img {...responsive('/images/d/lash-cover.jpg', SLOT.wide)} alt="Classic lash extensions, close-up of a brown eye" loading="lazy" />
                    </button>
                    <figcaption className="res-depth-cap">
                      <span>Classic lash extensions</span>
                      <span>Lashes</span>
                    </figcaption>
                  </figure>
                  <figure className="res-depth-card sub-shot">
                    <button type="button" className="zoom ph" data-lb data-cap="Volume lash extensions" aria-label="Enlarge: Volume lash extensions">
                      <img {...responsive('/images/d/s-volume.jpg', SLOT.half)} alt="Volume lash extensions, close-up of a green eye" loading="lazy" />
                    </button>
                    <figcaption className="res-depth-cap">
                      <span>Volume lashes</span>
                      <span>Lashes</span>
                    </figcaption>
                  </figure>
                </div>
                <div className="res-depth-col" data-col="r">
                  <figure className="res-depth-card tall-shot">
                    <button type="button" className="zoom ph" data-lb data-cap="Brows and lashes" aria-label="Enlarge: Brows and lashes">
                      <img {...responsive('/images/picks/brows-upward.jpg', SLOT.half)} alt="Brows and lash extensions, close-up of a client looking up" loading="lazy" />
                    </button>
                    <figcaption className="res-depth-cap">
                      <span>Brows &amp; lashes</span>
                      <span>Brows</span>
                    </figcaption>
                  </figure>
                  <figure className="res-depth-card wide-shot">
                    <button type="button" className="zoom ph" data-lb data-cap="Lip blush before and after" aria-label="Enlarge: Lip blush before and after">
                      <img {...responsive('/images/instagram/lips/lip-04.jpg', SLOT.third)} alt="Lip blush before and after, warm rose tone" loading="lazy" />
                    </button>
                    <figcaption className="res-depth-cap">
                      <span>Lip blush before &amp; after</span>
                      <span>Lips</span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>
          )}

          {results === 'current' && (
            <>
              <section className="w res" id="results" data-bg="paper" data-lb-set aria-labelledby="res-h">
                <div className="res-head">
                  <h2 className="h2" id="res-h">
                    Natural and subtle to bold and dramatic.
                  </h2>
                  <div>
                    <p>Real results from the studio. Tap a photo to see it larger.</p>
                    <a className="tl" href="/services#results">
                      More before and afters
                    </a>
                  </div>
                </div>
                <div className="res-grid">
                  <figure className="a">
                    <button type="button" className="zoom ph" data-lb data-cap="Lash extensions" aria-label="Enlarge: Lash extensions">
                      <img
                        {...responsive('/images/picks/lash-ba-pads.jpg', SLOT.wide)}
                        alt="Lash extensions before and after, eyes closed on pads, then open"
                        loading="lazy"
                      />
                    </button>
                    <figcaption>Lash extensions</figcaption>
                  </figure>
                  <div>
                    <figure className="b">
                      <button type="button" className="zoom ph" data-lb data-cap="Brows" aria-label="Enlarge: Brows">
                        <img
                          {...responsive('/images/picks/brows-upward.jpg', SLOT.half)}
                          alt="Brows and lash extensions, close-up of a client looking up"
                          loading="lazy"
                        />
                      </button>
                      <figcaption>Brows</figcaption>
                    </figure>
                    <figure className="c">
                      <button type="button" className="zoom ph" data-lb data-cap="Lip blush" aria-label="Enlarge: Before and after: Lip blush">
                        <img {...responsive('/images/instagram/lips/lip-01.jpg', SLOT.third)} alt="Before and after: Lip blush in red" loading="lazy" />
                      </button>
                      <figcaption>Lip blush</figcaption>
                    </figure>
                  </div>
                </div>
              </section>
              <div className="band" data-bg="paper" data-pull=".3" aria-hidden="true">
                <img {...responsive('/images/d/hero-lash.jpg', SLOT.band)} alt="Lash extensions being brushed through on a client" loading="lazy" />
              </div>
            </>
          )}
        </div>

        {/* ================= SERVICES WRAPPER (3 Brand-New Editorial Concepts + Current) ================= */}
        <div key={`services-wrap-${services}`} id="services">
          {services === 'cinema' && (
            <>
              <section className="svc-cinema svc-cinema-desktop on-cocoa" data-bg="cocoa" aria-labelledby="menu-h">
                <h2 className="sr" id="menu-h">
                  Lashes, brows and lips
                </h2>
                <div className="svc-cinema-bgs" aria-hidden="true">
                  {SERVICE_GROUPS.map((grp, idx) => {
                    const photo = CINEMA_PHOTOS[grp.id][cinemaPhoto[grp.id]];
                    return (
                      <div className={`svc-cinema-bg${cinemaIdx === idx ? ' on' : ''}`} key={grp.id}>
                        <img
                          key={photo.img}
                          {...responsive(photo.img, SLOT.band)}
                          alt={photo.alt}
                          style={{ objectPosition: photo.pos }}
                          loading="lazy"
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="svc-cinema-scrim" aria-hidden="true" />
                <div className="w svc-cinema-inner">
                  <div className="svc-cinema-nav" role="group" aria-label="Service pillars">
                    {SERVICE_GROUPS.map((grp, idx) => (
                      <button
                        key={grp.id}
                        type="button"
                        className="svc-cinema-btn"
                        aria-pressed={cinemaIdx === idx}
                        onClick={() => jumpCinema(idx as 0 | 1 | 2)}
                      >
                        {grp.label}
                        <BrandDot className="dot" />
                      </button>
                    ))}
                  </div>
                  <div className="svc-cinema-detail" aria-live="polite">
                    <p className="svc-cinema-note">{activeCinemaGroup.note}</p>
                    <ul className="svc-cinema-list">
                      {activeCinemaItems.map((item) => (
                        <li key={item.id}>
                          <a className="svc-cinema-link" href={`/services#${item.id}`}>
                            <div>
                              <strong>{item.name}</strong>
                              <span>{item.desc}</span>
                            </div>
                            <ArrowUpRightIcon />
                          </a>
                        </li>
                      ))}
                    </ul>
                    <div className="svc-cinema-foot">
                      <a
                        className="btn btn-light"
                        href={activeCinemaGroup.ctaHref}
                        target={activeCinemaGroup.ctaExternal ? '_blank' : undefined}
                        rel={activeCinemaGroup.ctaExternal ? 'noopener' : undefined}
                      >
                        {activeCinemaGroup.ctaLabel}
                      </a>
                      <a className="tl" href={`/services#${activeCinemaGroup.id}`}>
                        All {activeCinemaGroup.label.toLowerCase()} photos
                      </a>
                    </div>
                  </div>
                </div>
                <div className="svc-cinema-prog" aria-hidden="true">
                  <i style={{ width: `${((cinemaIdx + 1) / 3) * 100}%` }} />
                </div>
              </section>
              <section className="svc svc-cinema-mobile" data-bg="sand" aria-labelledby="menu-h-m">
                <div className="w">
                  <div className="svc-head">
                    <h2 className="h2" id="menu-h-m">
                      Lashes, brows and lips
                    </h2>
                    <div>
                      <p className="lead">
                        Every appointment starts with your features, your skin and the look you want. Permanent makeup begins with a free consultation.
                      </p>
                      <a className="tl" href="/services">
                        All services, with photos
                      </a>
                    </div>
                  </div>
                  <div className="svc-cards">
                    {SERVICE_ITEMS.map((item) => (
                      <article className="svc-card" key={item.id}>
                        <p className="card-grp">{item.groupLabel}</p>
                        <div className="arch">
                          <img
                            {...responsive(item.img, SLOT.svcCard)}
                            alt={item.alt}
                            style={item.pos ? { objectPosition: item.pos } : undefined}
                            loading="lazy"
                          />
                        </div>
                        <h3>{item.name}</h3>
                        <p>{item.desc}</p>
                        <a href={`/services#${item.id}`}>More on {item.name.toLowerCase()}</a>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {(services === 'arch' || services === 'frames' || services === 'arch-frames') && <ServicesReel variant={services} bg={reelBg} />}
          {/* rows (2026-12-17): sideways arches that slide out as they rise, after vooban.com; ServicesRows.tsx */}
          {services === 'rows' && <ServicesRows edge={rowsEdge} />}

          {services === 'sheets' && (
            <section className="svc-sheets" data-bg="paper" aria-labelledby="menu-h">
              <div className="w">
                <div className="svc-sheets-head">
                  <div>
                    <h2 className="h2" id="menu-h">
                      Lashes, brows and lips
                    </h2>
                    <p className="lead">
                      Three studio specialties, each shaped to your natural features. Open any service for details, or jump straight to photos.
                    </p>
                  </div>
                  <a className="tl" href="/services">
                    All services, with photos
                  </a>
                </div>
                <div className="svc-sheets-stack">
                  {SERVICE_GROUPS.map((grp) => {
                    const items = SERVICE_ITEMS.filter((i) => i.group === grp.id);
                    const openId = sheetOpen[grp.id];
                    const activeItem = items.find((i) => i.id === openId) ?? items[0];
                    const isDark = grp.tone === 'cocoa';
                    return (
                      <article className={`svc-sheet${isDark ? ' on-cocoa' : ''}`} data-tone={grp.tone} key={grp.id}>
                        <div className="svc-sheet-grid">
                          <div className="svc-sheet-media">
                            {items.map((item) => (
                              <img
                                key={item.id}
                                {...responsive(item.img, SLOT.svcPic)}
                                alt={item.alt}
                                style={{
                                  objectPosition: item.pos ?? '50% 50%',
                                  opacity: item.id === activeItem.id ? 1 : 0,
                                  transform: item.id === activeItem.id ? 'scale(1)' : 'scale(1.04)',
                                }}
                                loading="lazy"
                              />
                            ))}
                          </div>
                          <div className="svc-sheet-body">
                            <div>
                              <div className="svc-sheet-top">
                                <h3>{grp.label}</h3>
                                <p>{grp.note}</p>
                              </div>
                              <div className="svc-sheet-acc">
                                {items.map((item) => {
                                  const expanded = item.id === openId;
                                  return (
                                    <div className="svc-sheet-item" key={item.id}>
                                      <button
                                        type="button"
                                        className="svc-sheet-trigger"
                                        aria-expanded={expanded}
                                        onClick={() => setSheetOpen((prev) => ({ ...prev, [grp.id]: item.id }))}
                                      >
                                        <strong>{item.name}</strong>
                                        <span className="svc-sheet-plus" aria-hidden="true" />
                                      </button>
                                      {expanded && (
                                        <div className="svc-sheet-panel">
                                          <p>{item.desc}</p>
                                          <a className="tl" href={`/services#${item.id}`}>
                                            See {item.name.toLowerCase()} photos
                                          </a>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                            <div className="svc-sheet-acts">
                              <a
                                className={`btn ${isDark ? 'btn-light' : 'btn-ink'}`}
                                href={grp.ctaHref}
                                target={grp.ctaExternal ? '_blank' : undefined}
                                rel={grp.ctaExternal ? 'noopener' : undefined}
                              >
                                {grp.ctaLabel}
                              </a>
                              <a className="tl" href={`/services#${grp.id}`}>
                                View all {grp.label.toLowerCase()}
                              </a>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {services === 'gallery' && (
            <section className="svc-gal" data-bg="sand" aria-labelledby="menu-h">
              <div className="w svc-gal-layout">
                <aside className="svc-gal-aside">
                  <h2 className="h2" id="menu-h">
                    Lashes, brows and lips
                  </h2>
                  <p className="lead">
                    Lash sets book directly online. Permanent makeup begins with a free consultation so I can look at your skin and any older work.
                  </p>
                  <nav className="svc-gal-jumps" aria-label="Service categories">
                    {SERVICE_GROUPS.map((grp) => {
                      const cnt = SERVICE_ITEMS.filter((i) => i.group === grp.id).length;
                      return (
                        <a
                          key={grp.id}
                          href={`#gal-${grp.id}`}
                          className={`svc-gal-jump${galActiveGroup === grp.id ? ' on' : ''}`}
                        >
                          {grp.label}
                          <span>{cnt}</span>
                        </a>
                      );
                    })}
                  </nav>
                  <div>
                    <a className="tl" href="/services">
                      Full service details &amp; prep
                    </a>
                  </div>
                </aside>
                <div className="svc-gal-groups">
                  {SERVICE_GROUPS.map((grp) => {
                    const items = SERVICE_ITEMS.filter((i) => i.group === grp.id);
                    return (
                      <div className="svc-gal-group" data-grp={grp.id} key={grp.id}>
                        <div className="svc-gal-ghead" id={`gal-${grp.id}`}>
                          <h3>{grp.label}</h3>
                          <p>{grp.note}</p>
                        </div>
                        <div className="svc-gal-cards">
                          {items.map((item) => (
                            <a className="svc-gal-card" href={`/services#${item.id}`} key={item.id}>
                              <div className="ph">
                                <img
                                  {...responsive(item.img, SLOT.svcCard)}
                                  alt={item.alt}
                                  style={item.pos ? { objectPosition: item.pos } : undefined}
                                  loading="lazy"
                                />
                              </div>
                              <div className="svc-gal-card-top">
                                <strong>{item.name}</strong>
                                <ArrowUpRightIcon />
                              </div>
                              <p>{item.desc}</p>
                            </a>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {services === 'current' && (
            <section className="svc svc-current" data-bg="sand" aria-labelledby="menu-h">
              <div className="w">
                <div className="svc-head">
                  <h2 className="h2" id="menu-h">
                    Lashes, brows and lips
                  </h2>
                  <div>
                    <p className="lead">
                      Every appointment starts with your features, your skin and the look you want. Permanent makeup begins with a free consultation.
                    </p>
                    <a className="tl" href="/services">
                      All services, with photos
                    </a>
                  </div>
                </div>
                <div className="svc-body">
                  <div>
                    {SERVICE_GROUPS.map((grp) => (
                      <div className="grp" key={grp.id}>
                        <div className="grp-l">
                          <h3>{grp.label}</h3>
                          <p>{grp.note}</p>
                        </div>
                        <ul className="rows">
                          {SERVICE_ITEMS.filter((i) => i.group === grp.id).map((item) => {
                            const idx = SERVICE_ITEMS.findIndex((x) => x.id === item.id);
                            return (
                              <li key={item.id}>
                                <a
                                  href={`/services#${item.id}`}
                                  data-i={idx}
                                  className={idx === curSvcIdx ? 'on' : undefined}
                                  onMouseEnter={() => setCurSvcIdx(idx)}
                                  onFocus={() => setCurSvcIdx(idx)}
                                >
                                  <span className="n">{item.name}</span>
                                  <span className="d">{item.desc}</span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <figure className="svc-pic" aria-hidden="true">
                    <div className="arch">
                      {SERVICE_ITEMS.map((item, idx) => (
                        <img
                          key={item.id}
                          {...responsive(item.img, SLOT.svcPic)}
                          alt={item.alt}
                          style={item.pos ? { objectPosition: item.pos } : undefined}
                          className={idx === curSvcIdx ? 'on' : undefined}
                          loading="lazy"
                        />
                      ))}
                    </div>
                    <figcaption id="svcCap">{SERVICE_ITEMS[curSvcIdx]?.name}</figcaption>
                    <p className="svc-desc" id="svcDesc">
                      {SERVICE_ITEMS[curSvcIdx]?.desc}
                    </p>
                  </figure>
                </div>
                <div className="svc-cards">
                  {SERVICE_ITEMS.map((item) => (
                    <article className="svc-card" key={item.id}>
                      <p className="card-grp">{item.groupLabel}</p>
                      <div className="arch">
                        <img
                          {...responsive(item.img, SLOT.svcCard)}
                          alt={item.alt}
                          style={item.pos ? { objectPosition: item.pos } : undefined}
                          loading="lazy"
                        />
                      </div>
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                      <a href={`/services#${item.id}`}>More on {item.name.toLowerCase()}</a>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* ================= TATIANA ================= */}
        <section className="w tati" id="tati" data-bg="paper" aria-labelledby="tati-h">
          <div className="tati-t">
            <h2 className="h2" id="tati-h">
              Tatiana Herran
            </h2>
            <p className="role">Licensed esthetician, permanent makeup and lash artist</p>
            <div className="txt">
              {TATI_COPY[tatiCopy].map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <div className="acts">
              <a className="btn btn-ink" href="/about">
                More about me
              </a>
              <a className="btn btn-line" href="/contact">
                Ask me
              </a>
            </div>
          </div>
          <figure className="tati-p rise">
            <div className="arch" id="tatiFrame">
              <img
                id="tatiImg"
                {...responsive('/images/picks/tati-black.jpg', SLOT.portraitV2)}
                alt="Tatiana Herran in a black top, smiling"
                loading="lazy"
              />
            </div>
          </figure>
        </section>

        {/* ================= REVIEWS WRAPPER (Default: Rail) ================= */}
        <div key={`proof-reviews-${proof}`}>
          {proof === 'rail' && (
            <section className="w words-rail" id="words" data-bg="paper" data-reviewbg={reviewBg} data-reviewcard={reviewCard} data-quotemark={quoteMark} aria-labelledby="words-h">
              <h2 className="sr" id="words-h">
                What clients say
              </h2>
              <div className="words-rail-head">
                <div className="words-rail-trust">
                  <StaticStars />
                  <span>
                    <strong>5.0</strong> from 12 Google reviews
                  </span>
                  <a className="tl" href={GOOGLE_REVIEWS_URL}>
                    Read them all on Google
                  </a>
                </div>
                <div className="words-rail-ctl">
                  <button
                    type="button"
                    className="ib"
                    aria-label="Scroll reviews left"
                    onClick={() => scrollRailBy(wordsRailRef.current, -1)}
                  >
                    <ChevronIcon dir="left" />
                  </button>
                  <button
                    type="button"
                    className="ib"
                    aria-label="Scroll reviews right"
                    onClick={() => scrollRailBy(wordsRailRef.current, 1)}
                  >
                    <ChevronIcon dir="right" />
                  </button>
                </div>
              </div>
              <div
                className="words-rail-scroll"
                ref={wordsRailRef}
                onScroll={() => handleRailScroll(wordsRailRef.current, setWordsRailProg, 36)}
              >
                <div className="words-rail-track">
                  {REVIEWS.map((rev) => (
                    <blockquote className="words-rail-card" key={rev.author} data-len={quoteLen(rev.quote)}>
                      {(reviewCard === 'c3' || reviewCard === 'h1' || reviewCard === 'h2') && (
                        <div className="rv-head">
                          <ReviewerMark author={rev.author} />
                        </div>
                      )}
                      {reviewCard === 'h4' ? (
                        <div className="rv-bubble">
                          <p>
                            <span className="rv-oq">“</span>
                            {rev.quote}”
                          </p>
                        </div>
                      ) : (
                        <p>
                          <span className="rv-oq">“</span>
                          {rev.quote}”
                        </p>
                      )}
                      {reviewCard === 'c5' ? (
                        <footer className="rv-sig">
                          <ReviewerMark author={rev.author} context={rev.context} stars={false} />
                        </footer>
                      ) : reviewCard === 'h3' || reviewCard === 'h4' ? (
                        <footer className="rv-sig">
                          <ReviewerMark author={rev.author} context={rev.context === 'Google review' ? undefined : rev.context} />
                        </footer>
                      ) : reviewCard === 'c3' || reviewCard === 'h1' || reviewCard === 'h2' ? (
                        rev.context !== 'Google review' && (
                          <footer>
                            <span>{rev.context}</span>
                          </footer>
                        )
                      ) : (
                        <footer>
                          <strong>{rev.author}</strong>
                          <span>{rev.context}</span>
                        </footer>
                      )}
                    </blockquote>
                  ))}
                </div>
              </div>
              <div className="words-rail-foot">
                <div className="rail-bar" aria-hidden="true">
                  <i style={{ width: `${wordsRailProg}%` }} />
                </div>
                <span className="small muted">{REVIEWS.length} featured reviews</span>
              </div>
            </section>
          )}

          {proof === 'scale' && (
            <section className="w words-scale" id="words" data-bg="paper" aria-labelledby="words-h">
              <h2 className="sr" id="words-h">
                What clients say
              </h2>
              <div className="words-rail-head">
                <div className="words-rail-trust">
                  <StaticStars />
                  <span>
                    <strong>5.0</strong> from 12 Google reviews
                  </span>
                  <a className="tl" href={GOOGLE_REVIEWS_URL}>
                    Read them all on Google
                  </a>
                </div>
              </div>
              <div className="words-scale-grid" aria-live="polite">
                {activePair.map((rev, i) => (
                  <blockquote className="words-scale-item" key={`${pairPage}-${i}`}>
                    <p>“{rev.quote}”</p>
                    <footer>
                      {rev.author} · {rev.context}
                    </footer>
                  </blockquote>
                ))}
              </div>
              <div className="words-scale-nav">
                <span className="count">
                  Set {(pairPage % pairPages.length) + 1} of {pairPages.length}
                </span>
                <div className="words-rail-ctl">
                  <button
                    type="button"
                    className="ib"
                    aria-label="Previous pair of reviews"
                    onClick={() => setPairPage((p) => (p - 1 + pairPages.length) % pairPages.length)}
                  >
                    <ChevronIcon dir="left" />
                  </button>
                  <button
                    type="button"
                    className="ib"
                    aria-label="Next pair of reviews"
                    onClick={() => setPairPage((p) => (p + 1) % pairPages.length)}
                  >
                    <ChevronIcon dir="right" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {proof === 'current' && (
            <section className="w words" id="words" data-bg="paper" aria-labelledby="words-h">
              <h2 className="sr" id="words-h">
                What clients say
              </h2>
              <div className="q-stage" aria-live="polite">
                {REVIEWS.map((rev, idx) => (
                  <blockquote key={rev.author} id={`q${idx}`} aria-hidden={idx !== curQuoteIdx}>
                    <p>
                      <span className="qm">“</span>
                      {rev.quote}”
                    </p>
                    <footer>
                      {rev.author}
                      {rev.context !== 'Google review' ? `, ${rev.context.toLowerCase()}` : ''}
                    </footer>
                  </blockquote>
                ))}
              </div>
              <p className="q-rating">
                <span className="q-score">
                  <StaticStars />
                  Rated 5.0 from 12 Google reviews.
                </span>
                <a className="tl" href={GOOGLE_REVIEWS_URL}>
                  Read them all on Google
                </a>
              </p>
              <div className="q-ctl">
                <button
                  type="button"
                  className="ib"
                  id="qPrev"
                  aria-label="Previous review"
                  onClick={() => setCurQuoteIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
                >
                  <ChevronIcon dir="left" />
                </button>
                <button
                  type="button"
                  className="ib"
                  id="qNext"
                  aria-label="Next review"
                  onClick={() => setCurQuoteIdx((i) => (i + 1) % REVIEWS.length)}
                >
                  <ChevronIcon dir="right" />
                </button>
                <span className="count" id="qCount">
                  {curQuoteIdx + 1} of {REVIEWS.length}
                </span>
              </div>
            </section>
          )}
        </div>

        {/* ================= INSTAGRAM ================= */}
        <section className="ig" id="ig" data-bg="paper" aria-labelledby="ig-h">
          <div className="w ig-head">
            <h2 className="h2 ig-h" id="ig-h">
              @lashed.ink
            </h2>
            <div className="ig-acts">
              <button className="ib ig-pause" id="igPause" type="button" hidden>
                <span className="sr" id="igPauseL">
                  Pause the moving photos
                </span>
                <span className="i-pause">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                </span>
                <span className="i-play" hidden>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M7 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L8.5 4.64A1 1 0 0 0 7 5.5z" />
                  </svg>
                </span>
              </button>
              <a className="btn btn-line" href="https://www.instagram.com/lashed.ink/">
                <InstagramIcon size={16} />
                <span>Follow @lashed.ink</span>
              </a>
            </div>
          </div>
          <div className="ig-track">
            <div className="ig-row" id="igRow">
              {instagramSlot}
            </div>
          </div>
        </section>

        {/* ================= BEFORE YOU BOOK ================= */}
        {proof === 'scale' ? (
          <section className="byb-arch" id="before" data-foot-card data-bg="sand" aria-labelledby="byb-h">
            <div className="w">
              <div className="byb-arch-head">
                <h2 className="h2" id="byb-h">
                  Before you book
                </h2>
                <div className="byb-arch-acts">
                  <a className="btn btn-line" id="openByb" data-open-byb href="/services#before">
                    Read the full prep list
                  </a>
                  <a className="tl" href="/info">
                    FAQ and policies
                  </a>
                </div>
              </div>
              <div className="byb-arch-grid">
                <div className="byb-arch-col">
                  <h3>Lash extensions</h3>
                  <p>
                    Come with clean lashes and no waterproof makeup for 48 hours. Fills must be within 4 weeks; after that it’s booked as a full set.
                  </p>
                </div>
                <div className="byb-arch-col">
                  <h3>Permanent makeup</h3>
                  <p>
                    I approve every permanent makeup appointment personally, starting with a free consultation in person or by phone. Have older permanent makeup? Send me clear photos with no makeup or filters before booking.
                  </p>
                </div>
                <div className="byb-arch-col">
                  <h3>Timing &amp; cancellations</h3>
                  <p>
                    There’s a 15-minute grace period. Cancel or reschedule at least 24 hours ahead to avoid a 50% charge; no-shows are charged in full.
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="byb-band" id="before" data-foot-card data-bg="sand" aria-labelledby="byb-h">
            <div className="w bybs">
              <div>
                <h2 className="h2" id="byb-h">
                  Before you book
                </h2>
                <div className="more">
                  <a className="btn btn-line" id="openByb" data-open-byb href="/services#before">
                    Read the full list
                  </a>
                  <a className="tl" href="/info">
                    FAQ and policies
                  </a>
                </div>
              </div>
              <dl>
                <div>
                  <dt>Lash extensions</dt>
                  <dd>
                    Come with clean lashes and no waterproof makeup for 48 hours. Fills must be within 4 weeks; after that it’s booked as a full set.
                  </dd>
                </div>
                <div>
                  <dt>Permanent makeup</dt>
                  <dd>
                    I approve every permanent makeup appointment personally, starting with a free consultation in person or by phone. Have older permanent makeup? Send me clear photos with no makeup or filters before booking.
                  </dd>
                </div>
                <div>
                  <dt>Timing</dt>
                  <dd>
                    There’s a 15-minute grace period. Cancel or reschedule at least 24 hours ahead to avoid a 50% charge; no-shows are charged in full.
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        )}
      </main>

      {/* Live option switcher dock (shown only when ?compare=1 or any option param is active) */}
      {showDock && (
        // The options as one bar across the bottom, a dropdown per section (owner, 2026-12-17: the dock of pills had
        // grown to nine rows); OptionBar.tsx. Same params, same labels as the dock it replaced.
        <OptionBar
          onClose={() => setShowDock(false)}
          links={[
            { href: '/compare', label: 'Side by side' },
            { href: '/compare/photos', label: 'Services photos' },
          ]}
          sections={[
            {
              id: 'hero',
              label: 'Hero',
              fields: [
                { label: 'Hero', value: hero, def: DEFAULTS.hero, options: HERO_OPTIONS.map((v) => ({ value: v, label: OPT_LABELS[v] ?? v })), onPick: (v) => updateParam('hero', v) },
                { label: 'Side arches', value: sides, def: DEFAULTS.sides, options: SIDES_OPTIONS.map((v) => ({ value: v, label: OPT_LABELS[v] ?? v })), onPick: (v) => updateParam('sides', v) },
                ...(hero === 'logo-arch' || isArchPhone(hero)
                  ? [{ label: 'Line', value: heroCopy, def: HERO_COPY_DEFAULT, options: HERO_COPY_OPTIONS.map((v) => ({ value: v, label: HERO_COPY_LABELS[v], title: HERO_COPY[v] })), onPick: (v: string) => updateParam('herocopy', v) }]
                  : []),
              ],
            },
            {
              id: 'tati',
              label: 'Tatiana',
              fields: [
                { label: 'Text', value: tatiCopy, def: TATI_COPY_DEFAULT, options: TATI_COPY_OPTIONS.map((v) => ({ value: v, label: v === 'current' ? 'Curr' : 'Tati’s bio' })), onPick: (v: string) => updateParam('tati', v) },
              ],
            },
            {
              id: 'results',
              label: 'Results',
              fields: [
                { label: 'Results', value: results, def: DEFAULTS.results, options: RESULTS_OPTIONS.map((v) => ({ value: v, label: OPT_LABELS[v] ?? v })), onPick: (v) => updateParam('results', v) },
              ],
            },
            {
              id: 'services',
              label: 'Services',
              fields: [
                { label: 'Services', value: services, def: DEFAULTS.services, options: SERVICES_OPTIONS.map((v) => ({ value: v, label: OPT_LABELS[v] ?? v })), onPick: (v) => updateParam('services', v) },
                ...(services === 'arch' || services === 'frames' || services === 'arch-frames'
                  ? [{ label: 'Background', value: reelBg, def: REEL_BG_DEFAULT, options: REEL_BG_OPTIONS.map((v) => ({ value: v, label: v === 'current' ? 'Curr' : `${v.slice(1)} ${REEL_BG[v].name}`, title: REEL_BG[v].name })), onPick: (v: string) => updateParam('reelbg', v) }]
                  : []),
                ...(services === 'rows'
                  ? [{ label: 'Photo edge', value: rowsEdge, def: ROWS_EDGE_DEFAULT, options: ROWS_EDGE_OPTIONS.map((v) => ({ value: v, label: ROWS_EDGE[v] })), onPick: (v: string) => updateParam('rowsedge', v) }]
                  : []),
                ...(services === 'cinema'
                  ? (['lashes', 'brows', 'lips'] as const).map((svc) => ({
                      label: svc === 'lashes' ? 'Lashes photo' : svc === 'brows' ? 'Brows photo' : 'Lips photo',
                      value: cinemaPhoto[svc],
                      def: 'current',
                      options: CINEMA_PHOTO_KEYS.map((v) => ({ value: v, label: v === 'current' ? 'Curr' : v })),
                      onPick: (v: string) => updatePhoto(svc, v as CinemaPhotoKey),
                    }))
                  : []),
              ],
            },
            {
              id: 'reviews',
              label: 'Reviews',
              fields: [
                { label: 'Proof', value: proof, def: DEFAULTS.proof, options: PROOF_OPTIONS.map((v) => ({ value: v, label: OPT_LABELS[v] ?? v })), onPick: (v) => updateParam('proof', v) },
                ...(proof === 'rail'
                  ? [
                      ...(reviewCard === 'c5'
                        ? [{ label: 'Quote mark', value: quoteMark, def: QUOTE_MARK_DEFAULT, options: QUOTE_MARK_OPTIONS.map((v) => ({ value: v, label: v === 'current' ? 'Black' : `${v.slice(1)} ${QUOTE_MARK[v]}` })), onPick: (v: string) => updateParam('quotemark', v) }]
                        : []),
                      { label: 'Card style', value: reviewCard, def: REVIEW_CARD_DEFAULT, options: REVIEW_CARD_OPTIONS.map((v) => ({ value: v, label: v === 'current' ? 'Curr' : `${v.slice(1)} ${REVIEW_CARD[v]}`, title: REVIEW_CARD[v] })), onPick: (v: string) => updateParam('reviewcard', v) },
                      { label: 'Background', value: reviewBg, def: REVIEW_BG_DEFAULT, options: REVIEW_BG_OPTIONS.map((v) => ({ value: v, label: v === 'current' ? 'Curr' : `${v.slice(1)} ${REVIEW_BG[v]}`, title: REVIEW_BG[v] })), onPick: (v: string) => updateParam('reviewbg', v) },
                    ]
                  : []),
              ],
            },
            {
              id: 'footer',
              label: 'Footer',
              fields: [
                { label: 'Background', value: footBg, def: FOOT_BG_DEFAULT, options: FOOT_BG_OPTIONS.map((v) => ({ value: v, label: v === 'current' ? 'Curr' : `${v.slice(1)} ${FOOT_BG[v]}`, title: FOOT_BG[v] })), onPick: (v) => updateParam('footbg', v) },
              ],
            },
          ]}
        />
      )}
    </>
  );
}
