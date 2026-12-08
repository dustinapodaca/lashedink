# Options that are live

## Redesign version: v2, D, D+ or Ink (2026-12-07)

The whole site comes in four versions while the owner decides. Every page has all four, on one URL
param: `?version=v2`, `?version=d`, `?version=dplus` or `?version=ink`. The pick is remembered in a cookie (90 days), so links inside
the site stay on that version. **D is the default** (Claude's call on 2026-12-07 because it's the
newest; Dustin hasn't picked).

| Key | Version | Links (dev) |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, pinned arch hero, service list that drives the photo, reviews carousel, "Before you book" dialog on Services | `http://localhost:3000/?version=v2` |
| `d` | D ("Hybrid" of v2 and C): Newsreader + Hanken Grotesk, the thread line and progress bar, v2's nav, typographic service rows, inline "Before you book" | `http://localhost:3000/?version=d` |
| `dplus` | D+ (D with v2's parts, added 2026-12-07 after the v2 vs D critique): D, plus v2's fact rows on each service (Fills, Before, First session, Touch-up, Starts with), the home service list at v2's size with the active description under the sticky photo, and v2's swipeable photo cards for services on phones | `http://localhost:3000/?version=dplus` |
| `ink` | Ink (D+ with the Ink edge, 2026-12-07): blackletter (Grenze Gotisch) on short headings to match the wordmark, the home services menu in a dark ink room with a keyline round the photo, tattoo red in place of rose, ink black in place of cocoa, double rules on section headers | `http://localhost:3000/?version=ink` |

Same for `/services`, `/about`, `/info` and `/contact`.

- **The switch**: a small v2 | D | D+ | Ink control bottom right on every page (`src/components/VersionSwitch.tsx`)
  opens the same page in another version. `?switch=off` hides it for the tab (to show Tati a clean
  page), `?switch=on` brings it back.
- **How it's wired**: `src/proxy.ts` rewrites the public URLs to `/<version>/...`. Each version has its own
  root layout (`src/app/(<version>)/layout.tsx`) so the sets of CSS never mix. The `/v2`, `/d`, `/dplus`
  and `/ink` paths still open directly but are kept out of search (robots, canonical). The version list,
  labels and photo folders are in `src/lib/versions.ts`.
- **Shared photos**: D+ and Ink have no image folder of their own; they use `public/assets/d/`. Keep
  that folder if either of them wins.
- **Ink is D+ plus one layer**: the block marked "The Ink edge" at the end of `src/versions/ink/site.css`
  and the "Ink edge" overrides at the end of `src/versions/ink/styles/index.css` and `services.css`.
- **Default**: `DEFAULT_VERSION` in `src/lib/versions.ts`. Update the comment there (who, when) if it changes.

### When a version is picked

1. Make it the default in `src/lib/versions.ts` and tag the commit (`redesign-<version>-option` for each
   one being removed) so the others can come back.
2. Move the winner's routes from `src/app/(<v>)/<v>/` to the app root, delete the other versions'
   routes and `src/versions/<other>/`, any image folder no remaining version uses, `src/proxy.ts`, the
   switch and `src/lib/versions.ts`.
3. Update this list.
