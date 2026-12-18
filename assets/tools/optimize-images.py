#!/usr/bin/env python3
"""Responsive WebP variants for every photo and logo the pages show.

The originals live in assets/images-src/ (not deployed). For each entry below, encode WebP copies at
a set of widths (never above the source) into public/images/opt/, each named with a content hash so
it can be cached for a year, and write src/lib/images.generated.ts, the manifest that `responsive()`
in src/lib/responsive.ts reads. The code names images by a stable key (`/images/<name>.jpg`); keys
are names, not files. To add or replace an image: put the original in assets/images-src/, add an
entry here, and run from the repo root:

    python3 -I assets/tools/optimize-images.py

Needs cwebp (`brew install webp`) and sips (macOS). A missing source stops the script.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys

ROOT = os.getcwd()
MASTERS = os.environ.get('MASTERS', os.path.join(ROOT, 'assets', 'masters'))
OUT_DIR = os.path.join(ROOT, 'public', 'images', 'opt')
MANIFEST = os.path.join(ROOT, 'src', 'lib', 'images.generated.ts')

PHOTO_WIDTHS = [480, 800, 1200, 1600, 2000, 2400]

# key: the path the code uses; source: the best original; q: WebP quality.
# Quality: 80 for photos, 82 to 84 for PNG originals and fine detail, 76 for noisy images (grain,
# sunsets, anything under a blur). Sources starting with MASTERS read from the masters folder
# (full-size originals kept out of git). Add 'fallback': '<path>' to try a second source.
PHOTOS = [
    # {'key': '/images/hero.jpg', 'source': 'assets/images-src/hero.jpg', 'q': 80},
    # the menu's picture for Home: the champagne-blush Lashed.Ink card, t6d (owner, 2026-12-17); type in it, so q 84
    {'key': '/images/menu/home-champagne-blush.png', 'source': 'assets/images-src/menu/home-champagne-blush.png', 'q': 84},
]

# Whole folders: every .jpg in each folder below becomes '/images/<folder>/<name>.jpg'. The two
# versions' photo folders (d is D+'s) and the Instagram captures (650 to 930px, so they only get
# 480w plus their own width). Photos not on the site live in assets/images-unused/ (not deployed).
# tati: photos from Tati's emails that weren't on the site, named by service (owner, 2026-12-11)
PHOTO_FOLDERS = ['d', 'picks', 'tati', 'instagram/brows', 'instagram/lashes', 'instagram/lips', 'instagram/studio']
for folder in PHOTO_FOLDERS:
    for name in sorted(os.listdir(os.path.join(ROOT, 'assets', 'images-src', folder))):
        if name.lower().endswith('.jpg'):
            PHOTOS.append({'key': f'/images/{folder}/{name}', 'source': f'assets/images-src/{folder}/{name}', 'q': 80})

# Per-photo settings over the defaults above: 'widths' replaces PHOTO_WIDTHS (still never above the
# source) and 'flat_q' keeps q at every width instead of dropping 6 points from 2000px. The D+ home hero
# fills the screen on desktop (drawn up to 115% of the window, so about 3300px on a 1440 retina laptop):
# widths to 3840 at q 82 (owner, 2026-12-10). Its source is the full-resolution IMG_22212, flipped and
# cut to the same frame as before.
OVERRIDES = {
    '/images/d/band-mirror.jpg': {'q': 82, 'flat_q': True,
                                  'widths': [480, 800, 1200, 1600, 2000, 2400, 2880, 3360, 3840]},
    # the full-width lash band above the home services list (IMG_23252, same frame as before)
    # q drops to 74 from 2000w up (the full-size sensor grain is heavy at q80); 3360w covers a 1680px screen at 2x
    '/images/d/hero-lash.jpg': {'q': 80,
                                'widths': [480, 800, 1200, 1600, 2000, 2400, 2880, 3360]},
}
for e in PHOTOS:
    e.update(OVERRIDES.get(e['key'], {}))

# Logos and marks: one WebP at LOGO_HEIGHT tall (covers 2.5x screens for marks shown 30 to 48px
# tall), lossless or q90, whichever is smaller. Filenames in assets/images-src/.
LOGO_HEIGHT = 128
LOGOS = [
    # 'logo-partner.png',
]


def size_of(path):
    out = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', path], capture_output=True, text=True).stdout
    vals = [int(line.split()[-1]) for line in out.splitlines() if 'pixel' in line]
    return vals[0], vals[1]


def resolve(entry):
    for p in (entry['source'], entry.get('fallback')):
        if not p:
            continue
        p = p.replace('MASTERS', MASTERS) if p.startswith('MASTERS') else os.path.join(ROOT, p)
        if os.path.exists(p):
            return p
    return None


def slug(key):
    base = key.removeprefix('/images/').rsplit('.', 1)[0]
    return base.replace('/', '-')


def encode(src, out, width=None, height=None, q=80, lossless=False):
    args = ['cwebp', '-quiet', '-m', '6', '-mt', '-metadata', 'none']
    # sharp_yuv keeps smooth gradients (skies, skin) from banding.
    args += ['-lossless', '-z', '9'] if lossless else ['-q', str(q), '-sharp_yuv', '-af']
    if width or height:
        args += ['-resize', str(width or 0), str(height or 0)]
    subprocess.run(args + [src, '-o', out], check=True)


def hashed(path):
    """Rename a written file to name.<hash8>.webp, so it can be cached forever."""
    digest = hashlib.sha256(open(path, 'rb').read()).hexdigest()[:8]
    base, ext = path.rsplit('.', 1)
    out = f'{base}.{digest}.{ext}'
    os.replace(path, out)
    return os.path.basename(out)


def main():
    shutil.rmtree(OUT_DIR, ignore_errors=True)
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = {}
    for e in PHOTOS:
        src = resolve(e)
        if not src:
            sys.exit(f'missing source for {e["key"]}')
        sw, sh = size_of(src)
        # Never upscale: every width below the source, plus the source width (capped at the largest).
        if e.get('widths'):
            widths = [w for w in e['widths'] if w < sw] + ([sw] if sw <= e['widths'][-1] else [])
        else:
            widths = [w for w in PHOTO_WIDTHS if w < sw] + [min(sw, PHOTO_WIDTHS[-1] if sw <= PHOTO_WIDTHS[-1] else sw)]
        widths = sorted(set(widths))
        variants = []
        for w in widths:
            name = f'{slug(e["key"])}-{w}.webp'
            out = os.path.join(OUT_DIR, name)
            # 2000px and up only reach high-density screens, which hide compression; 6 points lower
            # there is indistinguishable and about 20% smaller.
            encode(src, out, width=w, q=e['q'] - 6 if w >= 2000 and not e.get('flat_q') else e['q'])
            kb = round(os.path.getsize(out) / 1024)
            variants.append({'w': w, 'src': f'/images/opt/{hashed(out)}', 'kb': kb})
        h = round(sh * widths[-1] / sw)
        fallback = next((v for v in variants if v['w'] >= 1200), variants[-1])
        manifest[e['key']] = {
            'src': fallback['src'],
            'srcSet': ', '.join(f'{v["src"]} {v["w"]}w' for v in variants),
            'width': widths[-1],
            'height': h,
        }
        print(f'{e["key"]}: ' + ', '.join(f'{v["w"]}w {v["kb"]}KB' for v in variants))
    for name in LOGOS:
        src = os.path.join(ROOT, 'assets', 'images-src', name)
        if not os.path.exists(src):
            sys.exit(f'missing source: {src}')
        sw, sh = size_of(src)
        h = min(LOGO_HEIGHT, sh)
        w = round(sw * h / sh)
        out_name = name.rsplit('.', 1)[0] + '.webp'
        out = os.path.join(OUT_DIR, out_name)
        encode(src, out, height=h, lossless=True)
        alt = out + '.lossy.webp'
        subprocess.run(['cwebp', '-quiet', '-m', '6', '-q', '90', '-alpha_q', '100', '-exact', '-metadata', 'none',
                        '-resize', '0', str(h), src, '-o', alt], check=True)
        if os.path.getsize(alt) < os.path.getsize(out):
            os.replace(alt, out)
        else:
            os.remove(alt)
        key = '/images/' + name
        kb = round(os.path.getsize(out) / 1024)
        manifest[key] = {'src': f'/images/opt/{hashed(out)}', 'width': w, 'height': h}
        print(f'{key}: {w}x{h} {kb}KB')
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, 'w') as f:
        f.write('// Generated by assets/tools/optimize-images.py. Do not edit by hand.\n')
        f.write('export type ImageEntry = { src: string; srcSet?: string; width: number; height: number };\n\n')
        f.write('export const IMAGES: Record<string, ImageEntry> = ')
        f.write(json.dumps(manifest, indent=2))
        f.write(';\n')


if __name__ == '__main__':
    sys.exit(main())
