import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_VERSION, VERSION_COOKIE, isVersion } from '@/lib/versions';

// Serves each public page (/, /services, ...) from the chosen redesign version's routes
// (/v2/..., /dplus/...). ?version= picks one and remembers it; otherwise the cookie, then the default.
export function proxy(req: NextRequest) {
  const url = req.nextUrl;
  const asked = url.searchParams.get('version');
  const saved = req.cookies.get(VERSION_COOKIE)?.value;
  const version = isVersion(asked) ? asked : isVersion(saved) ? saved : DEFAULT_VERSION;

  const target = url.clone();
  target.pathname = `/${version}${url.pathname === '/' ? '' : url.pathname}`;
  const res = NextResponse.rewrite(target);
  if (isVersion(asked) && asked !== saved) {
    res.cookies.set(VERSION_COOKIE, asked, { path: '/', maxAge: 60 * 60 * 24 * 90, sameSite: 'lax' });
  }
  return res;
}

export const config = {
  matcher: ['/', '/services', '/about', '/info', '/contact'],
};
