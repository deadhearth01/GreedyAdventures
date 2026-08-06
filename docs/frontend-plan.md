# Greedy Adventures — Frontend Build Plan

**Scope agreed:** frontend only, fixed fee ₹12,000. No backend, no database, no CMS, no payment gateway.
**Source of truth for requirements:** `anubhav_suggestions/homepage_plan.md` and `anubhav_suggestions/sample_schema.sql`.
**Branch:** `anubhav_edit`.

---

## 1. What changes and why

The client document describes a catalog platform: many adventures, many countries, four sellable product types (experiences, courses, adventure trips, merchandise), and a URL scheme built around a slug plus a stable ID token.

The site today is the GoTrip template with one product type — nine skydiving packages in `data/tours.js`, served at `/tour-single/[id]`. That structure cannot express "AFF course in Thailand" versus "skydiving camp in Nepal" versus "a t-shirt", and it has no concept of an adventure or a country.

So the work is a **data layer plus a routing layer**. The visual design, the components and the template stay exactly as they are — every new page is assembled from components already in `components/`.

**The one architectural decision that matters:** the static data files are shaped to match `sample_schema.sql` exactly — same table names, same column names, same relationships. Every page reads through one resolver module (`lib/catalog.js`). When a database is funded later, that resolver is the only file that changes; no page is rewritten. This costs nothing extra now and saves the entire frontend from being rebuilt later.

---

## 2. Data layer

New folder `data/catalog/`, one file per table in the client's schema.

| File | Mirrors table | Rows planned |
|---|---|---|
| `adventures.js` | `adventures` | 4 — Skydiving (active), Paragliding, Scuba Diving, Snowboarding (coming soon) |
| `countries.js` | `countries` | 4 — Thailand, India, Nepal, UAE |
| `destinations.js` | `destinations` | 5 — Pattaya, Mysore, Pokhara, Palm Dubai, Kolomna |
| `partners.js` | `partners` | 4 — operating dropzones |
| `experiences.js` | `experiences` | 6 — migrated from `tours.js` (tandem, group, consulting) |
| `courses.js` | `courses` | 3 — AFF, A-Licence, licence renewal |
| `groupTrips.js` | `group_trips` | 3 — Thailand camp, Nepal camp, Russia boogie |
| `shopProducts.js` | `shop_products` | 6–8 — merch and gear |
| `blogPosts.js` | `blog_posts` | reuses existing `blogs.js` content, re-keyed |
| `reviews.js` | `reviews` | polymorphic, seeded from existing testimonial data |
| `index.js` | — | barrel export |

Field names stay snake_case to match the SQL (`short_description`, `images_json`, `free_cancellation`). Ugly in JSX, but it means a future `SELECT *` drops straight in.

`data/tours.js` and the other template data files stay untouched so the existing template pages keep working.

### Resolver — `lib/catalog.js`

One module, no dependencies. Responsibilities:

- **Token encode/decode.** `buildHref("experience", item)` → `/experiences/sea-view-skydiving-vip-package-e1`. `parseToken("sea-view-skydiving-vip-package-e1")` → `{ prefix: "e", id: 1 }`. Lookup uses the ID only; the slug is decorative, so renaming a product never 404s an old link.
- **Prefixes** exactly as the doc specifies: `a` adventure, `c` country, `d` destination, `e` experience, `crs` course, `gt` adventure trip, `p` shop product, `b` blog post.
- **Joins.** `getExperiencesByAdventure(id)`, `getAdventuresByCountry(id)` (derived through destinations, since the schema has no direct link), `getEverythingForDestination(id)`, `getReviewsFor(type, id)`.
- **Formatting.** `formatPrice(amount, currency)` — the schema carries currency per row, so Thailand products show ฿ and India products show ₹. No conversion, no rates.

---

## 3. Routes

### New

| Route | Page type | Content |
|---|---|---|
| `/adventures` | index | All adventures |
| `/adventures/[slug]` | adventure | Experiences, courses, trips and posts for one adventure |
| `/countries/[slug]` | country | All adventures available in one country |
| `/destinations/[slug]` | destination | Everything at one dropzone |
| `/book/[slug]` | filtered listing | One adventure × one country, e.g. `skydiving-in-thailand-a1-c1` |
| `/experiences/[slug]` | detail | Gallery, overview, highlights, in/excluded, itinerary, FAQs, reviews, enquiry CTA |
| `/courses/[slug]` | detail | Curriculum, requirements, inclusions, FAQs, enquiry CTA |
| `/adventure-trips` | index | All trips |
| `/adventure-trips/[slug]` | detail | Dates, itinerary, seats, inclusions, FAQs, enquiry CTA |
| `/learn` | hub | Courses grouped by adventure, beginner guides |
| `/shop` | index | Product grid |
| `/shop/[slug]` | detail | Images, description, price, stock status, order CTA |
| `/blog` | index | Posts, filterable by adventure |
| `/blog/[slug]` | detail | Article |

