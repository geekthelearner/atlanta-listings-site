# Atlanta Listings Site

Standalone static website for two real estate listings represented by John L. Johnson (HomeSmart / Provenance Real Estate Investments). Built separately from the main `SynexWeb/sitecrm` platform repo as a quick prototype; may later be ported into that template system.

## Listings
- `listings/cape-cod.html` — 5700 Cape Cod Ln, Lithonia, GA 30038 ($309,000)
- `listings/post-road.html` — 829 Post Road Way, Stone Mountain, GA 30088 ($360,000)

## Structure
- `index.html` — home page listing both properties
- `listings/` — individual listing detail pages
- `assets/css/style.css` — shared styles
- `assets/img/cape-cod/` and `assets/img/post-road/` — listing photos (uploaded, both complete)

## Done
- ✅ Phone number set: (404) 434-1216 (call and text links on both listing pages)
- ✅ Listing facts and descriptions populated from Zillow
- ✅ Contact email set: johnljohnsonrealty@gmail.com (mailto links on both listing pages)
- ✅ Photos uploaded: 26 Cape Cod photos + 28 Post Road photos, all live on the site

## Optional next step
- Enable GitHub Pages (Settings → Pages → Deploy from branch `main`, root) to get a live, shareable URL.

## Notes
Listing facts (price, beds/baths, sqft, description) were pulled from the public Zillow listings on 2026-12-16. There are some minor discrepancies between Zillow's header facts and its description text (e.g. sqft and bath count on the Cape Cod listing) — worth double-checking against the actual MLS listing.
