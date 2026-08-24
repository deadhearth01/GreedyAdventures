# Adventure landing pages, legal pages, newsletter

Design, 2026-08-24. Covers three requests that landed together:

1. `/adventures/<slug>` becomes a landing page for that sport instead of a
   filtered product listing
2. Privacy, Terms and Cancellations become three real pages with real content
3. The newsletter field in the footer band actually does something

---

## 1. Adventure landing pages

### What is there now

`/adventures/skydiving-a1` renders `_ListingPage`: a hero, the filter sidebar,
and one flat grid mixing experiences, courses and trips. The four adventure
pages differ only by which photograph is behind the title and which rows the
filter let through. Someone arriving on "Scuba Diving" meets a catalogue, not an
answer to *what is this and is it for me*.

The listing itself is not the problem — it is a good listing. It is on the wrong
page. `/book` already exists, already filters, and is already the catalogue.

### What replaces it

A narrative page per sport. Nine blocks, in order, every one of them built from
a component that already exists in the repo:

| # | Block | Built from | Content source |
|---|---|---|---|
| 1 | Tall hero, name, one line, two CTAs | `PageHero` `heroVariant="adventure"` | `adventures` |
| 2 | What it actually is — prose + fact grid | `FactGrid` (detail pages) | `adventure_pages`, `adventure_page_facts` |
| 3 | Your path — numbered progression | timeline pattern from detail pages | `adventure_page_steps` |
| 4 | Featured packages — 3–4 cards, not the grid | `PackageCard` | `experiences` / `courses` filtered |
| 5 | Where you can do it | `citiesCard -type-1` | `destinations` filtered |
| 6 | Gear and safety — icon grid | `HandIcon` + new koboyo icons | `adventure_page_gear` |
| 7 | Guides | `Blog3` | `blog_posts.adventure_id` |
| 8 | FAQs | existing accordion | `adventures.faqs_json` (new column) |
| 9 | Closing CTA | `CallToActions` | `settings` |

**Block 3 is what makes the four pages genuinely different.** Skydiving's path is
tandem → AFF → A-Licence → coached jumps. Scuba's is try-dive → Open Water →
Advanced. Snowboarding's is a lesson and a lift pass. Same component, and nobody
would mistake one page for another — which is the whole complaint about the
current four.

Blocks 4–7 are filtered views of catalogue tables that already exist. No content
duplication: a package appears here and on `/book` from the same row.

The full listing stays reachable. Block 4 ends in "See all 12 skydiving
packages" pointing at the existing `/book/...` filtered URL.

### Coming-soon adventures

`status = "coming_soon"` keeps the hero, blocks 2, 3 and 6 (what it is, the path,
the gear — all writable before a single package exists) and drops 4 and 5 for
the existing notify-me block. A coming-soon sport gets a real page, not an empty
grid. This is already how `adventures.status` is documented to behave.

### Schema

One parent table and three child tables, each registered in `_meta_tables` and
`_meta_modules` exactly as the existing eight content tables are, so
`npm run db:generate` emits `data/catalog/adventurePages.js` with no change to
the generator.

```sql
adventure_pages          -- 1:1 with adventures
  adventure_id INTEGER   -- FK
  intro_heading TEXT
  intro_body TEXT        -- 2–3 paragraphs
  path_heading TEXT
  path_intro TEXT
  gear_heading TEXT
  gear_intro TEXT
  cta_heading TEXT
  cta_body TEXT

adventure_page_facts     -- block 2, the fact grid
  adventure_id, sort_order, icon, label, value

adventure_page_steps     -- block 3, the progression
  adventure_id, sort_order, icon, title, body, product_href

adventure_page_gear      -- block 6
  adventure_id, sort_order, icon, title, body
```

`icon` holds a `HandIcon` name. New icons are inlined into `HandIcon.jsx` from
koboyo, matching the existing hand-drawn set: `diving-mask`, `safety-helmet`,
`licence-certificate`, `mountain-flag-summit`, `season-wheel`. `parachute`,
`paraglider`, `snowboarding` and `regulator` are already in there.

