# Atlanta Listings Site

Standalone static website for two real estate listings represented by John L. Johnson (HomeSmart / Provenance Real Estate Investments). Built separately from the main `SynexWeb/sitecrm` platform repo as a quick prototype; may later be ported into that template system.

## Listings
- `listings/cape-cod.html` — 5700 Cape Cod Ln, Lithonia, GA 30038 ($309,000)
- `listings/post-road.html` — 829 Post Road Way, Stone Mountain, GA 30088 ($360,000)

## Structure
- `index.html` — home page listing both properties
- `listings/` — individual listing detail pages
- `assets/css/style.css` — shared styles
- `assets/img/cape-cod/` and `assets/img/post-road/` — listing photos (see below)

## One remaining step: upload the photos
The HTML already references real photo filenames (`exterior1.jpg`, `interior1.jpg`, `baths-1.jpg`, etc.), but the image files themselves aren't in the repo yet — they were resized/compressed for web and written to two folders on John's Mac:

- `~/Documents/5700 Cape Cod/web-ready/` (26 photos)
- `~/Documents/829 Post Rd/web-ready/` (28 photos)

To finish:
1. On GitHub.com, go to this repo → **Add file → Create new file**, type `assets/img/cape-cod/.gitkeep`, and commit (this creates the folder). Do the same for `assets/img/post-road/.gitkeep`.
2. Open each folder's page → **Add file → Upload files** → drag in all the JPGs from the matching `web-ready/` folder on the Mac.
3. Commit directly to `main`.

Once uploaded, every photo reference on the site will resolve automatically — no further HTML changes needed.

## Done
- ✅ Phone number set: (404) 434-1216 (call and text links on both listing pages)
- ✅ Listing facts and descriptions populated from Zillow

## Still worth checking
- Confirm the email address `john@provenancereinvest.com` used in the mailto links is correct (placeholder — not yet confirmed with John).
- Optional: enable GitHub Pages (Settings → Pages → Deploy from branch `main`, root) to get a live, shareable URL.

## Notes
Listing facts (price, beds/baths, sqft, description) were pulled from the public Zillow listings on 2026-12-16. There are some minor discrepancies between Zillow's header facts and its description text (e.g. sqft and bath count on the Cape Cod listing) — worth double-checking against the actual MLS listing.
