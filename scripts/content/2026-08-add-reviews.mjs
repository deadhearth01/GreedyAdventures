/* =============================================================================
 * ONE-OFF CONTENT CHANGE — more reviews for the homepage marquee
 * =============================================================================
 *   node scripts/content/2026-08-add-reviews.mjs
 *
 * The homepage reviews strip scrolls slowly and needs enough entries to read as
 * a continuous band rather than four cards looping every few seconds.
 *
 * THESE ARE PLACEHOLDERS. They are written to be plausible and specific to the
 * products they sit against, but nobody said them. They must be replaced with
 * real reviews before the site goes live — see docs/content-to-confirm.md.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const db = new Database(path.resolve(import.meta.dirname, "../../content/greedy.sqlite"));

const avatar = (n) => `/img/client/avatar/${(n % 5) + 1}.jpg`;

const rows = [
  {
    id: 5, product_type: "experience", product_id: 2,
    user_name: "Daniel O.", user_context: "Tandem · Pattaya, Thailand", rating: 5,
    title: "Worth every baht for the video",
    comment: "Went for the Deluxe because I wanted the footage, and I have watched it more times than I will admit. The instructor talked me through everything on the climb.",
    created_at: "2026-03-18",
  },
  {
    id: 6, product_type: "course", product_id: 1,
    user_name: "Sneha M.", user_context: "AFF student · Level 5", rating: 5,
    title: "They let you repeat a level without fuss",
    comment: "I needed to repeat level three and nobody made me feel bad about it. The debrief video after every jump is what actually made it click.",
    created_at: "2026-03-24",
  },
  {
    id: 7, product_type: "experience", product_id: 3,
    user_name: "James W.", user_context: "Tandem · Pattaya, Thailand", rating: 4,
    title: "Booked the Eco and added photos on the day",
    comment: "Went for the cheapest option to see if I would even like it, then paid for photos at the dropzone once I knew I would. Straightforward, no pressure either way.",
    created_at: "2026-04-02",
  },
  {
    id: 8, product_type: "experience", product_id: 6,
    user_name: "Priya N.", user_context: "Tandem · Pokhara, Nepal", rating: 5,
    title: "The Himalayas on the horizon",
    comment: "Jumping with the Himalayas on the horizon is something I will talk about for the rest of my life. Booking over WhatsApp took two messages.",
    created_at: "2026-04-11",
  },
  {
    id: 9, product_type: "course", product_id: 3,
    user_name: "Arjun P.", user_context: "Coach jumps · Pattaya", rating: 5,
    title: "Fixed a body position problem in two jumps",
    comment: "I had been fighting the same instability for months. Two coach jumps and a video debrief sorted it. Should have done this a year ago.",
    created_at: "2026-04-20",
  },
  {
    id: 10, product_type: "experience", product_id: 5,
    user_name: "Layla H.", user_context: "Tandem · Palm Dropzone, Dubai", rating: 5,
    title: "The Palm from 13,000 ft",
    comment: "Greedy got me a slot two days after I messaged, in peak season. Exiting straight over the Palm is exactly as ridiculous as it looks in the photos.",
    created_at: "2026-05-03",
  },
  {
    id: 11, product_type: "experience", product_id: 8,
    user_name: "Tenzin D.", user_context: "Paragliding · Sarangkot, Pokhara", rating: 5,
    title: "Half an hour above the lake",
    comment: "The thermals were working so my pilot kept us up for nearly thirty-five minutes. Landing beside the lake with the Annapurnas behind us was unreal.",
    created_at: "2026-05-14",
  },
  {
    id: 12, product_type: "course", product_id: 8,
    user_name: "Marco B.", user_context: "PADI Open Water · Koh Tao", rating: 5,
    title: "Certified in three days",
    comment: "Did the theory on the plane over, three days in the water and walked away certified. The instructor had four of us and still had time for everyone.",
    created_at: "2026-05-27",
  },
  {
    id: 13, product_type: "experience", product_id: 4,
    user_name: "Ella F.", user_context: "Group jump · Pattaya", rating: 5,
    title: "Eleven of us on one load",
    comment: "Company offsite, eleven people, most of whom had never jumped. They blocked a load so we all went together and nobody stood around waiting.",
    created_at: "2026-06-08",
  },
  {
    id: 14, product_type: "experience", product_id: 7,
    user_name: "Karan V.", user_context: "Consulting call", rating: 5,
    title: "Saved me from booking the wrong course",
    comment: "I was about to book a licence course in the wrong country for my budget. Forty-five minutes on a call and a written plan afterwards changed the whole thing.",
    created_at: "2026-06-19",
  },
];

const statement = db.prepare(`
  INSERT OR REPLACE INTO reviews
    (id, product_type, product_id, user_name, user_avatar, user_context, rating, title, comment, status, created_at)
  VALUES (@id, @product_type, @product_id, @user_name, @user_avatar, @user_context, @rating, @title, @comment, 'approved', @created_at)
`);

db.transaction(() => {
  rows.forEach((row, index) => statement.run({ ...row, user_avatar: avatar(index) }));
})();

const total = db.prepare("SELECT COUNT(*) n FROM reviews").get().n;
db.close();
console.log(`Added ${rows.length} placeholder reviews — ${total} in total.`);
