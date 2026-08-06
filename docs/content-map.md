# Content map — which file controls which part of the site

`data/catalog/` is the site's CMS. Every piece of text, price, image, link and
filter option lives in one of these files. This page says which.

The **Wired** column is the honest bit: it says whether the site is reading that
file *today*, or whether the copy is still sitting inside a component and the
file is waiting to be connected.

---

## Site chrome

| File | Controls | Wired |
|---|---|---|
| `site.js` | Brand name, logos, the WhatsApp number used by every booking button, email, address, social links, WhatsApp message templates, copyright bar | Phase C |
| `navigation.js` | Header menu, mobile drawer, footer columns, footer headings, breadcrumb labels | Phase C |

The WhatsApp number is the one to know about: it currently appears hardcoded in
`CallToActions.jsx`, `DiscountsBanner.jsx` and `footer-4/AppButton.jsx`. After
Phase C it exists once, in `site.js`.

## Homepage

| File | Controls | Wired |
|---|---|---|
| `homepage.js` → `hero` | Headline, sub-headline, background image, both buttons, and the switch that removes the search box | Phase F |
| `homepage.js` → `sections` | All 8 sections: order, on/off, heading, sub-heading, button, how many cards | Phase F |
| `homepage.js` → `whyChooseUs` | The three reasons and their icons | Phase F |
| `homepage.js` → `stats` | The four numbers strip | Phase F |
| `homepage.js` → `promoBanner` | "Reserve your jump early" panel | Phase F |
| `homepage.js` → `closingCta` | "Ready for your first jump?" | Phase F |
| `homepage.js` → `partnerStrip` | The trust strip — **off**, because the template shipped it with Amazon/AMD/Cisco logos | Phase F |

## Products

| File | Controls | Wired |
|---|---|---|
| `adventures.js` | Skydiving + the three coming-soon adventures. Drives the Learn and Book menus, homepage §2, `/adventures/*` | Phase E |
| `countries.js` | Thailand, India, Nepal, UAE, Russia. Drives the Book menu, homepage §3, `/countries/*`, and which currency symbol a price gets | Phase E |
| `destinations.js` | The dropzones. Drives "Explore our dropzones" and `/destinations/*` | Phase E |
| `partners.js` | Operators. Drives "Operated by" and the trust strip | Phase E |
| `experiences.js` | The 7 bookable jumps — every field of the detail page, including the itinerary and FAQs that used to be hardcoded | Phase D |
| `courses.js` | AFF and the A-Licence, with curriculum and requirements | Phase D |
| `groupTrips.js` | The 3 camps, with multiple departure dates each | Phase D |
| `shopProducts.js` | Merch and gear, with per-size stock | Phase D |
| `reviews.js` | Every testimonial, and the star rating and review count on every card | Phase D |

## Listings

| File | Controls | Wired |
|---|---|---|
| `filters.js` → `productFilters` | The sidebar filter groups, and which product field each one filters on | Phase E |
| `filters.js` → `priceFilter` | Slider bounds and step | Phase E |
| `filters.js` → `sortOptions` | The sort dropdown, and what each option actually sorts by | Phase E |
| `filters.js` → `paging` | Cards per page | Phase E |
| `filters.js` → `emptyStates` | What a listing says when nothing matches, including the coming-soon state | Phase E |

## Blog

| File | Controls | Wired |
|---|---|---|
| `blogPosts.js` | **The full text of all 7 articles**, plus titles, slugs, excerpts, categories, tags, dates, order, featured flags | ✅ **live now** |
| `blogPosts.js` → `blogCategories` | The filter tabs on `/blog` | Phase E |

`data/blogs.js` is now a thin adapter over `blogPosts.js`, so the blog index,
the article page, the sidebar, related posts and the homepage strip all read the
catalog already. Verified by editing a title in `blogPosts.js` and watching it
change on `/blog-details/1` and the homepage.

## Written pages

| File | Controls | Wired |
|---|---|---|
| `pages.js` → `about` | Headline, the story paragraphs, the section titles, the closing CTA | Phase E |
| `pages.js` → `team` | The four instructor cards | Phase E |
| `pages.js` → `contact` | Headings, the contact channels, the form fields, and the switch that hides the form | Phase E |
| `pages.js` → `helpCenter` | Page headings | Phase E |
| `pages.js` → `becomeInstructor` | The three pitch blocks and the CTA | Phase E |
| `pages.js` → `terms` | All four sections of the terms copy | Phase E |
| `pages.js` → `notFound` | The 404 | Phase G |
| `faqs.js` → `generalFaqs` | The five site-wide questions | Phase D |
| `faqs.js` → `helpCenterTopics` | The five help-centre topics and their questions | Phase E |

---

## Things worth knowing

**A product's FAQs beat the general ones.** Each experience, course and trip has
its own `faqs_json`. `faqs.js` is only the fallback. In the template the FAQ
accordion was hardcoded, which is why every tour page showed the same five
questions regardless of what you were reading.

**The blog index renders empty to search engines.** `components/blog/Blog1.jsx`
fills its list inside a `useEffect`, so the server sends a page with no articles
in it and the cards only appear after JavaScript runs. Its filter tabs are also a
hardcoded list that does not match `blogCategories`. Both get fixed in Phase E.

**A live bug on the homepage.** `TourCategories.jsx` renders
`{item.tourNumber} Tours From ${item.price}` — a dollar sign in front of Baht
prices. Visible right now.

**`components/data/` is dead.** It is an untouched second copy of the original
GoTrip template data — still full of Stonehenge, Windsor Castle and European ski
resorts. Nothing imports it. Safe to delete, and worth deleting so nobody
accidentally wires it up.

**Nothing invented.** Where a number was not supplied — group-size tiers, the
video add-on price, trip dates, shop prices — the field is left blank or the row
is set to `draft` rather than filled with a plausible guess. Search the folder
for `TODO (client)` to see all 27.
