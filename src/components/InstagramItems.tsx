import type { IgPost } from '@/lib/instagram';
import { assetsFor, type Version } from '@/lib/versions';
import { SITE } from '@/lib/site';

// The prototypes' saved photos, shown until the Instagram token is set up (and if the API fails
// with nothing saved).
const SAVED = ['ig1', 'ig12', 'ig4', 'ig10', 'ig7', 'ig9', 'ig2', 'ig13'];

// One strip item per post, in the same markup each version's CSS and drift script expect.
export default function InstagramItems({ posts, version }: { posts: IgPost[] | null; version: Version }) {
  const folder = assetsFor(version);
  const size = folder === 'd' ? { width: 640, height: 640 } : {};
  const items: IgPost[] =
    posts ??
    SAVED.map((f) => ({ id: f, permalink: SITE.instagram, image: `/assets/${folder}/${f}.jpg`, alt: 'Recent work by Lashed.Ink' }));
  return (
    <>
      {items.map((p, i) => (
        <a key={p.id} href={p.permalink} aria-label={`Instagram post ${i + 1}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.alt} loading="lazy" {...size} />
        </a>
      ))}
    </>
  );
}
