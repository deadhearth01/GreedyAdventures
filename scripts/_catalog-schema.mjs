/* =============================================================================
 * SHARED CATALOG <-> SQLITE MAPPING
 * =============================================================================
 * One description of how the content maps onto database tables, used by all
 * three scripts so they can never disagree:
 *
 *   db-build.mjs      data/catalog/*.js  ->  content/greedy.sqlite
 *   db-generate.mjs   content/greedy.sqlite  ->  data/catalog/*.js
 *   db-verify.mjs     proves the round trip loses nothing
 *
 * THE RULE THAT DECIDES WHAT BECOMES A TABLE
 *   Anything that is a list of similar things becomes its own table with real
 *   columns — experiences, homepage sections, FAQs, menu items. Everything
 *   else is a single value and lives in `settings`, one row per editable
 *   string, keyed by where it belongs (site.brand.name, homepage.hero.title).
 *
 *   That way the client opens the file and sees tables that mean something,
 *   instead of one giant blob of JSON.
 * ========================================================================== */

/** Content files: each exports an array of rows. Table name matches the file. */
export const CONTENT_MODULES = [
  "adventures",
  "countries",
  "destinations",
  "partners",
  "experiences",
  "courses",
  "groupTrips",
  "shopProducts",
  "blogPosts",
  "reviews",
];

/** Site chrome and page copy: each exports one nested settings object. */
export const CONFIG_MODULES = [
  "site",
  "navigation",
  "homepage",
  "filters",
  "faqs",
  "pages",
];

export const ALL_MODULES = [...CONTENT_MODULES, ...CONFIG_MODULES];

/* -----------------------------------------------------------------------------
 * Naming
 * -------------------------------------------------------------------------- */

/** "helpCenterTopics" -> "help_center_topics" */
export function toSnake(text) {
  return String(text)
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

/** A dotted path becomes a table name: "pages.about.blocks" -> pages_about_blocks */
export function tableNameFor(path) {
  return path.split(".").map(toSnake).join("_");
}

/* -----------------------------------------------------------------------------
 * Shape detection
 * -------------------------------------------------------------------------- */

export const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * A list becomes a table only when every entry is a plain object. A list of
 * strings (["English", "Hindi"]) stays a single value — it belongs in the row
 * it came from, not in a table of its own.
 */
export const isRowList = (value) =>
  Array.isArray(value) && value.length > 0 && value.every(isPlainObject);

/** How a value is stored, so it comes back out as exactly what went in. */
export function kindOf(value) {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value) || isPlainObject(value)) return "json";
  if (typeof value === "boolean") return "boolean";
  if (typeof value === "number") return "number";
  return "text";
}

const SQL_TYPE = { json: "TEXT", boolean: "INTEGER", number: "REAL", text: "TEXT" };

/**
 * Work out the columns for a list of rows: every key any row uses, in the order
 * they first appear, with the type taken from the first row that actually has a
 * value. A column nobody ever fills is TEXT holding NULL.
 */
export function columnsFor(rows) {
  const order = [];
  for (const row of rows) {
    for (const key of Object.keys(row)) if (!order.includes(key)) order.push(key);
  }
  return order.map((key) => {
    const sample = rows.map((row) => row[key]).find((v) => v !== undefined && v !== null);
    const kind = kindOf(sample) ?? "text";
    return { name: key, kind, sqlType: SQL_TYPE[kind] };
  });
}

/* -----------------------------------------------------------------------------
 * Walking a config module into tables and settings
 * -------------------------------------------------------------------------- */

/**
 * @param {object} root  a config module's default export
 * @param {string} prefix  the module name, so paths read "homepage.hero.title"
 * @returns {{tables: Array, settings: Array}}
 */
export function walkConfig(root, prefix) {
  const tables = [];
  const settings = [];

  const visit = (value, path) => {
    if (isRowList(value)) {
      tables.push({ path, table: tableNameFor(path), rows: value });
      return;
    }
    if (isPlainObject(value)) {
      for (const [key, child] of Object.entries(value)) visit(child, `${path}.${key}`);
      return;
    }
    settings.push({ key: path, value, kind: kindOf(value) ?? "text" });
  };

  for (const [key, child] of Object.entries(root)) visit(child, `${prefix}.${key}`);
  return { tables, settings };
}

/**
 * The reverse: put tables and settings back where they came from, rebuilding
 * the nested object the module used to export.
 */
export function unwalkConfig(tables, settings, prefix) {
  const root = {};

  const place = (path, value) => {
    const parts = path.slice(prefix.length + 1).split(".");
    let node = root;
    for (const part of parts.slice(0, -1)) {
      if (!isPlainObject(node[part])) node[part] = {};
      node = node[part];
    }
    node[parts[parts.length - 1]] = value;
  };

  // Settings first, then tables, so a table always wins over a stray key of the
  // same name rather than being silently overwritten by one.
  for (const row of settings) place(row.key, row.value);
  for (const entry of tables) place(entry.path, entry.rows);
  return root;
}

/* -----------------------------------------------------------------------------
 * Reading and writing values through SQLite
 * -------------------------------------------------------------------------- */

/** JS value -> what goes in the cell. */
export function toCell(value, kind) {
  if (value === undefined || value === null) return null;
  if (kind === "json") return JSON.stringify(value);
  if (kind === "boolean") return value ? 1 : 0;
  return value;
}

/** Cell -> JS value, undoing the above exactly. */
export function fromCell(cell, kind) {
  if (cell === null || cell === undefined) return null;
  if (kind === "json") return JSON.parse(cell);
  if (kind === "boolean") return cell === true || Number(cell) === 1;
  if (kind === "number") return typeof cell === "number" ? cell : Number(cell);
  return cell;
}

/**
 * `settings.value` is one TEXT column holding every kind of value, so each is
 * written in the form a person would expect to see and type in a table editor:
 * true/false rather than 1.0, 9 rather than 9.0.
 */
export function toSettingValue(value, kind) {
  if (value === undefined || value === null) return null;
  if (kind === "json") return JSON.stringify(value);
  if (kind === "boolean") return value ? "true" : "false";
  return String(value);
}

export function fromSettingValue(cell, kind) {
  if (cell === null || cell === undefined) return null;
  if (kind === "json") return JSON.parse(cell);
  if (kind === "boolean") return cell === "true" || cell === true || Number(cell) === 1;
  if (kind === "number") return Number(cell);
  return cell;
}

/* -----------------------------------------------------------------------------
 * Emitting JavaScript
 * -------------------------------------------------------------------------- */

/**
 * Pretty-print a value as JavaScript source. Plain JSON with the quotes taken
 * off keys that don't need them, so the generated files still read like the
 * hand-written ones they replace.
 */
export function toSource(value, indent = 0) {
  const pad = "  ".repeat(indent);
  const padInner = "  ".repeat(indent + 1);

  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);

  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((item) => `${padInner}${toSource(item, indent + 1)}`);
    return `[\n${items.join(",\n")}\n${pad}]`;
  }

  const entries = Object.entries(value);
  if (entries.length === 0) return "{}";
  const body = entries.map(([key, child]) => {
    const safeKey = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
    return `${padInner}${safeKey}: ${toSource(child, indent + 1)}`;
  });
  return `{\n${body.join(",\n")}\n${pad}}`;
}

/** The leading block comment of a source file, kept so the docs survive. */
export function extractHeader(source) {
  const match = source.match(/^\s*\/\*[\s\S]*?\*\//);
  return match ? match[0].trim() : "";
}
