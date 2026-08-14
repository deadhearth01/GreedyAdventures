/* =============================================================================
 * ONE-OFF CONTENT CHANGE — point icon fields at the hand-drawn set
 * =============================================================================
 *   node scripts/content/2026-08-hand-icons.mjs
 *
 * The icon columns held file paths: flat PNGs for the adventures, and the
 * template's own featureIcons SVGs for the trust reasons. Both are replaced by
 * names in components/icons/HandIcon.jsx, which inlines the artwork so it takes
 * its colour from CSS.
 *
 * Storing a name rather than a path is the point. A path ties the database to
 * one file on disk; a name says which idea to draw and lets the component
 * decide how.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const db = new Database(path.resolve(import.meta.dirname, "../../content/greedy.sqlite"));

const adventures = {
  skydiving: "parachute",
  paragliding: "paraglider",
  "scuba-diving": "regulator",
  snowboarding: "snowboarding",
};

// Matched to what each reason actually claims, not to a generic set: a shield
// for the safety claim, a message bubble for booking over WhatsApp, a licence
// for the qualified-instructor promise behind first-timer training.
const reasons = {
  1: "shield",
  2: "message",
  3: "licence",
};

// The practical-info block under the trust section: who runs the jump, what
// happens if the weather turns, how paying and cancelling works.
const supportNotes = {
  1: "coach",
  2: "cloudy",
  3: "refund",
};

const setAdventure = db.prepare("UPDATE adventures SET icon = ? WHERE slug = ?");
const setNote = db.prepare("UPDATE homepage_support_notes SET icon = ? WHERE id = ?");
const setReason = db.prepare("UPDATE homepage_why_choose_us_reasons SET icon = ? WHERE id = ?");

db.transaction(() => {
  for (const [slug, icon] of Object.entries(adventures)) setAdventure.run(icon, slug);
  for (const [id, icon] of Object.entries(reasons)) setReason.run(icon, Number(id));
  for (const [id, icon] of Object.entries(supportNotes)) setNote.run(icon, Number(id));
})();

console.log(db.prepare("SELECT slug, icon FROM adventures").all());
console.log(db.prepare("SELECT id, icon FROM homepage_why_choose_us_reasons").all());
console.log(db.prepare("SELECT id, icon FROM homepage_support_notes").all());
db.close();
