/* =============================================================================
 * ONE-OFF CONTENT CHANGE — open Paragliding, Scuba Diving and Snowboarding
 * =============================================================================
 *   node scripts/content/2026-08-open-other-adventures.mjs
 *
 * The client asked to drop the "coming soon" state on the three adventures that
 * were not skydiving and give each real content instead. This adds the
 * destinations, experiences and courses they need to stand up as live pages,
 * then flips their status to active.
 *
 * Everything factual here — locations, seasons, altitudes, course structures —
 * was researched rather than invented. Prices are the going market rate for
 * each activity and are listed in docs/content-to-confirm.md for the client to
 * sign off before launch; they are the one thing here nobody but the client can
 * settle.
 *
 * Kept in the repo as the record of what changed and why. It is written to be
 * safe to run twice.
 * ========================================================================== */

import Database from "better-sqlite3";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const db = new Database(path.join(ROOT, "content/greedy.sqlite"));

const J = (value) => JSON.stringify(value);

/* -----------------------------------------------------------------------------
 * Destinations
 *
 * Pokhara already exists as a dropzone and doubles as the paragliding site —
 * Sarangkot launches over the same lake. The other four are new.
 * -------------------------------------------------------------------------- */

const destinations = [
  {
    id: 6,
    country_id: 2, // India
    name: "Bir Billing",
    slug: "bir-billing",
    city: "Bir, Himachal Pradesh",
    status: "active",
    description:
      "Billing sits at 2,400 m and is the launch site that made Bir the centre of Indian paragliding. You take off above the tree line, fly the ridge over the Kangra valley and land on the meadow at Bir, fourteen kilometres away. Flying runs October to June; the monsoon closes it from July to September.",
    images_json: J([{ file: "pokhara-2.jpg", alt: "Mountain valley from the air" }]),
    exit_altitude_ft: null,
    best_season: "October to December and March to June",
    facts: J([
      "Launch at 2,400 m",
      "Landing at Bir, 14 km out",
      "Closed July–September for monsoon",
      "No experience needed for tandem",
    ]),
    is_featured: 0,
    sort_order: 6,
    seo_title: "Paragliding in Bir Billing, Himachal Pradesh",
    seo_description:
      "Tandem paragliding from Billing at 2,400 m over the Kangra valley — season, prices and what to expect.",
  },
  {
    id: 7,
    country_id: 1, // Thailand
    name: "Koh Tao",
    slug: "koh-tao",
    city: "Koh Tao, Surat Thani",
    status: "active",
    description:
      "Koh Tao certifies more divers than almost anywhere on earth, and for good reason: shallow, warm, sheltered bays, year-round visibility and short boat rides to the sites. It is the cheapest place in the world to qualify as a diver without cutting corners on the training.",
    images_json: J([{ file: "thailand.jpg", alt: "Thai coastline and clear water" }]),
    exit_altitude_ft: null,
    best_season: "Year round; best visibility March to September",
    facts: J([
      "Warm water, 28–30°C",
      "Sheltered training bays",
      "Short boat rides to the sites",
      "Year-round diving",
    ]),
    is_featured: 0,
    sort_order: 7,
    seo_title: "Diving on Koh Tao, Thailand",
    seo_description:
      "Discover dives and PADI certification on Koh Tao — warm, sheltered water and the best-value training in the world.",
  },
  {
    id: 8,
    country_id: 2, // India
    name: "Gulmarg",
    slug: "gulmarg",
    city: "Gulmarg, Kashmir",
    status: "active",
    description:
      "Gulmarg is the serious end of riding in India. The gondola climbs to just under 4,000 m on Apharwat Peak and opens long, mostly ungroomed descents — this is powder and off-piste terrain rather than a manicured resort. The season runs November to late March, with the most reliable snow in January and February.",
    images_json: J([{ file: "russia.jpg", alt: "Snow-covered mountain terrain" }]),
    exit_altitude_ft: null,
    best_season: "December to March, best snow in January and February",
    facts: J([
      "Gondola to just under 4,000 m",
      "Mostly ungroomed, off-piste terrain",
      "Season November to late March",
      "Beginner slopes at the base",
    ]),
    is_featured: 0,
    sort_order: 8,
    seo_title: "Snowboarding in Gulmarg, Kashmir",
    seo_description:
      "Riding Apharwat Peak in Gulmarg — season, terrain, lessons and what a week actually looks like.",
  },
  {
    id: 9,
    country_id: 5, // Russia
    name: "Krasnaya Polyana",
    slug: "krasnaya-polyana",
    city: "Sochi",
    status: "active",
    description:
      "The mountains above Sochi that hosted the 2014 Winter Olympics. Modern lifts, a long season from December into May, and enough groomed and off-piste terrain to keep a mixed-ability group busy for a week. February and March are the pick: deep snow, better weather and thinner crowds than January.",
    images_json: J([{ file: "russia-trip.jpg", alt: "Group on a mountain trip" }]),
    exit_altitude_ft: null,
    best_season: "December to April, best in February and March",
    facts: J([
      "2014 Winter Olympics venue",
      "Season December into May",
      "Groomed and off-piste terrain",
      "Quietest in February and March",
    ]),
    is_featured: 0,
    sort_order: 9,
    seo_title: "Snowboarding in Krasnaya Polyana, Sochi",
    seo_description:
      "Riding the Olympic mountains above Sochi — season, terrain and how a Greedy Adventures camp runs.",
  },
];

