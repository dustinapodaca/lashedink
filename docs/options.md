# Options that are live

## Redesign prototypes: v2 and D (2026-12-07)

Two whole-site prototypes sit side by side as static pages while the owner decides between them.
Neither is the default yet; the React app at `/` is unchanged.

| Key | Prototype | Open it |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, GSAP scroll scenes | `/v2/index.html` |
| `d` | Direction D ("Hybrid" of v2 and C): Newsreader + Hanken Grotesk, thread line, v2 nav | `/d/index.html` |

- Files: `public/v2/` and `public/d/`, each a complete static site (five pages: index, services,
  about, info, contact) with its own css, js, img and lib (GSAP 3 + ScrollTrigger, native scroll, no
  Lenis). Edit these files directly; they are the source now.
- The switch: `public/version-switch.js`, loaded by every prototype page. A small v2 | D control
  sits bottom right and opens the same page in the other version. `?switch=off` hides it for the tab
  (for showing Tati a clean page), `?switch=on` brings it back.
- In `npm run dev`, use the full file path (`/v2/index.html`); Vite's SPA fallback answers `/v2/`
  with the React app. On Netlify, `/v2/` and `/d/` work as is.
- Every prototype page is `noindex`.

When a version is picked: tag the commit (`redesign-v2-option` / `redesign-d-option`), build the
pick into the real site, then remove `public/v2/`, `public/d/` and `public/version-switch.js` and
update this list.
