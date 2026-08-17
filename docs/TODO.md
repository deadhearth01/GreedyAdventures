# Where the build stands

Living list. Ordered by impact, not by effort. Updated 17 Aug 2026.

Two things worth reading before anything else, because they are the only items here that can cause harm rather than disappointment:

- **Ten of the fourteen reviews were written by me, not by customers.** They are live on the homepage. Published testimonials nobody gave are checkable against Google and TripAdvisor. → `content-to-confirm.md`
- **The INR → THB exchange rate is a number I chose (0.42).** Every Indian product's price on the site is derived from it. → `data/catalog/_helpers.js`, one constant.

---

## Blocked on you

| What | Why it is blocked | Where |
|---|---|---|
| Real photographs for the three new trips | Currently the commissioned artwork, which is generated rather than your operations | `public/img/client/{paragliding,scuba,snowboarding}-trip.jpg` |
| Partner records for paragliding / diving / snowboarding | The `partners` table only holds dropzones, so those three trips cannot say who runs them | `content-to-confirm.md` |
| Real trip dates, prices, seat counts | Mine are indicative | `content-to-confirm.md` |
| The "25K+" figure | Never verified; label broadened to cover four adventures | `homepage_stats_items` |
| Confirmed exchange rate | See above | `_helpers.js` |

---

## Next, in order

### 1. The four adventure pages
The client's most structural complaint — *"it just feels like a skydiving website"*. The artwork arrived and is exported; the pages themselves are still the generic listing template.

- Heroes and square cards are ready at `public/img/adventures/*-{hero,card}.{webp,jpg}`
- Each page needs: its hero, what makes that sport different, where we run it, what a first day looks like, and the courses ladder
- The four must get identical treatment. The moment skydiving gets a hero and diving gets a thumbnail, the page says it again.

### 2. Detail pages — multiple photos at the top
Client: *"instead of showing one we can display multiple"*. Products already carry 2–3 images each, so this is presentation only, no content needed.

### 3. Booking and sub-booking pages
Only the shared `_DetailPage` template was cleaned up. `/book` and `/book/[token]` still need the same pass.

### 4. Learn page
Client flagged it as weak. Needs the courses arranged as a progression — first jump → licence → beyond — rather than a flat grid, so the ladder is legible.

### 5. Blog article pages
The index is rebuilt; individual articles still use the template layout.

---

## Smaller, known

- **Blog dates disagree with themselves.** `display_date` and `published_at` are inconsistent — the lead article shows "Dec 14, 2025" but is dated `2026-01-08`. The sort uses `published_at`, so ordering is right and the printed date is wrong. One is stale; needs deciding which is true.
- **`data/blogs.js` and the other template demo data are now unused** by our routes but still in the tree. Safe to delete once nothing imports them.
- **Leftover template routes** (`/tour-list-v1`, `/cruise-single`, `/rental-*`, `/vendor-dashboard` …) are still built and deployed. They are not in the navigation, but they ship. Worth deleting before launch.
- **`assets/source/` is gitignored** — 500 MB of masters live only on this machine. If that machine dies, so do they. Worth putting somewhere backed up.
- **`Generation.png` / `Generation 2.png`** in the delivery are unused alternate blog heroes. Kept as spares.

---

## Done, for reference

<details>
<summary>Expand</summary>

- Content moved into SQLite with a prebuild codegen step; `db:verify` proves the round trip
- Design tokens: self-hosted Plus Jakarta + DM Sans, radius and spacing scales
- One card template across every listing
- Detail pages rebuilt in decision order; reviews section removed; itinerary is a run sheet with per-step icons
- Homepage: trips band with a scroll-driven collapse, hero film with a real loading screen, count-up stats, adventure hand-off animation
- Copy rewritten for four adventures ("Where we fly" → "Where we go")
- Currency unified to one display currency
- Footer banner with wordmark, full-bleed
- Blog index reading the real catalogue with a hero and derived filters
- 27 hand-drawn icons wired throughout

</details>
