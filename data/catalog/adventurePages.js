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
 * ADVENTURE LANDING PAGES  —  the page about the sport, not the product list
 * =============================================================================
 * One row per adventure, plus three ordered child lists. Together these draw
 * /adventures/<slug>-a<id>.
 *
 * WHY THIS EXISTS
 *   That URL used to render the filtered product listing — the same grid as
 *   /book with one filter pre-applied. Four adventure pages that differed only
 *   by which photograph sat behind the title. Somebody arriving on "Scuba
 *   Diving" met a catalogue rather than an answer to "what is this, and is it
 *   for me".
 *
 *   The catalogue still exists and is still good; it lives at /book, which is
 *   where a catalogue belongs.
 *
 * WHAT DRAWS WHAT
 *   intro_heading / intro_body ... the opening section. Blank lines in
 *                                  intro_body become separate paragraphs.
 *   facts ........................ the six-cell grid under the intro
 *   path_heading / path_intro .... heading for the progression
 *   steps ........................ the numbered progression. THIS is the block
 *                                  that makes the four pages genuinely
 *                                  different — skydiving's ladder is nothing
 *                                  like scuba's.
 *   gear_heading / gear_intro .... heading for the equipment section
 *   gear ......................... the equipment cards
 *   cta_heading / cta_body ....... the closing block above the footer
 *
 * ICONS
 *   Every `icon` is a name from components/icons/HandIcon.jsx. Use one that is
 *   already in there — an unknown name renders nothing rather than erroring.
 *
 * PACKAGES, DROPZONES AND GUIDES ARE NOT HERE
 *   Those blocks are filtered views of experiences, courses, destinations and
 *   blog_posts. A package appears on this page and on /book from one row, so
 *   editing it in one place changes both.
 *
 * TO ADD A FIFTH ADVENTURE
 *   One row here and a handful in the three child tables. Nothing in the page
 *   component changes.
 * ========================================================================== */

const rows = [
  {
    adventure_id: 1,
    intro_heading: "Falling is the easy part",
    intro_body: "A tandem jump asks nothing of you. You arrive, you sign a form, you spend twenty minutes with the instructor strapped to your back learning one body position, and then you are at 13,000 feet with the door open. Freefall lasts about forty-five seconds. Under canopy it is another five minutes, quiet, with the Gulf of Thailand underneath you.\n\nEverything after that is a decision you make later. Most people jump once. Some come back and go through AFF, which is the route to jumping alone, and a smaller number keep going to a licence that is recognised at any dropzone in the world.\n\nWe run tandems at Pattaya year-round, and the training programmes there too. Dubai and Pokhara are one-offs — a jump over the Palm, and a jump with Everest on the horizon.",
    path_heading: "From your first jump to your own licence",
    path_intro: "Nobody does all of this, and nobody needs to. Each step is a place you can stop.",
    gear_heading: "What you are wearing",
    gear_intro: "All of it is provided and all of it is checked twice before you board — once by the instructor who packed it and once by the instructor jumping with you.",
    cta_heading: "Ready when you are",
    cta_body: "Slots are held on request and paid at the dropzone. Message us and we will tell you what is open this week."
  },
  {
    adventure_id: 2,
    intro_heading: "The cheapest way into free flight",
    intro_body: "A paraglider is a wing and a harness and nothing else — no engine, no aircraft, no jump. You run a few steps off a slope and the wing is already flying. That is the whole launch.\n\nIt is the easiest of the four to try and the slowest to master. A tandem flight over Phewa Lake or the Kangra Valley needs nothing from you but a short run and a willingness to sit down when told. Learning to fly your own wing is a fortnight on a training hill before you go anywhere near a mountain.\n\nBir Billing is the site people fly to India for. Sarangkot in Pokhara puts the Annapurnas across the whole horizon.",
    path_heading: "From a passenger to a pilot",
    path_intro: "Two steps, and a long, good gap between them.",
    gear_heading: "What you are flying",
    gear_intro: "On a tandem the pilot brings and checks everything. On the course you learn to lay out, inspect and pack the wing yourself, because that is most of what flying safely is.",
    cta_heading: "Come and fly",
    cta_body: "Season matters more here than anywhere else we operate. Message us and we will tell you when the site you want is flying."
  },
  {
    adventure_id: 3,
    intro_heading: "Koh Tao certifies more divers than almost anywhere",
    intro_body: "There is a reason for that, and it is not marketing. The training bays are shallow, sheltered and warm enough to spend an hour in without a wetsuit thinking about it. Visibility is reliable. The reef starts a few minutes from shore.\n\nA Discover Scuba Diving day is one dive with an instructor within arm's reach the whole time, in water shallow enough to stand up in for the skills. No certificate, no commitment, and most of a day.\n\nOpen Water is three to four days and it is the qualification. It is recognised worldwide and it never expires, which makes it the best-value thing on this site.",
    path_heading: "From your first breath underwater to certified",
    path_intro: "The first step tells you whether you like it. The second one lets you do it anywhere.",
    gear_heading: "What you are breathing through",
    gear_intro: "Every set is serviced on a schedule and checked by you and your instructor before each dive — that check is the first skill you are taught, and you do it every single time.",
    cta_heading: "Get in the water",
    cta_body: "Courses run continuously on Koh Tao. Message us with your dates and we will place you."
  },
  {
    adventure_id: 4,
    intro_heading: "Two mountains, both under-rated",
    intro_body: "Gulmarg runs a gondola to just under 4,000 metres in Kashmir, over terrain that is mostly ungroomed. It is not a resort in the European sense — there are no pisted motorways down, and that is exactly why people go.\n\nThe mountains above Sochi are the other half. Olympic infrastructure, long groomed runs, and considerably more of them.\n\nA beginner day is a lesson, a lift pass and gear, and by the end of it most people are linking turns on a green run. The three-day course is the one that makes it stick.",
    path_heading: "From your first day to riding the mountain",
    path_intro: "Snowboarding is famously hard for two days and then it clicks.",
    gear_heading: "What you are riding",
    gear_intro: "Board, boots and bindings are fitted to your height and weight on the morning of the first day. A board that is the wrong length makes the first day harder than it needs to be.",
    cta_heading: "Book a season",
    cta_body: "Both mountains are seasonal and the good weeks go early. Message us and we will tell you what is left."
  }
];