All dynamic pages get `generateStaticParams` so the whole site stays statically prerendered — fast, and cheap to host.

### Existing

Every current template route stays live. `/tour-single/[id]` and `/blog-details/[id]` get 301 redirects to their new canonical URLs via `next.config.js`, so nothing already shared or indexed breaks.

---

## 4. Navigation

Replacing the template's mega-menu with the client's structure:

```
Home · Adventure Trips · Learn ▾ · Book ▾ · Shop · Blog · About Us · Contact Us
        Learn: Skydiving, Paragliding
        Book:  Skydiving in Thailand, Skydiving in India
```

Both dropdowns are generated from `adventures` and `countries`, so adding Scuba or Vietnam later is a data edit, not a code edit. Desktop menu, mobile off-canvas and footer columns all read the same source.

---

## 5. Homepage

Nine sections, in the document's order. Component reuse in brackets.

1. **Hero** — promise, no search bar. CTAs: *Book Skydiving*, *View Adventure Trips*. [`hero-5`, search stripped]
2. **Featured adventures** — 4 cards, coming-soon ones visibly marked. [`TourCategories`, reworked]
3. **Country-wise** — Thailand and India blocks, each listing its experiences, courses and trips. [`Locations`]
4. **Featured experiences** — best sellers and recommended. [`Tours2`]
5. **Featured adventure trips** — camps with dates. [`Tours3`]
6. **Learn** — course cards plus beginner guides. [new, built from existing card markup]
7. **Shop** — 4 product cards. [new, same card markup]
8. **Blog** — 3 latest guides. [`Blog3`]
9. **Trust and support** — partner operators, safety and cancellation, contact CTA. [`Brand2` + `CallToActions`]

The current homepage sections that don't map (Deals & Discounts, Counter, Why Choose Us, Testimonials) fold into sections 4 and 9 rather than being deleted.

---

## 6. Decisions taken

| Question | Decision | Reason |
|---|---|---|
| Shop with no backend | Product page with price and stock, **Order on WhatsApp** prefilling product name and price | No gateway, no cart state, no orders table — nothing to break |
| Enquiry and contact forms | WhatsApp deep link plus `mailto:` | The `enquiries` table needs a server. Can be upgraded to a form service later without touching layout |
| Paragliding, Scuba, Snowboarding | Real pages in a **coming soon** state with a notify-me CTA | Site reads as a multi-adventure brand from day one; no invented claims about services that don't run yet |
| Currency | Per-product, from the data (฿ Thailand, ₹ India), no conversion | Matches `currency` column in the client's schema |
| Old template routes | Kept, plus redirects | Client asked for the template to stay whole |
| Reviews | Static, seeded from existing testimonials | No submission without a backend; review forms become "leave a review on WhatsApp" |

---

## 7. Explicitly out of scope

Listed so the fixed fee is unambiguous.

- Database, API, admin panel or CMS of any kind
- Accounts, login, wishlist, dashboards — the template's dashboard pages stay as inert demo pages
- Cart, checkout, payments, inventory
- Real review submission or moderation
- Form submissions to a server or inbox automation
- Content writing for Paragliding, Scuba and Snowboarding
- Photography, videography or new imagery
- Multi-language and multi-currency conversion
- SEO campaign work beyond per-page titles, descriptions and clean URLs

---

## 8. Order of work

| # | Step | Depends on |
|---|---|---|
| 1 | `data/catalog/*` written and content migrated out of `tours.js` | — |
| 2 | `lib/catalog.js` resolver plus token helpers | 1 |
| 3 | Navigation — desktop, mobile, footer | 1 |
| 4 | Detail pages: experience, course, adventure trip, shop product, blog post | 2 |
| 5 | Hub pages: adventure, country, destination, book, learn, shop index, trips index, blog index | 2, 4 |
| 6 | Homepage rebuilt to the nine sections | 2, 4 |
| 7 | Redirects, metadata, `generateStaticParams`, 404 handling | 4, 5 |
| 8 | Build, route sweep, mobile pass, leftover-template-copy sweep | all |

Steps 1–2 are the load-bearing ones. Once the resolver is in, each page is straightforward assembly.

---

## 9. Risks and open items

- **Content is the bottleneck, not code.** Courses, adventure trips and every shop product need real titles, prices, inclusions and photos from the client. Placeholders can carry the build, but the site cannot go live on them.
- **Shop photography does not exist.** Product cards need flat-lay images per SKU.
- **Repo weight.** `public/img/client` is 38 MB and `.git` is 78 MB. Adding shop imagery makes this worse. Moving media to a CDN is the right fix and is not in this scope.
- **`group_trips` holds one date pair per row.** A camp that runs three times a year becomes three rows. Fine for static data; worth a `trip_departures` table when a database arrives.
- **The schema has no SEO fields and no featured/sort flags.** Both are added as extra keys in the static data and flagged for the client so the eventual database matches.
