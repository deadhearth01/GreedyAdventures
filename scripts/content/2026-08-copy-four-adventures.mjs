/* =============================================================================
 * ONE-OFF CONTENT CHANGE — copy that covers four adventures, not one
 * =============================================================================
 *   node scripts/content/2026-08-copy-four-adventures.mjs
 *
 * The site sells skydiving, paragliding, diving and snowboarding, but almost
 * every line of copy was written when it only sold skydiving. That shows up in
 * the vocabulary rather than in any single sentence: jump, load, dropzone,
 * exit, licence, flies. A diver reading "where we fly" and "pay at the
 * dropzone" quite reasonably concludes the other three are an afterthought.
 *
 * THE VOCABULARY PROBLEM
 *
 * There is no verb that covers falling, flying, diving and riding, and hunting
 * for one produces the kind of copy nobody says out loud — "experiences",
 * "activities", "pursuits". The fix used throughout is to name the four things
 * where a list reads naturally, and otherwise use plain words that were never
 * sport-specific in the first place: go, run, day, instructor, site.
 *
 * Two labels were kept deliberately. "Dropzone" survives wherever it refers to
 * an actual skydiving dropzone, because that is its name. "Jump" survives in
 * the skydiving products for the same reason. What changed is the places where
 * one sport's word was standing in for all four.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const db = new Database(path.resolve(import.meta.dirname, "../../content/greedy.sqlite"));

/* --- settings ------------------------------------------------------------ */
const settings = {
  // The tagline is the one line that appears in the browser tab on every page,
  // so it carries the most weight of anything here.
  "site.brand.tagline": "Skydiving, paragliding, diving and snowboarding",
  "site.brand.description":
    "Tandem skydives and licence courses, paragliding in the Himalaya, diving on Koh Tao and snowboarding in Kashmir — booked on WhatsApp, paid on the day.",

  // "pay at the dropzone" is only true for a third of what we sell.
  "site.booking.reassurance": "No advance payment needed — you pay on the day.",

  // HERO. "Your first jump" told three quarters of the catalogue it was not
  // being spoken to. The replacement keeps the cadence and the promise.
  "homepage.hero.eyebrow": "Skydiving · Paragliding · Diving · Snowboarding",
  "homepage.hero.title": "Your next adventure is closer than you think",
  "homepage.hero.subtitle":
    "Jump over the Gulf of Thailand, fly the Himalaya, dive Koh Tao or ride Gulmarg. First-timers welcome on all of it — we handle the training, the gear and the paperwork.",
  "homepage.hero.primary_cta.label": "Find your adventure",
  "homepage.hero.primary_cta.href": "/book",
  "homepage.hero.secondary_cta.label": "See adventure trips",
  "homepage.hero.background_image.alt": "A tandem skydiver in freefall above the coastline",

  "homepage.promoBanner.title": "Four adventures, one crew",

  "homepage.closingCta.title": "Ready when you are",
  "homepage.closingCta.subtitle":
    "Tell us what you fancy and your dates on WhatsApp, and we will hold your place. No advance payment needed.",
  "homepage.closingCta.primary_cta.label": "Message us",

  "homepage.partnerStrip.title":
    "Working with dropzones, flying schools, dive centres and mountain guides",

  // NAVIGATION. "Dropzones" as the name of the destinations page excluded
  // every site that is not a dropzone — which is now more than half of them.
  "navigation.pageHeadings.adventures.subtitle":
    "Four ways to spend the best day of your year",
  "navigation.pageHeadings.book.subtitle":
    "Every experience, course and trip we run — filter it down to yours",
  "navigation.pageHeadings.learn.subtitle":
    "Courses and beginner guides, from your first time to qualified",
  "navigation.pageHeadings.destinations.title": "Destinations",
  "navigation.pageHeadings.destinations.subtitle":
    "Every place we run, and what you can do at each one",
  "navigation.pageHeadings.adventure-trips.subtitle":
    "Multi-day camps and fixed-date trips across all four adventures",

  "pages.helpCenter.subtitle": "Everything people ask before their first time.",
  "pages.about.subtitle": "One jump changed everything. Now we run four adventures.",
  "pages.becomeInstructor.subtitle":
    "For instructors, guides, divemasters and camera flyers who want more days out.",
  "pages.notFound.secondary_cta.href": "/book",
};

