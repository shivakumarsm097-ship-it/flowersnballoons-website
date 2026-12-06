#!/usr/bin/env python3
"""Pre-merge health check for the static site. Exit 1 on any error.

Checks every *.html page in the repo root:
- internal links and asset references (href/src/srcset/url()) point to files
  that exist (clean URLs like /about resolve to about.html);
- every <img> has an alt attribute;
- no duplicate id attributes within a page;
- no two indexable pages share a <title> or meta description;
- sitemap.xml lists only existing pages, and every indexable page is listed;
- the TODO_OWNER placeholder does not appear in any published file.

Usage:  python3 scripts/site_check.py
"""
import re
import sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlparse, unquote

ROOT = Path(__file__).resolve().parent.parent
SITE = "flowersnballoons.com"
PUBLISHED = ("*.html", "css/*.css", "js/*.js", "sitemap.xml", "robots.txt", "*.md", "docs/*.md")
NOINDEX = re.compile(r'<meta\s+name="robots"\s+content="[^"]*noindex', re.I)

errors, warnings = [], []


def resolve(ref, page):
    """Return the local Path a reference points to, or None if external/skip."""
    ref = ref.strip()
    if not ref or ref.startswith(("#", "mailto:", "tel:", "data:", "javascript:", "sms:")):
        return None
    u = urlparse(ref)
    if u.scheme in ("http", "https"):
        if u.netloc.replace("www.", "") != SITE:
            return None
    elif u.scheme:
        return None
    path = unquote(u.path)
    if not path:
        return None
    base = ROOT if path.startswith("/") else (ROOT / page).parent
    p = (base / path.lstrip("/")).resolve()
    if p.is_dir() or path.endswith("/"):
        p = p / "index.html"
    if not p.exists() and not p.suffix:
        p = p.with_suffix(".html")
    return p


def main():
    pages = sorted(p.name for p in ROOT.glob("*.html"))
    titles, descs = defaultdict(list), defaultdict(list)
    indexable = set()
    for name in pages:
        t = (ROOT / name).read_text(encoding="utf-8")
        refs = re.findall(r'(?:href|src)="([^"]+)"', t)
        for s in re.findall(r'srcset="([^"]+)"', t):
            refs += [c.strip().split()[0] for c in s.split(",") if c.strip()]
        refs += re.findall(r"url\(['\"]?([^'\")]+)", t)
        for r in set(refs):
            p = resolve(r, name)
            if p is not None and not p.exists():
                errors.append(f"{name}: broken link/asset {r}")
        for img in re.findall(r"<img\b[^>]*>", t, re.I):
            if not re.search(r"\salt=", img):
                errors.append(f"{name}: <img> without alt: {img[:80]}")
        ids = re.findall(r'\sid="([^"]+)"', t)
        for i in {i for i in ids if ids.count(i) > 1}:
            errors.append(f"{name}: duplicate id #{i}")
        if NOINDEX.search(t):
            continue
        indexable.add(name)
        m = re.search(r"<title>(.*?)</title>", t, re.S)
        if not m:
            errors.append(f"{name}: no <title>")
        else:
            titles[m.group(1).strip()].append(name)
        m = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', t)
        if m:
            descs[m.group(1).strip()].append(name)
        else:
            warnings.append(f"{name}: no meta description")
    for label, d in (("title", titles), ("meta description", descs)):
        for v, ps in d.items():
            if len(ps) > 1:
                errors.append(f"duplicate {label} on {', '.join(ps)}")

    sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    listed = set()
    for loc in re.findall(r"<loc>(.*?)</loc>", sm):
        p = resolve(loc, "index.html")
        if p is None or not p.exists():
            errors.append(f"sitemap.xml: {loc} has no page")
        else:
            listed.add(p.name)
    skip = {"404.html", "thank-you.html"}
    for name in sorted(indexable - listed - skip):
        warnings.append(f"sitemap.xml: indexable page {name} not listed")

    for pat in PUBLISHED:
        for f in ROOT.glob(pat):
            if "TODO_OWNER" in f.read_text(encoding="utf-8", errors="ignore"):
                errors.append(f"{f.relative_to(ROOT)}: contains TODO_OWNER")

    for w in warnings:
        print("WARN ", w)
    for e in errors:
        print("ERROR", e)
    print(f"{len(pages)} pages, {len(listed)} sitemap URLs: "
          f"{len(errors)} errors, {len(warnings)} warnings")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
