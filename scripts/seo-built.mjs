// Where `next build` leaves the static pages, the sitemap and robots.txt (shared by the SEO scripts).
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const app = join(root, '.next/server/app');
export const pageFile = (p) => join(app, p === '/' ? 'index.html' : `${p.slice(1)}.html`);
export const builtFile = (name) => [join(app, `${name}.body`), join(app, name)].find(existsSync) ?? join(app, `${name}.body`);
