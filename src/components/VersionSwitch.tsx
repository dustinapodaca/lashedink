'use client';

import { useEffect, useState } from 'react';
import { VERSIONS, type Version } from '@/lib/versions';
import s from './VersionSwitch.module.css';

// The v2 | D control, bottom right on every page. Opens the same page in the other version.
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
    // On /v2/about or /d/about directly, link to the public path.
    setPath(location.pathname.replace(/^\/(v2|d)(?=\/|$)/, '') || '/');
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
