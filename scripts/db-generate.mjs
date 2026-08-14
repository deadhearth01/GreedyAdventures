/* =============================================================================
 * GENERATE THE CATALOG FILES FROM THE DATABASE
 * =============================================================================
 *   node scripts/db-generate.mjs
 *
 * Runs automatically before every build (see the "prebuild" script). Reads
 * content/greedy.sqlite and writes data/catalog/*.js.
 *
 * WHY GO THROUGH FILES AT ALL
 *   Parts of the site are client components — the header menu, the mobile
 *   drawer, the FAQ accordion. Those are bundled for the browser and cannot
 *   open a database. Generating plain JavaScript keeps the database as the one
 *   place content is edited while leaving every component exactly as it is.
 *
 *   It also solves the other problem with checking in a database: a .sqlite is
 *   binary, so `git diff` on it tells you nothing. The generated files are
 *   committed alongside it, so every content change still has a readable diff.
 *
 * DO NOT EDIT data/catalog/*.js BY HAND — the next build overwrites it.
 * ========================================================================== */

import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fromCell, fromSettingValue, unwalkConfig, toSource } from "./_catalog-schema.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const DB_PATH = path.join(ROOT, "content/greedy.sqlite");
const CATALOG_DIR = path.join(ROOT, "data/catalog");

const BANNER = `/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT.
 *
 * The content lives in content/greedy.sqlite. Open that file in DB Browser for
 * SQLite (free) or TablePlus, edit it, and run \`npm run build\`; this file is
 * rewritten from it every time.
 *
 * Editing this file directly will work until the next build, and then the
 * change will vanish.
 * -------------------------------------------------------------------------- */`;

/**
 * @param {string} [dbPath]     database to read (defaults to content/greedy.sqlite)
 * @param {string} [outputDir]  where to write (defaults to data/catalog)
 * @returns {string[]} the files written
 */
export function generate(dbPath = DB_PATH, outputDir = CATALOG_DIR) {
  const db = new Database(dbPath, { readonly: true });

  const modules = db
    .prepare("SELECT * FROM _meta_modules ORDER BY sort_order")
    .all()
    .map((row) => ({ ...row, exports: JSON.parse(row.exports_json) }));

  const columnsByTable = {};
  for (const row of db.prepare("SELECT * FROM _meta_columns ORDER BY sort_order").all()) {
    (columnsByTable[row.table_name] ||= []).push(row);
  }

  /** Every stored table, read back with its values in their original types. */
  const tables = db
    .prepare("SELECT * FROM _meta_tables ORDER BY sort_order")
    .all()
    .map((meta) => {
      const columns = columnsByTable[meta.table_name] || [];
      const rows = db.prepare(`SELECT * FROM "${meta.table_name}"`).all().map((raw) => {
        const row = {};
        // Every column is written, including the empty ones. A database cannot
        // tell "this row has no partner" from "this row never mentioned one",
        // so both come back as null — which is what the hand-written files
        // already said.
        for (const column of columns) {
          row[column.column_name] = fromCell(raw[column.column_name], column.kind);
        }
        return row;
      });
      return { ...meta, rows };
    });

  const settings = db
    .prepare("SELECT * FROM settings ORDER BY sort_order")
    .all()
    .map((row) => ({ key: row.key, module: row.module, value: fromSettingValue(row.value, row.value_type) }));

  db.close();

  fs.mkdirSync(outputDir, { recursive: true });
  const written = [];

  for (const mod of modules) {
    const myTables = tables.filter((t) => t.module === mod.name);
    const mySettings = settings.filter((s) => s.module === mod.name);
    const extraNames = mod.exports.filter((e) => e.extra).map((e) => e.name);

    let body;
    if (mod.kind === "content") {
      const rows = myTables.find((t) => t.path === mod.default_path)?.rows ?? [];
      body = [`const rows = ${toSource(rows)};`, "", "export default rows;"];
    } else {
      const root = unwalkConfig(myTables, mySettings, mod.name);
      // Named exports that were never part of the default export are pulled back
      // out before it is written.
      const defaults = {};
      for (const [key, value] of Object.entries(root)) {
        if (!extraNames.includes(key)) defaults[key] = value;
      }
      body = [`const content = ${toSource(defaults)};`, "", "export default content;"];
    }

    // Extras become their own const; everything else reads off what was written.
    const rootName = mod.kind === "content" ? "rows" : "content";
    const extras = [];
    const reexports = [];

    for (const entry of mod.exports) {
      if (entry.extra) {
        const value =
          myTables.find((t) => t.path === entry.path)?.rows ??
          mySettings.find((s) => s.key === entry.path)?.value ??
          unwalkConfig(
            myTables.filter((t) => t.path.startsWith(`${entry.path}.`)),
            mySettings.filter((s) => s.key.startsWith(`${entry.path}.`)),
            entry.path
          );
        extras.push(`export const ${entry.name} = ${toSource(value)};`);
      } else if (entry.path === mod.default_path) {
        // A named export that is the whole default export, e.g. `export const
        // pages` sitting beside `export default`.
        reexports.push(`export const ${entry.name} = ${rootName};`);
      } else {
        const accessor = entry.path
          .slice(mod.default_path.length + 1)
          .split(".")
          .map((part) => (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(part) ? `.${part}` : `[${JSON.stringify(part)}]`))
          .join("");
        reexports.push(`export const ${entry.name} = ${rootName}${accessor};`);
      }
    }

    const parts = [BANNER];
    if (mod.header) parts.push(mod.header);
    parts.push(body.join("\n"));
    if (reexports.length) parts.push(reexports.join("\n"));
    if (extras.length) parts.push(extras.join("\n"));

    const file = path.join(outputDir, `${mod.name}.js`);
    fs.writeFileSync(file, `${parts.join("\n\n")}\n`);
    written.push(file);
  }

  return written;
}

if (import.meta.filename === process.argv[1]) {
  const written = generate();
  console.log(`Generated ${written.length} files in data/catalog/ from content/greedy.sqlite`);
}
