#!/usr/bin/env python3
"""Add AVIF versions of the WebP images used in <picture> elements.

For every <picture> with a WebP <source>, this makes an .avif file next to
each WebP in its srcset and adds an AVIF <source> in front of the WebP one.
A picture is skipped when its AVIF files would not be at least 10% smaller
than the WebP ones. Safe to run again: existing AVIF sources are left alone.

Usage: python3 scripts/avif_variants.py [page.html ...]   (default: all pages)
"""
import pathlib
import re
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUALITY = 55          # Pillow AVIF quality; visually close to WebP q74 at about 60-70% of the size
MIN_SAVING = 0.10

SOURCE = re.compile(r'<source srcset="([^"]+)"((?: sizes="[^"]*")?) type="image/webp">')


def avif_for(webp_rel):
    path = webp_rel.split('?')[0]
    src = ROOT / path
    dst = src.with_suffix('.avif')
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        with Image.open(src) as im:
            im.save(dst, 'AVIF', quality=QUALITY, speed=4)
    return src.stat().st_size, dst.stat().st_size


def convert(match):
    srcset, sizes = match.group(1), match.group(2)
    parts = [p.strip() for p in srcset.split(',')]
    webp_total = avif_total = 0
    out = []
    for part in parts:
        url, _, desc = part.partition(' ')
        w, a = avif_for(url)
        webp_total += w
        avif_total += a
        path, q, query = url.partition('?')
        out.append((path[:-5] + '.avif' + q + query + (' ' + desc if desc else '')).strip())
    if avif_total > webp_total * (1 - MIN_SAVING):
        return match.group(0)
    return '<source srcset="%s"%s type="image/avif">%s' % (', '.join(out), sizes, match.group(0))


def main(pages):
    for page in pages:
        text = page.read_text(encoding='utf-8')
        new = re.sub(r'(?<!type="image/avif">)' + SOURCE.pattern, convert, text)
        if new != text:
            page.write_text(new, encoding='utf-8')
            print('updated', page.name, new.count('type="image/avif"'), 'AVIF sources')


if __name__ == '__main__':
    args = [pathlib.Path(a) for a in sys.argv[1:]] or sorted(ROOT.glob('*.html'))
    main(args)