export default rows;

export const facts = [
  {
    id: 1,
    adventure_id: 1,
    sort_order: 0,
    icon: "level",
    label: "Exit altitude",
    value: "13,000 ft"
  },
  {
    id: 2,
    adventure_id: 1,
    sort_order: 1,
    icon: "timer",
    label: "Freefall",
    value: "45 seconds"
  },
  {
    id: 3,
    adventure_id: 1,
    sort_order: 2,
    icon: "season",
    label: "Season",
    value: "All year at Pattaya"
  },
  {
    id: 4,
    adventure_id: 1,
    sort_order: 3,
    icon: "people",
    label: "Minimum age",
    value: "18, with photo ID"
  },
  {
    id: 5,
    adventure_id: 1,
    sort_order: 4,
    icon: "health",
    label: "Weight limit",
    value: "100 kg for tandems"
  },
  {
    id: 6,
    adventure_id: 1,
    sort_order: 5,
    icon: "clipboard",
    label: "Experience",
    value: "None for a tandem"
  },
  {
    id: 7,
    adventure_id: 2,
    sort_order: 0,
    icon: "summit",
    label: "Launch",
    value: "Bir Billing · Sarangkot"
  },
  {
    id: 8,
    adventure_id: 2,
    sort_order: 1,
    icon: "timer",
    label: "Flight time",
    value: "15–30 minutes"
  },
  {
    id: 9,
    adventure_id: 2,
    sort_order: 2,
    icon: "season",
    label: "Best season",
    value: "Oct–Jun, site depending"
  },
  {
    id: 10,
    adventure_id: 2,
    sort_order: 3,
    icon: "wind",
    label: "Depends on",
    value: "Wind and cloudbase"
  },
  {
    id: 11,
    adventure_id: 2,
    sort_order: 4,
    icon: "people",
    label: "Minimum age",
    value: "16 with a guardian"
  },
  {
    id: 12,
    adventure_id: 2,
    sort_order: 5,
    icon: "clipboard",
    label: "Experience",
    value: "None for a tandem"
  },
  {
    id: 13,
    adventure_id: 3,
    sort_order: 0,
    icon: "divingMask",
    label: "Max depth",
    value: "12 m try-dive · 18 m certified"
  },
  {
    id: 14,
    adventure_id: 3,
    sort_order: 1,
    icon: "timer",
    label: "Time in water",
    value: "40–50 minutes per dive"
  },
  {
    id: 15,
    adventure_id: 3,
    sort_order: 2,
    icon: "season",
    label: "Season",
    value: "All year, best Mar–Sep"
  },
  {
    id: 16,
    adventure_id: 3,
    sort_order: 3,
    icon: "people",
    label: "Minimum age",
    value: "10 for junior courses"
  },
  {
    id: 17,
    adventure_id: 3,
    sort_order: 4,
    icon: "health",
    label: "Swim test",
    value: "200 m swim, 10 min float"
  },
  {
    id: 18,
    adventure_id: 3,
    sort_order: 5,
    icon: "clipboard",
    label: "Certification",
    value: "PADI, worldwide, no expiry"
  },
  {
    id: 19,
    adventure_id: 4,
    sort_order: 0,
    icon: "summit",
    label: "Top lift",
    value: "3,980 m at Gulmarg"
  },
  {
    id: 20,
    adventure_id: 4,
    sort_order: 1,
    icon: "season",
    label: "Season",
    value: "Jan–Mar at Gulmarg"
  },
  {
    id: 21,
    adventure_id: 4,
    sort_order: 2,
    icon: "cloudy",
    label: "Terrain",
    value: "Mostly ungroomed"
  },
  {
    id: 22,
    adventure_id: 4,
    sort_order: 3,
    icon: "timer",
    label: "First turns",
    value: "Day one, most people"
  },
  {
    id: 23,
    adventure_id: 4,
    sort_order: 4,
    icon: "people",
    label: "Minimum age",
    value: "12 for group lessons"
  },
  {
    id: 24,
    adventure_id: 4,
    sort_order: 5,
    icon: "clipboard",
    label: "Experience",
    value: "None for the beginner course"
  }
];
export const steps = [
  {
    id: 1,
    adventure_id: 1,
    sort_order: 0,
    icon: "parachute",
    title: "Jump tandem",
    body: "Attached to an instructor for the whole jump. Twenty minutes of briefing, one body position to remember, and you are done. This is where everybody starts.",
    link_label: "See tandem packages",
    link_href: "/book/skydiving-a1"
  },
  {
    id: 2,
    adventure_id: 1,
    sort_order: 1,
    icon: "coach",
    title: "Learn to jump alone — AFF",
    body: "Accelerated Freefall. Seven to ten days, two instructors holding you on the early jumps and letting go on the later ones. You leave jumping solo.",
    link_label: "AFF course",
    link_href: "/courses/aff-skydiving-course-thailand-crs1"
  },
  {
    id: 3,
    adventure_id: 1,
    sort_order: 2,
    icon: "licence",
    title: "Get your A-Licence",
    body: "Twenty-five jumps, the canopy and formation work, and the USPA exam. Three to four weeks. This is the card that lets you jump at any dropzone without supervision.",
    link_label: "A-Licence course",
    link_href: "/learn"
  },
  {
    id: 4,
    adventure_id: 1,
    sort_order: 3,
    icon: "camera",
    title: "Keep going",
    body: "Coached jumps, canopy piloting, formation flying, wingsuit. The point of a licence is everything it opens up afterwards.",
    link_label: "All skydiving courses",
    link_href: "/learn"
  },
  {
    id: 5,
    adventure_id: 2,
    sort_order: 0,
    icon: "paraglider",
    title: "Fly tandem",
    body: "A qualified pilot flies; you sit in front. A short run at launch and a short walk at landing is all that is asked of you. Fifteen to thirty minutes in the air depending on conditions.",
    link_label: "See tandem flights",
    link_href: "/book/paragliding-a2"
  },
  {
    id: 6,
    adventure_id: 2,
    sort_order: 1,
    icon: "coach",
    title: "Learn on the training hill",
    body: "The P1 course starts on a shallow slope doing ground handling — inflating the wing, holding it overhead, walking with it. Unglamorous, and it is the part that makes everything after it safe.",
    link_label: "Pilot course (P1)",
    link_href: "/courses/paragliding-pilot-course-p1-bir-billing-crs9"
  },
  {
    id: 7,
    adventure_id: 2,
    sort_order: 2,
    icon: "licence",
    title: "Fly your own wing",
    body: "By the end of the course you are launching, flying a circuit and landing on your own at a site you know, with a radio and an instructor watching.",
    link_label: "All paragliding courses",
    link_href: "/learn"
  },
  {
    id: 8,
    adventure_id: 3,
    sort_order: 0,
    icon: "divingMask",
    title: "Try one dive",
    body: "Discover Scuba Diving. An instructor beside you the whole dive, skills done standing in shallow water first. If you hate it you have lost a morning.",
    link_label: "Discover Scuba Diving",
    link_href: "/book/scuba-diving-a3"
  },
  {
    id: 9,
    adventure_id: 3,
    sort_order: 1,
    icon: "licence",
    title: "Get certified — Open Water",
    body: "Three to four days: theory, confined-water skills, then four open-water dives. You come out qualified to dive to 18 metres anywhere in the world with a buddy.",
    link_label: "Open Water course",
    link_href: "/courses/padi-open-water-diver-course-koh-tao-crs8"
  },
  {
    id: 10,
    adventure_id: 3,
    sort_order: 2,
    icon: "compass",
    title: "Go deeper",
    body: "Advanced Open Water adds navigation, deep and night diving. After that the specialities are wreck, nitrox and whatever the site you are on is known for.",
    link_label: "All diving courses",
    link_href: "/learn"
  },
  {
    id: 11,
    adventure_id: 4,
    sort_order: 0,
    icon: "snowboarding",
    title: "Take a day",
    body: "A lesson, a lift pass and all the gear. Falling over is the curriculum on day one — everybody does it and it is why the slope is a nursery slope.",
    link_label: "See the day package",
    link_href: "/book/snowboarding-a4"
  },
  {
    id: 12,
    adventure_id: 4,
    sort_order: 1,
    icon: "coach",
    title: "Do the three-day course",
    body: "Three consecutive days with the same instructor. Long enough to get past the two days of frustration and out onto a real run.",
    link_label: "Beginner course",
    link_href: "/courses/snowboard-beginner-course-gulmarg-crs10"
  },
  {
    id: 13,
    adventure_id: 4,
    sort_order: 2,
    icon: "summit",
    title: "Ride the mountain",
    body: "Once you can link turns confidently, Gulmarg's upper gondola opens up terrain most resorts would rope off. Go with a guide the first time.",
    link_label: "Snowboarding trips",
    link_href: "/adventure-trips"
  }
];
export const gear = [
  {
    id: 1,
    adventure_id: 1,
    sort_order: 0,
    icon: "parachute",
    title: "Main and reserve",
    body: "Two parachutes, always. The reserve is packed and certified by a rigger, and an automatic activation device will deploy it for you if it ever needs to."
  },
  {
    id: 2,
    adventure_id: 1,
    sort_order: 1,
    icon: "shield",
    title: "Harness and container",
    body: "The tandem harness attaches at four points and is tightened by the instructor before you walk to the aircraft, then again in it."
  },
  {
    id: 3,
    adventure_id: 1,
    sort_order: 2,
    icon: "level",
    title: "Altimeter",
    body: "Worn on the wrist. On a tandem the instructor flies the jump, but you will be shown how to read it."
  },
  {
    id: 4,
    adventure_id: 1,
    sort_order: 3,
    icon: "camera",
    title: "Camera, if you want one",
    body: "Shot by a second jumper flying alongside you, not on a stick. Added to the Deluxe and VIP packages."
  },
  {
    id: 5,
    adventure_id: 2,
    sort_order: 0,
    icon: "paraglider",
    title: "Wing",
    body: "A tandem wing is larger and slower than a solo one. It is laid out and inspected line by line before every flight."
  },
  {
    id: 6,
    adventure_id: 2,
    sort_order: 1,
    icon: "shield",
    title: "Harness and reserve",
    body: "You sit in a padded harness clipped to the pilot's. A reserve parachute is mounted between you and has never needed to be used on our flights."
  },
  {
    id: 7,
    adventure_id: 2,
    sort_order: 2,
    icon: "health",
    title: "Helmet",
    body: "Worn from launch to landing. Provided."
  },
  {
    id: 8,
    adventure_id: 2,
    sort_order: 3,
    icon: "cloudy",
    title: "The weather",
    body: "Not equipment, but it is the thing that decides whether you fly. A cancelled flight moves to the next window at no cost."
  },
  {
    id: 9,
    adventure_id: 3,
    sort_order: 0,
    icon: "regulator",
    title: "Regulator and octopus",
    body: "The regulator you breathe from, plus a second one on a yellow hose for your buddy. Serviced on a schedule and pressure-checked before every dive."
  },
  {
    id: 10,
    adventure_id: 3,
    sort_order: 1,
    icon: "shield",
    title: "BCD and tank",
    body: "The buoyancy jacket the tank clips into. Learning to control your depth with breath rather than the inflator is most of what the course teaches."
  },
  {
    id: 11,
    adventure_id: 3,
    sort_order: 2,
    icon: "level",
    title: "Gauges and computer",
    body: "Depth, remaining air, and no-decompression time. Checking them on a rhythm is a habit built during the course."
  },
  {
    id: 12,
    adventure_id: 3,
    sort_order: 3,
    icon: "health",
    title: "Mask, fins, wetsuit",
    body: "All provided. Bring your own mask if you have one that fits — it is the single piece worth owning."
  },
  {
    id: 13,
    adventure_id: 4,
    sort_order: 0,
    icon: "snowboarding",
    title: "Board, boots, bindings",
    body: "Fitted to your height and weight. Boots matter more than the board — a boot that moves inside itself makes turning guesswork."
  },
  {
    id: 14,
    adventure_id: 4,
    sort_order: 1,
    icon: "health",
    title: "Helmet and wrist guards",
    body: "Both included, both worth wearing. Wrists are the injury beginners actually get, because the instinct is to put a hand down."
  },
  {
    id: 15,
    adventure_id: 4,
    sort_order: 2,
    icon: "cloudy",
    title: "Layers and goggles",
    body: "Gulmarg is cold and bright at altitude. Goggles are provided; bring thermals and gloves you trust."
  },
  {
    id: 16,
    adventure_id: 4,
    sort_order: 3,
    icon: "caution",
    title: "Off-piste is different",
    body: "The ungroomed terrain above the gondola is avalanche country. Nobody should be on it without a guide, and we will not book you onto it unguided."
  }
];
