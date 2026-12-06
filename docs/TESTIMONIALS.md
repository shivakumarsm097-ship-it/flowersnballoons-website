# Testimonials

Reviews show on the home page (`index.html`, section `#reviews`) and on each occasion page. Area pages reuse reviews from the occasion pages through `scripts/build-area-pages.py`.

## Rules

- Only real reviews from real clients. Copy the text exactly as written; fix nothing but obvious typos.
- Prefer reviews that are on Google, and link to them.
- Show first name and last initial (e.g. "Priya M."), plus the area. Ask the client if in doubt.
- Never add star ratings, review counts or rating schema that is not backed by the Google profile.

## Card template

Paste inside `<div class="testimonials-grid">`. The event tag and the Google link are optional: leave a line out when you don't have it.

```html
<article class="testi-card reveal">
  <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
  <span class="testi-event">Birthday</span>
  <p class="testi-text">"Exact review text here."</p>
  <div class="testi-author">
    <div class="author-av" aria-hidden="true">P</div>
    <div>
      <span class="author-name">Priya M.</span>
      <span class="author-loc">📍 Koramangala, Bangalore</span>
    </div>
  </div>
  <a class="testi-source" href="https://maps.app.goo.gl/..." target="_blank" rel="noopener">Read on Google</a>
</article>
```

- `author-av` letter: the first letter of the name. Add `av2` or `av3` to the class for the other two colours.
- `stars`: change the number and the stars if a review is not 5 stars.
- To get a single review's link: open the review on Google Maps, choose Share, copy the link.

## How the layout handles more reviews

- Phones: the cards scroll sideways, one card at a time, with the next card peeking in.
- Tablets and desktop: the first 6 cards show; a "Show all N reviews" button reveals the rest.

No code change is needed when you add cards.

## Area pages

Area pages pick their 3 reviews by name from the occasion pages (the `reviews` list per area in `scripts/build-area-pages.py`). The review text is copied exactly. After changing a review on an occasion page, run:

```bash
python3 scripts/build-area-pages.py
```
