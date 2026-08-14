# The content database

All site content lives in **`content/greedy.sqlite`**. Open it, edit it, rebuild.

---

## How it works

```
content/greedy.sqlite  ──(npm run db:generate)──►  data/catalog/*.js  ──(next build)──►  static pages
```

`db:generate` runs automatically before every `dev` and every `build`, so editing the database is the only step.

### Why it goes through generated files

Parts of the site are client components — the header menu, the mobile drawer, the FAQ accordion. Those get bundled for the browser, and a browser bundle cannot open a database. Generating plain JavaScript keeps the database as the single place content is edited while leaving all 53 files that read the catalog completely untouched.

It also fixes the other problem with committing a database. A `.sqlite` is binary, so `git diff` on it shows nothing useful. The generated files are committed next to it, so every content change still has a readable diff and history.

### No server is involved

The database is read at **build** time, not request time. The deployed site is still fully static: no database on the server, no API routes, no change to hosting.

The trade-off to be clear about with the client: **an edit does not appear on the live site until it is rebuilt and redeployed.** Live editing is the thing that would need a server.

---

## Editing the content

Open `content/greedy.sqlite` in **DB Browser for SQLite** (free, macOS and Windows) or TablePlus. Edit cells like a spreadsheet, write the changes, then `npm run build`.

Two things to know:

1. **Columns ending in `_json` hold a list or an object** — `["English", "Hindi"]`, not `English, Hindi`. Invalid JSON fails the build rather than corrupting anything, but it will stop the build.
2. **The `settings` table holds every one-off value** — headings, button labels, contact details — one row each, keyed by where it belongs: `site.brand.name`, `homepage.hero.title`, `navigation.footerBlocks.newsletter_heading`. Booleans are written `true` / `false`.

---

## What is in there

**32 tables, 133 rows, 153 settings.** Table names say what they are:

| Group | Tables |
|---|---|
| Products | `experiences` (7), `courses` (7), `group_trips` (3), `shop_products` (4) |
| Structure | `adventures` (4), `countries` (5), `destinations` (5), `partners` (4) |
| Editorial | `blog_posts` (7), `blog_posts_blog_categories` (5), `reviews` (4) |
| Homepage | `homepage_sections` (8), `homepage_stats_items` (4), `homepage_why_choose_us_reasons` (3), `homepage_support_notes` (3) |
| Navigation | `navigation_main_menu` (8), `navigation_footer_columns` (3) |
| Listings | `filters_product_filters` (5), `filters_sort_options` (5), `filters_blog_filters`, `filters_blog_sort_options`, `filters_shop_filters` |
| Help | `faqs_general_faqs` (5), `faqs_help_center_topics` (5) |
| Pages | `pages_about_blocks` (4), `pages_contact_blocks` (3), `pages_help_center_blocks` (2), `pages_become_instructor_blocks` (2), `pages_terms_blocks` (1), `pages_team` (4) |
| Site chrome | `site_social` (4), `site_legal_links` (3), `settings` (153) |

Plus three `_meta_*` tables that record how to write the files back out. Leave those alone.

`content/schema.sql` is a readable dump of the layout, regenerated with the database.

**The rule that decided what became a table:** anything that is a list of similar things gets a table with real columns; anything that is a single value goes in `settings`. That is why there is a `homepage_sections` table rather than a blob of homepage JSON.

---

## Scripts

| Command | Direction | When |
|---|---|---|
| `npm run db:generate` | database → files | Automatic before `dev` and `build` |
| `npm run db:build` | files → database | One-off. Rebuilds the database from `data/catalog/*.js` |
| `npm run db:verify` | both | Proves the round trip loses nothing, export by export |

`db:build` is the escape hatch: if the database is ever lost or corrupted, it can be rebuilt from the generated files that are in git.

---

## Verification

Two checks were run on the migration, both passing:

1. **`npm run db:verify`** — generates the files from the database into a scratch folder and compares every export, value by value, against the originals. *Round trip is exact — every export matches.*
2. **Rendered output** — the site was built from the original hand-written files, then again from the database-generated ones, and the visible text of all 109 prerendered pages compared. *Identical, page for page.* (Raw HTML hashes differ between any two builds because the build ID and chunk hashes change, so the comparison strips markup and scripts and compares what a reader actually sees.)

---

## Files

```
content/
  greedy.sqlite            the content — this is what you edit
  schema.sql               readable table layout, regenerated with the database
scripts/
  _catalog-schema.mjs      one description of the mapping, shared by all three scripts
  db-build.mjs             files -> database
  db-generate.mjs          database -> files
  db-verify.mjs            proves the round trip
  _register.mjs            Node loader hook, so the scripts can import the catalog
data/catalog/
  *.js                     GENERATED — do not edit, the next build overwrites it
  _helpers.js              hand-written, functions not content, never generated
```

`better-sqlite3` is a devDependency: used by the build, never shipped to the browser.

---

## Still to raise with the client

Three columns exist that their `sample_schema.sql` did not anticipate, and a real database should match: **`is_featured`**, **`sort_order`**, and **`seo_title` / `seo_description`**. Six tables also had to be invented for things the site needs and the original schema had no home for — homepage sections, navigation, filters, FAQs, page blocks and settings.
