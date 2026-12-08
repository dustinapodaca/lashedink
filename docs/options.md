# Options that are live

## Redesign version: v2, D or D+ (2026-12-07)

The whole site comes in three versions while the owner decides. Every page has all three, on one URL
param: `?version=v2`, `?version=d` or `?version=dplus`. The pick is remembered in a cookie (90 days), so links inside
the site stay on that version. **D is the default** (Claude's call on 2026-12-07 because it's the
newest; Dustin hasn't picked).

| Key | Version | Links (dev) |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, pinned arch hero, service list that drives the photo, reviews carousel, "Before you book" dialog on Services | `http://localhost:3000/?version=v2` |
| `d` | D ("Hybrid" of v2 and C): Newsreader + Hanken Grotesk, the thread line and progress bar, v2's nav, typographic service rows, inline "Before you book" | `http://localhost:3000/?version=d` |
| `dplus` | D+ (D with v2's parts, added 2026-12-07 after the v2 vs D critique): D, plus v2's fact rows on each service (Fills, Before, First session, Touch-up, Starts with), the home service list at v2's size with the active description under the sticky photo, and v2's swipeable photo cards for services on phones | `http://localhost:3000/?version=dplus` |

Same for `/services`, `/about`, `/info` and `/contact`.

- **The switch**: a small v2 | D | D+ control bottom right on every page (`src/components/VersionSwitch.tsx`)
  opens the same page in another version. `?switch=off` hides it for the tab (to show Tati a clean
  page), `?switch=on` brings it back.
- **How it's wired**: `src/proxy.ts` rewrites the public URLs to `/<version>/...`. Each version has its own
  root layout (`src/app/(<version>)/layout.tsx`) so the sets of CSS never mix. The `/v2`, `/d` and `/dplus`
  paths still open directly but are kept out of search (robots, canonical). The version list,
  labels and photo folders are in `src/lib/versions.ts`.
- **Shared photos**: D+ has no image folder of its own; it uses `public/assets/d/`. Keep that folder
  if D+ wins.
- **Dropped**: Ink (D+ with a tattoo edge: blackletter headings, dark services room, tattoo red) was
  removed on 2026-12-07 because the owner didn't like it. It's kept at the tag `redesign-ink-option`.
- **Default**: `DEFAULT_VERSION` in `src/lib/versions.ts`. Update the comment there (who, when) if it changes.

### When a version is picked

1. Make it the default in `src/lib/versions.ts` and tag the commit (`redesign-<version>-option` for each
   one being removed) so the others can come back.
2. Move the winner's routes from `src/app/(<v>)/<v>/` to the app root, delete the other versions'
   routes and `src/versions/<other>/`, any image folder no remaining version uses, `src/proxy.ts`, the
   switch and `src/lib/versions.ts`.
3. Update this list.
