// Redesign versions (2026-12-07), for the owner to compare on every page at ?version=v2|dplus.
// D+ is the default: Dustin picked it over D on 2026-12-07 and removed D (tag redesign-d-option).
// The plan is to refine toward one version, taking the parts he likes from each.
// The choice is remembered in a cookie, so links inside the site stay on the same version.
// `assets` is the folder under public/assets/ that holds the version's photos: D+ was built on D
// and still uses D's photo folder. (Ink, D+ with a tattoo edge, was dropped 2026-12-07; tag
// redesign-ink-option.)
export const VERSIONS = [
  { key: 'v2', label: 'v2', assets: 'v2' },
  { key: 'dplus', label: 'D+', assets: 'd' },
] as const;

export type Version = (typeof VERSIONS)[number]['key'];
export const DEFAULT_VERSION: Version = 'dplus';
export const VERSION_COOKIE = 'version';

export function isVersion(v: string | null | undefined): v is Version {
  return VERSIONS.some((x) => x.key === v);
}

export function assetsFor(v: Version): string {
  return VERSIONS.find((x) => x.key === v)!.assets;
}