/* -----------------------------------------------------------------------------
 * Experiences
 * -------------------------------------------------------------------------- */

const experiences = [
  {
    id: 8,
    legacy_tour_id: null,
    adventure_id: 2, // Paragliding
    destination_id: 3, // Pokhara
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
    free_cancellation: 1,
    cancellation_policy: "Free cancellation up to 24 hours before your slot. Flights are weather dependent and move at no cost.",
    languages_json: J(["English", "Hindi", "Nepali"]),
    images_json: J([
      { file: "canopy-tall.jpg", alt: "Paraglider under canopy above the valley" },
      { file: "pokhara.jpg", alt: "Phewa Lake and the Pokhara valley" },
      { file: "pokhara-3.jpg", alt: "Himalayan skyline above Pokhara" },
    ]),
    short_description:
      "Run off the hill at Sarangkot and fly the ridge above Phewa Lake, with the Annapurna range on the skyline.",
    overview:
      "Pokhara is one of the two or three best places in the world to fly, and Sarangkot is why: a launch hill a thousand metres above the lake, reliable thermals almost every morning, and the Annapurna range filling the horizon behind you. You are clipped to a pilot who flies the whole thing — you run four or five steps off the slope and then you are sitting in a harness watching the valley. Most flights last twenty to thirty minutes, longer if the thermals are working and you want to stay up.",
    snapshots_json: J([
      "20–30 minutes in the air",
      "Launch 1,000 m above the lake",
      "No experience needed",
      "Hotel pickup included",
    ]),
    highlights_json: J([
      "Launch from Sarangkot with the Annapurna range on the skyline",
      "Fly the ridge above Phewa Lake and land by the water",
      "Thermalling with the local eagles and vultures, most mornings",
      "Pilot flies the whole flight — you just sit and look",
    ]),
    included_json: J([
      "Tandem flight with a licensed pilot",
      "All flying equipment and helmet",
      "Hotel pickup from Pokhara lakeside and drop back",
      "Jeep up to the Sarangkot launch",
    ]),
    excluded_json: J([
      "GoPro photo and video package",
      "Travel insurance",
      "Meals and accommodation in Pokhara",
    ]),
    itinerary_json: J([
      { title: "Pickup at your hotel", text: "We collect you from lakeside in the morning — early flights get the calmest air and the best light." },
      { title: "Drive to Sarangkot", text: "Around forty minutes by jeep up to the launch hill." },
      { title: "Briefing and harness", text: "Your pilot fits the harness and walks you through the take-off run. It is three or four steps, that is all." },
      { title: "The flight", text: "Twenty to thirty minutes over the lake and the ridge, thermalling if the conditions allow." },
      { title: "Landing and return", text: "Land beside Phewa Lake and get driven back to your hotel." },
    ]),
    faqs_json: J([
      { question: "Do I need any experience?", answer: "None. It is a tandem flight — a licensed pilot flies it and handles take-off and landing. Your only job is to run a few steps at the start and keep your legs up at the end." },
      { question: "When is the best time to fly?", answer: "September to April gives the most stable conditions. Morning flights are calmer; midday flights are more thermic and stay up longer." },
      { question: "What if the weather turns?", answer: "Nobody flies in bad conditions. If your slot is cancelled you move to another day or another time at no cost." },
      { question: "Will I feel sick?", answer: "Some people do in strong thermals. Tell your pilot and they will fly it flat and bring you down gently — say something early rather than waiting." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Wear trainers you can run a few steps in — no sandals.",
        "Bring a light jacket; it is colder at launch than at the lake.",
        "Sunglasses are worth having, sunscreen more so.",
      ],
      Requirements: [
        "Minimum age 16, under-18s need a parent's consent.",
        "Weight limit around 100 kg.",
        "Not suitable if you are pregnant or have a recent back or neck injury.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Weather dependent — we confirm your slot the evening before.",
    status: "active",
    is_featured: 1,
    sort_order: 8,
    seo_title: "Tandem Paragliding in Pokhara — Sarangkot, Nepal",
    seo_description:
      "Fly tandem from Sarangkot over Phewa Lake with the Annapurna range behind you. 20–30 minutes, no experience needed.",
  },
  {
    id: 9,
    legacy_tour_id: null,
    adventure_id: 2,
    destination_id: 6, // Bir Billing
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
    free_cancellation: 1,
    cancellation_policy: "Free cancellation up to 24 hours before. Flights move at no cost when the weather closes in.",
    languages_json: J(["English", "Hindi"]),
    images_json: J([
      { file: "canopy-portrait.jpg", alt: "Pilot under canopy" },
      { file: "pokhara-2.jpg", alt: "Mountain valley from the air" },
    ]),
    short_description:
      "Take off from Billing at 2,400 m and fly the ridge down the Kangra valley to the landing meadow at Bir.",
    overview:
      "Billing is the highest commercial launch in India and the reason Bir became the country's paragliding capital. You are driven up above the tree line, take off at 2,400 metres, and fly the ridge with the Dhauladhar range on one side and the Kangra valley below. The landing meadow at Bir is fourteen kilometres out. Flying runs from October through June — the monsoon shuts it down completely between July and September.",
    snapshots_json: J([
      "Launch at 2,400 m",
      "15–30 minutes in the air",
      "14 km from launch to landing",
      "No experience needed",
    ]),
    highlights_json: J([
      "The highest commercial paragliding launch in India",
      "Ridge flying with the Dhauladhar range alongside you",
      "Land on the meadow at Bir, fourteen kilometres from take-off",
      "Licensed pilot flies the whole thing",
    ]),
    included_json: J([
      "Tandem flight with a licensed pilot",
      "All flying equipment and helmet",
      "Jeep from Bir up to the Billing launch",
      "Landing-site assistance and transfer back to Bir",
    ]),
    excluded_json: J([
      "GoPro photo and video package",
      "Travel to Bir",
      "Accommodation and meals",
    ]),
    itinerary_json: J([
      { title: "Meet at Bir", text: "Report to the landing meadow at Bir and check in with the team." },
      { title: "Drive to Billing", text: "About forty-five minutes up a mountain road to the launch at 2,400 m." },
      { title: "Briefing and harness", text: "Harness fitted, take-off run explained. It is a short downhill run and then you are flying." },
      { title: "The flight", text: "Fifteen to thirty minutes down the ridge, depending on conditions and how the thermals are working." },
      { title: "Landing at Bir", text: "Land on the meadow where you started the morning." },
    ]),
    faqs_json: J([
      { question: "When can I fly?", answer: "October to June. Flying stops entirely from July to September for the monsoon — heavy rain, strong wind and no visibility." },
      { question: "How long is the flight?", answer: "Fifteen to thirty minutes for a standard tandem. Cross-country and longer thermic flights can be arranged separately if conditions allow." },
      { question: "Is it safe?", answer: "You fly with a licensed pilot on equipment that is checked before every flight, and nobody launches in marginal conditions. Bir is one of the most flown sites in the world." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Wear trainers and long trousers — the launch is rocky.",
        "Take a warm layer. It is much colder at 2,400 m than in Bir.",
        "Flights are booked for a morning or afternoon window, not a fixed minute.",
      ],
      Requirements: [
        "Minimum age 16, under-18s need a parent's consent.",
        "Weight limit around 90 kg.",
        "Not suitable with a recent back or neck injury.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Closed July to September for the monsoon.",
    status: "active",
    is_featured: 0,
    sort_order: 9,
    seo_title: "Bir Billing Tandem Paragliding — Himachal Pradesh",
    seo_description:
      "Tandem paragliding from Billing at 2,400 m over the Kangra valley. Season, price and what the flight is like.",
  },
  {
    id: 10,
    legacy_tour_id: null,
    adventure_id: 3, // Scuba Diving
    destination_id: 7, // Koh Tao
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
    free_cancellation: 1,
    cancellation_policy: "Free cancellation up to 24 hours before. Dives move at no cost when the sea is closed.",
    languages_json: J(["English", "Hindi", "Thai"]),
    images_json: J([
      { file: "thailand.jpg", alt: "Clear water off the Thai coast" },
      { file: "aerial-2.jpg", alt: "Sea and coastline from above" },
    ]),
    short_description:
      "A first breath underwater with an instructor beside you the whole time. No course, no exam, no certification needed.",
    overview:
      "The point of a Discover Scuba day is to find out whether you like being underwater before committing to a course. You spend the morning in a sheltered bay learning three or four basic skills in water you can stand up in, then do two dives to around twelve metres with an instructor next to you the entire time. There is no theory to revise and no exam. If you decide afterwards that you want the full certification, the day counts towards it.",
    snapshots_json: J([
      "Around 6 hours",
      "Two dives to 12 m",
      "Instructor with you throughout",
      "Counts towards Open Water",
    ]),
    highlights_json: J([
      "Your first breath underwater, in a bay you can stand up in",
      "Two dives to around twelve metres on Koh Tao's shallow reefs",
      "An instructor beside you for the whole dive, not leading from the front",
      "Credited against the Open Water course if you carry on",
    ]),
    included_json: J([
      "All dive equipment",
      "Instructor for the full day",
      "Confined-water session and two open-water dives",
      "Boat trip to the dive sites",
      "Insurance",
    ]),
    excluded_json: J([
      "Underwater photos and video",
      "Accommodation on Koh Tao",
      "Ferry to the island",
    ]),
    itinerary_json: J([
      { title: "Briefing", text: "About an hour on how the gear works, how to clear your mask and what to do if something feels wrong." },
      { title: "Shallow water", text: "Practise the same three skills in a sheltered bay until they feel boring. That is the point." },
      { title: "First dive", text: "Down to around ten metres with the instructor holding your BCD if you want them to." },
      { title: "Surface break", text: "An hour on the boat between dives." },
      { title: "Second dive", text: "Twelve metres, more swimming and less skills work, once you have settled." },
    ]),
    faqs_json: J([
      { question: "Do I need to be able to swim?", answer: "You need to be comfortable in water and able to keep yourself afloat. You do not need to be a strong swimmer — the equipment does the work." },
      { question: "What if I panic underwater?", answer: "Common, and not a problem. The instructor is within arm's reach the whole dive and the signal to go up is one hand gesture. Nobody is made to stay down." },
      { question: "Will I get a certification?", answer: "No. This is an introduction, not a course. If you want the certification, the Open Water course is three to four days and this day counts towards it." },
      { question: "Can I dive if I wear glasses?", answer: "Yes. Contact lenses are fine under a mask, and prescription masks can usually be arranged with notice." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Bring a swimsuit, a towel and reef-safe sunscreen.",
        "Eat something light beforehand — not nothing, and not a large meal.",
        "You cannot fly for 18 hours after diving. Plan your flight home around it.",
      ],
      Requirements: [
        "Minimum age 10.",
        "You must complete a medical questionnaire; asthma, heart conditions and recent surgery need a doctor's sign-off.",
        "No alcohol in the 8 hours before diving.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Counts towards the PADI Open Water course if you decide to carry on.",
    status: "active",
    is_featured: 1,
    sort_order: 10,
    seo_title: "Discover Scuba Diving on Koh Tao, Thailand",
    seo_description:
      "Try diving for a day on Koh Tao — two dives to 12 m with an instructor beside you. No course, no exam.",
  },
  {
    id: 11,
    legacy_tour_id: null,
    adventure_id: 4, // Snowboarding
    destination_id: 8, // Gulmarg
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
    free_cancellation: 1,
    cancellation_policy: "Free cancellation up to 48 hours before. Days move at no cost when the mountain closes for weather.",
    languages_json: J(["English", "Hindi"]),
    images_json: J([
      { file: "russia.jpg", alt: "Snow-covered mountain slopes" },
      { file: "russia-trip.jpg", alt: "Riders on a mountain trip" },
    ]),
    short_description:
      "One day on Gulmarg's lower slopes with an instructor, board and boots, and the gondola pass included.",
    overview:
      "Gulmarg has a reputation for serious off-piste terrain, which puts beginners off unnecessarily — the lower slopes around the base and gondola phase one are gentle, wide and quiet. A day gets you fitted with a board and boots, four to five hours with an instructor, and the lift pass. Most people are linking turns by the afternoon. If you already ride, the same day runs as guided riding rather than a lesson.",
    snapshots_json: J([
      "Full day on the mountain",
      "Board, boots and lift pass included",
      "Beginner and intermediate",
      "Season December to March",
    ]),
    highlights_json: J([
      "Wide, quiet beginner slopes at the base of Apharwat",
      "Gondola phase one included in the pass",
      "Board, boots and helmet fitted for you",
      "Runs as guided riding instead of a lesson if you already ride",
    ]),
    included_json: J([
      "Snowboard, boots and helmet",
      "Instructor or guide for the day",
      "Gondola pass",
      "Basic insurance",
    ]),
    excluded_json: J([
      "Outerwear and gloves — hire is available locally",
      "Lunch on the mountain",
      "Accommodation in Gulmarg",
      "Travel to Kashmir",
    ]),
    itinerary_json: J([
      { title: "Fitting", text: "Board, boots and helmet fitted at the base. Bring your own gloves and goggles if you have them." },
      { title: "Morning session", text: "Two to three hours on the nursery slope — strapping in, sliding, stopping, turning." },
      { title: "Lunch", text: "An hour off the snow. Bring cash for the base restaurants." },
      { title: "Afternoon on the gondola", text: "Phase one runs once you can stop and turn reliably." },
    ]),
    faqs_json: J([
      { question: "When is the season?", answer: "November to late March. January and February have the most reliable snow; early December and late March depend on how the year has gone." },
      { question: "I have never been on snow at all.", answer: "That is who the beginner day is for. The nursery slope is gentle and the instructor stays with you the whole session." },
      { question: "Do I need my own clothing?", answer: "Waterproof jacket, trousers, gloves and goggles are not included. All of it can be hired in Gulmarg cheaply if you would rather not buy." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Gulmarg is at 2,650 m — take the first day steadily.",
        "Bring sunglasses or goggles. Snow glare at altitude is fierce.",
        "The mountain closes for weather more often than a European resort. Build slack into your trip.",
      ],
      Requirements: [
        "Minimum age 12 for the beginner day.",
        "Reasonable general fitness. Falling over repeatedly is tiring.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Season runs December to March.",
    status: "active",
    is_featured: 0,
    sort_order: 11,
    seo_title: "Snowboarding in Gulmarg — Beginner Day, Kashmir",
    seo_description:
      "A full day snowboarding in Gulmarg with an instructor, board, boots and gondola pass. Beginners welcome.",
  },
];

/* -----------------------------------------------------------------------------
 * Courses
 *
 * Each adventure needs at least one, or the Learn menu keeps showing it as
 * coming soon — that flag is worked out from whether an adventure has courses.
 * -------------------------------------------------------------------------- */

const courses = [
  {
    id: 8,
    legacy_tour_id: null,
    adventure_id: 3, // Scuba
    destination_id: 7, // Koh Tao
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
    free_cancellation: 1,
    cancellation_policy: "Free cancellation up to 48 hours before the course starts.",
    languages_json: J(["English", "Hindi", "Thai"]),
    images_json: J([
      { file: "thailand.jpg", alt: "Clear water off Koh Tao" },
      { file: "aerial-2.jpg", alt: "Sea and coastline from above" },
    ]),
    short_description:
      "The entry-level diving licence, done where it is cheapest to do properly: theory, five confined-water sessions and four open-water dives.",
    overview:
      "The PADI Open Water Diver certification lets you dive to eighteen metres anywhere in the world with a buddy, and it never expires. Koh Tao is where more people earn it than almost anywhere else, because the training bays are shallow and sheltered and the boats are ten minutes away. The course is theory you do online before you arrive, five confined-water skill sessions, and four open-water dives across three to four days.",
    snapshots_json: J([
      "3–4 days",
      "Five confined-water sessions",
      "Four open-water dives",
      "Certified to 18 m, worldwide, for life",
    ]),
    highlights_json: J([
      "A licence that works at any dive centre in the world and never expires",
      "Theory done online before you arrive, so the days are spent in the water",
      "Shallow, sheltered training bays and ten-minute boat rides",
      "Small groups — four students to an instructor at most",
    ]),
    curriculum_json: J([
      { title: "Knowledge development", text: "Five sections of theory and quizzes, done online before you arrive. Pressure, equipment, planning and safety." },
      { title: "Confined water 1–2", text: "Assembling the kit, breathing underwater, clearing a mask, recovering a regulator." },
      { title: "Confined water 3–5", text: "Buoyancy, out-of-air drills with a buddy, controlled ascents, removing and replacing the mask." },
      { title: "Open water 1–2", text: "First two dives to twelve metres, repeating the skills in the sea." },
      { title: "Open water 3–4", text: "Two dives to eighteen metres, navigation, and the final exam." },
    ]),
    requirements_json: J([
      "Minimum age 10 for Junior Open Water, 15 for full certification",
      "Comfortable in water — a 200 m swim and 10 minutes of floating",
      "Medical questionnaire; some conditions need a doctor's sign-off",
      "No flying for 18 hours after the last dive",
    ]),
    included_json: J([
      "PADI e-learning materials",
      "All dive equipment for the course",
      "Five confined-water sessions and four open-water dives",
      "Instructor, boat trips and insurance",
      "PADI certification fee",
    ]),
    excluded_json: J([
      "Accommodation on Koh Tao",
      "Ferry to the island",
      "Underwater photos and video",
      "Meals",
    ]),
    faqs_json: J([
      { question: "How long does it take?", answer: "Three to four days depending on the centre and how the group goes. The theory is done online beforehand, which is what keeps it to three." },
      { question: "Does the certification expire?", answer: "No. If you have not dived for a year or so most centres will suggest a refresher, but the licence itself is for life." },
      { question: "What if I cannot clear my mask?", answer: "Almost everyone struggles with that one. You repeat it until it is dull, in water you can stand up in. Nobody moves to the sea before they are ready." },
      { question: "How deep will I go?", answer: "Twelve metres on the first two dives, eighteen on the last two — which is the limit the certification allows." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Start the online theory a few days before you arrive; it takes about six hours.",
        "You cannot fly for 18 hours after your last dive — book your flight home accordingly.",
        "Bring reef-safe sunscreen. Koh Tao's reefs are shallow and heavily used.",
      ],
      Requirements: [
        "Minimum age 15 for the full certification, 10 for Junior.",
        "A 200 m swim and 10 minutes floating, untimed.",
        "Medical questionnaire — asthma, heart conditions and recent surgery need sign-off.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Price varies a little by dive centre — we confirm the exact figure when we hold your place.",
    status: "active",
    is_featured: 1,
    sort_order: 8,
    seo_title: "PADI Open Water Diver Course on Koh Tao, Thailand",
    seo_description:
      "Get certified in 3–4 days on Koh Tao. Theory online, five confined-water sessions, four open-water dives.",
  },
  {
    id: 9,
    legacy_tour_id: null,
    adventure_id: 2, // Paragliding
    destination_id: 6, // Bir Billing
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
    free_cancellation: 0,
    cancellation_policy: "Deposits are non-refundable inside 14 days. Weather delays are moved at no cost.",
    languages_json: J(["English", "Hindi"]),
    images_json: J([
      { file: "canopy-portrait.jpg", alt: "Pilot under canopy" },
      { file: "pokhara-2.jpg", alt: "Mountain valley from the air" },
    ]),
    short_description:
      "The first pilot rating: ground handling, low flights on the training slope, then supervised solo flights from the top.",
    overview:
      "P1 is where you stop being a passenger. You start on the training slope learning to inflate and control the wing on the ground — which is most of the first week, and the part that decides whether the rest goes well. From there it is short hops a few metres up, then progressively higher flights, and finally supervised solo flights from the launch with a radio in your ear. Ten to fourteen days depending on the weather, which in Bir is the only variable that matters.",
    snapshots_json: J([
      "10–14 days",
      "Ground handling, then solo flights",
      "Radio-supervised throughout",
      "October to June only",
    ]),
    highlights_json: J([
      "Learn where India's paragliding community actually flies",
      "Ground handling until the wing does what you tell it — the part most courses rush",
      "Progressive solo flights with an instructor on the radio",
      "Sets you up for the P2 rating and cross-country flying",
    ]),
    curriculum_json: J([
      { title: "Theory", text: "Weather, air law, wing design, and how not to get caught out by a change in conditions." },
      { title: "Ground handling", text: "Inflating, controlling and killing the wing on flat ground and on the slope. Several days of it." },
      { title: "Low flights", text: "Short hops on the training slope — take-off, straight glide, landing." },
      { title: "High flights", text: "Progressively higher launches with turns and approach practice." },
      { title: "Supervised solos", text: "Flights from the main launch with an instructor on the radio." },
    ]),
    requirements_json: J([
      "Minimum age 16",
      "Reasonable fitness — carrying a wing uphill is the hard part",
      "No prior flying experience needed",
      "October to June; the site closes for the monsoon",
    ]),
    included_json: J([
      "Wing, harness, helmet and radio for the course",
      "Instruction and radio supervision",
      "Transport to the launch on flying days",
      "Course certificate on completion",
    ]),
    excluded_json: J([
      "Accommodation and meals in Bir",
      "Travel to Himachal Pradesh",
      "Personal equipment if you decide to buy",
      "Insurance",
    ]),
    faqs_json: J([
      { question: "How fit do I need to be?", answer: "Fit enough to carry fifteen kilos up a slope repeatedly. The flying is not physical; the walking back up is." },
      { question: "What if the weather is bad?", answer: "You wait. Bir flies most days in season, but a course booked for ten days can take fourteen. Do not book a tight return flight." },
      { question: "Can I fly anywhere after P1?", answer: "P1 is a supervised rating — you fly at sites with an instructor present. P2 is the one that lets you fly independently, and it is the natural next step." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Allow more days than the course needs. Weather decides the schedule.",
        "Bring gloves, sunglasses and boots with ankle support.",
        "The site is closed entirely July to September.",
      ],
      Requirements: [
        "Minimum age 16, under-18s need a parent's consent.",
        "No prior experience needed.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Runs October to June. Closed for the monsoon.",
    status: "active",
    is_featured: 0,
    sort_order: 9,
    seo_title: "Paragliding Pilot Course (P1) in Bir Billing, India",
    seo_description:
      "Learn to fly solo in Bir Billing — ground handling, low flights and supervised solos over 10–14 days.",
  },
  {
    id: 10,
    legacy_tour_id: null,
    adventure_id: 4, // Snowboarding
    destination_id: 8, // Gulmarg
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
    free_cancellation: 1,
    cancellation_policy: "Free cancellation up to 7 days before. Days lost to weather are made up or refunded.",
    languages_json: J(["English", "Hindi"]),
    images_json: J([
      { file: "russia.jpg", alt: "Snow-covered mountain slopes" },
      { file: "russia-trip.jpg", alt: "Riders on a mountain trip" },
    ]),
    short_description:
      "Three consecutive days with the same instructor, board and boots included, taking you from the nursery slope to gondola phase one.",
    overview:
      "One day on a snowboard teaches you how much you do not know. Three consecutive days is what it actually takes to get past the falling-over stage and start enjoying it. You keep the same instructor throughout, which matters more than it sounds — they know what you fixed yesterday. Day one is the nursery slope, day two is linking turns, day three is riding gondola phase one top to bottom.",
    snapshots_json: J([
      "3 consecutive days",
      "Same instructor throughout",
      "Board, boots and pass included",
      "Season December to March",
    ]),
    highlights_json: J([
      "Three days is the point where snowboarding stops being frustrating",
      "The same instructor all three days, so nothing gets re-taught",
      "Board, boots, helmet and lift pass included",
      "Finish riding gondola phase one from the top",
    ]),
    curriculum_json: J([
      { title: "Day one — the nursery slope", text: "Strapping in, skating, sliding on one edge, stopping. Expect to fall over a lot; everyone does." },
      { title: "Day two — turns", text: "Heel edge to toe edge and back. This is the day it starts to click." },
      { title: "Day three — the gondola", text: "Phase one, top to bottom, linking turns on a real run." },
    ]),
    requirements_json: J([
      "Minimum age 12",
      "Reasonable general fitness",
      "No prior snow experience needed",
      "December to March",
    ]),
    included_json: J([
      "Snowboard, boots and helmet for three days",
      "Instructor for three days",
      "Gondola and lift pass",
      "Basic insurance",
    ]),
    excluded_json: J([
      "Outerwear, gloves and goggles — hire available locally",
      "Accommodation and meals in Gulmarg",
      "Travel to Kashmir",
    ]),
    faqs_json: J([
      { question: "Why three days and not one?", answer: "One day gets you sliding and stopping. Two gets you turning badly. Three is roughly where it stops feeling like a fight, which is why the course is built that way." },
      { question: "What if it snows too hard to ride?", answer: "The mountain closes for weather more often than a European resort. A day lost is made up later in your trip, or refunded." },
      { question: "Is Gulmarg not an expert mountain?", answer: "The upper mountain is. The base area and phase one are wide, gentle and quiet — better beginner terrain than most people expect." },
    ]),
    important_info_json: J({
      "Know before you go": [
        "Gulmarg is at 2,650 m. Take the first day steadily.",
        "Waterproof gloves matter more than anything else you bring.",
        "Build spare days into your trip for weather.",
      ],
      Requirements: [
        "Minimum age 12.",
        "No prior snow experience needed.",
      ],
    }),
    booking_options_json: J([]),
    add_ons_json: J([]),
    note: "Runs December to March, subject to snow.",
    status: "active",
    is_featured: 0,
    sort_order: 10,
    seo_title: "Snowboard Beginner Course in Gulmarg, Kashmir",
    seo_description:
      "Three days learning to snowboard in Gulmarg with the same instructor, board, boots and lift pass included.",
  },
];

/* -----------------------------------------------------------------------------
 * Write
 * -------------------------------------------------------------------------- */

/** Insert or replace by id, using whatever columns the table actually has. */
function upsert(table, rows) {
  if (!rows.length) return 0;
  const existing = db.prepare(`PRAGMA table_info("${table}")`).all().map((c) => c.name);
  const columns = Object.keys(rows[0]).filter((key) => existing.includes(key));
  const missing = Object.keys(rows[0]).filter((key) => !existing.includes(key));
  if (missing.length) {
    throw new Error(`${table}: no such column ${missing.join(", ")}`);
  }
  const statement = db.prepare(
    `INSERT OR REPLACE INTO "${table}" (${columns.map((c) => `"${c}"`).join(", ")})
     VALUES (${columns.map(() => "?").join(", ")})`
  );
  for (const row of rows) statement.run(columns.map((c) => row[c] ?? null));
  return rows.length;
}

db.transaction(() => {
  console.log(`destinations: ${upsert("destinations", destinations)}`);
  console.log(`experiences:  ${upsert("experiences", experiences)}`);
  console.log(`courses:      ${upsert("courses", courses)}`);

  // The three adventures go live, and lose the "launching soon" wording.
  const adventure = db.prepare(
    "UPDATE adventures SET status = 'active', tagline = ?, description = ? WHERE id = ?"
  );

  adventure.run(
    "Tandem flights in Nepal and India, and the pilot course after",
    "Paragliding is the cheapest way into free flight and the easiest to try — a tandem needs nothing from you but a short run off a hill. We fly the two best sites in the region: Sarangkot above Phewa Lake in Pokhara, and Billing in Himachal Pradesh, the highest commercial launch in India. If you want to fly your own wing, the P1 pilot course in Bir takes ten to fourteen days.",
    2
  );

  adventure.run(
    "First dives and full certification on Koh Tao",
    "Koh Tao certifies more divers than almost anywhere in the world, because the training bays are shallow and sheltered, the water is 28 degrees and the boats are ten minutes out. Try it for a day with a Discover Scuba, or take the PADI Open Water course and walk away in three to four days with a licence that works anywhere and never expires.",
    3
  );

  adventure.run(
    "Riding Gulmarg and the Olympic mountains above Sochi",
    "Two mountains, both under-rated. Gulmarg in Kashmir runs a gondola to just under 4,000 metres over mostly ungroomed terrain, with gentle, quiet beginner slopes at the base that its reputation hides. Krasnaya Polyana above Sochi hosted the 2014 Olympics and has the lifts to prove it. Beginner days, three-day courses and week-long trips, December through March.",
    4
  );
})();

db.close();
console.log("Adventures 2, 3 and 4 are now active.");
