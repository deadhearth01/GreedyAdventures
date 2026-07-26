/**
 * Imports the client's photo library (docs/skydiving_photos) into
 * public/img/client, exporting each shot at the three fixed aspect ratios the
 * theme uses so cards never end up different heights:
 *
 *   <slug>.jpg      3:2 landscape — blog cards, banners, wide slots
 *   sq/<slug>.jpg   1:1           — tour cards (.ratio-1:1)
 *   pt/<slug>.jpg   3:4 portrait  — city / destination cards
 *
 * Run: node scripts/import-photos.mjs
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";

const SRC = path.resolve("../docs/skydiving_photos");
const OUT = path.resolve("public/img/client");

// Published slug per source file, named after what is in the frame.
const MAP = {
  "001_apex_skydive_gearing-up.webp": "gearing-up",
  "002_apex_skydive_hero.webp": "hero",
  "003_apex_skydive_instrcutor-with-customer.webp": "instructor-with-customer",
  "004_apex_skydive_jump-after-exit.webp": "jump-after-exit",
  "005_apex_skydive_jump-post-exit.webp": "jump-post-exit",
  "006_apex_skydive_plane.webp": "plane",
  "007_apex_skydive_student-solo.webp": "student-solo",
  "008_apex_skydive_student-with-instructors.webp": "student-with-instructors",
  "009_apex_skydive_tandem-with-sea-view.webp": "tandem-sea-view",
  "010_apex_skydive_team.webp": "team",
  "011_codes_wingsuit.jpeg": "wingsuit",
  "013_greedy_adventures_website_wingsuit-thumbnail.jpg": "wingsuit-thumb",
  "014_codes_dubai-palm-skydive.jpeg": "dubai-palm",
  "015_codes_pokhara-skydive.jpeg": "pokhara",
  "017_codes_dubai-palm-skydive.jpg": "dubai-palm-2",
  "018_codes_pokhara-skydive.jpg": "pokhara-2",
  "019_codes_skydive.jpeg": "freefall-wide",
  "020_codes_started_skydiving.jpg": "started-skydiving",
  "021_firstchat_skydive.jpg": "first-chat",
  "030_codes_pokhra-skydive.png": "pokhara-3",
  "031_greedy_adventures_website_aff-student.jpg": "aff-student",
  "032_greedy_adventures_website_belly-formation.jpg": "belly-formation",
  "034_greedy_adventures_website_dropzone.jpg": "dropzone",
  "035_greedy_adventures_website_ground-school.jpg": "ground-school",
  "036_greedy_adventures_website_student-solo-3.jpg": "student-solo-3",
  "037_skydive_india_collab_tandem.jpg": "tandem-india",
  "039_skydive_india_collab_greedy_adventures_x_skydive_india.jpg": "collab-skydive-india",
  "040_skydive_india_collab_instructor-portrait.jpg": "instructor-portrait",
  "043_skydive-guides_DJI_20260613121440_0198_D.jpg": "aerial-1",
  "044_skydive-guides_DJI_20260613124639_0208_D.jpg": "aerial-2",
  "045_skydive-guides_DJI_20260613125600_0215_D.jpg": "aerial-3",
  "046_skydive-guides_DSC07844.jpg": "canopy-portrait",
  "047_skydive-guides_IMG_6110.jpg": "jumper-portrait",
  "048_skydive-guides_community.jpg": "community",
  "049_skydive-guides_lifestyle.jpg": "lifestyle",
  "050_skydive-guides_matt-teaching.jpg": "instructor-teaching",
  "051_skydive-guides_russia-from-heic.jpg": "russia",
  "052_skydive-guides_thailand.jpg": "thailand",
  "053_greedy_adventures_website_wingsuit-flight.png": "wingsuit-flight",
  "054_greedy_adventures_website_dropzone_plane.png": "dropzone-plane",
  "056_greedy_adventures_website_aff-student-with-instructor-mock-up.png": "aff-student-with-instructor",
  "057_greedy_adventures_website_belly-formation-2.png": "belly-formation-2",
  "058_greedy_adventures_website_student-in-freefall-with-instructors-2.png": "student-freefall-instructors",
  "059_greedy_adventures_website_student-landing.png": "student-landing",
  "060_greedy_adventures_website_student-on-ground-before-going-up-2.png": "before-boarding",
  "062_skydive_india_collab_greedy-adventures-working-laptop.png": "consulting",
  "067_skydive-guides_formation_jump.png": "formation-jump",
  "068_skydive-guides_packing_your_gear.png": "packing-gear",
  "069_skydive-guides_rigs.png": "rigs",
  "070_skydive-guides_russia-trip-hero-placeholder.png": "russia-trip",
  "071_skydive-guides_what-is-aff-course-aff-course-thumbnail.png": "aff-course",
  "072_skydive-guides_what-is-aff-course-ground-school.png": "ground-school-2",
  "073_skydive-guides_image_7.png": "canopy-tall",
  "Snapshot_202412341_131284.png": "snapshot",
};

const VARIANTS = [
  { dir: "", w: 1500, h: 1000 },
  { dir: "sq", w: 1100, h: 1100 },
  { dir: "pt", w: 900, h: 1200 },
];

const run = async () => {
  for (const v of VARIANTS) fs.mkdirSync(path.join(OUT, v.dir), { recursive: true });

  const files = fs
    .readdirSync(SRC)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();

  let dsc = 0;
  const slugs = [];
  for (const f of files) {
    let slug = MAP[f];
    if (!slug) {
      slug = /^DSC/i.test(f)
        ? `shot-${String(++dsc).padStart(2, "0")}`
        : f.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    }
    slugs.push(slug);
    for (const v of VARIANTS) {
      await sharp(path.join(SRC, f))
        .rotate()
        .resize({ width: v.w, height: v.h, fit: "cover", position: sharp.strategy.attention })
        .jpeg({ quality: 78, mozjpeg: true })
        .toFile(path.join(OUT, v.dir, `${slug}.jpg`));
    }
  }
  console.log(`imported ${files.length} photos × ${VARIANTS.length} ratios`);
  console.log(slugs.join("\n"));
};

run();
