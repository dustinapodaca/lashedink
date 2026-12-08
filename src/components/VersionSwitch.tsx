'use client';

import { useEffect, useState } from 'react';
import { VERSIONS, type Version } from '@/lib/versions';
import s from './VersionSwitch.module.css';

// The version control (v2 | D | D+ | Ink), bottom right on every page. Opens the same page in another version.
// ?switch=off hides it for the tab (to show Tati a clean page), ?switch=on brings it back.
export default function VersionSwitch({ current }: { current: Version }) {
  const [path, setPath] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('switch');
    try {
      if (q === 'off') sessionStorage.setItem('versionSwitch', 'off');
      if (q === 'on') sessionStorage.removeItem('versionSwitch');
      if (sessionStorage.getItem('versionSwitch') === 'off') return;
    } catch {}
    // On /v2/about, /d/about and so on directly, link to the public path.
    const keys = VERSIONS.map((v) => v.key).join('|');
    setPath(location.pathname.replace(new RegExp(`^/(${keys})(?=/|$)`), '') || '/');
  }, []);

  if (path === null) return null;
  return (
    <nav className={s.switch} aria-label="Prototype version">
      {VERSIONS.map((v) => (
        <a
          key={v.key}
          href={`${path}?version=${v.key}`}
          aria-label={`Version ${v.label}`}
          aria-current={v.key === current ? 'page' : undefined}
        >
          {v.label}
        </a>
      ))}
    </nav>
  );
}
