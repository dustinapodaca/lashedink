# Options that are live

## Redesign version: v2 or D+ (2026-12-07)

The whole site comes in two versions while the owner refines toward one. Every page has both, on one
URL param: `?version=v2` or `?version=dplus`. The pick is remembered in a cookie (90 days), so links
inside the site stay on that version. **D+ is the default** (Dustin picked it over D on 2026-12-07).
The plan from here is one version, built from the parts the owner likes in each.

| Key | Version | Links (dev) |
| --- | --- | --- |
| `v2` | Lashed.Ink v2 ("The Arch"): Newsreader + Jost, pinned arch hero, service list that drives the photo, reviews carousel, "Before you book" dialog on Services | `http://localhost:3000/?version=v2` |
| `dplus` | D+ (D with v2's parts, added 2026-12-07 after the v2 vs D critique): D (Newsreader + Hanken Grotesk, the thread line, typographic service rows), plus v2's home hero layout (2026-12-07), v2's fact rows on each service (Fills, Before, First session, Touch-up, Starts with), the home service list at v2's size with the active description under the sticky photo, and v2's swipeable photo cards for services on phones | `http://localhost:3000/?version=dplus` |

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
- **Default**: `DEFAULT_VERSION` in `src/lib/versions.ts`. Update the comment there (who, when) if it changes.

### When a version is picked

1. Make it the default in `src/lib/versions.ts` and tag the commit (`redesign-<version>-option` for each
   one being removed) so the others can come back.
2. Move the winner's routes from `src/app/(<v>)/<v>/` to the app root, delete the other versions'
   routes and `src/versions/<other>/`, any image folder no remaining version uses, `src/proxy.ts`, the
   switch and `src/lib/versions.ts`.
3. Update this list.

## D+ open menu layout (2026-12-10)

The owner said the open menu's links and photo sat too far apart with too much empty space. Four layouts,
on one param on any D+ page: `?menu=<key>`. The pick is kept in localStorage so links inside the site keep
it; `?menu=current` goes back. **`current` is the default** until one is picked. Code: the option list and
the param in `src/versions/dplus/scripts/site.js`, the layouts in `src/versions/dplus/site.css` (search
"menu layout options"), keyed on `html[data-menu]`.

| Key | Layout | Link (dev) |
| --- | --- | --- |
| `current` | As it was: big links left, arch photo far right | `http://localhost:3000/services?menu=current` |
| `close` | Links and arch photo side by side, centred together; phones as now | `http://localhost:3000/services?menu=close` |
| `split` | Links on the left half, photo fills the right half under the nav (H&M on Mobbin); on phones the photo fills the space between the links and the address | `http://localhost:3000/services?menu=split` |
| `rows` | Numbered full-width rows between fine lines; a small arch photo floats level with the row you point at (Open on Mobbin); phones get the numbered rows | `http://localhost:3000/services?menu=rows` |
| `cover` | The photo fills the sheet under the nav, darkened on the left, links in cream (A24 on Mobbin); same on phones | `http://localhost:3000/services?menu=cover` |

When one is picked: make its rules the plain `.menu` rules, remove the `data-menu` code and the other
layouts, and update this list.
