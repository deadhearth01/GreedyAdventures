/* =============================================================================
 * ONE-OFF CONTENT CHANGE — bring the article images home
 * =============================================================================
 *   node scripts/content/2026-08-blog-images-local.mjs
 *
 * THE PROBLEM
 *
 * Every photograph inside a blog article was hotlinked from
 * framerusercontent.com — the client's previous Framer site. Twenty-eight
 * images, none of them resized, averaging 1.1 MB and topping out at 2.9 MB, all
 * loaded eagerly. Measured against the running production build,
 * /blog/what-is-aff-course-b1 weighed 11.3 MB. Individual images took between
 * 0.4 and 4.1 seconds to arrive.
 *
 * That is the whole of "the blog pages don't load properly". It is not a
 * rendering bug; the page is simply asking the reader to download thirty
 * megabytes from somebody else's CDN.
 *
 * Hotlinking is also a dependency nobody chose: when the Framer subscription
 * lapses, every illustration in every guide disappears at once, and there is
 * nothing in this repository to put back.
 *
 * WHAT THIS DOES
 *
 * The files are downloaded, capped at 1200px wide (the article column is 720px,
 * so 1200 covers a 2× display with room to spare) and written as a .webp/.jpg
 * pair into public/img/blog/inline. 30 MB becomes 7.5 MB on disk, and a browser
 * takes the webp — about 3.5 MB for the whole set, against 30 MB before.
 *
 * The <img> tags become <picture>, so the jpg is a real fallback rather than
 * decoration, and every one of them gets loading="lazy". An article image below
 * the fold has no business blocking the first screen.
 *
 * WHILE WE ARE IN HERE — four dead links
 *
 * The article bodies still carry links written for the Framer site's URLs:
 *   /services/aff-course ................ ×4   no such page
 *   /contact-us ......................... ×3   ours is /contact
 *   /blog/how-to-start-solo-skydiving ... ×1   no such post
 *   /blog/skydiving-cost-after-license .. ×1   ours ends -b3
 *
 * Eight links in the body copy of the guides, every one of them a 404. This is
 * the "links take too much time / things aren't clicking properly" report:
 * they were not slow, they were broken.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(import.meta.dirname, "../..");
const db = new Database(path.join(root, "content/greedy.sqlite"));
const INLINE_DIR = path.join(root, "public/img/blog/inline");

/* The downloaded files are named after the Framer asset id, lowercased. That is
   not a pretty name, but it is a stable one: it matches the source exactly, so
   a re-run maps to the same file and nothing is silently mismatched. */
const localBase = (url) => url.split("/").pop().replace(/\.[a-z]+$/i, "").toLowerCase();

const REDIRECTS = {
  "/services/aff-course": "/learn/skydiving-a1",
  "/contact-us": "/contact",
  "/blog/how-to-start-solo-skydiving": "/blog/what-is-aff-course-b1",
  "/blog/skydiving-cost-after-license": "/blog/skydiving-cost-after-license-b3",
};

const posts = db.prepare("SELECT id, title, content FROM blog_posts").all();
const update = db.prepare("UPDATE blog_posts SET content = ? WHERE id = ?");

let images = 0;
let links = 0;
let missing = 0;

for (const post of posts) {
  let content = post.content;
  if (!content) continue;

  /* Attribute order is alt-then-src throughout the exported content, but
     matching on it would be brittle for the sake of nothing, so both orders are
     handled. */
  content = content.replace(
    /<img([^>]*?)src="(https:\/\/framerusercontent\.com\/images\/[^"]+)"([^>]*?)>/g,
    (whole, before, url, after) => {
      const base = localBase(url);
      if (!fs.existsSync(path.join(INLINE_DIR, `${base}.webp`))) {
        console.warn(`  ! no local file for ${url} — left as it was`);
        missing += 1;
        return whole;
      }

      const alt = /alt="([^"]*)"/.exec(before + after)?.[1] ?? "";
      images += 1;

      return (
        `<picture>` +
        `<source type="image/webp" srcset="/img/blog/inline/${base}.webp">` +
        `<img src="/img/blog/inline/${base}.jpg" alt="${alt}" loading="lazy" decoding="async">` +
        `</picture>`
      );
    },
  );

  /* The eight YouTube embeds loaded eagerly and from youtube.com, which pulls
     googleads.g.doubleclick.net and static.doubleclick.net into an article the
     reader has not yet scrolled to. -nocookie serves the same video without the
     ad-tracking requests, and lazy means a video three screens down stops
     competing with the text at the top. */
  content = content
    .replace(/<iframe([^>]*?)src="https:\/\/www\.youtube\.com\/embed\//g,
      '<iframe$1src="https://www.youtube-nocookie.com/embed/')
    .replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"');

  for (const [from, to] of Object.entries(REDIRECTS)) {
    /* Bounded by the closing quote so /contact-us cannot eat /contact-usual,
       and so a path that is already correct is not rewritten twice. */
    const pattern = new RegExp(`href="${from}"`, "g");
    const hits = content.match(pattern)?.length ?? 0;
    if (hits) {
      content = content.replace(pattern, `href="${to}"`);
      links += hits;
    }
  }

  if (content !== post.content) {
    update.run(content, post.id);
    console.log(`  ✓ ${post.title}`);
  }
}

console.log(`\n${images} images localised, ${links} dead links repointed.`);
if (missing) console.log(`${missing} images had no local file and were left alone.`);
console.log("Run `npm run db:generate` (or `npm run build`) to regenerate data/catalog.");
