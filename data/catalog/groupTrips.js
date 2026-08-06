/* =============================================================================
 * ADVENTURE TRIPS  —  the multi-day camps and boogies
 * =============================================================================
 * Mirrors the client's `group_trips` table. The client's plan calls these
 * "Adventure Trips" on the site, so that is the wording used everywhere in the
 * interface; the file keeps the schema's name so the two line up later.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Main navigation ...................... the "Adventure Trips" link
 *   Homepage section 5 ................... "Featured adventure trips"
 *   /adventure-trips ..................... index, soonest departure first
 *   /adventure-trips/<slug>-gt<id> ....... the full trip page
 *   /adventures/skydiving-a1 ............. trips block
 *
 * DATES — READ THIS BEFORE EDITING
 *   The client's schema gives each trip ONE start_date and ONE end_date, which
 *   would mean duplicating the whole trip every time it runs again. Instead
 *   each trip here carries a `departures_json` list, and `start_date` /
 *   `end_date` are kept as the next departure so the shape still matches the
 *   schema exactly.
 *
 *   Add a new run by adding one line to departures_json:
 *     { id: 3, start_date: "2027-02-10", end_date: "2027-02-17",
 *       seats_available: 8, price: 42000 }
 *
 *   Past departures are hidden automatically — no need to delete them.
 *   A departure with its own `price` overrides the trip's headline price, so a
 *   peak-season run can cost more without duplicating the trip.
 *
 * ⚠ READ BEFORE LAUNCH
 *   These trips are live so the Adventure Trips page is a working, editable
 *   page — but the dates, seat counts and prices below have not been confirmed
 *   by the client. Every one of them is a placeholder. Change them here and the
 *   listing, the detail page and the homepage all follow.
 * ========================================================================== */

import { STATUS } from "./_helpers";

