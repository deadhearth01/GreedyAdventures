/* =============================================================================
 * PACKAGE TIERS AS THEIR OWN TABLE
 * =============================================================================
 *   node --import ./scripts/_register.mjs scripts/migrate-option-types.mjs
 *
 * ECO, DELUXE and VIP were three separate rows in `experiences` — three slugs,
 * three product pages, three cards in every listing — for what is one jump at
 * one dropzone with three media bundles. Every new dropzone would need its own
 * triplet, and the tier definitions would be retyped each time.
 *
 * WHAT THIS DOES
 *   Adds `option_types`, which defines a tier once: its name, its one-line
 *   pitch, and the inclusions it carries by default. Then tags the existing
 *   experience rows with the tier they are and the group they belong to.
 *
 * WHAT THIS DELIBERATELY DOES NOT DO
 *   It does not delete the two extra rows. Each tier keeps its row and its own
 *   id, so every URL that has ever been shared still resolves and the three
 *   prices stay separately editable. What changed is how they are presented:
 *   listings collapse the group to one card (collapsePackages in lib/catalog)
 *   and the detail page offers all three in the booking bar.
 *
 *   Deleting them would mean moving three prices, three inclusion lists and
 *   three galleries into one row's JSON columns, which is the shape this table
 *   exists to avoid.
 *
 * Re-runnable: it checks for its own columns before adding them.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const db = new Database(path.join(ROOT, "content/greedy.sqlite"));

/* -----------------------------------------------------------------------------
 * The tiers, defined once.
 *
 * `default_included_json` is what the tier carries wherever it is sold. A
 * product that differs — Dubai's VIP is not Koh Tao's VIP — fills its own
 * included_json and that wins. Inheritance is the default, not the rule.
 * -------------------------------------------------------------------------- */
const OPTION_TYPES = [
  {
    id: 1,
    slug: "eco",
    name: "ECO",
    tagline: "The jump, nothing else",
    sort_order: 0,
    icon: "parachute",
    default_included_json: JSON.stringify([
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Certificate of completion",
    ]),
  },
  {
    id: 2,
    slug: "deluxe",
    name: "DELUXE",
    tagline: "Video and photos included",
    sort_order: 1,
    icon: "camera",
    default_included_json: JSON.stringify([
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video and photos",
      "Certificate of completion",
    ]),
  },
  {
    id: 3,
    slug: "vip",
    name: "VIP",
    tagline: "Personal cameraman and edited film",
    sort_order: 2,
    icon: "videoCam",
    default_included_json: JSON.stringify([
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Personal cameraman with cinematic angles",
      "Professionally edited video and high-resolution photos",
      "Certificate of completion",
    ]),
  },
];

/* Which existing rows are which tier, and which group they belong to. The
   group is a slug rather than an id so that reading the database tells you
   what it is without a join.
 *
 * THE THREE SHARE A TITLE AND A SLUG.
 *   They were "Sea View Skydiving ECO Package — The First Jump" at
 *   /experiences/sea-view-skydiving-eco-package-e3, and so on. That put the
 *   tier in the URL and in the heading, which is the wrong level: the product
 *   is the jump, and ECO is how it is bought. Listings showed the tier names
 *   as three product titles.
 *
 *   All three now read "Sea View Skydiving — Tandem Jump over Pattaya" at
 *   /experiences/sea-view-skydiving-e{1,2,3}. The tier lives in the picker,
 *   which is the only place it is a choice. The id keeps the URLs distinct and
 *   every one of them still resolves; the canonical points at the entry tier
 *   so the three do not compete in search.
 */
const GROUP = {
  slug: "sea-view-skydiving",
  title: "Sea View Skydiving — Tandem Jump over Pattaya",
  /* Shared, because the tier is chosen in the picker without the page
     reloading. A subtitle reading "the cheapest way to find out what freefall
     feels like" above a selected VIP price is the kind of mismatch nobody
     reports and everybody notices. */
  subtitle: "Tandem from 13,000 ft over the Gulf of Thailand — three packages to choose from",
  seo_title: "Sea View Skydiving, Pattaya — Tandem Jump from 13,000 ft",
};

const ASSIGNMENTS = [
  { experience_id: 3, option_type_id: 1, option_group: GROUP.slug },
  { experience_id: 2, option_type_id: 2, option_group: GROUP.slug },
  { experience_id: 1, option_type_id: 3, option_group: GROUP.slug },
];

function hasColumn(table, column) {
  return db
    .prepare(`PRAGMA table_info("${table}")`)
    .all()
    .some((c) => c.name === column);
}

db.exec(`
  CREATE TABLE IF NOT EXISTS "option_types" (
    "id" INTEGER PRIMARY KEY,
    "slug" TEXT,
    "name" TEXT,
    "tagline" TEXT,
    "sort_order" REAL,
    "icon" TEXT,
    "default_included_json" TEXT
  );
`);

