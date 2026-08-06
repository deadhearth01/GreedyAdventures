/* =============================================================================
 * EXPERIENCES  —  the bookable jumps
 * =============================================================================
 * Mirrors the client's `experiences` table. This is the migration of the old
 * data/tours.js, split into three files: the jumps live here, the training
 * lives in courses.js, and the multi-day camps live in groupTrips.js.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Homepage section 4 ............... "Featured experiences" cards
 *                                       (anything with is_featured: true)
 *   /experiences/<slug>-e<id> ........ the full detail page
 *   /book/skydiving-in-thailand-a1-c1  the filtered booking list
 *   /adventures/skydiving-a1 ......... experiences block
 *   /destinations/pattaya-d1 ......... everything at that dropzone
 *
 * WHICH FIELD DRAWS WHICH PART OF THE DETAIL PAGE
 *   images_json .......... the gallery / slider at the top
 *   overview ............. the paragraph under "Overview"
 *   snapshots_json ....... the four grey chips (duration, altitude, etc.)
 *   highlights_json ...... the ticked "Highlights" list
 *   included_json ........ green ticks under "What's included"
 *   excluded_json ........ red crosses under "Not included"
 *   itinerary_json ....... the numbered "How the day runs" timeline
 *   faqs_json ............ the accordion near the bottom
 *   important_info_json .. the grey "Important information" panel
 *   note ................. the small italic line under the price
 *   booking_options_json . the pick-one price choices (see below)
 *   add_ons_json ......... optional paid extras
 *
 * PRICES AND VARIATIONS
 *   `price` is the headline price — a plain number, no commas, no symbol. The
 *   currency symbol comes from `currency`, so 14000 + "THB" renders as ฿14,000.
 *
 *   If something sells at more than one price, put those in
 *   `booking_options_json` and leave `price` as the cheapest. Cards then show
 *   "from ฿9,500" automatically. Anything optional and extra goes in
 *   `add_ons_json` instead — those never affect the headline price.
 *
 * CARRIED OVER FROM THE OLD FILE
 *   `legacy_tour_id` records which row of data/tours.js this came from, so the
 *   old /tour-single/<id> links can be redirected to the new URL.
 *   `numberOfReviews` and `delayAnimation` were dropped: review counts now come
 *   from reviews.js, and animation delay is a display detail that belongs in
 *   the component, not the content.
 * ========================================================================== */

import { STATUS } from "./_helpers";

