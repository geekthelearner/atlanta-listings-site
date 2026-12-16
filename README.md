# Atlanta Listings Site

Standalone static website for two real estate listings represented by John L. Johnson (HomeSmart / Provenance Real Estate Investments). Built separately from the main `SynexWeb/sitecrm` platform repo as a quick prototype; may later be ported into that template system.

## Listings
- `listings/cape-cod.html` — 5700 Cape Cod Ln, Lithonia, GA 30038 ($309,000)
- `listings/post-road.html` — 829 Post Road Way, Stone Mountain, GA 30088 ($360,000)

## Structure
- `index.html` — home page listing both properties
- `listings/` — individual listing detail pages
- `assets/css/style.css` — shared styles

## TODO before going live
1. **Replace placeholder photos.** The gallery and card thumbnails currently show text placeholders ("Photo coming soon" / "Photo 1 — Exterior" etc.) instead of real images. Drop photos into an `assets/img/` folder (e.g. `assets/img/cape-cod/1.jpg`) and swap the placeholder `<div class="tile">` / `<div class="thumb">` blocks for `<img>` tags.
2. **Replace the placeholder phone number** `(000) 000-0000` / `tel:+10000000000` / `sms:+10000000000` in both listing pages' contact cards with the real contact number.
3. **Confirm the email address** `john@provenancereinvest.com` used in the mailto links is correct.
4. Optional: enable GitHub Pages (Settings → Pages → Deploy from branch `main`, root) to get a live URL.

## Notes
Listing facts (price, beds/baths, sqft, description) were pulled from the public Zillow listings on 2026-12-16. There are some minor discrepancies between Zillow's header facts and its description text (e.g. sqft and bath count on the Cape Cod listing) — worth double-checking against the actual MLS listing.
