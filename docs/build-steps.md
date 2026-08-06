# Greedy Adventures — Step-by-step build order

Companion to `docs/frontend-plan.md`. Every step names the exact files touched and the check that proves it worked.

---

## Step 0 — Ask the client first (blocks Phase E onward)

None of this is code, all of it stops the build later if it arrives late.

1. Shop: SKU list with titles, prices, sizes, stock status, and one flat-lay photo per product. Nothing exists today.
2. Courses: confirm the three we have (AFF, A-Licence, renewal) and their real prices and prerequisites.
3. Adventure trips: which camps run, on what dates, seat counts, and price.
4. India: which dropzone, which operator, which experiences. The doc promises `/book/skydiving-in-india-a1-c2` and we have one photo and no packages.
5. Confirm ฿ for Thailand and ₹ for India, shown side by side with no conversion.
6. Partner operator names and logos — the homepage "trusted by" strip is still the template's Amazon/AMD/Cisco.

Placeholders can carry the build. The site cannot launch on them.

---

## Phase A — Data foundation

Create `data/catalog/`. Field names stay snake_case to match `sample_schema.sql`.

**A1 `adventures.js`** — 4 rows. `id, name, slug, description, status, icon, hero_image, is_featured, sort_order, seo_title, seo_description`. Skydiving `status: "active"`; Paragliding, Scuba, Snowboarding `status: "coming_soon"`. `is_featured` / `sort_order` / `seo_*` are additions to the client's schema — flag them so the eventual database matches.

**A2 `countries.js`** — Thailand, India, Nepal, UAE. `id, name, slug, iso_code, currency, hero_image, intro`.

**A3 `destinations.js`** — Pattaya, Mysore, Pokhara, Palm Dubai, Kolomna. `id, country_id, name, slug, description, images_json`. Note the existing template file `data/desinations.js` is a different thing (misspelled, template carousels) — leave it alone, do not confuse the two.

**A4 `partners.js`** — operating dropzones. `id, name, slug, website, phone, email, address, status`.

**A5 `experiences.js`** — migrate `data/tours.js` ids 1, 2, 5, 6, 7, 8, 9. Field mapping:

| tours.js | experiences.js |
|---|---|
| `slideImg` | `images_json` |
| `tourType` | `experience_type` |
| `duration` | `duration_label` + `duration_hours` |
| `languages` | `languages_json` |
| `freeCancellation` | `free_cancellation` |
| `snapshot` | `snapshots_json` |
| `highlights` / `included` / `excluded` | `highlights_json` / `included_json` / `excluded_json` |
| `price` (string "14,000") | `price` numeric + `currency` |
| `location` | `location_display` + real `destination_id` |
| `numberOfReviews` | drop — derive from `reviews.js` |
| `delayAnimation` | drop — a view concern, belongs in the component |

Add the fields the schema has and `tours.js` never did: `itinerary_json`, `faqs_json`, `important_info_json`, `booking_options_json`. These are currently hardcoded demo content inside components (see D1a).

**A6 `courses.js`** — `tours.js` ids 3 and 4 plus licence renewal. Adds `curriculum_json`, `requirements_json`, `course_type`, `level`.

**A7 `groupTrips.js`** — 3 rows. `start_date, end_date, max_people, seats_available, itinerary_json`.

**A8 `shopProducts.js`** — 6–8 SKUs. Blocked on Step 0.1 for real content; scaffold with the fields now.

**A9 `blogPosts.js`** — re-key the existing `data/blogs.js` content, add `adventure_id`, `destination_id`, `excerpt`, `published_at`.

**A10 `reviews.js`** — polymorphic `product_type` + `product_id`, seeded from `data/testimonialData.js`.

**A11 `index.js`** — barrel export.

*Check:* `node -e "require('./data/catalog')"` runs clean, and every `images_json` path resolves on disk.

---

## Phase B — Resolver

**B1 `lib/catalog.js` — tokens.** `PREFIX = { adventure:"a", country:"c", destination:"d", experience:"e", course:"crs", group_trip:"gt", shop_product:"p", blog_post:"b" }`. Then `buildHref(type, item)` → `/experiences/sea-view-skydiving-vip-package-e1`, and `parseToken(param)` → `{ prefix, id }` by reading the trailing segment. Lookup uses the ID only — the slug is decorative, so renaming a product never 404s a shared link.

**B2 joins.** `getExperiencesByAdventure`, `getCoursesByAdventure`, `getTripsByAdventure`, `getAdventuresByCountry` (derived through `destinations`, since the schema has no direct adventure↔country link), `getEverythingForDestination`, `getReviewsFor(type, id)`, `getRatingFor(type, id)`.

**B3 money.** `formatPrice(amount, currency)` — ฿ / ₹ / $ from a symbol map. No conversion, no rates.

**B4 selectors for the homepage.** `getFeaturedAdventures()`, `getBestSellers()`, `getUpcomingTrips()`, `getLatestPosts(n)`.

**B5 `lib/whatsapp.js`.** One builder: `waLink({ product, price, source })` → `https://wa.me/919535768554?text=…` with the product name and price prefilled. Every enquiry and every shop CTA goes through this, so the number changes in one place.

*Check:* a scratch script prints a valid href for one row of every type and round-trips it back through `parseToken`.

---

## Phase C — Navigation

**C1 `data/navigation.js`** — builds the menu from `adventures` and `countries` rather than a hardcoded list. Adding Scuba or Vietnam later becomes a data edit.

**C2 `components/header/MainMenu.jsx`** — replace the template's Home/Blog/Pages/Dashboard mega-menu with: Home · Adventure Trips · Learn ▾ · Book ▾ · Shop · Blog · About Us · Contact Us. `Learn` lists active adventures with courses; `Book` lists adventure × country pairs.