const experiences = [
  /* ------------------------------------------------------------------------ */
  {
    id: 1, // URL: /experiences/sea-view-skydiving-vip-package-e1
    legacy_tour_id: 1,

    adventure_id: 1, // Skydiving
    destination_id: 1, // Pattaya Dropzone
    partner_id: 1,

    title: "Sea View Skydiving VIP Package — 13,000 ft Tandem",
    slug: "sea-view-skydiving-vip-package",
    subtitle: "Personal cameraman, edited video, the full sea-view exit",

    experience_type: "Tandem Skydiving", // groups products on listing pages
    level: "No experience needed",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "3–4 hours at the dropzone",
    duration_hours: 4,

    price: 14000,
    currency: "THB",

    tag: "best seller", // small badge on the card. "" for no badge.
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before your slot.",

    languages_json: ["English", "Hindi", "Thai"],

    images_json: [
      { file: "tandem-sea-view.jpg", alt: "Tandem pair exiting over the Gulf of Thailand" },
      { file: "jump-post-exit.jpg", alt: "Freefall seconds after exit" },
      { file: "aerial-2.jpg", alt: "The coastline from 13,000 feet" },
    ],

    short_description:
      "The full sea-view experience with a personal cameraman flying alongside you and an edited highlight video afterwards.",

    overview:
      "The full sea-view experience. You exit at 13,000 feet over the Gulf of Thailand with a personal cameraman flying alongside you, freefall for around sixty seconds, then glide back over the coastline under canopy. You leave with an edited highlight video, instructor-POV footage and high-resolution photos — the reason most people pick this package for a proposal or a milestone.",

    snapshots_json: [
      "At the dropzone: 3–4h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Free cancellation",
    ],

    highlights_json: [
      "Personal cameraman flying with you, plus instructor handy-cam",
      "Professionally edited highlight video and high-res photos",
      "Exit at 13,000 ft with the Gulf of Thailand on the horizon",
      "Free Greedy Adventures gift and certificate of completion",
    ],

    included_json: [
      "Tandem jump from 13,000 ft with a USPA-certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video from the instructor",
      "Personal cameraman with cinematic angles",
      "Professionally edited video and high-resolution photos",
      "Certificate of completion and a Greedy Adventures gift",
    ],

    excluded_json: [
      "Hotel transfers to the dropzone",
      "Food and drinks",
      "Travel insurance",
    ],

    itinerary_json: [
      {
        title: "Arrival and check-in",
        text: "Arrive at the dropzone, sign in and meet the team. Bring photo ID.",
      },
      {
        title: "Safety briefing and gear fitting",
        text: "Your instructor walks you through the exit, the freefall body position and the landing, then fits your harness.",
      },
      {
        title: "Boarding and the climb",
        text: "Board the aircraft with your instructor and cameraman. The climb to 13,000 feet takes around fifteen minutes.",
      },
      {
        title: "Exit and freefall",
        text: "Around sixty seconds of freefall over the Gulf, with your cameraman flying alongside.",
      },
      {
        title: "Canopy flight and landing",
        text: "Five to seven minutes under canopy along the coastline, then a soft landing back at the dropzone.",
      },
      {
        title: "Video, photos and certificate",
        text: "Your footage is edited while you debrief. You leave with the video, the photos and your certificate.",
      },
    ],

    faqs_json: [
      {
        question: "Do I need any experience?",
        answer:
          "No. This is a tandem jump — you are harnessed to a USPA-certified instructor who flies the whole thing. The briefing covers everything you need to know.",
      },
      {
        question: "How long does the whole thing take?",
        answer:
          "Plan for three to four hours at the dropzone. The jump itself is quick; the time goes on briefing, waiting for your load and editing your video.",
      },
      {
        question: "What happens if the weather turns?",
        answer:
          "Jumps only run in safe conditions. If the weather closes in you are moved to the next available slot, or refunded if you cannot stay.",
      },
      {
        question: "Are there age or weight limits?",
        answer:
          "You must be 18 or older with valid ID, and the tandem weight limit is 100 kg. If you are close to the limit, message us before booking and we will confirm harness fit.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "Bring photo ID — you cannot jump without it.",
        "Wear trainers and comfortable clothes; no sandals or loose jewellery.",
        "Eat something light beforehand. Do not jump hungover.",
      ],
      "Not suitable for": [
        "Anyone under the influence of alcohol or drugs",
        "Recent scuba divers — leave at least 24 hours between diving and jumping",
        "Anyone outside the dropzone's age or weight limits",
      ],
    },

    // Pick-one price choices. Empty means the headline price is the only price.
    booking_options_json: [],

    // Optional paid extras, added on the day. Never change the headline price.
    add_ons_json: [],

    note: "Official price 17,050 THB — 14,000 THB through Greedy Adventures.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 1,

    seo_title: "Sea View Skydiving VIP Package — Pattaya, Thailand",
    seo_description:
      "Tandem skydive from 13,000 ft over the Gulf of Thailand with a personal cameraman and an edited highlight video.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 2,
    legacy_tour_id: 2,

    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,

    title: "Sea View Skydiving DELUXE Package — Video & Photos",
    slug: "sea-view-skydiving-deluxe-package",
    subtitle: "The one most first-timers book",

    experience_type: "Tandem Skydiving",
    level: "No experience needed",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "3–4 hours at the dropzone",
    duration_hours: 4,

    price: 12500,
    currency: "THB",

    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before your slot.",

    languages_json: ["English", "Hindi", "Thai"],

    images_json: [
      { file: "instructor-with-customer.jpg", alt: "Instructor briefing a first-time jumper" },
      { file: "thailand.jpg", alt: "The Gulf of Thailand from the aircraft" },
      { file: "jump-after-exit.jpg", alt: "Tandem pair in freefall" },
    ],

    short_description:
      "Same 13,000 ft exit and same sixty seconds of freefall as the VIP, with video and photos from the instructor's cameras.",

    overview:
      "The middle package, and the one most first-timers book. Same 13,000 ft exit and same sixty seconds of freefall as the VIP, with instructor-mounted cameras capturing the whole jump. You get the video and the photos without the second cameraman flying alongside, which keeps the price down.",

    snapshots_json: [
      "At the dropzone: 3–4h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Free cancellation",
    ],

    highlights_json: [
      "Video and photos from the instructor's handy-cam",
      "Sea-view exit over the Gulf of Thailand",
      "Same altitude and freefall time as the VIP package",
      "No experience needed — the instructor flies the jump",
    ],

    included_json: [
      "Tandem jump from 13,000 ft with a USPA-certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video and photos",
      "Certificate of completion",
    ],

    excluded_json: [
      "Personal cameraman (VIP package only)",
      "Edited highlight video",
      "Hotel transfers to the dropzone",
    ],

    itinerary_json: [
      { title: "Arrival and check-in", text: "Sign in at the dropzone and meet your instructor. Bring photo ID." },
      { title: "Safety briefing and gear fitting", text: "Exit position, freefall body position and landing, then your harness is fitted." },
      { title: "Boarding and the climb", text: "Around fifteen minutes to reach 13,000 feet." },
      { title: "Exit and freefall", text: "Roughly sixty seconds of freefall over the Gulf, filmed on the instructor's cameras." },
      { title: "Canopy flight and landing", text: "Five to seven minutes under canopy, then a soft landing." },
      { title: "Video and certificate", text: "Collect your footage and your certificate before you leave." },
    ],

    faqs_json: [
      {
        question: "How is this different from the VIP package?",
        answer:
          "Same aircraft, same altitude, same instructors. The VIP adds a second cameraman flying alongside you and a professionally edited highlight video.",
      },
      {
        question: "Do I get the video the same day?",
        answer: "Yes — the footage is handed over before you leave the dropzone.",
      },
      {
        question: "Can I upgrade on the day?",
        answer:
          "If a cameraman is free, yes. Tell us in advance if you think you might want to, and we will keep a slot.",
      },
      {
        question: "What if the weather is bad?",
        answer:
          "You are moved to the next available slot, or refunded if you cannot stay in town.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "Bring photo ID.",
        "Wear trainers and comfortable clothes.",
        "Arrive at least fifteen minutes before your slot.",
      ],
      "Not suitable for": [
        "Anyone under the influence of alcohol or drugs",
        "Anyone who has been scuba diving in the last 24 hours",
      ],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Official price 15,400 THB — 12,500 THB through Greedy Adventures.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 2,

    seo_title: "Sea View Skydiving DELUXE Package — Video & Photos, Pattaya",
    seo_description:
      "Tandem skydive from 13,000 ft over the Gulf of Thailand with video and photos included.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 3,
    legacy_tour_id: 5,

    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,

    title: "Sea View Skydiving ECO Package — The First Jump",
    slug: "sea-view-skydiving-eco-package",
    subtitle: "The cheapest way to find out what freefall feels like",

    experience_type: "Tandem Skydiving",
    level: "No experience needed",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "About 3 hours at the dropzone",
    duration_hours: 3,

    price: 9500,
    currency: "THB",

    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before your slot.",

    languages_json: ["English", "Thai"],

    images_json: [
      { file: "tandem-india.jpg", alt: "Tandem jumper in freefall" },
      { file: "freefall-wide.jpg", alt: "Freefall over the coastline" },
    ],

    short_description:
      "The straightforward first jump. Same aircraft, same instructors, same sea view — no cameras, no extras.",

    overview:
      "The straightforward first jump. Same aircraft, same instructors and the same sea view — you exit at 13,000 feet, freefall for around sixty seconds and fly the coastline under canopy. No cameras, no extras: the cheapest way to find out what freefall actually feels like.",

    snapshots_json: [
      "At the dropzone: 3h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Free cancellation",
    ],

    highlights_json: [
      "The lowest-priced way to make your first jump",
      "Same altitude and instructors as the other packages",
      "Sea-view exit over the Gulf of Thailand",
      "Add video and photos on the day if you change your mind",
    ],

    included_json: [
      "Tandem jump from 13,000 ft with a USPA-certified instructor",
      "Full safety briefing and gear fitting",
      "Certificate of completion",
    ],

    excluded_json: [
      "Video and photos",
      "Personal cameraman",
      "Hotel transfers to the dropzone",
    ],

    itinerary_json: [
      { title: "Arrival and check-in", text: "Sign in at the dropzone. Bring photo ID." },
      { title: "Safety briefing and gear fitting", text: "Everything you need to know, then your harness is fitted." },
      { title: "Boarding and the climb", text: "Around fifteen minutes to 13,000 feet." },
      { title: "Exit and freefall", text: "Roughly sixty seconds of freefall over the Gulf of Thailand." },
      { title: "Canopy flight and landing", text: "Five to seven minutes under canopy, then a soft landing." },
      { title: "Certificate", text: "Collect your certificate before you leave." },
    ],

    faqs_json: [
      {
        question: "Is the jump itself any different from the more expensive packages?",
        answer:
          "No. Same aircraft, same altitude, same instructors, same sixty seconds. The difference is only whether it is filmed.",
      },
      {
        question: "Can I add video later?",
        answer:
          "Yes — you can add video and photos at the dropzone on the day, if a camera slot is free.",
      },
      {
        question: "Can I use my own GoPro?",
        answer:
          "No. Dropzones do not allow unlicensed jumpers to carry cameras, for safety reasons.",
      },
      {
        question: "What should I wear?",
        answer: "Trainers and comfortable clothes. No sandals, no loose jewellery.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "Bring photo ID.",
        "Wear trainers and comfortable clothes.",
        "Eat something light beforehand.",
      ],
      "Not suitable for": [
        "Anyone under the influence of alcohol or drugs",
        "Anyone who has been scuba diving in the last 24 hours",
      ],
    },

    booking_options_json: [],

    // Example of the add-on shape: real, and mentioned in the note below.
    add_ons_json: [
      {
        id: 1,
        label: "Handy-cam video and photos",
        // price: null means the site shows "price on the day" instead of a
        // number. TODO (client): send the real add-on price and put it here.
        price: null,
        currency: "THB",
        note: "Added at the dropzone, subject to a camera slot being free.",
      },
    ],

    note: "Video and photos can be added at the dropzone if you decide you want them.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 3,

    seo_title: "Sea View Skydiving ECO Package — First Tandem Jump, Pattaya",
    seo_description:
      "The lowest-priced tandem skydive at Pattaya Dropzone. Exit at 13,000 ft over the Gulf of Thailand.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 4,
    legacy_tour_id: 6,

    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,

    title: "Group Adventure — Squads, Stags & Corporate Jumps",
    slug: "group-adventure-squads-stags-corporate",
    subtitle: "Your whole group on the same load",

    experience_type: "Group Skydiving",
    level: "No experience needed",
    location_display: "Pattaya Dropzone, Thailand",

    duration_label: "4–5 hours at the dropzone",
    duration_hours: 5,

    price: 9900, // per jumper — see booking_options_json
    currency: "THB",

    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 48 hours before the booked date.",

    languages_json: ["English", "Hindi", "Thai"],

    images_json: [
      { file: "community.jpg", alt: "Group of jumpers at the dropzone" },
      { file: "team.jpg", alt: "Team photo on the landing area" },
      { file: "collab-skydive-india.jpg", alt: "Group jump" },
    ],

    short_description:
      "We block a load so your group jumps together instead of being split across the day.",

    overview:
      "For squads, stag parties and company offsites. We block a load so your group jumps together instead of being split across the day, and we handle the running order so nobody is standing around. Groups of eight or more get a dedicated ground coordinator and a group photo session on the landing area.",

    snapshots_json: [
      "At the dropzone: 4–5h",
      "Minimum 6 jumpers",
      "Dedicated load",
      "Group photos included",
    ],

    highlights_json: [
      "Your group jumps on the same load, back to back",
      "Dedicated ground coordinator for groups of eight or more",
      "Group photo session after everyone has landed",
      "Per-person pricing that drops as the group grows",
    ],

    included_json: [
      "Tandem jump for each jumper with a USPA-certified instructor",
      "Group safety briefing",
      "Dedicated load scheduling",
      "Group photos on the landing area",
    ],

    excluded_json: [
      "Individual video packages",
      "Transport to the dropzone",
      "Food and drinks",
    ],

    itinerary_json: [
      { title: "Group arrival", text: "Everyone checks in together. One briefing for the whole group." },
      { title: "Running order", text: "We set the jump order with you so nobody is left waiting around." },
      { title: "Loads", text: "Your group jumps back to back on blocked loads." },
      { title: "Group photos", text: "Photo session on the landing area once everyone is down." },
    ],

    faqs_json: [
      {
        question: "What is the minimum group size?",
        answer: "Six jumpers. Below that we book you as individuals on the standard packages.",
      },
      {
        question: "Does everyone have to jump?",
        answer:
          "No. Non-jumpers are welcome to come along and watch from the landing area at no charge.",
      },
      {
        question: "Can we add video for some people and not others?",
        answer: "Yes — video packages are per person and can be added on the day.",
      },
      {
        question: "How do we get the group rate?",
        answer:
          "Message us on WhatsApp with your group size and dates and we will confirm the per-person rate.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "Everyone needs photo ID.",
        "Book at least a week ahead so we can block the loads.",
        "Tell us in advance about anyone close to the weight limit.",
      ],
      "Not suitable for": [
        "Groups under six jumpers",
        "Anyone under the influence of alcohol or drugs",
      ],
    },

    // Pick-one variations. Only the published rate is listed, because the
    // group tiers have never been written down anywhere — the old site just
    // said "message us for a quote".
    //
    // TODO (client): send the actual per-person rates by group size and they
    // become extra entries here, e.g.
    //   { id: 2, label: "8–11 jumpers",  price: ????, currency: "THB",
    //     note: "Per jumper, includes a ground coordinator" },
    // Cards then switch to "from ฿…" on their own. Do not guess these numbers.
    booking_options_json: [
      {
        id: 1,
        label: "6 or more jumpers",
        price: 9900,
        currency: "THB",
        note: "Per jumper",
        is_default: true,
      },
    ],

    add_ons_json: [],

    note: "Tell us your group size on WhatsApp and we will quote the per-person rate.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 4,

    seo_title: "Group Skydiving — Squads, Stags & Corporate Jumps, Pattaya",
    seo_description:
      "Book a dedicated load for your group at Pattaya Dropzone. Minimum six jumpers, per-person rates.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 5,
    legacy_tour_id: 7,

    adventure_id: 1,
    destination_id: 2, // Palm Dropzone, Dubai
    partner_id: 2,

    title: "Skydive Dubai — Tandem Jump Over The Palm",
    slug: "skydive-dubai-tandem-over-the-palm",
    subtitle: "The most photographed jump in the world",

    experience_type: "Tandem Skydiving",
    level: "No experience needed",
    location_display: "Palm Dropzone, Dubai",

    duration_label: "3–4 hours at the dropzone",
    duration_hours: 4,

    price: 21500,
    currency: "THB", // TODO (client): confirm — carried over from the old data

    tag: "best seller",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 72 hours before your slot.",

    languages_json: ["English", "Hindi"],

    images_json: [
      { file: "dubai-palm.jpg", alt: "Palm Jumeirah seen from the aircraft" },
      { file: "dubai-palm-2.jpg", alt: "Skydiver above the Palm" },
    ],

    short_description:
      "Exit at 13,000 feet directly above Palm Jumeirah, with the Marina skyline under canopy.",

    overview:
      "Skydiving over Palm Jumeirah is the most photographed jump in the world for a reason. You exit at 13,000 feet directly above the Palm, freefall along the fronds and the Arabian Gulf, then fly the canopy back with the Marina skyline in front of you. We handle the booking, the slot and the briefing.",

    snapshots_json: [
      "At the dropzone: 3–4h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Palm Jumeirah exit",
    ],

    highlights_json: [
      "Exit directly over Palm Jumeirah",
      "Views of the Marina skyline under canopy",
      "Handy-cam video and photos included",
      "Slots confirmed by us before you fly out",
    ],

    included_json: [
      "Tandem jump from 13,000 ft with a certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video and photos",
      "Certificate of completion",
    ],

    excluded_json: [
      "Flights and accommodation in Dubai",
      "Transfers to the dropzone",
      "Food and drinks",
    ],

    itinerary_json: [
      { title: "Slot confirmation", text: "We confirm your date and slot with the dropzone before you book flights." },
      { title: "Arrival and check-in", text: "Check in at the Palm dropzone with photo ID." },
      { title: "Safety briefing and gear fitting", text: "Briefing and harness fitting with your instructor." },
      { title: "Exit and freefall", text: "Roughly sixty seconds of freefall directly over the Palm." },
      { title: "Canopy flight and landing", text: "Fly back towards the Marina skyline and land on the Palm dropzone." },
    ],

    faqs_json: [
      {
        question: "How far ahead should I book?",
        answer:
          "Weeks, in season. Dubai slots sell out, so message us with your dates before you book flights.",
      },
      {
        question: "Is video included?",
        answer: "Yes — handy-cam video and photos come with this package.",
      },
      {
        question: "What if my slot is cancelled for weather?",
        answer:
          "The dropzone moves you to the next available slot. If you cannot stay, we help you get it refunded.",
      },
      {
        question: "Do you arrange flights or hotels?",
        answer: "No — we arrange the jump only. Everything else is on you.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "Bring your passport.",
        "Arrive early — the dropzone runs to a tight schedule.",
        "Slots are confirmed by us in advance, not on the day.",
      ],
      "Not suitable for": [
        "Anyone outside the dropzone's age or weight limits",
        "Anyone who has been scuba diving in the last 24 hours",
      ],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Dubai slots book out weeks ahead in season — message us early with your dates.",

    status: STATUS.ACTIVE,
    is_featured: true,
    sort_order: 5,

    seo_title: "Skydive Dubai — Tandem Jump Over Palm Jumeirah",
    seo_description:
      "Tandem skydive from 13,000 ft directly above Palm Jumeirah. Slots arranged by Greedy Adventures.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 6,
    legacy_tour_id: 8,

    adventure_id: 1,
    destination_id: 3, // Pokhara Dropzone, Nepal
    partner_id: 3,

    title: "Everest Skydive — Tandem Over The Himalayas, Pokhara",
    slug: "everest-skydive-tandem-pokhara",
    subtitle: "Snow-capped peaks at eye level on the climb",

    experience_type: "Tandem Skydiving",
    level: "No experience needed",
    location_display: "Pokhara Dropzone, Nepal",

    duration_label: "4–6 hours at the dropzone",
    duration_hours: 6,

    price: 96000,
    currency: "THB", // TODO (client): confirm — carried over from the old data

    tag: "top rated",
    free_cancellation: false,
    cancellation_policy:
      "Seasonal fixed dates — cancellation terms are confirmed at the time of booking.",

    languages_json: ["English", "Hindi"],

    images_json: [
      { file: "pokhara.jpg", alt: "The Annapurna range above Pokhara" },
      { file: "pokhara-3.jpg", alt: "Phewa Lake from the air" },
    ],

    short_description:
      "Exit at around 12,000 feet with the Annapurna range at eye level, land beside Phewa Lake.",

    overview:
      "Pokhara puts the Annapurna range on one side and Phewa Lake on the other. You exit at around 12,000 feet with snow-capped peaks at eye level, freefall over the valley and land beside the lake. It is a short season and a small number of slots, so dates are fixed well in advance.",

    snapshots_json: [
      "At the dropzone: 4–6h",
      "Exit altitude: ~12,000 ft",
      "45–50 seconds of freefall",
      "Seasonal — limited slots",
    ],

    highlights_json: [
      "Annapurna and Machhapuchhre at eye level on the climb",
      "Freefall over the Pokhara valley",
      "Landing beside Phewa Lake",
      "Video and photos included",
    ],

    included_json: [
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Video and photos",
      "Oxygen on the climb to altitude",
    ],

    excluded_json: [
      "Flights and accommodation in Pokhara",
      "Transfers to the dropzone",
      "Trekking permits",
    ],

    itinerary_json: [
      { title: "Season and date confirmation", text: "We confirm which seasonal window is open before you book travel." },
      { title: "Arrival and check-in", text: "Check in at the Pokhara dropzone with your passport." },
      { title: "Safety briefing and gear fitting", text: "Briefing, harness fitting and an oxygen walkthrough." },
      { title: "The climb", text: "A long climb to altitude with the Annapurna range beside you." },
      { title: "Exit and freefall", text: "Forty-five to fifty seconds of freefall over the valley." },
      { title: "Landing beside the lake", text: "Canopy flight over Pokhara and a landing beside Phewa Lake." },
    ],

    faqs_json: [
      {
        question: "When does it run?",
        answer:
          "Fixed seasonal windows only. Ask us which dates are open before you book flights.",
      },
      {
        question: "Why is there oxygen on the climb?",
        answer:
          "The dropzone sits high and the climb goes higher still. Supplemental oxygen is standard practice at these altitudes.",
      },
      {
        question: "Is it colder than a normal jump?",
        answer: "Considerably. Dress warm — the dropzone provides an outer layer.",
      },
      {
        question: "Can I combine it with a trek?",
        answer:
          "Plenty of people do. Leave a rest day between the two and tell us your dates so we can slot you in.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "Bring your passport.",
        "Dress warm — it is cold at altitude.",
        "Dates are seasonal and fixed. Confirm with us before booking flights.",
      ],
      "Not suitable for": [
        "Anyone with heart or respiratory conditions without medical clearance",
        "Anyone who has been scuba diving in the last 24 hours",
      ],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "Runs in fixed seasonal windows. Ask us which dates are open before you book flights.",

    status: STATUS.ACTIVE,
    is_featured: false,
    sort_order: 6,

    seo_title: "Everest Skydive Pokhara — Tandem Over The Himalayas",
    seo_description:
      "Tandem skydive over Pokhara with the Annapurna range at eye level and a landing beside Phewa Lake.",
  },

  /* ------------------------------------------------------------------------ */
  {
    id: 7,
    legacy_tour_id: 9,

    adventure_id: 1,
    destination_id: null, // online — no dropzone
    partner_id: null,

    title: "Skydive Consulting — Plan Your Licence Pathway",
    slug: "skydive-consulting-licence-pathway",
    subtitle: "One-to-one call, written plan afterwards",

    experience_type: "Consulting",
    level: "Any level",
    location_display: "Online · Worldwide",

    duration_label: "45–60 minute call",
    duration_hours: 1,

    price: 1000,
    currency: "THB", // TODO (client): confirm — carried over from the old data

    tag: "",
    free_cancellation: true,
    cancellation_policy: "Reschedule or cancel free of charge up to 12 hours before the call.",

    languages_json: ["English", "Hindi", "Russian"],

    images_json: [
      { file: "consulting.jpg", alt: "Planning a licence pathway" },
      { file: "first-chat.jpg", alt: "One-to-one consultation" },
    ],

    short_description:
      "Work out the cheapest, fastest route to a licence — or what to do next once you have one.",

    overview:
      "A one-to-one session for people trying to work out the cheapest, fastest route to a licence — or what to do next once they have one. We go through your goals, your budget, which country to train in, what gear you actually need and what the total cost really looks like. No sales pitch, and it is credited back if you book a course with us.",

    snapshots_json: [
      "Session: 45–60 minutes",
      "One-to-one call",
      "Written plan afterwards",
      "Credited against a course",
    ],

    highlights_json: [
      "Honest cost breakdown across Thailand, Dubai, Russia and the US",
      "Which licence pathway fits your time and budget",
      "Gear advice — what to buy now and what to rent",
      "Written summary sent after the call",
    ],

    included_json: [
      "45–60 minute one-to-one call",
      "Written plan with costs and timelines",
      "Follow-up questions over WhatsApp for two weeks",
    ],

    excluded_json: ["Course fees", "Gear purchases", "Travel bookings"],

    itinerary_json: [
      { title: "Book a time", text: "Message us on WhatsApp and we will find a slot that works." },
      { title: "The call", text: "Forty-five to sixty minutes going through your goals, budget and timeline." },
      { title: "Written plan", text: "A written summary with costs, countries and a suggested order of steps." },
      { title: "Two weeks of follow-up", text: "Ask anything over WhatsApp for the fortnight after the call." },
    ],

    faqs_json: [
      {
        question: "Is this just a sales call?",
        answer:
          "No. If the cheapest route for you is a dropzone we do not work with, we will say so. The fee is what makes that possible.",
      },
      {
        question: "Do I get the fee back?",
        answer:
          "In full, if you book an AFF or A-Licence course with us afterwards.",
      },
      {
        question: "I already have a licence. Is this useful?",
        answer:
          "Yes — a lot of the calls are about what to do after the A: coaching, gear, currency and where to jump cheaply.",
      },
      {
        question: "What do I need before the call?",
        answer:
          "A rough budget and how much time you can take off. That is enough to work with.",
      },
    ],

    important_info_json: {
      "Know before you go": [
        "The call runs over WhatsApp or Google Meet, your choice.",
        "Have a rough budget and available dates in mind.",
      ],
      "Not suitable for": ["Anyone looking for a medical opinion on fitness to jump"],
    },

    booking_options_json: [],
    add_ons_json: [],

    note: "The fee is credited back in full if you book an AFF or A-License course with us.",

    status: STATUS.ACTIVE,
    is_featured: false,
    sort_order: 7,

    seo_title: "Skydive Consulting — Plan Your Licence Pathway",
    seo_description:
      "One-to-one call and a written plan covering the cheapest, fastest route to a skydiving licence.",
  },
];

export default experiences;
