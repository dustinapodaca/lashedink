# Options that are live

## Redesign version: v2 or D+ (2026-12-07)

The whole site comes in two versions while the owner refines toward one. Every page has both, on one
URL param: `?version=v2` or `?version=dplus`. The pick is remembered in a cookie (90 days), so links
inside the site stay on that version. **D+ is the default** (Dustin picked it over D on 2026-12-07).
The plan from here is one version, built from the parts the owner likes in each.

| Key | Version | Links (dev) |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, pinned arch hero, service list that drives the photo, reviews carousel, "Before you book" dialog on Services | `http://localhost:3000/?version=v2` |
| `dplus` | D+ (D with v2's parts, added 2026-12-07 after the v2 vs D critique; text font switched to v2's Jost on 2026-12-10, owner): D (Newsreader + Hanken Grotesk, the thread line, typographic service rows), plus v2's home hero layout (2026-12-07), v2's fact rows on each service (Fills, Before, First session, Touch-up, Starts with), the home service list at v2's size with the active description under the sticky photo, and v2's swipeable photo cards for services on phones | `http://localhost:3000/?version=dplus` |

Same for `/services`, `/about`, `/info` and `/contact`.

- **The switch**: a small v2 | D+ control bottom right on every page (`src/components/VersionSwitch.tsx`)
  opens the same page in another version. `?switch=off` hides it for the tab (to show Tati a clean
  page), `?switch=on` brings it back.
- **How it's wired**: `src/proxy.ts` rewrites the public URLs to `/<version>/...`. Each version has its own
  root layout (`src/app/(<version>)/layout.tsx`) so the sets of CSS never mix. The `/v2` and `/dplus`
  paths still open directly but are kept out of search (robots, canonical). The version list,
  labels and photo folders are in `src/lib/versions.ts`.
- **Shared photos**: D+ has no image folder of its own; it uses `public/assets/d/`. Keep that folder
  if D+ wins.
- **Dropped**: Ink (D+ with a tattoo edge: blackletter headings, dark services room, tattoo red) was
  removed on 2026-12-07 because the owner didn't like it; tag `redesign-ink-option`. D itself was
  removed the same day because D+ is the better of the two; tag `redesign-d-option`. An old
  `?version=d` link or cookie now opens D+.
- **Side by side on a phone** (2026-12-10): `http://localhost:3000/compare.html` shows v2 and D+ in two
  phone frames that scroll together (same point in the page, or same distance), with page buttons, phone
  sizes (375, 390, 430, iPad 768), and links that open the page in both. It loads `/v2/...` and `/dplus/...`
  directly, so the cookie never mixes them.
- **Side by side on desktop** (2026-12-10): `http://localhost:3000/compare-desktop.html`, the same viewer
  with desktop screens (1024, 1280, 1440 and 1920 wide), each laid out at full size and scaled down to fit
  both on one screen. "Taller window" keeps the width and fills the height (screen-height sections grow
  with it). Each viewer links to the other.
- Files: `public/compare.html`, `public/compare-desktop.html`, `public/compare.js`, `public/compare.css`,
  kept out of search. Delete all four (and their line in `src/app/robots.ts`) once one version is picked.
- **Default**: `DEFAULT_VERSION` in `src/lib/versions.ts`. Update the comment there (who, when) if it changes.

### When a version is picked

1. Make it the default in `src/lib/versions.ts` and tag the commit (`redesign-<version>-option` for each
   one being removed) so the others can come back.
2. Move the winner's routes from `src/app/(<v>)/<v>/` to the app root, delete the other versions'
   routes and `src/versions/<other>/`, any image folder no remaining version uses, `src/proxy.ts`, the
   switch and `src/lib/versions.ts`.
3. Update this list.

## D+ open menu layout (2026-12-10): decided

The owner said the open menu's links and photo sat too far apart. Four layouts were compared at
`?menu=close|split|rows|cover`; the owner picked **close** (links and arch photo side by side, centred
together on desktop; phones unchanged), now the only menu (`src/versions/dplus/site.css`, "menu on desktop").
The param is gone.

- **Kept for later**: `split` (links on the left half, photo filling the right half; on phones the photo
  fills the space between the links and the address). Tag `menu-split-option` (commit 4442935) has it, with
  `rows` and `cover` too, all behind `?menu=`.
