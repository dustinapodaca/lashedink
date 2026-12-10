import type { IgPost } from '@/lib/instagram';
import { assetsFor, type Version } from '@/lib/versions';
import { SITE } from '@/lib/site';
import { responsive, SLOT } from '@/lib/responsive';

// The prototypes' saved photos, shown until the Instagram token is set up (and if the API fails
// with nothing saved).
const SAVED: Record<string, string[]> = {
  v2: ['ig1', 'ig12', 'ig4', 'ig10', 'ig7', 'ig9', 'ig2', 'ig13'].map((f) => `/images/v2/${f}.jpg`),
  // D+ (photo picks 2026-12-10): close-ups only, no client's full face.
  d: ['lashes/lash-01', 'brows/brow-02', 'lashes/lash-18', 'lips/lip-03', 'lashes/lash-09', 'brows/brow-06', 'lashes/lash-13', 'lips/lip-01'].map((f) => `/images/instagram/${f}.jpg`),
};
const SAVED_ALT: Record<string, string> = {
  'lash-01': 'Wispy volume lashes on a green eye', 'brow-02': 'Brows before and after', 'lash-18': 'Dramatic dark volume lashes',
  'lip-03': 'Lip blush before and after', 'lash-09': 'Volume lashes with blue color accents', 'brow-06': 'Brows before and after',
  'lash-13': 'Dramatic dark volume lashes, two views', 'lip-01': 'Lip blush before and after, in red',
};

// One strip item per post, in the same markup each version's CSS and drift script expect.
export default function InstagramItems({ posts, version }: { posts: IgPost[] | null; version: Version }) {
  const folder = assetsFor(version);
  const items: IgPost[] =
    posts ??
    SAVED[folder].map((image) => {
      const name = image.split('/').pop()!.replace('.jpg', '');
      return { id: name, permalink: SITE.instagram, image, alt: SAVED_ALT[name] ?? 'Recent work by Lashed.Ink' };
    });
  return (
    <>
      {items.map((p, i) => (
        <a key={p.id} href={p.permalink} aria-label={`Instagram post ${i + 1}`}>
          {/* Saved photos go through the WebP pipeline; Instagram's own images come from its CDN. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...(posts ? { src: p.image } : responsive(p.image, SLOT.instagram))} alt={p.alt} loading="lazy" />
        </a>
      ))}
    </>
  );
}
