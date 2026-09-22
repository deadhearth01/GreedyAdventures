/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT.
 *
 * The content lives in content/greedy.sqlite. Open that file in DB Browser for
 * SQLite (free) or TablePlus, edit it, and run `npm run build`; this file is
 * rewritten from it every time.
 *
 * Editing this file directly will work until the next build, and then the
 * change will vanish.
 * -------------------------------------------------------------------------- */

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

const rows = [
  {
    id: 1,
    legacy_tour_id: 1,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Sea View Skydiving — Tandem Jump over Pattaya",
    slug: "sea-view-skydiving",
    subtitle: "Tandem from 13,000 ft over the Gulf of Thailand — three packages to choose from",
    experience_type: "Tandem Skydiving",
    level: "No experience needed",
    location_display: "Pattaya Dropzone, Thailand",
    duration_label: "3–4 hours at the dropzone",
    duration_hours: 4,
    price: 14000,
    currency: "THB",
    tag: "best seller",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before your slot.",
    languages_json: [
      "English",
      "Hindi",
      "Thai"
    ],
    images_json: [
      {
        file: "tandem-sea-view.jpg",
        alt: "Tandem pair exiting over the Gulf of Thailand"
      },
      {
        file: "jump-post-exit.jpg",
        alt: "Freefall seconds after exit"
      },
      {
        file: "aerial-2.jpg",
        alt: "The coastline from 13,000 feet"
      }
    ],
    short_description: "The full sea-view experience with a personal cameraman flying alongside you and an edited highlight video afterwards.",
    overview: "The full sea-view experience. You exit at 13,000 feet over the Gulf of Thailand with a personal cameraman flying alongside you, freefall for around sixty seconds, then glide back over the coastline under canopy. You leave with an edited highlight video, instructor-POV footage and high-resolution photos — the reason most people pick this package for a proposal or a milestone.",
    snapshots_json: [
      "At the dropzone: 3–4h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Free cancellation"
    ],
    highlights_json: [
      "Personal cameraman flying with you, plus instructor handy-cam",
      "Professionally edited highlight video and high-res photos",
      "Exit at 13,000 ft with the Gulf of Thailand on the horizon",
      "Free Greedy Adventures gift and certificate of completion"
    ],
    included_json: [
      "Tandem jump from 13,000 ft with a USPA-certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video from the instructor",
      "Personal cameraman with cinematic angles",
      "Professionally edited video and high-resolution photos",
      "Certificate of completion and a Greedy Adventures gift"
    ],
    excluded_json: [
      "Hotel transfers to the dropzone",
      "Food and drinks",
      "Travel insurance"
    ],
    itinerary_json: [
      {
        title: "Arrival and check-in",
        text: "Arrive at the dropzone, sign in and meet the team. Bring photo ID."
      },
      {
        title: "Safety briefing and gear fitting",
        text: "Your instructor walks you through the exit, the freefall body position and the landing, then fits your harness."
      },
      {
        title: "Boarding and the climb",
        text: "Board the aircraft with your instructor and cameraman. The climb to 13,000 feet takes around fifteen minutes."
      },
      {
        title: "Exit and freefall",
        text: "Around sixty seconds of freefall over the Gulf, with your cameraman flying alongside."
      },
      {
        title: "Canopy flight and landing",
        text: "Five to seven minutes under canopy along the coastline, then a soft landing back at the dropzone."
      },
      {
        title: "Video, photos and certificate",
        text: "Your footage is edited while you debrief. You leave with the video, the photos and your certificate."
      }
    ],
    faqs_json: [
      {
        question: "Do I need any experience?",
        answer: "No. This is a tandem jump — you are harnessed to a USPA-certified instructor who flies the whole thing. The briefing covers everything you need to know."
      },
      {
        question: "How long does the whole thing take?",
        answer: "Plan for three to four hours at the dropzone. The jump itself is quick; the time goes on briefing, waiting for your load and editing your video."
      },
      {
        question: "What happens if the weather turns?",
        answer: "Jumps only run in safe conditions. If the weather closes in you are moved to the next available slot, or refunded if you cannot stay."
      },
      {
        question: "Are there age or weight limits?",
        answer: "You must be 18 or older with valid ID, and the tandem weight limit is 100 kg. If you are close to the limit, message us before booking and we will confirm harness fit."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Bring photo ID — you cannot jump without it.",
        "Wear trainers and comfortable clothes; no sandals or loose jewellery.",
        "Eat something light beforehand. Do not jump hungover."
      ],
      "Not suitable for": [
        "Anyone under the influence of alcohol or drugs",
        "Recent scuba divers — leave at least 24 hours between diving and jumping",
        "Anyone outside the dropzone's age or weight limits"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Official price 17,050 THB — 14,000 THB through Greedy Adventures.",
    status: "active",
    is_featured: true,
    sort_order: 1,
    seo_title: "Sea View Skydiving, Pattaya — Tandem Jump from 13,000 ft",
    seo_description: "Tandem skydive from 13,000 ft over the Gulf of Thailand with a personal cameraman and an edited highlight video.",
    option_group: "sea-view-skydiving",
    option_type_id: 3
  },
  {
    id: 2,
    legacy_tour_id: 2,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Sea View Skydiving — Tandem Jump over Pattaya",
    slug: "sea-view-skydiving",
    subtitle: "Tandem from 13,000 ft over the Gulf of Thailand — three packages to choose from",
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
    languages_json: [
      "English",
      "Hindi",
      "Thai"
    ],
    images_json: [
      {
        file: "instructor-with-customer.jpg",
        alt: "Instructor briefing a first-time jumper"
      },
      {
        file: "thailand.jpg",
        alt: "The Gulf of Thailand from the aircraft"
      },
      {
        file: "jump-after-exit.jpg",
        alt: "Tandem pair in freefall"
      }
    ],
    short_description: "Same 13,000 ft exit and same sixty seconds of freefall as the VIP, with video and photos from the instructor's cameras.",
    overview: "The middle package, and the one most first-timers book. Same 13,000 ft exit and same sixty seconds of freefall as the VIP, with instructor-mounted cameras capturing the whole jump. You get the video and the photos without the second cameraman flying alongside, which keeps the price down.",
    snapshots_json: [
      "At the dropzone: 3–4h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Free cancellation"
    ],
    highlights_json: [
      "Video and photos from the instructor's handy-cam",
      "Sea-view exit over the Gulf of Thailand",
      "Same altitude and freefall time as the VIP package",
      "No experience needed — the instructor flies the jump"
    ],
    included_json: [
      "Tandem jump from 13,000 ft with a USPA-certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video and photos",
      "Certificate of completion"
    ],
    excluded_json: [
      "Personal cameraman (VIP package only)",
      "Edited highlight video",
      "Hotel transfers to the dropzone"
    ],
    itinerary_json: [
      {
        title: "Arrival and check-in",
        text: "Sign in at the dropzone and meet your instructor. Bring photo ID."
      },
      {
        title: "Safety briefing and gear fitting",
        text: "Exit position, freefall body position and landing, then your harness is fitted."
      },
      {
        title: "Boarding and the climb",
        text: "Around fifteen minutes to reach 13,000 feet."
      },
      {
        title: "Exit and freefall",
        text: "Roughly sixty seconds of freefall over the Gulf, filmed on the instructor's cameras."
      },
      {
        title: "Canopy flight and landing",
        text: "Five to seven minutes under canopy, then a soft landing."
      },
      {
        title: "Video and certificate",
        text: "Collect your footage and your certificate before you leave."
      }
    ],
    faqs_json: [
      {
        question: "How is this different from the VIP package?",
        answer: "Same aircraft, same altitude, same instructors. The VIP adds a second cameraman flying alongside you and a professionally edited highlight video."
      },
      {
        question: "Do I get the video the same day?",
        answer: "Yes — the footage is handed over before you leave the dropzone."
      },
      {
        question: "Can I upgrade on the day?",
        answer: "If a cameraman is free, yes. Tell us in advance if you think you might want to, and we will keep a slot."
      },
      {
        question: "What if the weather is bad?",
        answer: "You are moved to the next available slot, or refunded if you cannot stay in town."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Bring photo ID.",
        "Wear trainers and comfortable clothes.",
        "Arrive at least fifteen minutes before your slot."
      ],
      "Not suitable for": [
        "Anyone under the influence of alcohol or drugs",
        "Anyone who has been scuba diving in the last 24 hours"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Official price 15,400 THB — 12,500 THB through Greedy Adventures.",
    status: "active",
    is_featured: true,
    sort_order: 2,
    seo_title: "Sea View Skydiving, Pattaya — Tandem Jump from 13,000 ft",
    seo_description: "Tandem skydive from 13,000 ft over the Gulf of Thailand with video and photos included.",
    option_group: "sea-view-skydiving",
    option_type_id: 2
  },
  {
    id: 3,
    legacy_tour_id: 5,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Sea View Skydiving — Tandem Jump over Pattaya",
    slug: "sea-view-skydiving",
    subtitle: "Tandem from 13,000 ft over the Gulf of Thailand — three packages to choose from",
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
    languages_json: [
      "English",
      "Thai"
    ],
    images_json: [
      {
        file: "tandem-india.jpg",
        alt: "Tandem jumper in freefall"
      },
      {
        file: "freefall-wide.jpg",
        alt: "Freefall over the coastline"
      }
    ],
    short_description: "The straightforward first jump. Same aircraft, same instructors, same sea view — no cameras, no extras.",
    overview: "The straightforward first jump. Same aircraft, same instructors and the same sea view — you exit at 13,000 feet, freefall for around sixty seconds and fly the coastline under canopy. No cameras, no extras: the cheapest way to find out what freefall actually feels like.",
    snapshots_json: [
      "At the dropzone: 3h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Free cancellation"
    ],
    highlights_json: [
      "The lowest-priced way to make your first jump",
      "Same altitude and instructors as the other packages",
      "Sea-view exit over the Gulf of Thailand",
      "Add video and photos on the day if you change your mind"
    ],
    included_json: [
      "Tandem jump from 13,000 ft with a USPA-certified instructor",
      "Full safety briefing and gear fitting",
      "Certificate of completion"
    ],
    excluded_json: [
      "Video and photos",
      "Personal cameraman",
      "Hotel transfers to the dropzone"
    ],
    itinerary_json: [
      {
        title: "Arrival and check-in",
        text: "Sign in at the dropzone. Bring photo ID."
      },
      {
        title: "Safety briefing and gear fitting",
        text: "Everything you need to know, then your harness is fitted."
      },
      {
        title: "Boarding and the climb",
        text: "Around fifteen minutes to 13,000 feet."
      },
      {
        title: "Exit and freefall",
        text: "Roughly sixty seconds of freefall over the Gulf of Thailand."
      },
      {
        title: "Canopy flight and landing",
        text: "Five to seven minutes under canopy, then a soft landing."
      },
      {
        title: "Certificate",
        text: "Collect your certificate before you leave."
      }
    ],
    faqs_json: [
      {
        question: "Is the jump itself any different from the more expensive packages?",
        answer: "No. Same aircraft, same altitude, same instructors, same sixty seconds. The difference is only whether it is filmed."
      },
      {
        question: "Can I add video later?",
        answer: "Yes — you can add video and photos at the dropzone on the day, if a camera slot is free."
      },
      {
        question: "Can I use my own GoPro?",
        answer: "No. Dropzones do not allow unlicensed jumpers to carry cameras, for safety reasons."
      },
      {
        question: "What should I wear?",
        answer: "Trainers and comfortable clothes. No sandals, no loose jewellery."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Bring photo ID.",
        "Wear trainers and comfortable clothes.",
        "Eat something light beforehand."
      ],
      "Not suitable for": [
        "Anyone under the influence of alcohol or drugs",
        "Anyone who has been scuba diving in the last 24 hours"
      ]
    },
    booking_options_json: [],
    add_ons_json: [
      {
        id: 1,
        label: "Handy-cam video and photos",
        price: null,
        currency: "THB",
        note: "Added at the dropzone, subject to a camera slot being free."
      }
    ],
    note: "Video and photos can be added at the dropzone if you decide you want them.",
    status: "active",
    is_featured: true,
    sort_order: 3,
    seo_title: "Sea View Skydiving, Pattaya — Tandem Jump from 13,000 ft",
    seo_description: "The lowest-priced tandem skydive at Pattaya Dropzone. Exit at 13,000 ft over the Gulf of Thailand.",
    option_group: "sea-view-skydiving",
    option_type_id: 1
  },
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
    price: 9900,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 48 hours before the booked date.",
    languages_json: [
      "English",
      "Hindi",
      "Thai"
    ],
    images_json: [
      {
        file: "community.jpg",
        alt: "Group of jumpers at the dropzone"
      },
      {
        file: "team.jpg",
        alt: "Team photo on the landing area"
      },
      {
        file: "collab-skydive-india.jpg",
        alt: "Group jump"
      }
    ],
    short_description: "We block a load so your group jumps together instead of being split across the day.",
    overview: "For squads, stag parties and company offsites. We block a load so your group jumps together instead of being split across the day, and we handle the running order so nobody is standing around. Groups of eight or more get a dedicated ground coordinator and a group photo session on the landing area.",
    snapshots_json: [
      "At the dropzone: 4–5h",
      "Minimum 6 jumpers",
      "Dedicated load",
      "Group photos included"
    ],
    highlights_json: [
      "Your group jumps on the same load, back to back",
      "Dedicated ground coordinator for groups of eight or more",
      "Group photo session after everyone has landed",
      "Per-person pricing that drops as the group grows"
    ],
    included_json: [
      "Tandem jump for each jumper with a USPA-certified instructor",
      "Group safety briefing",
      "Dedicated load scheduling",
      "Group photos on the landing area"
    ],
    excluded_json: [
      "Individual video packages",
      "Transport to the dropzone",
      "Food and drinks"
    ],
    itinerary_json: [
      {
        title: "Group arrival",
        text: "Everyone checks in together. One briefing for the whole group."
      },
      {
        title: "Running order",
        text: "We set the jump order with you so nobody is left waiting around."
      },
      {
        title: "Loads",
        text: "Your group jumps back to back on blocked loads."
      },
      {
        title: "Group photos",
        text: "Photo session on the landing area once everyone is down."
      }
    ],
    faqs_json: [
      {
        question: "What is the minimum group size?",
        answer: "Six jumpers. Below that we book you as individuals on the standard packages."
      },
      {
        question: "Does everyone have to jump?",
        answer: "No. Non-jumpers are welcome to come along and watch from the landing area at no charge."
      },
      {
        question: "Can we add video for some people and not others?",
        answer: "Yes — video packages are per person and can be added on the day."
      },
      {
        question: "How do we get the group rate?",
        answer: "Message us on WhatsApp with your group size and dates and we will confirm the per-person rate."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Everyone needs photo ID.",
        "Book at least a week ahead so we can block the loads.",
        "Tell us in advance about anyone close to the weight limit."
      ],
      "Not suitable for": [
        "Groups under six jumpers",
        "Anyone under the influence of alcohol or drugs"
      ]
    },
    booking_options_json: [
      {
        id: 1,
        label: "6 or more jumpers",
        price: 9900,
        currency: "THB",
        note: "Per jumper",
        is_default: true
      }
    ],
    add_ons_json: [],
    note: "Tell us your group size on WhatsApp and we will quote the per-person rate.",
    status: "active",
    is_featured: true,
    sort_order: 4,
    seo_title: "Group Skydiving — Squads, Stags & Corporate Jumps, Pattaya",
    seo_description: "Book a dedicated load for your group at Pattaya Dropzone. Minimum six jumpers, per-person rates.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 5,
    legacy_tour_id: 7,
    adventure_id: 1,
    destination_id: 2,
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
    currency: "THB",
    tag: "best seller",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 72 hours before your slot.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "dubai-palm.jpg",
        alt: "Palm Jumeirah seen from the aircraft"
      },
      {
        file: "dubai-palm-2.jpg",
        alt: "Skydiver above the Palm"
      }
    ],
    short_description: "Exit at 13,000 feet directly above Palm Jumeirah, with the Marina skyline under canopy.",
    overview: "Skydiving over Palm Jumeirah is the most photographed jump in the world for a reason. You exit at 13,000 feet directly above the Palm, freefall along the fronds and the Arabian Gulf, then fly the canopy back with the Marina skyline in front of you. We handle the booking, the slot and the briefing.",
    snapshots_json: [
      "At the dropzone: 3–4h",
      "Exit altitude: 13,000 ft",
      "60 seconds of freefall",
      "Palm Jumeirah exit"
    ],
    highlights_json: [
      "Exit directly over Palm Jumeirah",
      "Views of the Marina skyline under canopy",
      "Handy-cam video and photos included",
      "Slots confirmed by us before you fly out"
    ],
    included_json: [
      "Tandem jump from 13,000 ft with a certified instructor",
      "Full safety briefing and gear fitting",
      "Handy-cam video and photos",
      "Certificate of completion"
    ],
    excluded_json: [
      "Flights and accommodation in Dubai",
      "Transfers to the dropzone",
      "Food and drinks"
    ],
    itinerary_json: [
      {
        title: "Slot confirmation",
        text: "We confirm your date and slot with the dropzone before you book flights."
      },
      {
        title: "Arrival and check-in",
        text: "Check in at the Palm dropzone with photo ID."
      },
      {
        title: "Safety briefing and gear fitting",
        text: "Briefing and harness fitting with your instructor."
      },
      {
        title: "Exit and freefall",
        text: "Roughly sixty seconds of freefall directly over the Palm."
      },
      {
        title: "Canopy flight and landing",
        text: "Fly back towards the Marina skyline and land on the Palm dropzone."
      }
    ],
    faqs_json: [
      {
        question: "How far ahead should I book?",
        answer: "Weeks, in season. Dubai slots sell out, so message us with your dates before you book flights."
      },
      {
        question: "Is video included?",
        answer: "Yes — handy-cam video and photos come with this package."
      },
      {
        question: "What if my slot is cancelled for weather?",
        answer: "The dropzone moves you to the next available slot. If you cannot stay, we help you get it refunded."
      },
      {
        question: "Do you arrange flights or hotels?",
        answer: "No — we arrange the jump only. Everything else is on you."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Bring your passport.",
        "Arrive early — the dropzone runs to a tight schedule.",
        "Slots are confirmed by us in advance, not on the day."
      ],
      "Not suitable for": [
        "Anyone outside the dropzone's age or weight limits",
        "Anyone who has been scuba diving in the last 24 hours"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Dubai slots book out weeks ahead in season — message us early with your dates.",
    status: "active",
    is_featured: true,
    sort_order: 5,
    seo_title: "Skydive Dubai — Tandem Jump Over Palm Jumeirah",
    seo_description: "Tandem skydive from 13,000 ft directly above Palm Jumeirah. Slots arranged by Greedy Adventures.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 6,
    legacy_tour_id: 8,
    adventure_id: 1,
    destination_id: 3,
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
    currency: "THB",
    tag: "top rated",
    free_cancellation: false,
    cancellation_policy: "Seasonal fixed dates — cancellation terms are confirmed at the time of booking.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "pokhara.jpg",
        alt: "The Annapurna range above Pokhara"
      },
      {
        file: "pokhara-3.jpg",
        alt: "Phewa Lake from the air"
      }
    ],
    short_description: "Exit at around 12,000 feet with the Annapurna range at eye level, land beside Phewa Lake.",
    overview: "Pokhara puts the Annapurna range on one side and Phewa Lake on the other. You exit at around 12,000 feet with snow-capped peaks at eye level, freefall over the valley and land beside the lake. It is a short season and a small number of slots, so dates are fixed well in advance.",
    snapshots_json: [
      "At the dropzone: 4–6h",
      "Exit altitude: ~12,000 ft",
      "45–50 seconds of freefall",
      "Seasonal — limited slots"
    ],
    highlights_json: [
      "Annapurna and Machhapuchhre at eye level on the climb",
      "Freefall over the Pokhara valley",
      "Landing beside Phewa Lake",
      "Video and photos included"
    ],
    included_json: [
      "Tandem jump with a certified instructor",
      "Full safety briefing and gear fitting",
      "Video and photos",
      "Oxygen on the climb to altitude"
    ],
    excluded_json: [
      "Flights and accommodation in Pokhara",
      "Transfers to the dropzone",
      "Trekking permits"
    ],
    itinerary_json: [
      {
        title: "Season and date confirmation",
        text: "We confirm which seasonal window is open before you book travel."
      },
      {
        title: "Arrival and check-in",
        text: "Check in at the Pokhara dropzone with your passport."
      },
      {
        title: "Safety briefing and gear fitting",
        text: "Briefing, harness fitting and an oxygen walkthrough."
      },
      {
        title: "The climb",
        text: "A long climb to altitude with the Annapurna range beside you."
      },
      {
        title: "Exit and freefall",
        text: "Forty-five to fifty seconds of freefall over the valley."
      },
      {
        title: "Landing beside the lake",
        text: "Canopy flight over Pokhara and a landing beside Phewa Lake."
      }
    ],
    faqs_json: [
      {
        question: "When does it run?",
        answer: "Fixed seasonal windows only. Ask us which dates are open before you book flights."
      },
      {
        question: "Why is there oxygen on the climb?",
        answer: "The dropzone sits high and the climb goes higher still. Supplemental oxygen is standard practice at these altitudes."
      },
      {
        question: "Is it colder than a normal jump?",
        answer: "Considerably. Dress warm — the dropzone provides an outer layer."
      },
      {
        question: "Can I combine it with a trek?",
        answer: "Plenty of people do. Leave a rest day between the two and tell us your dates so we can slot you in."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Bring your passport.",
        "Dress warm — it is cold at altitude.",
        "Dates are seasonal and fixed. Confirm with us before booking flights."
      ],
      "Not suitable for": [
        "Anyone with heart or respiratory conditions without medical clearance",
        "Anyone who has been scuba diving in the last 24 hours"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Runs in fixed seasonal windows. Ask us which dates are open before you book flights.",
    status: "active",
    is_featured: false,
    sort_order: 6,
    seo_title: "Everest Skydive Pokhara — Tandem Over The Himalayas",
    seo_description: "Tandem skydive over Pokhara with the Annapurna range at eye level and a landing beside Phewa Lake.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 7,
    legacy_tour_id: 9,
    adventure_id: 1,
    destination_id: null,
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
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Reschedule or cancel free of charge up to 12 hours before the call.",
    languages_json: [
      "English",
      "Hindi",
      "Russian"
    ],
    images_json: [
      {
        file: "consulting.jpg",
        alt: "Planning a licence pathway"
      },
      {
        file: "first-chat.jpg",
        alt: "One-to-one consultation"
      }
    ],
    short_description: "Work out the cheapest, fastest route to a licence — or what to do next once you have one.",
    overview: "A one-to-one session for people trying to work out the cheapest, fastest route to a licence — or what to do next once they have one. We go through your goals, your budget, which country to train in, what gear you actually need and what the total cost really looks like. No sales pitch, and it is credited back if you book a course with us.",
    snapshots_json: [
      "Session: 45–60 minutes",
      "One-to-one call",
      "Written plan afterwards",
      "Credited against a course"
    ],
    highlights_json: [
      "Honest cost breakdown across Thailand, Dubai, Russia and the US",
      "Which licence pathway fits your time and budget",
      "Gear advice — what to buy now and what to rent",
      "Written summary sent after the call"
    ],
    included_json: [
      "45–60 minute one-to-one call",
      "Written plan with costs and timelines",
      "Follow-up questions over WhatsApp for two weeks"
    ],
    excluded_json: [
      "Course fees",
      "Gear purchases",
      "Travel bookings"
    ],
    itinerary_json: [
      {
        title: "Book a time",
        text: "Message us on WhatsApp and we will find a slot that works."
      },
      {
        title: "The call",
        text: "Forty-five to sixty minutes going through your goals, budget and timeline."
      },
      {
        title: "Written plan",
        text: "A written summary with costs, countries and a suggested order of steps."
      },
      {
        title: "Two weeks of follow-up",
        text: "Ask anything over WhatsApp for the fortnight after the call."
      }
    ],
    faqs_json: [
      {
        question: "Is this just a sales call?",
        answer: "No. If the cheapest route for you is a dropzone we do not work with, we will say so. The fee is what makes that possible."
      },
      {
        question: "Do I get the fee back?",
        answer: "In full, if you book an AFF or A-Licence course with us afterwards."
      },
      {
        question: "I already have a licence. Is this useful?",
        answer: "Yes — a lot of the calls are about what to do after the A: coaching, gear, currency and where to jump cheaply."
      },
      {
        question: "What do I need before the call?",
        answer: "A rough budget and how much time you can take off. That is enough to work with."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "The call runs over WhatsApp or Google Meet, your choice.",
        "Have a rough budget and available dates in mind."
      ],
      "Not suitable for": [
        "Anyone looking for a medical opinion on fitness to jump"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "The fee is credited back in full if you book an AFF or A-License course with us.",
    status: "active",
    is_featured: false,
    sort_order: 7,
    seo_title: "Skydive Consulting — Plan Your Licence Pathway",
    seo_description: "One-to-one call and a written plan covering the cheapest, fastest route to a skydiving licence.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 8,
    legacy_tour_id: null,
    adventure_id: 2,
    destination_id: 3,
    partner_id: null,
    title: "Tandem Paragliding over Phewa Lake — Sarangkot",
    slug: "tandem-paragliding-sarangkot-pokhara",
    subtitle: "Twenty-five minutes over the lake with the Annapurnas behind you",
    experience_type: "Tandem Paragliding",
    level: "No experience needed",
    location_display: "Sarangkot, Pokhara, Nepal",
    duration_label: "20–30 minutes in the air",
    duration_hours: 3,
    price: 3500,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before your slot. Flights are weather dependent and move at no cost.",
    languages_json: [
      "English",
      "Hindi",
      "Nepali"
    ],
    images_json: [
      {
        file: "paragliding-phewa.jpg",
        alt: "A tandem paraglider over Phewa Lake with the Annapurna range behind"
      },
      {
        file: "paragliding-wide.jpg",
        alt: "A paraglider wing against layered Himalayan ridges"
      }
    ],
    short_description: "Run off the hill at Sarangkot and fly the ridge above Phewa Lake, with the Annapurna range on the skyline.",
    overview: "Pokhara is one of the two or three best places in the world to fly, and Sarangkot is why: a launch hill a thousand metres above the lake, reliable thermals almost every morning, and the Annapurna range filling the horizon behind you. You are clipped to a pilot who flies the whole thing — you run four or five steps off the slope and then you are sitting in a harness watching the valley. Most flights last twenty to thirty minutes, longer if the thermals are working and you want to stay up.",
    snapshots_json: [
      "20–30 minutes in the air",
      "Launch 1,000 m above the lake",
      "No experience needed",
      "Hotel pickup included"
    ],
    highlights_json: [
      "Launch from Sarangkot with the Annapurna range on the skyline",
      "Fly the ridge above Phewa Lake and land by the water",
      "Thermalling with the local eagles and vultures, most mornings",
      "Pilot flies the whole flight — you just sit and look"
    ],
    included_json: [
      "Tandem flight with a licensed pilot",
      "All flying equipment and helmet",
      "Hotel pickup from Pokhara lakeside and drop back",
      "Jeep up to the Sarangkot launch"
    ],
    excluded_json: [
      "GoPro photo and video package",
      "Travel insurance",
      "Meals and accommodation in Pokhara"
    ],
    itinerary_json: [
      {
        title: "Pickup at your hotel",
        text: "We collect you from lakeside in the morning — early flights get the calmest air and the best light."
      },
      {
        title: "Drive to Sarangkot",
        text: "Around forty minutes by jeep up to the launch hill."
      },
      {
        title: "Briefing and harness",
        text: "Your pilot fits the harness and walks you through the take-off run. It is three or four steps, that is all."
      },
      {
        title: "The flight",
        text: "Twenty to thirty minutes over the lake and the ridge, thermalling if the conditions allow."
      },
      {
        title: "Landing and return",
        text: "Land beside Phewa Lake and get driven back to your hotel."
      }
    ],
    faqs_json: [
      {
        question: "Do I need any experience?",
        answer: "None. It is a tandem flight — a licensed pilot flies it and handles take-off and landing. Your only job is to run a few steps at the start and keep your legs up at the end."
      },
      {
        question: "When is the best time to fly?",
        answer: "September to April gives the most stable conditions. Morning flights are calmer; midday flights are more thermic and stay up longer."
      },
      {
        question: "What if the weather turns?",
        answer: "Nobody flies in bad conditions. If your slot is cancelled you move to another day or another time at no cost."
      },
      {
        question: "Will I feel sick?",
        answer: "Some people do in strong thermals. Tell your pilot and they will fly it flat and bring you down gently — say something early rather than waiting."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Wear trainers you can run a few steps in — no sandals.",
        "Bring a light jacket; it is colder at launch than at the lake.",
        "Sunglasses are worth having, sunscreen more so."
      ],
      Requirements: [
        "Minimum age 16, under-18s need a parent's consent.",
        "Weight limit around 100 kg.",
        "Not suitable if you are pregnant or have a recent back or neck injury."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Weather dependent — we confirm your slot the evening before.",
    status: "active",
    is_featured: true,
    sort_order: 8,
    seo_title: "Tandem Paragliding in Pokhara — Sarangkot, Nepal",
    seo_description: "Fly tandem from Sarangkot over Phewa Lake with the Annapurna range behind you. 20–30 minutes, no experience needed.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 9,
    legacy_tour_id: null,
    adventure_id: 2,
    destination_id: 6,
    partner_id: null,
    title: "Bir Billing Tandem Paragliding — The Kangra Valley Flight",
    slug: "bir-billing-tandem-paragliding",
    subtitle: "Launch at 2,400 m, land fourteen kilometres away at Bir",
    experience_type: "Tandem Paragliding",
    level: "No experience needed",
    location_display: "Bir Billing, Himachal Pradesh, India",
    duration_label: "15–30 minutes in the air",
    duration_hours: 3,
    price: 3500,
    currency: "INR",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before. Flights move at no cost when the weather closes in.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "paragliding-kangra.jpg",
        alt: "A tandem paraglider high over the terraced fields of the Kangra Valley"
      },
      {
        file: "paragliding-wing.jpg",
        alt: "A paraglider wing against layered ridgelines"
      }
    ],
    short_description: "Take off from Billing at 2,400 m and fly the ridge down the Kangra valley to the landing meadow at Bir.",
    overview: "Billing is the highest commercial launch in India and the reason Bir became the country's paragliding capital. You are driven up above the tree line, take off at 2,400 metres, and fly the ridge with the Dhauladhar range on one side and the Kangra valley below. The landing meadow at Bir is fourteen kilometres out. Flying runs from October through June — the monsoon shuts it down completely between July and September.",
    snapshots_json: [
      "Launch at 2,400 m",
      "15–30 minutes in the air",
      "14 km from launch to landing",
      "No experience needed"
    ],
    highlights_json: [
      "The highest commercial paragliding launch in India",
      "Ridge flying with the Dhauladhar range alongside you",
      "Land on the meadow at Bir, fourteen kilometres from take-off",
      "Licensed pilot flies the whole thing"
    ],
    included_json: [
      "Tandem flight with a licensed pilot",
      "All flying equipment and helmet",
      "Jeep from Bir up to the Billing launch",
      "Landing-site assistance and transfer back to Bir"
    ],
    excluded_json: [
      "GoPro photo and video package",
      "Travel to Bir",
      "Accommodation and meals"
    ],
    itinerary_json: [
      {
        title: "Meet at Bir",
        text: "Report to the landing meadow at Bir and check in with the team."
      },
      {
        title: "Drive to Billing",
        text: "About forty-five minutes up a mountain road to the launch at 2,400 m."
      },
      {
        title: "Briefing and harness",
        text: "Harness fitted, take-off run explained. It is a short downhill run and then you are flying."
      },
      {
        title: "The flight",
        text: "Fifteen to thirty minutes down the ridge, depending on conditions and how the thermals are working."
      },
      {
        title: "Landing at Bir",
        text: "Land on the meadow where you started the morning."
      }
    ],
    faqs_json: [
      {
        question: "When can I fly?",
        answer: "October to June. Flying stops entirely from July to September for the monsoon — heavy rain, strong wind and no visibility."
      },
      {
        question: "How long is the flight?",
        answer: "Fifteen to thirty minutes for a standard tandem. Cross-country and longer thermic flights can be arranged separately if conditions allow."
      },
      {
        question: "Is it safe?",
        answer: "You fly with a licensed pilot on equipment that is checked before every flight, and nobody launches in marginal conditions. Bir is one of the most flown sites in the world."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Wear trainers and long trousers — the launch is rocky.",
        "Take a warm layer. It is much colder at 2,400 m than in Bir.",
        "Flights are booked for a morning or afternoon window, not a fixed minute."
      ],
      Requirements: [
        "Minimum age 16, under-18s need a parent's consent.",
        "Weight limit around 90 kg.",
        "Not suitable with a recent back or neck injury."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Closed July to September for the monsoon.",
    status: "active",
    is_featured: false,
    sort_order: 9,
    seo_title: "Bir Billing Tandem Paragliding — Himachal Pradesh",
    seo_description: "Tandem paragliding from Billing at 2,400 m over the Kangra valley. Season, price and what the flight is like.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 10,
    legacy_tour_id: null,
    adventure_id: 3,
    destination_id: 7,
    partner_id: null,
    title: "Discover Scuba Diving — Your First Dive, Koh Tao",
    slug: "discover-scuba-diving-koh-tao",
    subtitle: "One day, no certification, two dives in the sea",
    experience_type: "Discover Scuba",
    level: "No experience needed",
    location_display: "Koh Tao, Thailand",
    duration_label: "One day, around 6 hours",
    duration_hours: 6,
    price: 3000,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before. Dives move at no cost when the sea is closed.",
    languages_json: [
      "English",
      "Hindi",
      "Thai"
    ],
    images_json: [
      {
        file: "scuba-discover.jpg",
        alt: "An instructor and one student in bright shallow water above a sandy bottom"
      },
      {
        file: "scuba-reef.jpg",
        alt: "Divers over a shallow tropical reef"
      }
    ],
    short_description: "A first breath underwater with an instructor beside you the whole time. No course, no exam, no certification needed.",
    overview: "The point of a Discover Scuba day is to find out whether you like being underwater before committing to a course. You spend the morning in a sheltered bay learning three or four basic skills in water you can stand up in, then do two dives to around twelve metres with an instructor next to you the entire time. There is no theory to revise and no exam. If you decide afterwards that you want the full certification, the day counts towards it.",
    snapshots_json: [
      "Around 6 hours",
      "Two dives to 12 m",
      "Instructor with you throughout",
      "Counts towards Open Water"
    ],
    highlights_json: [
      "Your first breath underwater, in a bay you can stand up in",
      "Two dives to around twelve metres on Koh Tao's shallow reefs",
      "An instructor beside you for the whole dive, not leading from the front",
      "Credited against the Open Water course if you carry on"
    ],
    included_json: [
      "All dive equipment",
      "Instructor for the full day",
      "Confined-water session and two open-water dives",
      "Boat trip to the dive sites",
      "Insurance"
    ],
    excluded_json: [
      "Underwater photos and video",
      "Accommodation on Koh Tao",
      "Ferry to the island"
    ],
    itinerary_json: [
      {
        title: "Briefing",
        text: "About an hour on how the gear works, how to clear your mask and what to do if something feels wrong."
      },
      {
        title: "Shallow water",
        text: "Practise the same three skills in a sheltered bay until they feel boring. That is the point."
      },
      {
        title: "First dive",
        text: "Down to around ten metres with the instructor holding your BCD if you want them to."
      },
      {
        title: "Surface break",
        text: "An hour on the boat between dives."
      },
      {
        title: "Second dive",
        text: "Twelve metres, more swimming and less skills work, once you have settled."
      }
    ],
    faqs_json: [
      {
        question: "Do I need to be able to swim?",
        answer: "You need to be comfortable in water and able to keep yourself afloat. You do not need to be a strong swimmer — the equipment does the work."
      },
      {
        question: "What if I panic underwater?",
        answer: "Common, and not a problem. The instructor is within arm's reach the whole dive and the signal to go up is one hand gesture. Nobody is made to stay down."
      },
      {
        question: "Will I get a certification?",
        answer: "No. This is an introduction, not a course. If you want the certification, the Open Water course is three to four days and this day counts towards it."
      },
      {
        question: "Can I dive if I wear glasses?",
        answer: "Yes. Contact lenses are fine under a mask, and prescription masks can usually be arranged with notice."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Bring a swimsuit, a towel and reef-safe sunscreen.",
        "Eat something light beforehand — not nothing, and not a large meal.",
        "You cannot fly for 18 hours after diving. Plan your flight home around it."
      ],
      Requirements: [
        "Minimum age 10.",
        "You must complete a medical questionnaire; asthma, heart conditions and recent surgery need a doctor's sign-off.",
        "No alcohol in the 8 hours before diving."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Counts towards the PADI Open Water course if you decide to carry on.",
    status: "active",
    is_featured: true,
    sort_order: 10,
    seo_title: "Discover Scuba Diving on Koh Tao, Thailand",
    seo_description: "Try diving for a day on Koh Tao — two dives to 12 m with an instructor beside you. No course, no exam.",
    option_group: null,
    option_type_id: null
  },
  {
    id: 11,
    legacy_tour_id: null,
    adventure_id: 4,
    destination_id: 8,
    partner_id: null,
    title: "Gulmarg Snowboard Day — Lesson, Lift Pass and Gear",
    slug: "gulmarg-snowboard-day",
    subtitle: "A full day on the lower slopes with an instructor",
    experience_type: "Snowboard Day",
    level: "Beginner welcome",
    location_display: "Gulmarg, Kashmir, India",
    duration_label: "Full day on the mountain",
    duration_hours: 6,
    price: 6500,
    currency: "INR",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 48 hours before. Days move at no cost when the mountain closes for weather.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "snowboard-gulmarg.jpg",
        alt: "A beginner mid-turn on an open slope with an instructor downhill"
      },
      {
        file: "snowboarding-ride.jpg",
        alt: "Carving a fresh line in Gulmarg powder"
      }
    ],
    short_description: "One day on Gulmarg's lower slopes with an instructor, board and boots, and the gondola pass included.",
    overview: "Gulmarg has a reputation for serious off-piste terrain, which puts beginners off unnecessarily — the lower slopes around the base and gondola phase one are gentle, wide and quiet. A day gets you fitted with a board and boots, four to five hours with an instructor, and the lift pass. Most people are linking turns by the afternoon. If you already ride, the same day runs as guided riding rather than a lesson.",
    snapshots_json: [
      "Full day on the mountain",
      "Board, boots and lift pass included",
      "Beginner and intermediate",
      "Season December to March"
    ],
    highlights_json: [
      "Wide, quiet beginner slopes at the base of Apharwat",
      "Gondola phase one included in the pass",
      "Board, boots and helmet fitted for you",
      "Runs as guided riding instead of a lesson if you already ride"
    ],
    included_json: [
      "Snowboard, boots and helmet",
      "Instructor or guide for the day",
      "Gondola pass",
      "Basic insurance"
    ],
    excluded_json: [
      "Outerwear and gloves — hire is available locally",
      "Lunch on the mountain",
      "Accommodation in Gulmarg",
      "Travel to Kashmir"
    ],
    itinerary_json: [
      {
        title: "Fitting",
        text: "Board, boots and helmet fitted at the base. Bring your own gloves and goggles if you have them."
      },
      {
        title: "Morning session",
        text: "Two to three hours on the nursery slope — strapping in, sliding, stopping, turning."
      },
      {
        title: "Lunch",
        text: "An hour off the snow. Bring cash for the base restaurants."
      },
      {
        title: "Afternoon on the gondola",
        text: "Phase one runs once you can stop and turn reliably."
      }
    ],
    faqs_json: [
      {
        question: "When is the season?",
        answer: "November to late March. January and February have the most reliable snow; early December and late March depend on how the year has gone."
      },
      {
        question: "I have never been on snow at all.",
        answer: "That is who the beginner day is for. The nursery slope is gentle and the instructor stays with you the whole session."
      },
      {
        question: "Do I need my own clothing?",
        answer: "Waterproof jacket, trousers, gloves and goggles are not included. All of it can be hired in Gulmarg cheaply if you would rather not buy."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Gulmarg is at 2,650 m — take the first day steadily.",
        "Bring sunglasses or goggles. Snow glare at altitude is fierce.",
        "The mountain closes for weather more often than a European resort. Build slack into your trip."
      ],
      Requirements: [
        "Minimum age 12 for the beginner day.",
        "Reasonable general fitness. Falling over repeatedly is tiring."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Season runs December to March.",
    status: "active",
    is_featured: false,
    sort_order: 11,
    seo_title: "Snowboarding in Gulmarg — Beginner Day, Kashmir",
    seo_description: "A full day snowboarding in Gulmarg with an instructor, board, boots and gondola pass. Beginners welcome.",
    option_group: null,
    option_type_id: null
  }
];

export default rows;