for (const column of ["option_group", "option_type_id"]) {
  if (!hasColumn("experiences", column)) {
    const kind = column === "option_type_id" ? "INTEGER" : "TEXT";
    db.exec(`ALTER TABLE "experiences" ADD COLUMN "${column}" ${kind};`);
    console.log(`added experiences.${column}`);
  }
}

// CREATE TABLE IF NOT EXISTS above is a no-op once the table is there, so a
// column added to this script after its first run needs saying separately.
if (!hasColumn("option_types", "icon")) {
  db.exec(`ALTER TABLE "option_types" ADD COLUMN "icon" TEXT;`);
  console.log("added option_types.icon");
}

const insertType = db.prepare(`
  INSERT INTO "option_types" (id, slug, name, tagline, sort_order, icon, default_included_json)
  VALUES (@id, @slug, @name, @tagline, @sort_order, @icon, @default_included_json)
  ON CONFLICT(id) DO UPDATE SET
    slug = excluded.slug,
    name = excluded.name,
    tagline = excluded.tagline,
    sort_order = excluded.sort_order,
    icon = excluded.icon,
    default_included_json = excluded.default_included_json
`);

const assign = db.prepare(`
  UPDATE "experiences"
     SET option_type_id = @option_type_id,
         option_group   = @option_group,
         slug           = @slug,
         title          = @title,
         subtitle       = @subtitle,
         seo_title      = @seo_title
   WHERE id = @experience_id
`);

db.transaction(() => {
  for (const type of OPTION_TYPES) insertType.run(type);
  for (const row of ASSIGNMENTS) assign.run({ ...row, ...GROUP, option_group: GROUP.slug });
})();

/* -----------------------------------------------------------------------------
 * Register with the code generator.
 *
 * db-generate.mjs reads _meta_tables and _meta_columns rather than the schema,
 * so a table that is not described there is silently absent from
 * data/catalog/. The new columns on `experiences` need describing too, or the
 * generated rows quietly lose them on the next build.
 * -------------------------------------------------------------------------- */
db.prepare(
  `INSERT INTO _meta_tables (table_name, module, path, sort_order)
   VALUES ('option_types', 'optionTypes', 'optionTypes', 5)
   ON CONFLICT(table_name) DO UPDATE SET module = excluded.module, path = excluded.path`
).run();

const COLUMN_KINDS = [
  ["id", "number"],
  ["slug", "text"],
  ["name", "text"],
  ["tagline", "text"],
  ["sort_order", "number"],
  ["icon", "text"],
  ["default_included_json", "json"],
];

const addColumnMeta = db.prepare(
  `INSERT INTO _meta_columns (table_name, column_name, kind, sort_order)
   VALUES (?, ?, ?, ?)
   ON CONFLICT(table_name, column_name) DO UPDATE SET kind = excluded.kind`
);

db.transaction(() => {
  COLUMN_KINDS.forEach(([name, kind], i) => addColumnMeta.run("option_types", name, kind, i));

  // Appended after the existing experience columns so the generated file keeps
  // its current field order and the diff stays readable.
  const last =
    db
      .prepare("SELECT MAX(sort_order) AS n FROM _meta_columns WHERE table_name = 'experiences'")
      .get().n ?? 0;
  addColumnMeta.run("experiences", "option_group", "text", last + 1);
  addColumnMeta.run("experiences", "option_type_id", "number", last + 2);
})();

const header = `/* =============================================================================
 * PACKAGE TIERS  —  ECO, DELUXE, VIP, defined once
 * =============================================================================
 * A tier is the shape of an offer, not an offer. "DELUXE" means the same thing
 * at every dropzone: the jump, plus video and photos. What it costs and how
 * long it takes belong to the product, not here.
 *
 * WHY THIS TABLE EXISTS
 *   These three were spelled out again inside every package row. Three rows
 *   per dropzone, and the wording drifted between them — the same tier
 *   described three different ways on three pages. Naming a tier once means a
 *   new dropzone inherits it rather than retyping it.
 *
 * HOW A PRODUCT JOINS ONE
 *   experiences.option_type_id .. which tier this row is
 *   experiences.option_group .... the products that are tiers of one another,
 *                                 so the booking bar can offer all three
 *
 * INHERITANCE
 *   default_included_json is what the tier carries by default. A product that
 *   differs fills its own included_json and that wins outright — there is no
 *   merging of the two lists, because a half-inherited list is impossible to
 *   reason about when it is wrong.
 * ========================================================================== */`;

db.prepare(
  `INSERT INTO _meta_modules (name, kind, default_path, exports_json, header, sort_order)
   VALUES ('optionTypes', 'content', 'optionTypes', '[]', ?, 5)
   ON CONFLICT(name) DO UPDATE SET header = excluded.header`
).run(header);

const types = db.prepare("SELECT COUNT(*) AS n FROM option_types").get().n;
const tagged = db
  .prepare("SELECT COUNT(*) AS n FROM experiences WHERE option_group IS NOT NULL")
  .get().n;

db.close();
console.log(`${types} option types, ${tagged} experiences tagged`);