const groupTrips = [
  /* ------------------------------------------------------------------------ */
  {
    id: 1, // URL: /adventure-trips/thailand-skydiving-camp-gt1
    adventure_id: 1, // Skydiving
    destination_id: 1, // Pattaya Dropzone
    partner_id: 1,

    title: "Thailand Skydiving Camp",
    slug: "thailand-skydiving-camp",
    subtitle: "A week of jumping, coaching and evenings on the coast",

    trip_type: "Camp",
    level: "Licensed jumpers and AFF students",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "7 days",

    // Next departure. Kept in sync with the first upcoming entry below.
    start_date: "2026-11-14",
    end_date: "2026-11-21",

    price: 38000, // per person, cheapest departure
    currency: "THB",

    max_people: 12,
    seats_available: 12,

    // Every run of this trip. See the note at the top of the file.
    departures_json: [
      { id: 1, start_date: "2026-11-14", end_date: "2026-11-21", seats_available: 12, price: 38000 },
      { id: 2, start_date: "2027-01-16", end_date: "2027-01-23", seats_available: 12, price: 38000 },
    ],

    tag: "",
    free_cancellation: false,
    cancellation_policy: "Deposit is non-refundable. Balance refundable up to 30 days before departure.",

    languages_json: ["English", "Hindi"],

    images_json: [
      { file: "community.jpg", alt: "Jumpers at the dropzone between loads" },
      { file: "formation-jump.jpg", alt: "Formation jump" },
      { file: "belly-formation.jpg", alt: "Belly formation in freefall" },
    ],

    short_description:
      "A week at Pattaya with coached jumps, evening debriefs and the whole group on the same loads.",

    overview:
      "A week of jumping with the same group every day. Coached loads for licensed jumpers, AFF progression for students, and evening debriefs over dinner. We block loads so the group flies together rather than being scattered across the manifest.",

    highlights_json: [
      "Coached jumps with the whole group on the same loads",
      "Evening video debriefs",
      "AFF students and licensed jumpers on the same camp",
      "Airport transfers and accommodation help included",
    ],

    itinerary_json: [
      { title: "Day 1 — Arrival", text: "Arrive, gear check, dropzone tour and a briefing over dinner." },
      { title: "Days 2–6 — Jumping", text: "Coached loads through the day, video debriefs in the evening." },
      { title: "Day 7 — Last loads and departure", text: "Morning loads, group photos and departures." },
    ],

    included_json: [
      "Jump tickets as listed on the itinerary",
      "Coaching and video debriefs",
      "Gear rental for the week",
      "Airport transfers",
    ],

    excluded_json: [
      "International flights",
      "Accommodation",
      "Food and drinks",
      "Additional jump tickets beyond the itinerary",
    ],

    faqs_json: [
      {
        question: "Do I need a licence to come?",
        answer:
          "No. AFF students and licensed jumpers both come on this camp — you just follow a different programme during the day.",
      },
      {
        question: "How many jumps do I get?",
        answer: "The exact number is on the itinerary for each departure, and extra tickets can be bought at the dropzone.",
      },
      {
        question: "Is accommodation included?",
        answer:
          "No, but we book a block at a hotel near the dropzone and you can take a room in it.",
      },
    ],

    important_info_json: {
      "Before you book": [
        "Bring your logbook and licence if you have one.",
        "Travel insurance covering skydiving is your responsibility.",
      ],
      "Not suitable for": ["Complete beginners who have not booked AFF alongside the camp"],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Dates and pricing are confirmed with you on WhatsApp before you book flights.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 1,

    seo_title: "Thailand Skydiving Camp — Week-Long Jump Trip",
    seo_description:
      "A week of coached jumping at Pattaya Dropzone with Greedy Adventures. Students and licensed jumpers welcome.",

    // TODO (client) — BLOCKING: real dates, seat counts, per-person price and
    // how many jump tickets are included.
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 2, // URL: /adventure-trips/pokhara-himalayan-jump-week-gt2
    adventure_id: 1,
    destination_id: 3, // Pokhara Dropzone
    partner_id: 3,

    title: "Pokhara Himalayan Jump Week",
    slug: "pokhara-himalayan-jump-week",
    subtitle: "A seasonal window with the Annapurna range on the horizon",

    trip_type: "Seasonal camp",
    level: "Licensed jumpers, and tandems by arrangement",
    location_display: "Pokhara Dropzone, Nepal",

    duration_label: "6 days",

    start_date: "2026-10-10",
    end_date: "2026-10-16",

    price: 120000,
    currency: "THB",

    max_people: 8,
    seats_available: 8,

    departures_json: [
      { id: 1, start_date: "2026-10-10", end_date: "2026-10-16", seats_available: 8, price: 120000 },
    ],

    tag: "",
    free_cancellation: false,
    cancellation_policy:
      "Seasonal trip — deposit non-refundable, balance refundable up to 45 days before departure.",

    languages_json: ["English", "Hindi"],

    images_json: [
      { file: "pokhara.jpg", alt: "The Annapurna range above Pokhara" },
      { file: "pokhara-2.jpg", alt: "Mountains on the climb to altitude" },
      { file: "pokhara-3.jpg", alt: "Phewa Lake from the air" },
    ],

    short_description:
      "Six days in Pokhara during the seasonal jumping window, with the Himalayas on every load.",

    overview:
      "The Pokhara window is short and the slots are few. This trip books the group in for the season, handles the dropzone side, and leaves you the days between loads to be in one of the better places on earth to be stuck waiting for weather.",

    highlights_json: [
      "Himalayan peaks at eye level on every climb",
      "Landing beside Phewa Lake",
      "Small group — eight people maximum",
      "Rest days built in for weather",
    ],

    itinerary_json: [
      { title: "Day 1 — Arrival in Pokhara", text: "Arrive, acclimatise, gear check and briefing." },
      { title: "Days 2–5 — Jumping window", text: "Loads whenever the weather opens up. Rest days in between." },
      { title: "Day 6 — Departure", text: "Final loads if the weather allows, then departures." },
    ],

    included_json: [
      "Jump tickets as listed on the itinerary",
      "Gear rental",
      "Airport transfers in Pokhara",
      "Oxygen on the climb",
    ],

    excluded_json: [
      "International flights",
      "Accommodation",
      "Trekking permits",
      "Food and drinks",
    ],

    faqs_json: [
      {
        question: "What if the weather closes the whole window?",
        answer:
          "It can. Rest days are built into the itinerary for exactly that reason, and unused jump tickets are refunded.",
      },
      {
        question: "Can a non-jumper come along?",
        answer: "Yes — plenty of people bring someone. They pay a reduced trip rate.",
      },
    ],

    important_info_json: {
      "Before you book": [
        "Bring your logbook and licence.",
        "Altitude and cold are both factors here — dress for it.",
      ],
      "Not suitable for": ["Anyone without medical clearance for altitude, if in doubt"],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Dates and pricing are confirmed with you on WhatsApp before you book flights.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 2,

    seo_title: "Pokhara Himalayan Jump Week — Skydiving Trip to Nepal",
    seo_description:
      "Six-day seasonal skydiving trip to Pokhara, Nepal, with the Annapurna range on every load.",

    // TODO (client) — BLOCKING: confirm the seasonal window, seat count and price.
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 3, // URL: /adventure-trips/russia-summer-boogie-gt3
    adventure_id: 1,
    destination_id: 4, // Kolomna Dropzone
    partner_id: 4,

    title: "Russia Summer Boogie",
    slug: "russia-summer-boogie",
    subtitle: "Cheap tickets, big loads, long days",

    trip_type: "Boogie",
    level: "Licensed jumpers only",
    location_display: "Kolomna Dropzone, Russia",

    duration_label: "8 days",

    start_date: "2027-07-04",
    end_date: "2027-07-11",

    price: 65000,
    currency: "THB",

    max_people: 15,
    seats_available: 15,

    departures_json: [
      { id: 1, start_date: "2027-07-04", end_date: "2027-07-11", seats_available: 15, price: 65000 },
    ],

    tag: "",
    free_cancellation: false,
    cancellation_policy: "Deposit non-refundable. Balance refundable up to 30 days before departure.",

    languages_json: ["English", "Hindi", "Russian"],

    images_json: [
      { file: "russia.jpg", alt: "Dropzone in Russia" },
      { file: "russia-trip.jpg", alt: "Group on a boogie trip" },
      { file: "belly-formation-2.jpg", alt: "Formation jump" },
    ],

    short_description:
      "Eight days of high-volume jumping at Kolomna, where jump tickets cost a fraction of what they do elsewhere.",

    overview:
      "Where our licensed jumpers go to put real numbers in the logbook. Long summer days, big aircraft, cheap tickets and organised loads every day. This is a jumping trip, not a sightseeing trip.",

    highlights_json: [
      "Low-cost jump tickets — the reason the trip exists",
      "Organised loads every day",
      "Long summer daylight hours",
      "Russian-speaking coordination on the ground",
    ],

    itinerary_json: [
      { title: "Day 1 — Arrival and gear check", text: "Arrive, gear check, dropzone registration." },
      { title: "Days 2–7 — Jumping", text: "Organised loads from morning until the light goes." },
      { title: "Day 8 — Departure", text: "Morning loads and departures." },
    ],

    included_json: [
      "Dropzone registration and manifest coordination",
      "Airport transfers",
      "Gear rental if needed",
    ],

    excluded_json: [
      "International flights and visa",
      "Accommodation",
      "Jump tickets (paid at the dropzone — this is what keeps the trip cheap)",
      "Food and drinks",
    ],

    faqs_json: [
      {
        question: "Why are jump tickets not included?",
        answer:
          "Because you pay dropzone rates directly, which is far cheaper than us bundling them. Budget for as many jumps as you want to do.",
      },
      {
        question: "Do I need a visa?",
        answer:
          "Almost certainly. Sort it early — this is the one thing that catches people out on this trip.",
      },
      {
        question: "Is this suitable for a new A-Licence holder?",
        answer:
          "Yes, and it is one of the cheapest ways to build jump numbers after your licence.",
      },
    ],

    important_info_json: {
      "Before you book": [
        "Visa processing takes time — start early.",
        "Bring your licence, logbook and third-party insurance.",
      ],
      "Not suitable for": ["Students", "Anyone without a valid licence"],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Dates and pricing are confirmed with you on WhatsApp before you book flights.",

    status: STATUS.ACTIVE,
    is_featured: false,
    sort_order: 3,

    seo_title: "Russia Summer Boogie — Skydiving Trip to Kolomna",
    seo_description:
      "Eight days of high-volume jumping at Kolomna Dropzone for licensed jumpers.",

    // TODO (client) — BLOCKING: confirm dates, seats, trip price and what the
    // dropzone charges per jump ticket.
  },
];

export default groupTrips;
