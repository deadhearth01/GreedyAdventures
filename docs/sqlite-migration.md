# SQLite content migration

The client wants all content in a `.sqlite` file they can open and edit, rather than in `data/catalog/*.js`. This is the plan.

---

## The important point: this needs no server

A database usually implies a backend. It doesn't here, because **the database is read at build time, not at request time**.

```
content/greedy.sqlite  →  npm run build reads it  →  static HTML for every page
```

Every catalog page is already a Server Component with `generateStaticParams`. Swapping the data source from a JS module to a SQLite file changes what `lib/catalog.js` reads from and nothing else. The deployed output stays fully static: no database on the server, no API routes, no hosting cost change, same speed.

If the client later wants edits to appear without a rebuild, that's when a server becomes necessary. Worth saying to them explicitly so the expectation is set now.

---

## Layout

```
content/
  greedy.sqlite          # the source of truth — client opens and edits this
  schema.sql             # table definitions, from the client's sample_schema.sql
  dump/*.json            # auto-generated on build, one file per table (see "git" below)
scripts/
  db-build.mjs           # data/catalog/*.js  →  greedy.sqlite   (one-time migration)
  db-dump.mjs            # greedy.sqlite      →  content/dump/*.json
lib/
  db.js                  # opens the file read-only, build-time only
  catalog.js             # unchanged public API, now backed by db.js
```

`better-sqlite3` goes in **devDependencies** — it's only ever used during the build, never shipped.

---

## Schema

Straight from `anubhav_suggestions/sample_schema.sql`, adjusted for SQLite:

- `BIGSERIAL PRIMARY KEY` → `INTEGER PRIMARY KEY AUTOINCREMENT`
- `JSONB` → `TEXT`, with a `CHECK (json_valid(col))` constraint, parsed by the loader
- `TIMESTAMP DEFAULT now()` → `TEXT DEFAULT (datetime('now'))`
- `NUMERIC(12,2)` → `REAL`
- Foreign keys kept, `PRAGMA foreign_keys = ON`

Tables: `adventures`, `countries`, `destinations`, `partners`, `experiences`, `courses`, `group_trips`, `shop_products`, `blog_posts`, `reviews`, `enquiries`, plus the ones we added while building — `faqs`, `filters`, `navigation`, `pages`, `site`, `homepage`. The client's file didn't anticipate those; they need to exist or the site can't render its own copy.

Three columns we added that aren't in the client's schema and should be flagged to them so a future real database matches: `is_featured`, `sort_order`, `seo_title` / `seo_description`.

---

## Migration, once

`scripts/db-build.mjs` imports every module in `data/catalog/`, creates the schema, and inserts the rows inside a single transaction. Arrays and objects are `JSON.stringify`'d into their TEXT columns. It runs once to produce the file, and stays in the repo so the whole database can be rebuilt from scratch if it's ever corrupted.

`lib/db.js` opens the file `readonly`, memoises the connection, and is marked `server-only` so it can never be pulled into a client bundle. It exposes the same function names `lib/catalog.js` already uses, parsing the JSON columns on the way out. **No page component changes.**

---

## How the client edits it

**DB Browser for SQLite** — free, open source, macOS and Windows. Open `content/greedy.sqlite`, edit cells in a spreadsheet-style grid, save. TablePlus works too if they prefer it.

Two things they need to be told:

1. The JSON columns (`highlights_json`, `included_json`, `itinerary_json`, …) are lists. They must stay valid JSON — `["a", "b"]`, not `a, b`. DB Browser will accept anything, and a broken value fails the build rather than corrupting silently, but it's a real trip hazard.
2. Nothing appears on the live site until it's rebuilt and redeployed.

---

## Git

A `.sqlite` file is binary, so `git diff` shows nothing useful and two people editing it produces an unmergeable conflict. Mitigation:

- `npm run db:dump` writes one JSON file per table to `content/dump/`, and runs automatically as part of `prebuild`. Those files are committed, so every content change has a readable diff in the history.
- The `.sqlite` remains the source of truth. `content/dump/` is a mirror for humans and git, never read by the app.

---

## Steps

1. `content/schema.sql` — translate the client's SQL, add the six tables we invented while building.
2. `scripts/db-build.mjs` — migrate `data/catalog/*.js` into `greedy.sqlite`.
3. `lib/db.js` — read-only loader with JSON parsing.
4. Repoint `lib/catalog.js` at `db.js`, keeping every exported function signature identical.
5. `npm run build` — confirm identical output, route for route.
6. `scripts/db-dump.mjs` + `prebuild` hook.
7. Delete `data/catalog/*.js` **only after** the client has successfully opened and edited the file once. Until then it's a free backup.

Step 5 is the real test: if the rendered HTML is byte-identical before and after, the migration is correct.
