import 'server-only';

// Live Instagram posts for @lashed.ink through the Instagram API with Instagram Login.
// Setup (once): a Meta app of type Business with the Instagram product, Tati added as an Instagram
// tester who authorizes it, scope instagram_business_basic. Exchange her token for a long-lived one
// and put it in INSTAGRAM_ACCESS_TOKEN. After that the token renews itself (every 7 days, it lasts
// 60) and is kept in Netlify Blobs. Without a token the strip shows the saved photos.
// Docs: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login

export type IgPost = { id: string; permalink: string; image: string; alt: string };

const API = 'https://graph.instagram.com';
const VERSION = process.env.INSTAGRAM_API_VERSION || 'v25.0';
const COUNT = 8;
const REFRESH_AFTER_MS = 7 * 24 * 60 * 60 * 1000;
const STORE = 'instagram';

type Saved = { token: string; refreshedAt: number };

async function store() {
  try {
    const { getStore } = await import('@netlify/blobs');
    return getStore(STORE);
  } catch {
    return null; // not on Netlify (local dev): use the env token only
  }
}

async function readToken(): Promise<Saved | null> {
  const s = await store();
  try {
    const saved = s ? ((await s.get('token', { type: 'json' })) as Saved | null) : null;
    if (saved?.token) return saved;
  } catch {}
  const env = process.env.INSTAGRAM_ACCESS_TOKEN;
  return env ? { token: env, refreshedAt: 0 } : null;
}

// Long-lived tokens last 60 days and can be renewed once they are a day old.
async function maybeRefresh(saved: Saved): Promise<string> {
  if (Date.now() - saved.refreshedAt < REFRESH_AFTER_MS) return saved.token;
  try {
    const res = await fetch(
      `${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(saved.token)}`,
      { cache: 'no-store' },
    );
    if (!res.ok) return saved.token;
    const { access_token } = (await res.json()) as { access_token?: string };
    if (!access_token) return saved.token;
    const s = await store();
    await s?.setJSON('token', { token: access_token, refreshedAt: Date.now() } satisfies Saved);
    return access_token;
  } catch {
    return saved.token;
  }
}

type Media = {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
};

function altFrom(caption?: string) {
  const text = (caption || '')
    .replace(/#[\p{L}\p{N}_]+/gu, '')
    .replace(/@[\w.]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 'Recent work by Lashed.Ink on Instagram';
  return text.length > 120 ? text.slice(0, 117).replace(/\s+\S*$/, '') + '…' : text;
}

/** Latest posts, or null when there is no token or the API fails and nothing was saved. */
export async function getInstagramPosts(): Promise<IgPost[] | null> {
  const saved = await readToken();
  if (!saved) return null;
  const s = await store();
  try {
    const token = await maybeRefresh(saved);
    const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink';
    const res = await fetch(`${API}/${VERSION}/me/media?fields=${fields}&limit=${COUNT + 4}&access_token=${encodeURIComponent(token)}`, {
      next: { revalidate: 600 },
    });
    if (!res.ok) throw new Error(`Instagram ${res.status}`);
    const { data } = (await res.json()) as { data: Media[] };
    const posts = data
      .map((m) => ({
        id: m.id,
        permalink: m.permalink,
        image: (m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url) || '',
        alt: altFrom(m.caption),
      }))
      .filter((p) => p.image)
      .slice(0, COUNT);
    if (posts.length) await s?.setJSON('last', posts).catch(() => {});
    return posts.length ? posts : null;
  } catch {
    try {
      return ((await s?.get('last', { type: 'json' })) as IgPost[] | null) ?? null;
    } catch {
      return null;
    }
  }
}
