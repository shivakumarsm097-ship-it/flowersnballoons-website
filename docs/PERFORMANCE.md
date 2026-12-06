# Performance

## How it was measured

- Lighthouse 12.2.1, mobile preset (simulated slow 4G, 4x CPU slowdown), Chromium headless.
- Pages served locally with gzip, like GitHub Pages. Google Analytics does not load on `localhost`, so third-party tags are not in these numbers.
- Each figure is the median of 3 runs.
- "Before" = branch state after items 1–7 (commit `f485e5e`). "After" = item 8.

## Results

| Page | | Performance | FCP | LCP | TBT | CLS | Page weight |
|---|---|---|---|---|---|---|---|
| Home (`/`) | before | 90 | 0.9 s | 2.9 s | 272 ms | 0 | 582 KB |
| | after | **99** | 0.9 s | **2.3 s** | 0 ms | 0 | **382 KB** |
| Birthday (`/lp-birthday`) | before | 99 | 0.9 s | 2.3 s | 37 ms | 0 | 402 KB |
| | after | 99 | 0.9 s | **2.1 s** | 0 ms | 0 | **202 KB** |
| Hebbal (`/balloon-decoration-hebbal`) | before | 99 | 0.9 s | 2.3 s | 48 ms | 0 | 367 KB |
| | after | 99 | 0.9 s | **2.0 s** | 98 ms | 0 | **167 KB** |

Accessibility, Best Practices and SEO were 100 on all three pages before and after.

TBT moves between 0 and ~270 ms from run to run on this machine; treat it as noise at these levels.

## What item 8 changed

1. **Self-hosted fonts.** Inter and Space Grotesk are served from `/fonts` (variable fonts, latin subset: 47 KB + 21 KB). No more requests to fonts.googleapis.com / fonts.gstatic.com, so one fewer connection and no third-party font CSS. Both files are preloaded; without the preload, Lighthouse showed first paint 0.45 s later. The OFL licence files ship next to the fonts.
2. **Rupee sign.** Google also sent an 83 KB "latin-ext" Inter file on every page with a budget dropdown, only for the ₹ sign. That file is dropped; ₹ inside the dropdowns uses the system font.
3. **Hero image.** AVIF versions: 93 KB (desktop, 1200 px) and 47 KB (phones, 800 px) instead of the 162 KB WebP for everyone. Picked with CSS `image-set()`; browsers without AVIF still get WebP. The right one is preloaded with `fetchpriority="high"` on the home, occasion and area pages (area pages had no preload before).

Earlier items also helped: AVIF photos and recompressed JPGs (item 5).

## Limits of GitHub Pages

- Cache lifetime is fixed at 10 minutes (`Cache-Control: max-age=600`). It cannot be raised. The `?v=` hash on CSS/JS files makes updates show at once.
- Compression is gzip; Brotli is not offered.
- A CDN in front (for example Cloudflare's free plan) would allow long cache lifetimes and Brotli. That changes DNS, so it is an owner decision.

## Keeping it fast

- New photos: run `scripts/place_photo.py`, then `python3 scripts/avif_variants.py`.
- After editing `css/glass.css` or `js/main.js` (and `main.min.js`), update the `?v=` value on every page to the first 8 characters of the file's md5.
- Re-measure with Lighthouse (mobile) on `/`, one occasion page and one area page. Expect Performance ≥ 95 and LCP ≤ 2.5 s.
