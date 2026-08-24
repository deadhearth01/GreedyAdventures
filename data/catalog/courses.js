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

const rows = [
  {
    id: 1,
    legacy_tour_id: 3,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "AFF Course — Accelerated Freefall Solo Training",
    slug: "aff-skydiving-course-thailand",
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
    cancellation_policy: "Course fees are refundable up to 14 days before the start date, minus the deposit.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "aff-student.jpg",
        alt: "AFF student in freefall with instructors"
      },
      {
        file: "ground-school.jpg",
        alt: "Ground school classroom session"
      },
      {
        file: "student-freefall-instructors.jpg",
        alt: "Two instructors holding a student in freefall"
      }
    ],
    short_description: "How you learn to jump on your own. Ground school, then seven progressive freefall levels.",
    overview: "AFF is how you learn to jump on your own. Over roughly a week you go from ground school to supervised solo freefall: seven levels, each with a briefing, a jump and a debrief. Levels 1–3 have two instructors holding you in freefall, then they let go. By the end you are exiting alone, controlling your own body position and flying your own canopy.",
    snapshots_json: [
      "Course length: 7–10 days",
      "7 AFF levels + ground school",
      "Solo freefall by level 4",
      "Instructor debrief after every jump"
    ],
    highlights_json: [
      "Ground school covering gear, emergencies and canopy control",
      "Seven progressive freefall levels with video debriefs",
      "Two instructors on levels 1–3, then supervised solo",
      "Counts toward your USPA A-License"
    ],
    curriculum_json: [
      {
        title: "Ground school",
        text: "Around six hours covering the gear, the aircraft, body position, canopy control and emergency procedures. You cannot jump until this is signed off."
      },
      {
        title: "Levels 1–3 — two instructors",
        text: "Two instructors hold you through the exit and freefall while you work on stability, altitude awareness and pulling on your own."
      },
      {
        title: "Levels 4–5 — one instructor",
        text: "One instructor flies with you. Turns, forward movement and controlled recovery from instability."
      },
      {
        title: "Levels 6–7 — solo exits",
        text: "You exit on your own, fly the dive plan and land it. The instructor is there to observe, not to hold on."
      },
      {
        title: "Debrief after every jump",
        text: "Video review with your instructor after each level, so you know exactly what to fix on the next one."
      }
    ],
    requirements_json: [
      "18 or over with photo ID",
      "Able to meet the dropzone's weight limit — ask us if you are unsure",
      "Reasonable general fitness; no medical clearance needed for most people",
      "Enough time in country to allow for weather delays"
    ],
    included_json: [
      "Full ground school (around 6 hours)",
      "7 AFF jumps with instructors",
      "Gear rental for the duration of the course",
      "Video debrief after each level",
      "Logbook and progression card"
    ],
    excluded_json: [
      "USPA membership and licence fees",
      "Accommodation and food",
      "Re-jumps if a level needs repeating"
    ],
    faqs_json: [
      {
        question: "What happens if I fail a level?",
        answer: "You repeat it. That is completely normal and not a failure — levels can be repeated at a reduced rate."
      },
      {
        question: "How long does it actually take?",
        answer: "Seven to ten days for most people. Weather and load availability are the variables, not you."
      },
      {
        question: "Do I need to have done a tandem first?",
        answer: "No, but most people have. It takes the edge off the first exit."
      },
      {
        question: "Does this get me a licence?",
        answer: "AFF is the first part. The A-Licence course adds the consolidation jumps, packing class and exam needed to actually hold the licence."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Allow buffer days — weather stops jumping more often than anything else.",
        "Tell us your weight in advance so we can confirm gear availability."
      ],
      "Not suitable for": [
        "Under 18s",
        "Anyone outside the dropzone's weight limits"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Levels can be repeated at a reduced rate if you need another go — that is normal, not a failure.",
    status: "active",
    is_featured: true,
    sort_order: 1,
    seo_title: "AFF Skydiving Course in Thailand — Accelerated Freefall Training",
    seo_description: "Seven-level AFF course at Pattaya Dropzone. Ground school to solo freefall in 7–10 days."
  },
  {
    id: 2,
    legacy_tour_id: 4,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "A License Course — Full USPA Certification",
    slug: "a-license-skydiving-course-thailand",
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
    cancellation_policy: "Course fees are refundable up to 14 days before the start date, minus the deposit.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "student-solo.jpg",
        alt: "Student on a solo jump"
      },
      {
        file: "student-solo-3.jpg",
        alt: "Student under canopy"
      },
      {
        file: "student-landing.jpg",
        alt: "Student landing at the dropzone"
      }
    ],
    short_description: "Everything in AFF plus the consolidation jumps, packing class and exam needed to hold a USPA A-Licence.",
    overview: "Everything in the AFF course plus the consolidation jumps, coaching and checks needed to walk away with a USPA A-License. That means 25 jumps, the A-License proficiency card signed off, water training, packing class and the written exam. This is the full path from never having jumped to being cleared to jump solo at dropzones worldwide.",
    snapshots_json: [
      "Course length: 3–4 weeks",
      "25 jumps minimum",
      "USPA A-License on completion",
      "Packing class included"
    ],
    highlights_json: [
      "Ground school, 7 AFF levels and 18 consolidation jumps",
      "A-License proficiency card signed off by an instructor",
      "Packing class so you can pack your own main",
      "Written exam prep and check dive"
    ],
    curriculum_json: [
      {
        title: "Ground school and AFF levels 1–7",
        text: "The complete AFF programme — everything covered in the standalone AFF course."
      },
      {
        title: "Consolidation jumps",
        text: "Eighteen further jumps building the skills on the A-Licence proficiency card: turns, tracking, docking and accuracy."
      },
      {
        title: "Packing class",
        text: "Learn to pack your own main. Required for the licence and it saves you money for the rest of your jumping life."
      },
      {
        title: "Water training",
        text: "Standard USPA requirement — what to do if you land in water."
      },
      {
        title: "Written exam and check dive",
        text: "The exam, then a check dive with an instructor to sign the card off."
      }
    ],
    requirements_json: [
      "18 or over with photo ID",
      "Able to meet the dropzone's weight limit",
      "Three to four clear weeks in country",
      "Comfortable swimming — water training is part of the licence"
    ],
    included_json: [
      "Everything in the AFF course",
      "18 consolidation and coach jumps",
      "Packing class and gear handling",
      "Water training and written exam",
      "USPA A-License paperwork"
    ],
    excluded_json: [
      "USPA membership fee",
      "Accommodation and food",
      "Your own gear"
    ],
    faqs_json: [
      {
        question: "How many jumps is it in total?",
        answer: "Twenty-five minimum, which is the USPA requirement for the A-Licence."
      },
      {
        question: "Can I do AFF first and decide later?",
        answer: "Yes. Plenty of people do AFF, go home, and come back for the consolidation jumps. It costs a little more overall."
      },
      {
        question: "Is the licence valid outside Thailand?",
        answer: "A USPA A-Licence is recognised at dropzones worldwide. Some countries want a conversion — ask us about the one you are heading to."
      },
      {
        question: "What if the weather eats my three weeks?",
        answer: "It happens. Pattaya jumps year round, which is exactly why we run the course there — but build in buffer days."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Block out three to four full weeks.",
        "USPA membership is separate and is paid directly to USPA."
      ],
      "Not suitable for": [
        "Under 18s",
        "Anyone who cannot swim — water training is required"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Most students finish in three to four weeks depending on weather and load availability.",
    status: "active",
    is_featured: true,
    sort_order: 2,
    seo_title: "USPA A-License Course in Thailand — Full Skydiving Certification",
    seo_description: "Complete A-Licence course at Pattaya Dropzone: AFF, 25 jumps, packing class, water training and exam."
  },
  {
    id: 3,
    legacy_tour_id: null,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Coach Jumps — One-to-One Freefall Coaching",
    slug: "coach-jumps-skydiving-thailand",
    subtitle: "For licensed jumpers who want to fly better",
    course_type: "Coaching",
    level: "A-Licence and above",
    location_display: "Pattaya Dropzone, Thailand",
    duration_label: "Per jump",
    duration_days: 1,
    price: 4200,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Cancel or move a coached jump free of charge up to 24 hours before.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "instructor-teaching.jpg",
        alt: "Coach briefing a jumper on the ground"
      },
      {
        file: "student-freefall-instructors.jpg",
        alt: "Coached jump in freefall"
      },
      {
        file: "jumper-portrait.jpg",
        alt: "Jumper after a coached jump"
      }
    ],
    short_description: "One coach, one jumper, one thing to fix. Booked by the jump rather than as a block.",
    overview: "Freefall coaching for licensed jumpers. You pick what you want to work on — fall rate, turns, tracking, exits, docking — and a coach flies with you, films it and debriefs it afterwards. Booked one jump at a time, so you can take one or ten.",
    snapshots_json: [
      "Booked per jump",
      "Video debrief every time",
      "A-Licence and above",
      "Free cancellation"
    ],
    highlights_json: [
      "A coach flying with you, not just watching from the ground",
      "Video of every jump, reviewed with you afterwards",
      "Work on one specific thing at a time",
      "No block booking — take as many or as few as you want"
    ],
    curriculum_json: [
      {
        title: "Ground brief",
        text: "Agree what you are working on and rehearse it on the ground."
      },
      {
        title: "The jump",
        text: "Your coach flies with you and films the whole dive."
      },
      {
        title: "Debrief",
        text: "Watch the video back and pick the one thing to change next time."
      }
    ],
    requirements_json: [
      "A valid A-Licence or higher",
      "Logbook and current membership",
      "Your own gear or a rental booked with us"
    ],
    included_json: [
      "One coached jump with a rated coach",
      "Ground brief and dive plan",
      "In-air video",
      "Video debrief afterwards"
    ],
    excluded_json: [
      "Jump ticket",
      "Gear rental",
      "Membership and insurance"
    ],
    faqs_json: [
      {
        question: "How many coach jumps do I need?",
        answer: "There is no set number. Most people book two or three around a specific problem, then go away and practise."
      },
      {
        question: "Is the jump ticket included?",
        answer: "No — the coaching fee is separate from the jump ticket you pay the dropzone."
      },
      {
        question: "Can I book several in one trip?",
        answer: "Yes. Tell us how many and roughly when, and we will schedule them across your days."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Bring your logbook and licence.",
        "Have an idea of what you want to work on — it makes the jump far more useful."
      ],
      "Not suitable for": [
        "Students still on AFF, who fly with their AFF instructors instead"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Priced per jump. The dropzone's jump ticket is paid separately.",
    status: "active",
    is_featured: true,
    sort_order: 3,
    seo_title: "Skydiving Coach Jumps in Thailand — One-to-One Freefall Coaching",
    seo_description: "Coached freefall jumps at Pattaya Dropzone for licensed jumpers, with video debriefs."
  },
  {
    id: 4,
    legacy_tour_id: null,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Canopy Piloting — Flying and Landing Your Parachute",
    slug: "canopy-piloting-course-thailand",
    subtitle: "The half of skydiving most people never train",
    course_type: "Canopy",
    level: "A-Licence and above",
    location_display: "Pattaya Dropzone, Thailand",
    duration_label: "2 days",
    duration_days: 2,
    price: 7800,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 48 hours before the course starts.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "canopy-portrait.jpg",
        alt: "Jumper flying a canopy"
      },
      {
        file: "canopy-tall.jpg",
        alt: "Canopy above the dropzone"
      },
      {
        file: "student-landing.jpg",
        alt: "Landing on the dropzone"
      }
    ],
    short_description: "Accuracy, flat turns and consistent landings — the skills that keep jumpers out of trouble.",
    overview: "Most skydiving injuries happen under a perfectly good parachute. This course covers what your canopy actually does: flat turns, flare timing, landing patterns, accuracy and how to handle a bad spot or a crowded landing area. Two days of jumps with a canopy coach watching every landing.",
    snapshots_json: [
      "Course length: 2 days",
      "Ground school + coached jumps",
      "Every landing filmed",
      "A-Licence and above"
    ],
    highlights_json: [
      "Flat turns and flare timing, drilled properly",
      "Landing patterns and how to fly a crowded circuit",
      "Accuracy work with immediate feedback",
      "Every landing filmed and reviewed"
    ],
    curriculum_json: [
      {
        title: "Canopy ground school",
        text: "What the canopy does, why it does it, and where people get hurt."
      },
      {
        title: "Flat turns and flare",
        text: "Drills at altitude, then applied on landing."
      },
      {
        title: "Patterns and accuracy",
        text: "Flying a predictable circuit and putting it down where you meant to."
      },
      {
        title: "Debriefs",
        text: "Every landing filmed and reviewed the same day."
      }
    ],
    requirements_json: [
      "A valid A-Licence or higher",
      "Your own canopy or a rental booked with us",
      "Logbook and current membership"
    ],
    included_json: [
      "Canopy ground school",
      "Coached jumps across two days",
      "Video of every landing",
      "Written notes to take away"
    ],
    excluded_json: [
      "Jump tickets",
      "Gear rental",
      "Membership and insurance"
    ],
    faqs_json: [
      {
        question: "Is this only for people who want to swoop?",
        answer: "No — the opposite. Most of it is about landing safely and predictably, which matters at every level."
      },
      {
        question: "How many jumps is it?",
        answer: "It runs across two days of jumping. The exact number depends on weather and load availability."
      },
      {
        question: "Do I need my own canopy?",
        answer: "It helps, because you are learning that specific wing, but we can arrange a rental."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Bring your logbook and licence.",
        "Tell us what canopy you fly so the coach can plan around it."
      ],
      "Not suitable for": [
        "Students who have not yet been cleared to jump solo"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Jump tickets are paid separately at the dropzone.",
    status: "active",
    is_featured: true,
    sort_order: 4,
    seo_title: "Canopy Piloting Course in Thailand — Parachute Flying and Landing",
    seo_description: "Two-day canopy course at Pattaya Dropzone: flat turns, flare timing, patterns and accuracy."
  },
  {
    id: 5,
    legacy_tour_id: null,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Formation Flying — Jumping With Other People",
    slug: "formation-skydiving-course-thailand",
    subtitle: "Belly flying, docking and staying on level",
    course_type: "Formation",
    level: "A-Licence and above",
    location_display: "Pattaya Dropzone, Thailand",
    duration_label: "Per jump",
    duration_days: 1,
    price: 6500,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Cancel or move free of charge up to 24 hours before.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "belly-formation.jpg",
        alt: "Belly formation in freefall"
      },
      {
        file: "formation-jump.jpg",
        alt: "Jumpers docking in freefall"
      },
      {
        file: "belly-formation-2.jpg",
        alt: "Four-way formation"
      }
    ],
    short_description: "How to fly relative to someone else — level, slot and dock, without funnelling it.",
    overview: "Jumping on your own gets old. Formation flying is how you jump with other people: holding level, moving where you intend to, taking a slot and docking without wrecking the formation. Coached one jump at a time, filmed from the outside so you can see what actually happened.",
    snapshots_json: [
      "Booked per jump",
      "Filmed from outside",
      "A-Licence and above",
      "Free cancellation"
    ],
    highlights_json: [
      "Fall rate, level and slot control",
      "Docking without taking the formation out",
      "Filmed from outside, not from your own head",
      "Progressive — from two-way up to bigger groups"
    ],
    curriculum_json: [
      {
        title: "Ground rehearsal",
        text: "Walk the dive on the ground until it is automatic."
      },
      {
        title: "The jump",
        text: "Fly it with a coach, filmed from outside the formation."
      },
      {
        title: "Debrief",
        text: "Watch it back and pick the one fix for the next jump."
      }
    ],
    requirements_json: [
      "A valid A-Licence or higher",
      "Stable freefall and reliable deployment",
      "Logbook and current membership"
    ],
    included_json: [
      "One coached formation jump",
      "Ground rehearsal and dive plan",
      "Outside video",
      "Debrief afterwards"
    ],
    excluded_json: [
      "Jump ticket",
      "Gear rental",
      "Membership and insurance"
    ],
    faqs_json: [
      {
        question: "How many people do I jump with?",
        answer: "Two-way to start. Once you are holding level and docking cleanly, we build up."
      },
      {
        question: "Do I need my own gear?",
        answer: "Not necessarily — rental can be arranged, but your own rig makes fall rate more consistent."
      },
      {
        question: "Is this the same as coach jumps?",
        answer: "Related, but this is specifically about flying with other people rather than solo skills."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Bring your logbook and licence.",
        "Be current — if you have not jumped in months, do a solo first."
      ],
      "Not suitable for": [
        "Students still on AFF"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Priced per jump. Jump tickets are paid separately at the dropzone.",
    status: "active",
    is_featured: true,
    sort_order: 5,
    seo_title: "Formation Skydiving Course in Thailand — Belly Flying and Docking",
    seo_description: "Coached formation skydiving jumps at Pattaya Dropzone, filmed from outside and debriefed."
  },
  {
    id: 6,
    legacy_tour_id: null,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Wingsuit First Flight Course",
    slug: "wingsuit-first-flight-course-thailand",
    subtitle: "The step after you have the jumps behind you",
    course_type: "Wingsuit",
    level: "200+ jumps",
    location_display: "Pattaya Dropzone, Thailand",
    duration_label: "2 days",
    duration_days: 2,
    price: 32000,
    currency: "THB",
    tag: "",
    free_cancellation: false,
    cancellation_policy: "Refundable up to 14 days before the course starts, minus the deposit.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "wingsuit.jpg",
        alt: "Wingsuit pilot in flight"
      },
      {
        file: "wingsuit-flight.jpg",
        alt: "Wingsuit flying over the coast"
      },
      {
        file: "wingsuit-thumb.jpg",
        alt: "Wingsuit before the jump"
      }
    ],
    short_description: "The recognised first flight course: ground school, suit fitting and coached flights.",
    overview: "A wingsuit changes everything about the exit, the freefall and the deployment, which is why there is a jump requirement and a formal course. Ground school covers the suit, the exit, flight and — most importantly — deployment and emergency procedures. Then you fly it with a wingsuit instructor.",
    snapshots_json: [
      "Course length: 2 days",
      "200 jumps minimum",
      "Suit provided for the course",
      "Instructor on every flight"
    ],
    highlights_json: [
      "Recognised first flight course structure",
      "Suit fitting and handling on the ground first",
      "Exit, flight and deployment drilled before you fly",
      "A wingsuit instructor on every jump"
    ],
    curriculum_json: [
      {
        title: "Ground school",
        text: "The suit, the exit, the flight, and what to do when it goes wrong."
      },
      {
        title: "Suit handling",
        text: "Fitting, wing management and deployment practice on the ground."
      },
      {
        title: "First flights",
        text: "Coached flights with a wingsuit instructor alongside."
      },
      {
        title: "Debriefs",
        text: "Video review after each flight."
      }
    ],
    requirements_json: [
      "At least 200 jumps, logged",
      "Jumps within the last six months — currency matters here",
      "A valid licence and your own rig with a suitable canopy",
      "Logbook available for the instructor to check"
    ],
    included_json: [
      "Wingsuit ground school",
      "Suit hire for the course",
      "Coached first flights with an instructor",
      "Video debrief after each flight"
    ],
    excluded_json: [
      "Jump tickets",
      "Your own rig",
      "Membership and insurance"
    ],
    faqs_json: [
      {
        question: "Why 200 jumps?",
        answer: "It is the standard requirement. A wingsuit changes your deployment and your emergency procedures, and you need the jumps behind you before adding that."
      },
      {
        question: "Do I need to buy a suit first?",
        answer: "No. A suit is provided for the course — buying one before you have flown is a mistake."
      },
      {
        question: "What if I do not have the jump numbers yet?",
        answer: "Come and build them. Our coach jumps and the Russia boogie exist partly for this."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Bring your logbook — the instructor will check your numbers and currency.",
        "Your rig needs a canopy suited to wingsuit deployments; ask us if unsure."
      ],
      "Not suitable for": [
        "Anyone under 200 jumps",
        "Anyone out of currency"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Jump tickets are paid separately at the dropzone.",
    status: "active",
    is_featured: true,
    sort_order: 6,
    seo_title: "Wingsuit First Flight Course in Thailand",
    seo_description: "Wingsuit first flight course at Pattaya Dropzone: ground school, suit hire and coached flights."
  },
  {
    id: 7,
    legacy_tour_id: null,
    adventure_id: 1,
    destination_id: 1,
    partner_id: 1,
    title: "Licence Renewal & Currency Jumps",
    slug: "licence-renewal-currency-jumps-thailand",
    subtitle: "Getting current again after time off",
    course_type: "Renewal",
    level: "Lapsed or out-of-currency jumpers",
    location_display: "Pattaya Dropzone, Thailand",
    duration_label: "1 day",
    duration_days: 1,
    price: 5400,
    currency: "THB",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 24 hours before your slot.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "gearing-up.jpg",
        alt: "Jumper gearing up"
      },
      {
        file: "packing-gear.jpg",
        alt: "Packing a rig"
      },
      {
        file: "rigs.jpg",
        alt: "Rigs laid out"
      }
    ],
    short_description: "A refresher, a check jump and the paperwork, for jumpers coming back after a break.",
    overview: "If you have been away from the sport for a while, most dropzones will want a refresher and a check jump before letting you loose. This covers the refresher brief, emergency procedure drills, a check jump with an instructor, and the paperwork to get your licence and membership current again.",
    snapshots_json: [
      "One day",
      "Refresher + check jump",
      "Paperwork handled",
      "Free cancellation"
    ],
    highlights_json: [
      "Refresher brief and emergency procedure drills",
      "A check jump with an instructor",
      "Gear check and a packing refresher if you want one",
      "Licence and membership paperwork sorted"
    ],
    curriculum_json: [
      {
        title: "Refresher brief",
        text: "Everything that fades when you have not jumped in a while."
      },
      {
        title: "Emergency procedure drills",
        text: "In the harness, until the responses come back."
      },
      {
        title: "Check jump",
        text: "A jump with an instructor watching, then a debrief."
      },
      {
        title: "Paperwork",
        text: "Licence and membership brought up to date."
      }
    ],
    requirements_json: [
      "A previously held licence, even if lapsed",
      "Your logbook",
      "Your own gear or a rental booked with us"
    ],
    included_json: [
      "Refresher ground brief",
      "Emergency procedure drills in the harness",
      "Check jump with an instructor",
      "Help with licence and membership paperwork"
    ],
    excluded_json: [
      "Jump ticket",
      "Membership fees",
      "Gear rental"
    ],
    faqs_json: [
      {
        question: "How long can a licence lapse before this is not enough?",
        answer: "It depends how long and how many jumps you had. Message us with both and we will tell you honestly whether this covers it or whether you need more."
      },
      {
        question: "Do I need this if I have only had a few months off?",
        answer: "Often yes — most dropzones set a currency window. It is a short day and it is the cheap way to find out you are rusty."
      },
      {
        question: "Can I do a packing refresher at the same time?",
        answer: "Yes, ask when you book and we will build it into the day."
      }
    ],
    important_info_json: {
      "Before you book": [
        "Bring your logbook and your old licence.",
        "Tell us how long you have been out and your total jumps."
      ],
      "Not suitable for": [
        "Anyone who has never held a licence — you want the AFF course"
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Jump tickets are paid separately at the dropzone.",
    status: "active",
    is_featured: false,
    sort_order: 7,
    seo_title: "Skydiving Licence Renewal and Currency Jumps in Thailand",
    seo_description: "Refresher, check jump and paperwork for jumpers getting current again at Pattaya Dropzone."
  },
  {
    id: 8,
    legacy_tour_id: null,
    adventure_id: 3,
    destination_id: 7,
    partner_id: null,
    title: "PADI Open Water Diver Course — Koh Tao",
    slug: "padi-open-water-course-koh-tao",
    subtitle: "Three to four days to a licence that works anywhere in the world",
    course_type: "Certification",
    level: "Beginner",
    location_display: "Koh Tao, Thailand",
    duration_label: "3–4 days",
    duration_days: 4,
    price: 12000,
    currency: "THB",
    tag: "best seller",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 48 hours before the course starts.",
    languages_json: [
      "English",
      "Hindi",
      "Thai"
    ],
    images_json: [
      {
        file: "scuba-openwater.jpg",
        alt: "Three divers in a line over a reef slope, an instructor leading"
      },
      {
        file: "scuba-divers.jpg",
        alt: "Two divers descending over coral"
      }
    ],
    short_description: "The entry-level diving licence, done where it is cheapest to do properly: theory, five confined-water sessions and four open-water dives.",
    overview: "The PADI Open Water Diver certification lets you dive to eighteen metres anywhere in the world with a buddy, and it never expires. Koh Tao is where more people earn it than almost anywhere else, because the training bays are shallow and sheltered and the boats are ten minutes away. The course is theory you do online before you arrive, five confined-water skill sessions, and four open-water dives across three to four days.",
    snapshots_json: [
      "3–4 days",
      "Five confined-water sessions",
      "Four open-water dives",
      "Certified to 18 m, worldwide, for life"
    ],
    highlights_json: [
      "A licence that works at any dive centre in the world and never expires",
      "Theory done online before you arrive, so the days are spent in the water",
      "Shallow, sheltered training bays and ten-minute boat rides",
      "Small groups — four students to an instructor at most"
    ],
    curriculum_json: [
      {
        title: "Knowledge development",
        text: "Five sections of theory and quizzes, done online before you arrive. Pressure, equipment, planning and safety."
      },
      {
        title: "Confined water 1–2",
        text: "Assembling the kit, breathing underwater, clearing a mask, recovering a regulator."
      },
      {
        title: "Confined water 3–5",
        text: "Buoyancy, out-of-air drills with a buddy, controlled ascents, removing and replacing the mask."
      },
      {
        title: "Open water 1–2",
        text: "First two dives to twelve metres, repeating the skills in the sea."
      },
      {
        title: "Open water 3–4",
        text: "Two dives to eighteen metres, navigation, and the final exam."
      }
    ],
    requirements_json: [
      "Minimum age 10 for Junior Open Water, 15 for full certification",
      "Comfortable in water — a 200 m swim and 10 minutes of floating",
      "Medical questionnaire; some conditions need a doctor's sign-off",
      "No flying for 18 hours after the last dive"
    ],
    included_json: [
      "PADI e-learning materials",
      "All dive equipment for the course",
      "Five confined-water sessions and four open-water dives",
      "Instructor, boat trips and insurance",
      "PADI certification fee"
    ],
    excluded_json: [
      "Accommodation on Koh Tao",
      "Ferry to the island",
      "Underwater photos and video",
      "Meals"
    ],
    faqs_json: [
      {
        question: "How long does it take?",
        answer: "Three to four days depending on the centre and how the group goes. The theory is done online beforehand, which is what keeps it to three."
      },
      {
        question: "Does the certification expire?",
        answer: "No. If you have not dived for a year or so most centres will suggest a refresher, but the licence itself is for life."
      },
      {
        question: "What if I cannot clear my mask?",
        answer: "Almost everyone struggles with that one. You repeat it until it is dull, in water you can stand up in. Nobody moves to the sea before they are ready."
      },
      {
        question: "How deep will I go?",
        answer: "Twelve metres on the first two dives, eighteen on the last two — which is the limit the certification allows."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Start the online theory a few days before you arrive; it takes about six hours.",
        "You cannot fly for 18 hours after your last dive — book your flight home accordingly.",
        "Bring reef-safe sunscreen. Koh Tao's reefs are shallow and heavily used."
      ],
      Requirements: [
        "Minimum age 15 for the full certification, 10 for Junior.",
        "A 200 m swim and 10 minutes floating, untimed.",
        "Medical questionnaire — asthma, heart conditions and recent surgery need sign-off."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Price varies a little by dive centre — we confirm the exact figure when we hold your place.",
    status: "active",
    is_featured: true,
    sort_order: 8,
    seo_title: "PADI Open Water Diver Course on Koh Tao, Thailand",
    seo_description: "Get certified in 3–4 days on Koh Tao. Theory online, five confined-water sessions, four open-water dives."
  },
  {
    id: 9,
    legacy_tour_id: null,
    adventure_id: 2,
    destination_id: 6,
    partner_id: null,
    title: "Paragliding Pilot Course (P1) — Bir Billing",
    slug: "paragliding-pilot-course-p1-bir-billing",
    subtitle: "Ten to fourteen days from ground handling to solo flights",
    course_type: "Pilot Training",
    level: "Beginner",
    location_display: "Bir Billing, Himachal Pradesh, India",
    duration_label: "10–14 days",
    duration_days: 14,
    price: 30000,
    currency: "INR",
    tag: "",
    free_cancellation: false,
    cancellation_policy: "Deposits are non-refundable inside 14 days. Weather delays are moved at no cost.",
    languages_json: [
      "English",
      "Hindi"
    ],
    images_json: [
      {
        file: "paragliding-course.jpg",
        alt: "A student ground-handling a wing on a training slope, instructor watching"
      },
      {
        file: "paragliding-flight.jpg",
        alt: "A paraglider above the Himalayan foothills"
      }
    ],
    short_description: "The first pilot rating: ground handling, low flights on the training slope, then supervised solo flights from the top.",
    overview: "P1 is where you stop being a passenger. You start on the training slope learning to inflate and control the wing on the ground — which is most of the first week, and the part that decides whether the rest goes well. From there it is short hops a few metres up, then progressively higher flights, and finally supervised solo flights from the launch with a radio in your ear. Ten to fourteen days depending on the weather, which in Bir is the only variable that matters.",
    snapshots_json: [
      "10–14 days",
      "Ground handling, then solo flights",
      "Radio-supervised throughout",
      "October to June only"
    ],
    highlights_json: [
      "Learn where India's paragliding community actually flies",
      "Ground handling until the wing does what you tell it — the part most courses rush",
      "Progressive solo flights with an instructor on the radio",
      "Sets you up for the P2 rating and cross-country flying"
    ],
    curriculum_json: [
      {
        title: "Theory",
        text: "Weather, air law, wing design, and how not to get caught out by a change in conditions."
      },
      {
        title: "Ground handling",
        text: "Inflating, controlling and killing the wing on flat ground and on the slope. Several days of it."
      },
      {
        title: "Low flights",
        text: "Short hops on the training slope — take-off, straight glide, landing."
      },
      {
        title: "High flights",
        text: "Progressively higher launches with turns and approach practice."
      },
      {
        title: "Supervised solos",
        text: "Flights from the main launch with an instructor on the radio."
      }
    ],
    requirements_json: [
      "Minimum age 16",
      "Reasonable fitness — carrying a wing uphill is the hard part",
      "No prior flying experience needed",
      "October to June; the site closes for the monsoon"
    ],
    included_json: [
      "Wing, harness, helmet and radio for the course",
      "Instruction and radio supervision",
      "Transport to the launch on flying days",
      "Course certificate on completion"
    ],
    excluded_json: [
      "Accommodation and meals in Bir",
      "Travel to Himachal Pradesh",
      "Personal equipment if you decide to buy",
      "Insurance"
    ],
    faqs_json: [
      {
        question: "How fit do I need to be?",
        answer: "Fit enough to carry fifteen kilos up a slope repeatedly. The flying is not physical; the walking back up is."
      },
      {
        question: "What if the weather is bad?",
        answer: "You wait. Bir flies most days in season, but a course booked for ten days can take fourteen. Do not book a tight return flight."
      },
      {
        question: "Can I fly anywhere after P1?",
        answer: "P1 is a supervised rating — you fly at sites with an instructor present. P2 is the one that lets you fly independently, and it is the natural next step."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Allow more days than the course needs. Weather decides the schedule.",
        "Bring gloves, sunglasses and boots with ankle support.",
        "The site is closed entirely July to September."
      ],
      Requirements: [
        "Minimum age 16, under-18s need a parent's consent.",
        "No prior experience needed."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Runs October to June. Closed for the monsoon.",
    status: "active",
    is_featured: false,
    sort_order: 9,
    seo_title: "Paragliding Pilot Course (P1) in Bir Billing, India",
    seo_description: "Learn to fly solo in Bir Billing — ground handling, low flights and supervised solos over 10–14 days."
  },
  {
    id: 10,
    legacy_tour_id: null,
    adventure_id: 4,
    destination_id: 8,
    partner_id: null,
    title: "Snowboard Beginner Course — Gulmarg",
    slug: "snowboard-beginner-course-gulmarg",
    subtitle: "Three days from strapping in to linking turns off the gondola",
    course_type: "Beginner Course",
    level: "Beginner",
    location_display: "Gulmarg, Kashmir, India",
    duration_label: "3 days",
    duration_days: 3,
    price: 17000,
    currency: "INR",
    tag: "",
    free_cancellation: true,
    cancellation_policy: "Free cancellation up to 7 days before. Days lost to weather are made up or refunded.",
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
        file: "snowboarding-trees.jpg",
        alt: "A snowboarder riding between snow-covered pines"
      }
    ],
    short_description: "Three consecutive days with the same instructor, board and boots included, taking you from the nursery slope to gondola phase one.",
    overview: "One day on a snowboard teaches you how much you do not know. Three consecutive days is what it actually takes to get past the falling-over stage and start enjoying it. You keep the same instructor throughout, which matters more than it sounds — they know what you fixed yesterday. Day one is the nursery slope, day two is linking turns, day three is riding gondola phase one top to bottom.",
    snapshots_json: [
      "3 consecutive days",
      "Same instructor throughout",
      "Board, boots and pass included",
      "Season December to March"
    ],
    highlights_json: [
      "Three days is the point where snowboarding stops being frustrating",
      "The same instructor all three days, so nothing gets re-taught",
      "Board, boots, helmet and lift pass included",
      "Finish riding gondola phase one from the top"
    ],
    curriculum_json: [
      {
        title: "Day one — the nursery slope",
        text: "Strapping in, skating, sliding on one edge, stopping. Expect to fall over a lot; everyone does."
      },
      {
        title: "Day two — turns",
        text: "Heel edge to toe edge and back. This is the day it starts to click."
      },
      {
        title: "Day three — the gondola",
        text: "Phase one, top to bottom, linking turns on a real run."
      }
    ],
    requirements_json: [
      "Minimum age 12",
      "Reasonable general fitness",
      "No prior snow experience needed",
      "December to March"
    ],
    included_json: [
      "Snowboard, boots and helmet for three days",
      "Instructor for three days",
      "Gondola and lift pass",
      "Basic insurance"
    ],
    excluded_json: [
      "Outerwear, gloves and goggles — hire available locally",
      "Accommodation and meals in Gulmarg",
      "Travel to Kashmir"
    ],
    faqs_json: [
      {
        question: "Why three days and not one?",
        answer: "One day gets you sliding and stopping. Two gets you turning badly. Three is roughly where it stops feeling like a fight, which is why the course is built that way."
      },
      {
        question: "What if it snows too hard to ride?",
        answer: "The mountain closes for weather more often than a European resort. A day lost is made up later in your trip, or refunded."
      },
      {
        question: "Is Gulmarg not an expert mountain?",
        answer: "The upper mountain is. The base area and phase one are wide, gentle and quiet — better beginner terrain than most people expect."
      }
    ],
    important_info_json: {
      "Know before you go": [
        "Gulmarg is at 2,650 m. Take the first day steadily.",
        "Waterproof gloves matter more than anything else you bring.",
        "Build spare days into your trip for weather."
      ],
      Requirements: [
        "Minimum age 12.",
        "No prior snow experience needed."
      ]
    },
    booking_options_json: [],
    add_ons_json: [],
    note: "Runs December to March, subject to snow.",
    status: "active",
    is_featured: false,
    sort_order: 10,
    seo_title: "Snowboard Beginner Course in Gulmarg, Kashmir",
    seo_description: "Three days learning to snowboard in Gulmarg with the same instructor, board, boots and lift pass included."
  }
];

export default rows;
