# Owner to-do

Things only the owner can do. Work top to bottom. Tick items off by changing `[ ]` to `[x]`.

**Security rule:** never paste an API key, password or service-account key into a chat, an issue, a commit or any file in this repository, except the one CallMeBot key described in section 3, which must sit in a public file to work.

## 1. Merge the branch (do first)

- [ ] Review the live preview of branch `claude/adoring-volta-nasc4b` on phone and desktop. It holds everything since the "Go live" release, including 10 new area pages, the real photos and the December redesign work. `CHANGELOG.md` lists what changed.
- [ ] Before merging, run both checks. Both must print OK / 0 errors:
  ```bash
  python3 scripts/check_seo_tags_unchanged.py --base origin/main
  ```
  ```bash
  python3 scripts/site_check.py
  ```
- [ ] Merge the branch into `main` on GitHub. GitHub Pages publishes within a few minutes.
- [ ] Open https://flowersnballoons.com/ on your phone and check the bottom bar, a quote form and a gallery photo.

## 2. Straight after the merge

- [ ] **Send a test enquiry** from the contact page. Check that the email arrives and that the thank-you page opens.
- [ ] **Search Console** > Sitemaps: resubmit `https://flowersnballoons.com/sitemap.xml`.
- [ ] **Search Console** > URL inspection: request indexing for `https://flowersnballoons.com/lp-babyshower`. Its title was hidden by a broken tag until now.
- [ ] **GA4**: create the custom dimensions and mark the key events listed in `docs/MEASUREMENT.md` ("One-time setup in GA4"). Then confirm events in DebugView.

## 3. Lead alerts on WhatsApp (optional)

- [ ] Get a CallMeBot API key (instructions at the top of `js/lead-alert.js`). Then add it yourself on GitHub: open `js/lead-alert.js`, click the pencil icon, paste the key into `CALLMEBOT_APIKEY` and commit. Do not send the key to anyone, Claude included.
  - This site has no server, so the browser must be able to read the key. A GitHub secret cannot hold it.
  - The key is visible to anyone who reads the site's code. The worst anyone can do with it is send messages to your own WhatsApp. If that happens, get a new key.
  - Until a key is set, nothing is sent and forms work as normal.

## 4. Monthly SEO review automation

- [ ] Add the Search Console service-account key as a secret named `GSC_SERVICE_ACCOUNT_JSON` in the environment that runs the monthly SEO task. Never put it in the repository. See `scripts/gsc_striking_distance.py` for the variables it reads.
- [ ] GitHub > Settings > Actions > General > Workflow permissions: turn on **"Allow GitHub Actions to create and approve pull requests"**. The workflow `.github/workflows/seo-auto-pr.yml` needs it to open the monthly pull request. Nothing merges automatically.

## 5. Reviews

- [ ] Get your Google review link and share it with every client after their event. See `docs/GOOGLE_BUSINESS_PROFILE.md` section 7.
- [ ] Add real reviews to the website, word for word, with the Google link for each. See `docs/TESTIMONIALS.md`. No made-up reviews, star counts or rating numbers.

## 6. Photos

16 gallery tiles still show an emoji instead of a photo. Send real event photos for these. Add them with `scripts/place_photo.py`, which compresses them.

| Page | Tiles still needing a photo |
|---|---|
| `lp-babyshower.html` | 1 |
| `lp-babywelcome.html` | 2 |
| `lp-community.html` | 2 |
| `lp-corporate.html` | 2 |
| `lp-engagement.html` | 2 |
| `lp-haldi.html` | 1 |
| `lp-housewarming.html` | 2 |
| `lp-namingceremony.html` | 2 |
| `lp-wedding.html` | 2 |

Only your own photos. No stock or AI images.

## 7. Google Business Profile

- [ ] Go through `docs/GOOGLE_BUSINESS_PROFILE.md` once: details, categories, service areas, services, tracking links.
- [ ] Then do the 15-minute monthly check in section 9 of that file.

## 8. Decisions for later

- **Prices**: occasion and area pages show price ranges (for example ₹4,500 – ₹8,000). Check them once a year and update them if your prices change. Only publish prices you will honour.
- **Original photos in the repository**: the folder `.img-src/` holds 38 full-size originals, including duplicates in `.img-src/dupes/`. GitHub Pages does not publish dot-folders, so they are not on the website. If the repository is public, anyone can still download them from GitHub. Move them elsewhere if that matters.
- **CDN** (for example Cloudflare's free plan): faster repeat visits, but it changes DNS. See `docs/PERFORMANCE.md`.
