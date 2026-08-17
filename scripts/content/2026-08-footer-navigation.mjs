/* =============================================================================
 * ONE-OFF CONTENT CHANGE — footer navigation that matches the site
 * =============================================================================
 *   node scripts/content/2026-08-footer-navigation.mjs
 *
 * The footer was inherited from the template and had drifted from the routes
 * that exist. Three faults:
 *
 *   1. The four adventure pages and the four Learn subpages — eight real pages —
 *      appeared nowhere. The navbar reaches Learn's four through a dropdown and
 *      the adventures only through a card on the homepage, so for anyone
 *      arriving on an inner page they were unreachable.
 *   2. "Our Dropzones" pointed at /destinations, which now covers dive sites,
 *      launch sites and a ski resort as well.
 *   3. Terms, Privacy and Cancellations were three separate links to the same
 *      page — and the copyright row underneath already lists all three.
 *
 * The columns below are the site as it actually is: what you can do, how to
 * book or learn it, and who we are.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const db = new Database(path.resolve(import.meta.dirname, "../../content/greedy.sqlite"));

const columns = [
  {
    id: 1,
    title: "Adventures",
    // The four sports, each to its own page. These are the pages the client
    // said the site was not giving enough weight to; the footer is on every
    // page, so this is the one place they are always one click away.
    links: [
      { id: 1, label: "Skydiving", href: "/adventures/skydiving-a1" },
      { id: 2, label: "Paragliding", href: "/adventures/paragliding-a2" },
      { id: 3, label: "Scuba diving", href: "/adventures/scuba-diving-a3" },
      { id: 4, label: "Snowboarding", href: "/adventures/snowboarding-a4" },
      { id: 5, label: "All adventures", href: "/adventures" },
    ],
  },
  {
    id: 2,
    title: "Book and learn",
    links: [
      { id: 1, label: "Book an experience", href: "/book" },
      { id: 2, label: "Courses", href: "/learn" },
      { id: 3, label: "Adventure trips", href: "/adventure-trips" },
      { id: 4, label: "Where we go", href: "/destinations" },
      { id: 5, label: "Shop", href: "/shop" },
    ],
  },
  {
    id: 3,
    title: "Company",
    links: [
      { id: 1, label: "About us", href: "/about" },
      { id: 2, label: "Guides and stories", href: "/blog" },
      { id: 3, label: "Contact", href: "/contact" },
      { id: 4, label: "Help centre", href: "/help-center" },
      { id: 5, label: "Work with us", href: "/become-expert" },
    ],
  },
];

const update = db.prepare(
  "UPDATE navigation_footer_columns SET title = ?, links = ? WHERE id = ?"
);

db.transaction(() => {
  for (const column of columns) {
    update.run(column.title, JSON.stringify(column.links), column.id);
  }
})();

for (const row of db.prepare("SELECT * FROM navigation_footer_columns ORDER BY id").all()) {
  console.log(`\n${row.title}`);
  JSON.parse(row.links).forEach((l) => console.log(`  ${l.label.padEnd(22)} ${l.href}`));
}
db.close();
