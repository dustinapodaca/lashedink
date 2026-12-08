// Redesign versions (2026-12-07), for the owner to compare on every page at ?version=v2|d.
// D is the default for now because it's the newest (Claude's call, 2026-12-07; Dustin hasn't picked).
// The choice is remembered in a cookie, so links inside the site stay on the same version.
export const VERSIONS = [
  { key: 'v2', label: 'v2' },
  { key: 'd', label: 'D' },
] as const;

export type Version = (typeof VERSIONS)[number]['key'];
export const DEFAULT_VERSION: Version = 'd';
export const VERSION_COOKIE = 'version';

export function isVersion(v: string | null | undefined): v is Version {
  return VERSIONS.some((x) => x.key === v);
}
