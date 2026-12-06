#!/usr/bin/env python3
"""Fail if any existing page's SEO tags changed compared with a git ref.

Checked per HTML page that exists in the base ref: <title>, meta description,
keywords and robots, canonical, Open Graph and Twitter tags, every JSON-LD
block, and the <h1>. Body copy is free to change; these are not.

Owner-approved exceptions (Dec 2026 "safe fixes"):
- removing <meta name="keywords"> is allowed (search engines ignore it);
- twitter:description may change only to become an exact copy of the
  page's own meta description;
- a meta tag left unterminated as content="...</meta> may be repaired to
  content="..."> with the same text (lp-babyshower.html had this bug, which
  hid its <title> inside the attribute).

Usage:  python3 scripts/check_seo_tags_unchanged.py [--base origin/main]
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PATTERNS = {
    "title": r"<title>.*?</title>",
    "meta": r'<meta\s+(?:name|property)="(?:description|keywords|robots|og:[^"]+|twitter:[^"]+)"[^>]*>',
    "canonical": r'<link\s+rel="canonical"[^>]*>',
    "jsonld": r'<script type="application/ld\+json">(.*?)</script>',
    "h1": r"<h1[^>]*>.*?</h1>",
}


UNTERMINATED = re.compile(r'(content="[^"<>]*)</meta>')


def tags(t):
    t = UNTERMINATED.sub(r'\1">', t)
    out = {}
    for k, p in PATTERNS.items():
        found = re.findall(p, t, re.S | re.I)
        if k == "jsonld":
            found = [json.dumps(json.loads(b), sort_keys=True) for b in found]
        out[k] = [re.sub(r"\s+", " ", x).strip() for x in found]
    return out


KEYWORDS = re.compile(r'<meta\s+name="keywords"', re.I)
TW_DESC = re.compile(r'<meta\s+name="twitter:description"\s+content="([^"]*)"', re.I)
DESC = re.compile(r'<meta\s+name="description"\s+content="([^"]*)"', re.I)


def allow_approved(before, after):
    """Apply the owner-approved exceptions listed in the module docstring."""
    if not any(KEYWORDS.match(m) for m in after["meta"]):
        before["meta"] = [m for m in before["meta"] if not KEYWORDS.match(m)]
    desc = next((DESC.match(m).group(1) for m in after["meta"] if DESC.match(m)), None)
    tw = [i for i, m in enumerate(after["meta"]) if TW_DESC.match(m)]
    if desc is not None and len(tw) == 1 and TW_DESC.match(after["meta"][tw[0]]).group(1) == desc:
        before["meta"] = [after["meta"][tw[0]] if TW_DESC.match(m) else m for m in before["meta"]]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="origin/main")
    a = ap.parse_args()
    files = subprocess.run(["git", "ls-tree", "--name-only", a.base], cwd=ROOT,
                           capture_output=True, text=True, check=True).stdout.split()
    bad = []
    for f in files:
        if not f.endswith(".html") or not (ROOT / f).exists():
            continue
        old = subprocess.run(["git", "show", f"{a.base}:{f}"], cwd=ROOT, capture_output=True, text=True).stdout
        before, after = tags(old), tags((ROOT / f).read_text(encoding="utf-8"))
        allow_approved(before, after)
        for k in PATTERNS:
            if before[k] != after[k]:
                bad.append(f"{f}: {k} changed")
    if bad:
        print("SEO tags changed (not allowed):\n  " + "\n  ".join(bad))
        sys.exit(1)
    print("OK: titles, meta, canonicals, Open Graph/Twitter, JSON-LD and H1s unchanged.")


if __name__ == "__main__":
    main()
