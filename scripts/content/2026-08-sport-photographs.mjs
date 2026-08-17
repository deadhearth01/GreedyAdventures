/* =============================================================================
 * ONE-OFF CONTENT CHANGE — the right sport in the picture
 * =============================================================================
 *   node scripts/content/2026-08-sport-photographs.mjs
 *
 * Every paragliding, diving and snowboarding product was illustrated with a
 * skydiving photograph, because those were the only photographs there were when
 * the products were written:
 *
 *   canopy-portrait.jpg   a round parachute canopy, standing in for a paraglider
 *   thailand.jpg          an aerial of the coast, standing in for a reef
 *   russia.jpg            a Russian dropzone, standing in for Gulmarg
 *
 * A paragliding course card showing a skydiving rig is worse than a placeholder:
 * it tells the reader we do not know the difference. The client's artwork covers
 * all three sports now, exported by scripts/media/build-artwork.sh.
 *
 * Two frames each, so a card and a detail gallery do not show the same picture:
 * the wide hero crop and the square card crop.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const db = new Database(path.resolve(import.meta.dirname, "../../content/greedy.sqlite"));

const PHOTOS = {
  2: [
    { file: "paragliding-flight.jpg", alt: "A paraglider above the Himalayan foothills" },
    { file: "paragliding-wing.jpg", alt: "A paraglider wing against layered ridgelines" },
  ],
  3: [
    { file: "scuba-reef.jpg", alt: "Divers over a shallow tropical reef" },
    { file: "scuba-divers.jpg", alt: "Two divers descending over coral" },
  ],
  4: [
    { file: "snowboarding-ride.jpg", alt: "A snowboarder carving through fresh snow" },
    { file: "snowboarding-trees.jpg", alt: "A snowboarder riding between snow-covered pines" },
  ],
};

const update = {
  experiences: db.prepare("UPDATE experiences SET images_json = ? WHERE id = ?"),
  courses: db.prepare("UPDATE courses SET images_json = ? WHERE id = ?"),
};

let changed = 0;
db.transaction(() => {
  for (const table of ["experiences", "courses"]) {
    const rows = db
      .prepare(`SELECT id, title, adventure_id FROM ${table} WHERE adventure_id IN (2, 3, 4)`)
      .all();

    for (const row of rows) {
      const photos = PHOTOS[row.adventure_id];
      if (!photos) continue;
      update[table].run(JSON.stringify(photos), row.id);
      console.log(`${table.padEnd(12)} adv${row.adventure_id}  ${row.title.slice(0, 46)}`);
      changed += 1;
    }
  }

  /* The three trips keep the photographs shot for them — a launch morning, a
     dive deck, the top of the gondola — which say "a week with other people"
     rather than "this sport exists". */
})();

console.log(`\n${changed} products repointed. Trips keep their own photographs.`);
db.close();
