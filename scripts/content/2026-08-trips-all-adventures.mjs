/* =============================================================================
 * ONE-OFF CONTENT CHANGE — adventure trips for all four adventures
 * =============================================================================
 *   node scripts/content/2026-08-trips-all-adventures.mjs
 *
 * The Featured adventure trips section carried three trips, all of them
 * skydiving. A section that says "adventure trips" and then lists three
 * skydiving camps teaches people that the other three adventures are
 * decoration. This adds one trip each for paragliding, scuba and snowboarding,
 * built on destinations that already exist in the catalogue.
 *
 * PLACEHOLDERS. Dates, prices and seat counts are indicative and the card
 * images are frames pulled from the stock footage. All of it is listed in
 * docs/content-to-confirm.md and has to be replaced with the operator's real
 * dates and the client's own photographs before launch.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const db = new Database(path.resolve(import.meta.dirname, "../../content/greedy.sqlite"));

const trips = [
  {
    id: 4,
    adventure_id: 2, // paragliding
    destination_id: 6, // Bir Billing
    partner_id: null,
    title: "Bir Billing Flying Week",
    slug: "bir-billing-flying-week",
    subtitle: "A week in the Himalayan foothills, flying the world's best-known site",
    trip_type: "Camp",
    level: "P1 students and rated pilots",
    location_display: "Bir Billing, Himachal Pradesh",
    duration_label: "7 days",
    start_date: "2026-10-10",
    end_date: "2026-10-17",
    price: 44000,
    currency: "THB",
    max_people: 10,
    seats_available: 10,
    tag: "",
    free_cancellation: 0,
    cancellation_policy:
      "Deposit is non-refundable. Balance refundable up to 30 days before departure.",
    languages_json: ["English", "Hindi"],
    images_json: [
      { file: "paragliding-trip.jpg", alt: "A paraglider above the Himalayan foothills" },
    ],
    short_description:
      "Seven days flying Bir Billing in the autumn window, with a guide on the hill and retrieves included.",
    overview:
      "October is the season everyone waits for at Bir — long, stable days and the clearest views of the Dhauladhar range you will get all year. You fly with a guide on the hill each morning, land at Bir, and get driven back to launch. Pilots working towards their P1 fly supervised; rated pilots go cross-country when the day allows.",
    highlights_json: [
      "Guided flights in the best window of the season",
      "Retrieves from the landing field included every day",
      "P1 students and rated pilots on the same trip",
      "Evening debriefs over dinner in Bir",
    ],
    itinerary_json: [
      { title: "Day 1 — Arrival", text: "Arrive in Bir, gear check, and a briefing on the site and the weather pattern." },
      { title: "Days 2–6 — Flying", text: "Morning drive to launch, guided flights, retrieve back to Bir. Cross-country attempts for rated pilots when conditions allow." },
      { title: "Day 7 — Departure", text: "A last morning flight if the window holds, then transfers." },
    ],
    included_json: [
      "Guided flying for the week",
      "Daily transfers to launch and retrieves",
      "Site briefing and evening debriefs",
      "Greedy Adventures support throughout",
    ],
    excluded_json: ["International flights", "Accommodation", "Food and drinks", "Wing and harness rental"],
    faqs_json: [
      { question: "Do I need my own wing?", answer: "No, but rental is not included. We arrange it locally and it is billed separately." },
      { question: "What if the weather does not fly?", answer: "Bir is reliable in October, but nothing is guaranteed. Non-flying days are used for ground handling and theory." },
    ],
    important_info_json: {
      "Before you book": [
        "Bring your logbook and any rating you hold.",
        "Travel insurance covering paragliding is required.",
      ],
      "Not suitable for": ["Complete beginners — take a tandem or the P1 course first"],
    },
    note: "Dates and pricing are confirmed with you on WhatsApp before you book flights.",
    sort_order: 2,
    seo_title: "Bir Billing Flying Week — Paragliding Trip",
    seo_description:
      "Seven days flying Bir Billing in the October window with Greedy Adventures. Guided flights, retrieves included.",
  },

  {
    id: 5,
    adventure_id: 3, // scuba
    destination_id: 7, // Koh Tao
    partner_id: null,
    title: "Koh Tao Dive Week",
    slug: "koh-tao-dive-week",
    subtitle: "Certification and fun dives on the island that teaches the world",
    trip_type: "Camp",
    level: "Beginners and certified divers",
    location_display: "Koh Tao, Thailand",
    duration_label: "7 days",
    start_date: "2026-09-05",
    end_date: "2026-09-12",
    price: 32000,
    currency: "THB",
    max_people: 8,
    seats_available: 8,
    tag: "",
    free_cancellation: 0,
    cancellation_policy:
      "Deposit is non-refundable. Balance refundable up to 30 days before departure.",
    languages_json: ["English", "Thai"],
    images_json: [
      { file: "scuba-trip.jpg", alt: "Divers over a reef with tropical fish" },
    ],
    short_description:
      "A week on Koh Tao — Open Water certification for beginners, and guided dives on the outer sites for everyone else.",
    overview:
      "Koh Tao certifies more divers than almost anywhere on earth, and the reason is the water: warm, calm and shallow enough to learn in. Beginners come away with an Open Water certification. Certified divers spend the week on the sites people fly here for — Chumphon Pinnacle, Southwest, Sail Rock when the boat runs.",
    highlights_json: [
      "Open Water certification included for beginners",
      "Guided dives on the outer pinnacles for certified divers",
      "Small groups — eight people, never more",
      "Nitrox and photography available as add-ons",
    ],
    itinerary_json: [
      { title: "Day 1 — Arrival", text: "Ferry to Koh Tao, kit fitting and a briefing over dinner." },
      { title: "Days 2–4 — In the water", text: "Confined water and the first open water dives for students; outer sites for certified divers." },
      { title: "Days 5–6 — The pinnacles", text: "Chumphon and Southwest, with a Sail Rock day if the boat runs." },
      { title: "Day 7 — Departure", text: "A last morning dive, then the ferry back." },
    ],
    included_json: [
      "All dives listed on the itinerary",
      "Tanks, weights and full kit rental",
      "Certification fees for Open Water students",
      "Boat trips and a divemaster in the water",
    ],
    excluded_json: ["International flights", "Accommodation", "Food and drinks", "Nitrox and speciality courses"],
    faqs_json: [
      { question: "Can I come if I have never dived?", answer: "Yes. Beginners do the Open Water course and finish the week certified." },
      { question: "Is there a medical?", answer: "You fill in a standard medical questionnaire. Some answers need a doctor's sign-off, so tell us early." },
    ],
    important_info_json: {
      "Before you book": [
        "Tell us about any ear, sinus or lung condition before you pay.",
        "Travel insurance covering diving to 30 m is required.",
      ],
      "Not suitable for": [
        "Anyone flying within 24 hours of the last dive",
        "Anyone who cannot swim 200 m unaided",
      ],
    },
    note: "Dates and pricing are confirmed with you on WhatsApp before you book flights.",
    sort_order: 3,
    seo_title: "Koh Tao Dive Week — Scuba Diving Trip",
    seo_description:
      "A week diving Koh Tao with Greedy Adventures. Open Water certification for beginners, outer pinnacles for certified divers.",
  },

  {
    id: 6,
    adventure_id: 4, // snowboarding
    destination_id: 8, // Gulmarg
    partner_id: null,
    title: "Gulmarg Powder Week",
    slug: "gulmarg-powder-week",
    subtitle: "The Himalayan snow people plan a whole season around",
    trip_type: "Camp",
    level: "Confident intermediates and above",
    location_display: "Gulmarg, Kashmir",
    duration_label: "7 days",
    start_date: "2027-01-23",
    end_date: "2027-01-30",
    price: 58000,
    currency: "THB",
    max_people: 8,
    seats_available: 8,
    tag: "",
    free_cancellation: 0,
    cancellation_policy:
      "Deposit is non-refundable. Balance refundable up to 45 days before departure.",
    languages_json: ["English", "Hindi"],
    images_json: [
      { file: "snowboarding-trip.jpg", alt: "A snowboarder carving through fresh snow between pines" },
    ],
    short_description:
      "A week riding Gulmarg in the January window, with a local guide, gondola passes and avalanche kit included.",
    overview:
      "Gulmarg's gondola is the highest lift-served terrain in the world, and January is when the snow is deepest. You ride with a guide who knows which aspects are holding and which to leave alone. Avalanche kit is included and you are shown how to use it on day one — this is real mountain terrain, not a groomed resort.",
    highlights_json: [
      "Riding the highest lift-served terrain anywhere",
      "Local guide who reads the snowpack daily",
      "Gondola passes and avalanche kit included",
      "Small group — eight riders, one guide",
    ],
    itinerary_json: [
      { title: "Day 1 — Arrival and safety", text: "Transfer from Srinagar, kit issue, and an avalanche transceiver session." },
      { title: "Days 2–6 — Riding", text: "Gondola laps and guided lines, chosen each morning on what the snowpack is doing." },
      { title: "Day 7 — Departure", text: "A last morning if conditions allow, then the transfer back to Srinagar." },
    ],
    included_json: [
      "Gondola passes for the week",
      "Local mountain guide",
      "Avalanche transceiver, probe and shovel",
      "Transfers from and to Srinagar",
    ],
    excluded_json: ["International flights", "Accommodation", "Food and drinks", "Board and boot rental"],
    faqs_json: [
      { question: "How good do I need to be?", answer: "Comfortable riding ungroomed snow all day. Gulmarg is not the place to learn." },
      { question: "What if there is no snow?", answer: "January is the most reliable window, but mountains are mountains. Low-snow days are ridden lower down." },
    ],
    important_info_json: {
      "Before you book": [
        "Travel insurance covering off-piste riding is required, and it is checked.",
        "Bring your own board and boots if you have them — rental in Gulmarg is limited.",
      ],
      "Not suitable for": [
        "Beginners and anyone who has only ridden groomed runs",
        "Anyone unwilling to carry and use avalanche kit",
      ],
    },
    note: "Dates and pricing are confirmed with you on WhatsApp before you book flights.",
    sort_order: 4,
    seo_title: "Gulmarg Powder Week — Snowboarding Trip",
    seo_description:
      "A week riding Gulmarg with Greedy Adventures. Guided lines, gondola passes and avalanche kit included.",
  },
];

const columns = [
  "id", "adventure_id", "destination_id", "partner_id", "title", "slug", "subtitle",
  "trip_type", "level", "location_display", "duration_label", "start_date", "end_date",
  "price", "currency", "max_people", "seats_available", "departures_json", "tag",
  "free_cancellation", "cancellation_policy", "languages_json", "images_json",
  "short_description", "overview", "highlights_json", "itinerary_json", "included_json",
  "excluded_json", "faqs_json", "important_info_json", "booking_options_json",
  "add_ons_json", "note", "status", "is_featured", "sort_order", "seo_title", "seo_description",
];

const statement = db.prepare(`
  INSERT OR REPLACE INTO group_trips (${columns.join(", ")})
  VALUES (${columns.map((c) => "@" + c).join(", ")})
`);

db.transaction(() => {
  for (const trip of trips) {
    // One departure per trip, matching its own dates — the detail page reads
    // departures rather than the top-level start/end.
    const row = {
      ...trip,
      departures_json: JSON.stringify([
        {
          id: 1,
          start_date: trip.start_date,
          end_date: trip.end_date,
          seats_available: trip.seats_available,
          price: trip.price,
        },
      ]),
      booking_options_json: "[]",
      add_ons_json: "[]",
      status: "active",
      is_featured: 1,
    };
    // Everything named *_json goes in as text; better-sqlite3 will not bind objects.
    for (const key of Object.keys(row)) {
      if (key.endsWith("_json") && typeof row[key] !== "string") {
        row[key] = JSON.stringify(row[key]);
      }
    }
    statement.run(row);
  }
})();

// Skydiving keeps the first slot; the rest follow so the four adventures
// alternate rather than clustering.
db.prepare("UPDATE group_trips SET sort_order = 1 WHERE id = 1").run();
db.prepare("UPDATE group_trips SET sort_order = 5 WHERE id = 2").run();
db.prepare("UPDATE group_trips SET sort_order = 6 WHERE id = 3").run();

console.log(
  db.prepare(`
    SELECT g.id, g.title, a.name AS adventure, g.sort_order
    FROM group_trips g JOIN adventures a ON a.id = g.adventure_id
    ORDER BY g.sort_order
  `).all()
);
db.close();
