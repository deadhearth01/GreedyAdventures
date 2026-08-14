/* =============================================================================
 * PROVE THE ROUND TRIP LOSES NOTHING
 * =============================================================================
 *   node --import ./scripts/_register.mjs scripts/db-verify.mjs
 *
 * Generates the catalog files from the database into a scratch folder and
 * compares them, value by value, against the files currently in data/catalog.
 * Anything that differs is printed with its exact path.
 *
 * Run this before trusting a migration. A silent difference here would show up
 * later as a missing price or an empty list on a live page.
 * ========================================================================== */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ALL_MODULES } from "./_catalog-schema.mjs";
import { generate } from "./db-generate.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const CATALOG_DIR = path.join(ROOT, "data/catalog");

/** A key that is absent and a key explicitly set to null mean the same thing. */
const empty = (value) => value === null || value === undefined;

/** Walk two values together and describe the first difference at each path. */
function diff(a, b, at = "", found = []) {
  if (found.length > 40) return found;
  if (empty(a) && empty(b)) return found;

  const bothArrays = Array.isArray(a) && Array.isArray(b);
  const bothObjects =
    a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b);

  if (bothArrays) {
    if (a.length !== b.length) {
      found.push(`${at}: length ${a.length} -> ${b.length}`);
      return found;
    }
    a.forEach((item, index) => diff(item, b[index], `${at}[${index}]`, found));
    return found;
  }

  if (bothObjects) {
    const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])];
    for (const key of keys) {
      const path = at ? `${at}.${key}` : key;
      diff(a[key], b[key], path, found);
    }
    return found;
  }

  if (a !== b) {
    found.push(`${at}: ${JSON.stringify(a)} -> ${JSON.stringify(b)}`);
  }
  return found;
}

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "greedy-catalog-"));
generate(undefined, scratch);
// The helpers are plain functions, not content — the generated files don't need
// them, but copying it keeps the folder importable in isolation.
fs.copyFileSync(path.join(CATALOG_DIR, "_helpers.js"), path.join(scratch, "_helpers.js"));

let failures = 0;

for (const name of ALL_MODULES) {
  const before = await import(pathToFileURL(path.join(CATALOG_DIR, `${name}.js`)).href);
  const after = await import(pathToFileURL(path.join(scratch, `${name}.js`)).href);

  const names = [...new Set([...Object.keys(before), ...Object.keys(after)])].sort();
  const problems = [];

  for (const exportName of names) {
    if (!(exportName in before)) problems.push(`export "${exportName}" appeared`);
    else if (!(exportName in after)) problems.push(`export "${exportName}" disappeared`);
    else problems.push(...diff(before[exportName], after[exportName], exportName));
  }

  if (problems.length) {
    failures += problems.length;
    console.log(`\n✗ ${name}.js — ${problems.length} difference(s)`);
    for (const problem of problems.slice(0, 15)) console.log(`    ${problem}`);
    if (problems.length > 15) console.log(`    …and ${problems.length - 15} more`);
  } else {
    console.log(`✓ ${name}.js`);
  }
}

fs.rmSync(scratch, { recursive: true, force: true });

if (failures) {
  console.error(`\n${failures} difference(s). The database does not yet reproduce the content.`);
  process.exit(1);
}
console.log("\nRound trip is exact — every export matches.");