/* --- homepage section headings ------------------------------------------- */
const sections = {
  featured_adventures: {
    title: "Choose your adventure",
    // All four went live, so "more on the way" had become untrue.
    subtitle: "Four of them, running now",
  },
  countries: {
    // "Where we fly" is a skydiving and paragliding phrase, and this section
    // also lists a dive island and a ski resort. "Where we go" covers all four
    // without reaching for a word nobody says.
    title: "Where we go",
    subtitle: "Five countries — jumps, flights, dives and rides in each one",
  },
  featured_experiences: {
    title: "Featured experiences",
    subtitle: "Best sellers and the ones first-timers pick",
  },
  featured_trips: {
    title: "Featured adventure trips",
    subtitle: "Multi-day camps across all four adventures",
  },
  learn: {
    title: "Learn",
    subtitle: "Courses and beginner guides, from your first time to qualified",
  },
  trust: {
    title: "Trust and support",
    subtitle: "Who runs your day, and what happens if plans change",
  },
};

/* --- the trust blocks ----------------------------------------------------- */
const reasons = {
  1: {
    title: "Qualified instructors, every time",
    text: "USPA riggers, licensed paragliding pilots, PADI instructors and mountain guides — whichever adventure you pick, the person running it is certified for it.",
  },
  2: {
    title: "Booked on WhatsApp in minutes",
    text: "Message us, pick your date, pay on the day. No advance payment and no booking form to fill in.",
  },
  3: {
    title: "First-timers welcome",
    text: "No experience needed for a tandem jump, a tandem flight or a first dive. We handle the training, the gear and the nerves.",
  },
};

const supportNotes = {
  1: {
    title: "Who runs your day",
    text: "Every booking goes to a licensed operator — a dropzone, a flying school, a dive centre or a mountain guide. We book the slot, brief you and stay reachable throughout.",
  },
  2: {
    title: "If the weather turns",
    text: "Nothing runs in unsafe conditions — not a load, not a launch, not a boat. If your slot is held you take the next window that day, or move to another date at no cost.",
  },
  3: {
    title: "Paying and cancelling",
    text: "No advance payment — you pay on the day. Most bookings can be moved or cancelled free up to 24 hours before your slot.",
  },
};

/* --- the numbers ---------------------------------------------------------- */
/* The old strip was four skydiving facts: dropzones, exit altitude, jumps
 * logged, safety record. Two of them are meaningless for a diver.
 *
 * Three of these four are counted from this database, so they stay true as the
 * catalogue grows. The fourth is the client's own claim, kept as it was and
 * flagged in docs/content-to-confirm.md — it was never verified here, and
 * broadening its label does not make it more or less true. */
const stats = {
  1: { number: "4", unit: "", label: "Adventures", icon: "compass" },
  2: { number: "5", unit: "", label: "Countries", icon: "pin" },
  3: { number: "25", unit: "K+", label: "Adventures logged", icon: "summit" },
  4: { number: "100", unit: "%", label: "Safety record", icon: "shield" },
};

/* ------------------------------------------------------------------------- */
const setSetting = db.prepare("UPDATE settings SET value = ? WHERE key = ?");
const setSection = db.prepare("UPDATE homepage_sections SET title = ?, subtitle = ? WHERE id = ?");
const setReason = db.prepare("UPDATE homepage_why_choose_us_reasons SET title = ?, text = ? WHERE id = ?");
const setNote = db.prepare("UPDATE homepage_support_notes SET title = ?, text = ? WHERE id = ?");

// The stats table has no icon column yet — the strip used to be numbers alone.
const statColumns = db.prepare("SELECT * FROM homepage_stats_items LIMIT 1").columns().map((c) => c.name);
if (!statColumns.includes("icon")) {
  db.prepare("ALTER TABLE homepage_stats_items ADD COLUMN icon TEXT").run();
}
const setStat = db.prepare(
  "UPDATE homepage_stats_items SET number = ?, unit = ?, label = ?, icon = ? WHERE id = ?"
);

let missing = [];
db.transaction(() => {
  for (const [key, value] of Object.entries(settings)) {
    const result = setSetting.run(value, key);
    if (result.changes === 0) missing.push(key);
  }
  for (const [id, s] of Object.entries(sections)) setSection.run(s.title, s.subtitle, id);
  for (const [id, r] of Object.entries(reasons)) setReason.run(r.title, r.text, Number(id));
  for (const [id, n] of Object.entries(supportNotes)) setNote.run(n.title, n.text, Number(id));
  for (const [id, s] of Object.entries(stats)) setStat.run(s.number, s.unit, s.label, s.icon, Number(id));
})();

if (missing.length) {
  console.log("settings keys that did not exist (nothing written):");
  missing.forEach((k) => console.log("  ", k));
}
console.log(`\nsettings updated : ${Object.keys(settings).length - missing.length}`);
console.log(`sections         : ${Object.keys(sections).length}`);
console.log(`trust blocks     : ${Object.keys(reasons).length + Object.keys(supportNotes).length}`);
console.log("\nstats:");
console.log(db.prepare("SELECT id, number, unit, label, icon FROM homepage_stats_items").all());
db.close();
