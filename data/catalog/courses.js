/* =============================================================================
 * COURSES  —  the training products
 * =============================================================================
 * Mirrors the client's `courses` table. Migrated out of the old data/tours.js,
 * where AFF and the A-Licence were mixed in with the tandem jumps.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Main navigation ............... the "Learn" dropdown
 *   Homepage section 6 ............ the "Learn" block
 *   /learn ........................ every course, grouped by adventure
 *   /courses/<slug>-crs<id> ....... the full course page
 *   /adventures/skydiving-a1 ...... the courses block
 *   /destinations/pattaya-d1 ...... courses that run at that dropzone
 *
 * HOW A COURSE PAGE DIFFERS FROM AN EXPERIENCE PAGE
 *   A jump is a day. A course is a programme, so instead of an hour-by-hour
 *   itinerary it has:
 *     curriculum_json ..... the numbered stages of the course
 *     requirements_json ... what you need before you can start
 *   Everything else — images, included, excluded, FAQs — works the same way as
 *   experiences.js. Read the field guide at the top of that file.
 *
 * PRICES
 *   Same rule as everywhere: `price` is a plain number and `currency` decides
 *   the symbol. If a course sells in stages, put each stage in
 *   booking_options_json and leave `price` as the cheapest.
 * ========================================================================== */

import { STATUS } from "./_helpers";