Adding a fifth adventure means four inserts and nothing else.

### Motion

The repo has `transitions-dev` installed — 27 tokenised CSS transitions, every
one shipping a `prefers-reduced-motion` guard. Block 3's progression uses its
staggered reveal; blocks 2 and 6 use the standard AOS entrance already tuned to
500ms site-wide. No new easing curves, no new durations: the site has a motion
token scale in `_variables.scss` and everything here references it.

---

## 2. Privacy, Terms and Cancellations

### What is there now

All three footer links point at `/terms`. Privacy and Cancellations do not
exist. `/terms` renders four short prose blocks from `pages_terms_blocks`, one
of which is a four-line "Privacy" section.

### What replaces it

Three routes, three tables, same `prose` block shape the terms page already
renders — so `TermsConent` is reused rather than duplicated, and the footer's
three links finally go three places.

```
/terms          pages_terms_blocks          (exists, extended)
/privacy        pages_privacy_blocks        (new)
/cancellations  pages_cancellations_blocks  (new)
```

`site_legal_links` is updated so Privacy → `/privacy` and Cancellations →
`/cancellations`.

### Content

Written in full, no placeholders, per instruction. Everything is derived from or
consistent with what the site already commits to in `pages_terms_blocks`:

- slots held on request, paid at the dropzone, no advance payment through the site
- jumps run only in safe conditions; a weather hold moves to the next window the
  same day or another date at no cost
- 18+ with photo ID; 100 kg tandem weight limit; no alcohol or drugs
- "we collect only what you send us when you get in touch"

The pages elaborate these into full policy — the cancellation page covering
customer-initiated cancellation, weather aborts, partial-load aborts and
no-shows; the privacy page covering what is collected (the contact form,
WhatsApp, the newsletter field), why, how long, third parties (WhatsApp,
Instagram embeds, the email provider), and how to ask for deletion.

**On delivery I will list every concrete figure and commitment the pages
introduce**, so Anubhav can confirm each one. This does not gate the build.

---

## 3. Newsletter

### What is there now

`components/common/CallToActions.jsx` renders a bare `<input>` and a `<button>`.
No `<form>`, no handler, no action. It does nothing at all.

### What replaces it

The site deploys to Vercel, where the filesystem is read-only and ephemeral, so
signups cannot be written to a sqlite file — `better-sqlite3` throws
`SQLITE_READONLY`, `/tmp` is per-lambda and wiped, and `content/greedy.sqlite`
is a build artifact that a deploy would overwrite regardless. Decision taken:
**no database; the signup is emailed.**

- The block becomes a real `<form>` with `type="email"` and `required`
- Submission goes to a Next server action (`app/actions/subscribe.js`)
- The action validates the address, then sends one email to the address in
  `settings` (`anubhav.agwl@gmail.com`)
- Inline success and error states in the band; no navigation, no alert
- A honeypot field and a per-submission length cap, because an unauthenticated
  endpoint that sends email is an open relay if it is not bounded

The provider needs one API key in Vercel env (`RESEND_API_KEY` or equivalent) —
never committed. **This is the one thing I cannot supply**; the form is inert
until that key exists, and it will report a clean error rather than pretending
to have worked.

The content database is untouched by any of this. It stays read-only,
committed, and codegen'd.

---

## Out of scope

- Migrating the existing `/adventures/[token]` listing behaviour anywhere new —
  `/book` already does that job
- Any change to `/book`, `/learn` or `/adventure-trips`
- Payments, accounts, or a review submission form
- The mobile responsiveness pass, which is tracked separately

## Build order

1. Schema + `_meta_*` registration + seed content for all four adventures
2. Icons into `HandIcon.jsx`
3. The nine blocks as components, then the page that composes them
4. Legal pages + tables + footer links
5. Newsletter form + server action
