# Google Business Profile: setup and upkeep

The Google Business Profile (GBP) brings most "near me" leads, so it matters as much as the website. Keep it consistent with the site so Google trusts both.

## 1. Details must match the website exactly

Google compares the profile with the site's structured data (JSON-LD in `index.html`). Use the same values everywhere: profile, website, Instagram, directories (Justdial, Sulekha and similar).

| Field | Value used on the website |
|---|---|
| Name | Flowers N Balloons |
| Phone | +91 88671 21207 |
| Email | support@flowersnballoons.com |
| Address | Sarjapura Main Road, Bangalore, Karnataka 562125 |
| Hours | Monday to Sunday, 09:00 to 21:00 |
| Website | https://flowersnballoons.com/ |

If any of these change, change them on the profile, on the website (JSON-LD and footer) and on directories on the same day.

- Do not add keywords or city names to the business name. Google suspends profiles for that.
- If clients do not visit the address, set the profile as a **service-area business**: hide the address and list the service areas below.

## 2. Categories

- Primary: **Event planner** (the site's JSON-LD type is EventPlanner) or **Balloon store** / **Party planner**. Pick the one that best fits most of your bookings.
- Secondary, only those you really offer: Wedding planner, Party planner, Balloon artist, Event management company, Florist, Photographer.

## 3. Service areas

List the areas the website has pages for: Sarjapur Road, Whitefield, HSR Layout, Koramangala, Electronic City, Marathahalli, Indiranagar, Jayanagar, Yelahanka, Hebbal, RR Nagar, Mysore Road, Sadashivanagar, Malleshwaram, JP Nagar, Bannerghatta Road, Kalyan Nagar, Frazer Town. Google allows up to 20.

## 4. Services

Add each service with a one-line description written in your own words. Use the website's service list:

- Occasions: Birthday, Wedding, Engagement, Baby Shower, Baby Welcome Home, Naming Ceremony, Haldi, Housewarming, Corporate Events, Community Events.
- Add-ons: Photography, Videography, Canvera Albums, Catering, Music System, Balloon Crafting, Tattoo Artist, Caricature, Bouncing Castle, Popcorn Machine, Cotton Candy, Chocolate Fountain, Photo Booth, Return Gifts, Pottery Class, Balloon Shooting, Cartoon Mascot, Ball Pool, Sweet Corn.

Add a price only if it is a real price you will honour. "Price on request" is fine.

## 5. Website links with tracking

Use these links on the profile so GA4 shows profile traffic separately (Reports > Acquisition, source `google`, medium `organic`, campaign `gbp`):

- Website: `https://flowersnballoons.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- Appointment / booking link: `https://flowersnballoons.com/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp_booking`

The SEO canonical tags on each page keep these links from creating duplicate pages in Google.

## 6. Photos

- Upload only your own event photos, never stock or AI images.
- Aim for 5 to 10 new photos each month, spread across occasions. Recent photos help ranking and clicks.
- Use the full-size originals for the profile. The website uses compressed copies.
- Add a logo and a cover photo. The cover should be a wide shot of a finished setup.

## 7. Reviews

- Get your review link: profile > **Ask for reviews** > copy the link. Send it on WhatsApp after every event, while the client is happy.
- Reply to every review within a few days, good or bad. Thank the client by event type ("Thank you for trusting us with your daughter's birthday").
- Never pay for reviews, offer discounts for them, or post reviews yourself. Google removes them and can suspend the profile.
- Put the review link on the website too: see `docs/TESTIMONIALS.md` (the `.testi-source` link slot).

## 8. Posts and Q&A

- Post once a week: a recent setup photo with two lines about the event and a "Call" or "Book" button. Festival-season posts (Diwali, Christmas, New Year) a few weeks ahead work well.
- Add 5 to 10 common questions with answers under Q&A yourself: areas served, how early to book, setup time, whether you bring everything, payment methods.

## 9. Monthly 15-minute check

1. Profile > Performance: calls, website clicks, direction requests. Compare with last month.
2. Reply to new reviews and questions.
3. Upload new photos and one or more posts.
4. Check that nobody has suggested an edit to your name, hours or phone. Anyone can, and Google sometimes applies them.