const courses = [
  /* ------------------------------------------------------------------------ */
  {
    id: 1, // URL: /courses/aff-course-accelerated-freefall-crs1
    legacy_tour_id: 3,

    adventure_id: 1, // Skydiving
    destination_id: 1, // Pattaya Dropzone
    partner_id: 1,

    title: "AFF Course — Accelerated Freefall Solo Training",
    slug: "aff-course-accelerated-freefall",
    subtitle: "Seven levels from ground school to solo freefall",

    course_type: "AFF",
    level: "Beginner — no experience needed",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "7–10 days",
    duration_days: 10,

    price: 85800,
    currency: "THB",

    tag: "top rated",
    free_cancellation: false,
    cancellation_policy:
      "Course fees are refundable up to 14 days before the start date, minus the deposit.",

    languages_json: ["English", "Hindi"],

    images_json: [
      { file: "aff-student.jpg", alt: "AFF student in freefall with instructors" },
      { file: "ground-school.jpg", alt: "Ground school classroom session" },
      { file: "student-freefall-instructors.jpg", alt: "Two instructors holding a student in freefall" },
    ],

    short_description:
      "How you learn to jump on your own. Ground school, then seven progressive freefall levels.",

    overview:
      "AFF is how you learn to jump on your own. Over roughly a week you go from ground school to supervised solo freefall: seven levels, each with a briefing, a jump and a debrief. Levels 1–3 have two instructors holding you in freefall, then they let go. By the end you are exiting alone, controlling your own body position and flying your own canopy.",

    snapshots_json: [
      "Course length: 7–10 days",
      "7 AFF levels + ground school",
      "Solo freefall by level 4",
      "Instructor debrief after every jump",
    ],

    highlights_json: [
      "Ground school covering gear, emergencies and canopy control",
      "Seven progressive freefall levels with video debriefs",
      "Two instructors on levels 1–3, then supervised solo",
      "Counts toward your USPA A-License",
    ],

    // The numbered stages shown on the course page.
    curriculum_json: [
      {
        title: "Ground school",
        text: "Around six hours covering the gear, the aircraft, body position, canopy control and emergency procedures. You cannot jump until this is signed off.",
      },
      {
        title: "Levels 1–3 — two instructors",
        text: "Two instructors hold you through the exit and freefall while you work on stability, altitude awareness and pulling on your own.",
      },
      {
        title: "Levels 4–5 — one instructor",
        text: "One instructor flies with you. Turns, forward movement and controlled recovery from instability.",
      },
      {
        title: "Levels 6–7 — solo exits",
        text: "You exit on your own, fly the dive plan and land it. The instructor is there to observe, not to hold on.",
      },
      {
        title: "Debrief after every jump",
        text: "Video review with your instructor after each level, so you know exactly what to fix on the next one.",
      },
    ],

    // What you need before you can start.
    requirements_json: [
      "18 or over with photo ID",
      "Able to meet the dropzone's weight limit — ask us if you are unsure",
      "Reasonable general fitness; no medical clearance needed for most people",
      "Enough time in country to allow for weather delays",
    ],

    included_json: [
      "Full ground school (around 6 hours)",
      "7 AFF jumps with instructors",
      "Gear rental for the duration of the course",
      "Video debrief after each level",
      "Logbook and progression card",
    ],

    excluded_json: [
      "USPA membership and licence fees",
      "Accommodation and food",
      "Re-jumps if a level needs repeating",
    ],

    faqs_json: [
      {
        question: "What happens if I fail a level?",
        answer:
          "You repeat it. That is completely normal and not a failure — levels can be repeated at a reduced rate.",
      },
      {
        question: "How long does it actually take?",
        answer:
          "Seven to ten days for most people. Weather and load availability are the variables, not you.",
      },
      {
        question: "Do I need to have done a tandem first?",
        answer:
          "No, but most people have. It takes the edge off the first exit.",
      },
      {
        question: "Does this get me a licence?",
        answer:
          "AFF is the first part. The A-Licence course adds the consolidation jumps, packing class and exam needed to actually hold the licence.",
      },
    ],

    important_info_json: {
      "Before you book": [
        "Allow buffer days — weather stops jumping more often than anything else.",
        "Tell us your weight in advance so we can confirm gear availability.",
      ],
      "Not suitable for": [
        "Under 18s",
        "Anyone outside the dropzone's weight limits",
      ],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Levels can be repeated at a reduced rate if you need another go — that is normal, not a failure.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 1,

    seo_title: "AFF Skydiving Course in Thailand — Accelerated Freefall Training",
    seo_description:
      "Seven-level AFF course at Pattaya Dropzone. Ground school to solo freefall in 7–10 days.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 2, // URL: /courses/a-license-course-uspa-certification-crs2
    legacy_tour_id: 4,

    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,

    title: "A License Course — Full USPA Certification",
    slug: "a-license-course-uspa-certification",
    subtitle: "From never having jumped to cleared to jump solo, worldwide",

    course_type: "A-Licence",
    level: "Beginner to licensed",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "3–4 weeks",
    duration_days: 28,

    price: 155800,
    currency: "THB",

    tag: "LIKELY TO SELL OUT",
    free_cancellation: false,
    cancellation_policy:
      "Course fees are refundable up to 14 days before the start date, minus the deposit.",

    languages_json: ["English", "Hindi"],

    images_json: [
      { file: "student-solo.jpg", alt: "Student on a solo jump" },
      { file: "student-solo-3.jpg", alt: "Student under canopy" },
      { file: "student-landing.jpg", alt: "Student landing at the dropzone" },
    ],

    short_description:
      "Everything in AFF plus the consolidation jumps, packing class and exam needed to hold a USPA A-Licence.",

    overview:
      "Everything in the AFF course plus the consolidation jumps, coaching and checks needed to walk away with a USPA A-License. That means 25 jumps, the A-License proficiency card signed off, water training, packing class and the written exam. This is the full path from never having jumped to being cleared to jump solo at dropzones worldwide.",

    snapshots_json: [
      "Course length: 3–4 weeks",
      "25 jumps minimum",
      "USPA A-License on completion",
      "Packing class included",
    ],

    highlights_json: [
      "Ground school, 7 AFF levels and 18 consolidation jumps",
      "A-License proficiency card signed off by an instructor",
      "Packing class so you can pack your own main",
      "Written exam prep and check dive",
    ],

    curriculum_json: [
      {
        title: "Ground school and AFF levels 1–7",
        text: "The complete AFF programme — everything covered in the standalone AFF course.",
      },
      {
        title: "Consolidation jumps",
        text: "Eighteen further jumps building the skills on the A-Licence proficiency card: turns, tracking, docking and accuracy.",
      },
      {
        title: "Packing class",
        text: "Learn to pack your own main. Required for the licence and it saves you money for the rest of your jumping life.",
      },
      {
        title: "Water training",
        text: "Standard USPA requirement — what to do if you land in water.",
      },
      {
        title: "Written exam and check dive",
        text: "The exam, then a check dive with an instructor to sign the card off.",
      },
    ],

    requirements_json: [
      "18 or over with photo ID",
      "Able to meet the dropzone's weight limit",
      "Three to four clear weeks in country",
      "Comfortable swimming — water training is part of the licence",
    ],

    included_json: [
      "Everything in the AFF course",
      "18 consolidation and coach jumps",
      "Packing class and gear handling",
      "Water training and written exam",
      "USPA A-License paperwork",
    ],

    excluded_json: [
      "USPA membership fee",
      "Accommodation and food",
      "Your own gear",
    ],

    faqs_json: [
      {
        question: "How many jumps is it in total?",
        answer: "Twenty-five minimum, which is the USPA requirement for the A-Licence.",
      },
      {
        question: "Can I do AFF first and decide later?",
        answer:
          "Yes. Plenty of people do AFF, go home, and come back for the consolidation jumps. It costs a little more overall.",
      },
      {
        question: "Is the licence valid outside Thailand?",
        answer:
          "A USPA A-Licence is recognised at dropzones worldwide. Some countries want a conversion — ask us about the one you are heading to.",
      },
      {
        question: "What if the weather eats my three weeks?",
        answer:
          "It happens. Pattaya jumps year round, which is exactly why we run the course there — but build in buffer days.",
      },
    ],

    important_info_json: {
      "Before you book": [
        "Block out three to four full weeks.",
        "USPA membership is separate and is paid directly to USPA.",
      ],
      "Not suitable for": [
        "Under 18s",
        "Anyone who cannot swim — water training is required",
      ],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Most students finish in three to four weeks depending on weather and load availability.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 2,

    seo_title: "USPA A-License Course in Thailand — Full Skydiving Certification",
    seo_description:
      "Complete A-Licence course at Pattaya Dropzone: AFF, 25 jumps, packing class, water training and exam.",
  },

  /* ---------------------------------------------------------------------------
   * TO ADD A THIRD COURSE (licence renewal, coaching, canopy piloting, or the
   * paragliding courses the client's plan mentions), copy a block above, give
   * it the next free id and set adventure_id to the right adventure.
   *
   * TODO (client): the homepage currently advertises "Licence Renewal",
   * "Coach Jumps" and "Canopy Piloting" as categories, but there are no course
   * pages behind them. Either send the details so they can be built, or those
   * categories should come off the homepage.
   * ------------------------------------------------------------------------ */
];

export default courses;