**C3 `components/header/MobileMenu.jsx`** — same source, same structure.

**C4 `components/footer/footer-4/FooterContent.jsx` + `data/footerContent.js`** — columns mirror the new nav.

**C5** — stop rendering `components/header/CategoriesMegaMenu.jsx` (hotel/flight/cruise categories, 400+ lines of template routes). Leave the file, drop the usage.

*Check:* every link in the header, mobile drawer and footer resolves to a real route — no `href="#"`, no `/hotel-list-v1`.

---

## Phase D — Detail pages

Build the experience page first and completely. The other four are the same pattern.

**D1a — fix the demo components before wiring anything.** `components/tour-single/itinerary/`, `components/faq/Faq.jsx` and the review blocks render hardcoded template content today and ignore the `tour` prop. They need to accept `itinerary_json`, `faqs_json` and real reviews. This is why every tour page currently shows the same itinerary and the same FAQs.

**D1 `app/(catalog)/experiences/[slug]/page.jsx`** — start from `app/(tour)/tour-single/[id]/page.jsx`, feed it from the resolver. Remember `params` is a Promise in Next 16: `const { slug } = await props.params`. Replace the fake review count and the hardcoded 5 stars with `getRatingFor()`. Replace Share/Save buttons with the WhatsApp enquiry CTA.

**D2 `app/(catalog)/courses/[slug]/page.jsx`** — curriculum, requirements, inclusions, FAQs, enquiry.

**D3 `app/(catalog)/adventure-trips/[slug]/page.jsx`** — dates, itinerary, seats remaining, inclusions, FAQs, enquiry.

**D4 `app/(catalog)/shop/[slug]/page.jsx`** — gallery, description, price, stock status, *Order on WhatsApp* via `lib/whatsapp.js`. No cart.

**D5 `app/(catalog)/blog/[slug]/page.jsx`** — article, related posts by `adventure_id`.

*Check:* three different experiences render three different itineraries, FAQ sets and prices.

---

## Phase E — Hub pages

**E1** `/adventures` and `/adventures/[slug]` — the adventure page shows its experiences, courses, trips and posts. `status: "coming_soon"` renders a hero, a short "launching soon" block and a notify-me CTA instead of empty grids.

**E2** `/countries/[slug]` — adventures available in that country, grouped by destination.

**E3** `/destinations/[slug]` — everything at one dropzone.

**E4** `/book/[slug]` — adventure × country, e.g. `skydiving-in-thailand-a1-c1`. Parse both tokens. Reuse the working filter/sort sidebar from `components/tour-list/tour-list-v1/`.

**E5** `/learn` — courses grouped by adventure, plus beginner guides pulled from `blogPosts`.

**E6** `/shop` — product grid, filter by category.

**E7** `/adventure-trips` — all trips, upcoming dates first.

**E8** `/blog` — posts, filter by adventure.

*Check:* every hub page renders from data with zero hardcoded copy, and a coming-soon adventure never shows an empty grid.

---

## Phase F — Homepage

Rebuild `app/(homes)/home_5/page.jsx` to the doc's nine sections, reusing existing components:

1. Hero — promise, **no search bar**, CTAs *Book Skydiving* and *View Adventure Trips* → strip the search widget from `components/hero/hero-5`.
2. Featured adventures — `components/home/home-5/TourCategories.jsx` reworked to read `adventures`, coming-soon visibly marked.
3. Country-wise — `Locations.jsx` reworked to Thailand / India blocks.
4. Featured experiences — `components/tours/Tours2.jsx` reading `getBestSellers()`.
5. Featured adventure trips — `Tours3.jsx` reading `getUpcomingTrips()`.
6. Learn — new section, existing card markup.
7. Shop — new section, 4 products, same card markup.
8. Blog — `components/blog/Blog3.jsx` reading `getLatestPosts(3)`.
9. Trust and support — partners, safety and cancellation, contact CTA (`Brand2` + `CallToActions`).

Deals & Discounts, Counter, WhyChooseUs and Testimonials fold into sections 4 and 9 rather than being deleted.

*Check:* homepage has no string that isn't traceable to `data/catalog/`.

---

## Phase G — Plumbing

**G1** `next.config.js` — 301 redirects `/tour-single/:id` → `/experiences/…`, `/blog-details/:id` → `/blog/…`, `/tour-list-v1` → `/book/skydiving-in-thailand-a1-c1`.

**G2** `generateMetadata` on every dynamic page from `seo_title` / `seo_description`, with the item's first image as OG image.

**G3** `generateStaticParams` on all eight dynamic routes so the site stays fully prerendered.

**G4** `app/(catalog)/**/not-found.jsx` — a bad token must 404, not silently fall back to the first row. That fallback is what hid the `params` bug the last time.

---

## Phase H — QA and hand-off

**H1** `npm run build` — exit 0, and confirm every new route shows `●` or `○`, not `ƒ`.
**H2** Route sweep — `next start` plus a curl loop over every new URL, all 200.
**H3** Leftover-copy grep over rendered HTML: `GoTrip|Lorem ipsum|Interdum|properties|hotel|childeren|Annette Black`.
**H4** Mobile pass at 390 px — nav drawer, card grids, price rows, sticky CTAs.
**H5** Commit per phase, then one PR from `anubhav_edit` describing what shipped and listing what is still blocked on client content.

---

## Sequencing note

Phases A and B are load-bearing and worth doing carefully — every later phase is assembly on top of them. D1a (the hardcoded itinerary and FAQ components) is the one hidden landmine: it looks like a detail-page task but it is the reason the current site repeats the same content on every tour, and it must be fixed before any detail page is trusted.
