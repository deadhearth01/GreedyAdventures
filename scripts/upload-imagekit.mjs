/* ---------------------------------------------------------------------------
 * Bulk-upload the photograph folders to ImageKit.
 *
 *   npm run images:upload -- --dry-run     list what would go, send nothing
 *   npm run images:upload                  upload
 *
 * The private key is read from the environment and never printed. Put it in
 * dev/.env.local, which .gitignore already covers:
 *
 *   IMAGEKIT_PRIVATE_KEY=private_xxxxxxxx
 *
 * Re-runs are safe. Every file goes up with overwrite=true and
 * useUniqueFileName=false, so a second run replaces rather than making
 * `1_AbC123.jpg` twins — which matters because the URL the loader builds is
 * derived from the path on disk and has to stay predictable.
 *
 * .webp is included, which looks redundant given that ImageKit's f-auto
 * negotiates the output format itself. It is not: 57 files under editorial/
 * exist only as webp and have no jpg twin, and the components reference the
 * .webp path directly. Uploading the jpg masters alone would 404 them.
 *
 * The tidier end state is to point those components at jpg and drop the 369
 * webp twins that do have one, which is a change to the components rather
 * than to this script.
 * ------------------------------------------------------------------------ */

import { readFile } from "node:fs/promises";
import { readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const IMG = path.join(ROOT, "public", "img");

// Kept in step with lib/imagekitLoader.js — same four folders, same order.
const FOLDERS = ["client", "adventures", "blog", "editorial"];
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// Free plan caps an image upload at 25MB. Checked rather than assumed, because
// the failure arrives as an opaque 400 halfway through a long run.
const MAX_BYTES = 25 * 1024 * 1024;

const UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload";
const CONCURRENCY = 4;

const dryRun = process.argv.includes("--dry-run");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (EXTENSIONS.has(path.extname(entry).toLowerCase())) out.push(full);
  }
  return out;
}

function collect() {
  const files = [];
  for (const folder of FOLDERS) {
    const dir = path.join(IMG, folder);
    if (!existsSync(dir)) {
      console.warn(`skip ${folder}/ — not on disk`);
      continue;
    }
    files.push(...walk(dir));
  }
  return files.sort();
}

async function upload(file, auth) {
  // "/client/sq/1.jpg" — the path the loader will rebuild from src.
  const relative = path.relative(IMG, file);
  const body = new FormData();
  const bytes = await readFile(file);

  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `${relative} is ${(bytes.length / 1024 / 1024).toFixed(1)}MB, over the 25MB free-plan limit`
    );
  }

  body.set("file", new Blob([bytes]), path.basename(file));
  body.set("fileName", path.basename(file));
  body.set("folder", `/${path.dirname(relative)}`);
  body.set("useUniqueFileName", "false");
  body.set("overwrite", "true");

  const response = await fetch(UPLOAD_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}` },
    body,
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${relative} — ${response.status} ${detail.slice(0, 200)}`);
  }

  return { relative, bytes: bytes.length };
}

async function main() {
  const files = collect();
  const total = files.reduce((sum, f) => sum + statSync(f).size, 0);

  console.log(
    `${files.length} files, ${(total / 1024 / 1024).toFixed(1)}MB across ${FOLDERS.join(", ")}`
  );

  const oversized = files.filter((f) => statSync(f).size > MAX_BYTES);
  if (oversized.length) {
    console.error(`\n${oversized.length} file(s) over the 25MB free-plan limit:`);
    for (const f of oversized) console.error(`  ${path.relative(IMG, f)}`);
    process.exit(1);
  }

  if (dryRun) {
    for (const f of files) console.log(`  /${path.relative(IMG, f)}`);
    console.log("\ndry run — nothing sent");
    return;
  }

  const key = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!key) {
    console.error(
      "IMAGEKIT_PRIVATE_KEY is not set. Put it in dev/.env.local and run again."
    );
    process.exit(1);
  }
  const auth = Buffer.from(`${key}:`).toString("base64");

  let done = 0;
  const failures = [];
  const queue = [...files];

  async function worker() {
    for (let file = queue.shift(); file; file = queue.shift()) {
      try {
        const { relative } = await upload(file, auth);
        done += 1;
        process.stdout.write(`\r${done}/${files.length}  ${relative}`.padEnd(90));
      } catch (error) {
        failures.push(error.message);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  process.stdout.write("\n");

  if (failures.length) {
    console.error(`\n${failures.length} failed:`);
    for (const f of failures) console.error(`  ${f}`);
    process.exit(1);
  }

  console.log(`uploaded ${done} files`);
}

main();
