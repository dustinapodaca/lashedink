# Options that are live

> **2026-12-11: the version choice is settled.** The owner kept D+ only. v2, the `?version=` switch, the
> proxy that served it and the compare pages were removed; tag `v2-final-2026-12-11` has them. The section
> below is the history.

## Home results: the Brows and Lash extensions photos (2026-12-11)

The Brows photo in "Natural and subtle to bold and dramatic." on Home. Pick with `?brows=` on Home; the choice is
remembered for the tab. Markup in `src/app/(dplus)/page.tsx` (`.res .b`), CSS at the end of
`src/versions/dplus/styles/index.css`, the switch in `src/components/HeadScript.tsx`.

| Key | Photo | Link (dev) |
| --- | --- | --- |
| `current` (default) | d/b4, before and after, eyes closed | `http://localhost:3000/?brows=current` |
| `before` (Claude's pick) | brow-47, before and after with a bigger change, eyes open (also on Services) | `http://localhost:3000/?brows=before` |
| `face` | s-powder, finished brows on a client resting, the softest and most editorial (Services' Powder photo) | `http://localhost:3000/?brows=face` |
| `close` | brow-71, a finished brow up close, eye closed (not used elsewhere) | `http://localhost:3000/?brows=close` |
| `upward` (owner's pick to try, 2026-12-11) | picks/brows-upward, from Tati's emailed photos: brows and lashes, client looking up | `http://localhost:3000/?brows=upward` |

The Lash extensions photo beside it switches with `?lashes=` (owner, 2026-12-11):

| Key | Photo | Link (dev) |
| --- | --- | --- |
| `current` (default) | d/lash-cover, Tati's classic cover photo | `http://localhost:3000/?lashes=current` |
| `pads` (owner's pick to try) | picks/lash-ba-pads, from Tati's emailed photos: before on eye pads, after with eyes open | `http://localhost:3000/?lashes=pads` |

Tag before this round: `safe-2026-12-11-before-brows-options`.

## Footer links (2026-12-11)

Below 390px wide, the five footer links wrap to two rows ("Contact" drops down), which the owner sees on a
Galaxy Ultra (about 384px). Pick with `?foot=` on any page; the choice is remembered for the tab, and
with no pick, dots shows. CSS in `src/versions/dplus/site.css` (html[data-foot]); the switch is in
`src/components/HeadScript.tsx`.

| Key | Version | Link (dev) |
| --- | --- | --- |
| `current` | The footer before this round: serif links, wrap below 390px | `http://localhost:3000/?foot=current` |
| `fit` | Same serif links, shrinking with the screen on phones so they always stay on one row (16px at 320, 20px from 392) | `http://localhost:3000/?foot=fit` |
| `dots` (default, owner's pick 2026-12-11) | One row of small spaced capitals with a dot between, on every screen | `http://localhost:3000/?foot=dots` |
| `list` | Phones: the links stacked one per line in the big serif; desktop keeps the row | `http://localhost:3000/?foot=list` |

Tag before this round: `safe-2026-12-11-before-foot-options`.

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

## D+ home colour from Tatiana down: photos or panels (2026-12-11)

After the Impeccable critique of the D+ home (Tatiana down), the owner asked to compare two ways of going from
paper to tan to the cocoa footer, with no motion added. Everything else from that pass (one gap between sections,
one left edge, quieter Instagram and Before you book headings, the reviews leading with Rachel's quote) is in both.
URL param `?flow=`, read in `src/versions/dplus/scripts/site.js`; CSS at the end of `src/versions/dplus/styles/index.css`.
**`photos` is the default** (the critique's recommendation, 2026-12-11), and what shows without JavaScript.

| Key | Option | Links (dev) |
| --- | --- | --- |
| `photos` | The tan starts halfway down the Instagram photos and runs into Before you book, then the cocoa footer: the page darkens once, with no stripe | `http://localhost:3000/dplus?flow=photos` |
| `panels` | The Instagram photos stay on paper. (Until 2026-12-11 Before you book and the footer were also rounded panels set in from the edges; the footer reveal below replaced that, and the nav now follows the sections as in `photos`.) | `http://localhost:3000/dplus?flow=panels` |

The param isn't remembered between pages (only the home page uses it). When one is picked: make it the only
version, remove the other's CSS and the `?flow` lines in site.js.

## D+ footer: decided, `centred` (owner, 2026-12-11)

The owner picked `centred` of four footer layouts (`split`, `columns`, `centred`, `index`, after details.so's Footer 1
but quieter: no marquee, the Lashed.Ink wordmark kept, the page links added). It is now the one footer on every D+
page, each keeping its own heading, note and buttons, with the current page's link in full cream. The `?footer`
switch is gone. The other three are kept at the tag `dplus-footer-four-options`.

**The reveal** (site.js) runs on every page but About: as the footer comes up, the page above it (`[data-foot-card]`:
Before you book on Home and Services, the main content on Info and Contact) draws in from both sides and rounds its
bottom corners, and the footer's content rises from under it. About keeps its own darker footer with no reveal.

