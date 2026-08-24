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
 * DESTINATIONS  —  the actual dropzones
 * =============================================================================
 * Mirrors the client's `destinations` table. Each row belongs to one country
 * via country_id, and every experience, course and trip points at one of these.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Homepage "Explore our dropzones" ... the tall cards
 *   /destinations ...................... index of all dropzones
 *   /destinations/pattaya-d1 ........... everything that runs at one dropzone
 *   /countries/thailand-c1 ............. groups its experiences by dropzone
 *   Every product card ................. the small line under the title comes
 *                                        from `location_display` on the product,
 *                                        which should match `name` here
 *
 * A NOTE ON THE COUNTRY LINK
 *   The client's schema has no direct adventure→country link. The site works
 *   out "which adventures run in Thailand" by looking at which destinations
 *   are in Thailand, then which products point at those destinations. That is
 *   why every bookable product must have a destination_id — except online
 *   products like consulting, which use destination_id: null.
 *
 * DO NOT CONFUSE THIS FILE WITH data/desinations.js
 *   That one (note the missing 't') is the old template's carousel data. It is
 *   unrelated and is being left alone.
 * ========================================================================== */

const rows = [
  {
    id: 1,
    country_id: 1,
    name: "Pattaya Dropzone",
    slug: "pattaya",
    city: "Pattaya",
    status: "active",
    description: "The busiest dropzone in the region and where most of our jumpers start. Loads run every day of the year, the exit is straight out over the Gulf of Thailand, and the landing area is a two-minute walk from the packing shed.",
    images_json: [
      {
        file: "dropzone.jpg",
        alt: "The Pattaya dropzone landing area"
      },
      {
        file: "dropzone-plane.jpg",
        alt: "Aircraft loading before a jump"
      },
      {
        file: "thailand.jpg",
        alt: "The Gulf of Thailand from altitude"
      }
    ],
    exit_altitude_ft: 13000,
    best_season: "Year round",
    facts: [
      "Loads every day of the year",
      "Exit over the Gulf of Thailand",
      "English, Hindi and Thai instructors"
    ],
    is_featured: true,
    sort_order: 1,
    seo_title: "Pattaya Dropzone, Thailand — Skydiving with Greedy Adventures",
    seo_description: "Tandem jumps and AFF training at Pattaya Dropzone. Sea-view exits from 13,000 ft, loads every day."
  },
  {
    id: 2,
    country_id: 4,
    name: "Palm Dropzone",
    slug: "palm-dubai",
    city: "Dubai",
    status: "active",
    description: "Exit directly above Palm Jumeirah with the Marina skyline on the horizon. Slots are limited and book out weeks ahead in season, so we confirm yours before you book flights.",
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
    exit_altitude_ft: 13000,
    best_season: "October to April",
    facts: [
      "Exit directly over Palm Jumeirah",
      "Marina skyline under canopy",
      "Slots confirmed before you fly out"
    ],
    is_featured: true,
    sort_order: 2,
    seo_title: "Palm Dropzone, Dubai — Skydiving Over Palm Jumeirah",
    seo_description: "Tandem skydiving over Palm Jumeirah from 13,000 ft. Slots arranged by Greedy Adventures."
  },
  {
    id: 3,
    country_id: 3,
    name: "Pokhara Dropzone",
    slug: "pokhara",
    city: "Pokhara",
    status: "active",
    description: "Annapurna and Machhapuchhre at eye level on the climb, freefall over the valley, and a landing beside Phewa Lake. Runs in fixed seasonal windows with a small number of slots.",
    images_json: [
      {
        file: "pokhara.jpg",
        alt: "The Annapurna range at first light across Phewa Lake, with a paraglider over the Sarangkot ridge"
      }
    ],
    exit_altitude_ft: 12000,
    best_season: "Seasonal windows — ask before booking flights",
    facts: [
      "Himalayan peaks at eye level",
      "Landing beside Phewa Lake",
      "Oxygen on the climb to altitude"
    ],
    is_featured: true,
    sort_order: 3,
    seo_title: "Pokhara Dropzone, Nepal — Himalayan Skydiving",
    seo_description: "Tandem skydiving over Pokhara with the Annapurna range at eye level. Seasonal, limited slots."
  },
  {
    id: 4,
    country_id: 5,
    name: "Kolomna Dropzone",
    slug: "kolomna",
    city: "Kolomna",
    status: "active",
    description: "Where our licensed jumpers go to build numbers. Cheap jump tickets, big loads and long summer days — the reason our boogie trips run here rather than anywhere else.",
    images_json: [
      {
        file: "russia.jpg",
        alt: "Dropzone in Russia"
      },
      {
        file: "russia-trip.jpg",
        alt: "Group boogie trip"
      },
      {
        file: "formation-jump.jpg",
        alt: "Formation jump"
      }
    ],
    exit_altitude_ft: 13000,
    best_season: "June to September",
    facts: [
      "Low-cost jump tickets",
      "Big loads and long days",
      "For licensed jumpers only"
    ],
    is_featured: false,
    sort_order: 4,
    seo_title: "Kolomna Dropzone, Russia — Boogie Trips",
    seo_description: "Group boogie trips to Kolomna for licensed jumpers, organised by Greedy Adventures."
  },
  {
    id: 5,
    country_id: 2,
    name: "India Dropzone",
    slug: "india-dropzone",
    city: "To be confirmed",
    status: "draft",
    description: "Tandem jumps in India. Dropzone, operator and dates are being confirmed.",
    images_json: [
      {
        file: "tandem-india.jpg",
        alt: "Tandem jump in India"
      },
      {
        file: "collab-skydive-india.jpg",
        alt: "Jumpers in India"
      }
    ],
    exit_altitude_ft: null,
    best_season: "",
    facts: [],
    is_featured: false,
    sort_order: 5,
    seo_title: "Skydiving in India — Greedy Adventures",
    seo_description: "Tandem skydiving in India with Greedy Adventures."
  },
  {
    id: 6,
    country_id: 2,
    name: "Bir Billing",
    slug: "bir-billing",
    city: "Bir, Himachal Pradesh",
    status: "active",
    description: "Billing sits at 2,400 m and is the launch site that made Bir the centre of Indian paragliding. You take off above the tree line, fly the ridge over the Kangra valley and land on the meadow at Bir, fourteen kilometres away. Flying runs October to June; the monsoon closes it from July to September.",
    images_json: [
      {
        file: "bir-billing.jpg",
        alt: "The Kangra Valley from the Billing launch, terraced fields below the Dhauladhar range"
      }
    ],
    exit_altitude_ft: null,
    best_season: "October to December and March to June",
    facts: [
      "Launch at 2,400 m",
      "Landing at Bir, 14 km out",
      "Closed July–September for monsoon",
      "No experience needed for tandem"
    ],
    is_featured: false,
    sort_order: 6,
    seo_title: "Paragliding in Bir Billing, Himachal Pradesh",
    seo_description: "Tandem paragliding from Billing at 2,400 m over the Kangra valley — season, prices and what to expect."
  },
  {
    id: 7,
    country_id: 1,
    name: "Koh Tao",
    slug: "koh-tao",
    city: "Koh Tao, Surat Thani",
    status: "active",
    description: "Koh Tao certifies more divers than almost anywhere on earth, and for good reason: shallow, warm, sheltered bays, year-round visibility and short boat rides to the sites. It is the cheapest place in the world to qualify as a diver without cutting corners on the training.",
    images_json: [
      {
        file: "koh-tao.jpg",
        alt: "A granite headland on Koh Tao falling into shallow turquoise water"
      }
    ],
    exit_altitude_ft: null,
    best_season: "Year round; best visibility March to September",
    facts: [
      "Warm water, 28–30°C",
      "Sheltered training bays",
      "Short boat rides to the sites",
      "Year-round diving"
    ],
    is_featured: false,
    sort_order: 7,
    seo_title: "Diving on Koh Tao, Thailand",
    seo_description: "Discover dives and PADI certification on Koh Tao — warm, sheltered water and the best-value training in the world."
  },
  {
    id: 8,
    country_id: 2,
    name: "Gulmarg",
    slug: "gulmarg",
    city: "Gulmarg, Kashmir",
    status: "active",
    description: "Gulmarg is the serious end of riding in India. The gondola climbs to just under 4,000 m on Apharwat Peak and opens long, mostly ungroomed descents — this is powder and off-piste terrain rather than a manicured resort. The season runs November to late March, with the most reliable snow in January and February.",
    images_json: [
      {
        file: "gulmarg.jpg",
        alt: "The Gulmarg bowl above the treeline, snow-laden pines below the Pir Panjal range"
      }
    ],
    exit_altitude_ft: null,
    best_season: "December to March, best snow in January and February",
    facts: [
      "Gondola to just under 4,000 m",
      "Mostly ungroomed, off-piste terrain",
      "Season November to late March",
      "Beginner slopes at the base"
    ],
    is_featured: false,
    sort_order: 8,
    seo_title: "Snowboarding in Gulmarg, Kashmir",
    seo_description: "Riding Apharwat Peak in Gulmarg — season, terrain, lessons and what a week actually looks like."
  },
  {
    id: 9,
    country_id: 5,
    name: "Krasnaya Polyana",
    slug: "krasnaya-polyana",
    city: "Sochi",
    status: "active",
    description: "The mountains above Sochi that hosted the 2014 Winter Olympics. Modern lifts, a long season from December into May, and enough groomed and off-piste terrain to keep a mixed-ability group busy for a week. February and March are the pick: deep snow, better weather and thinner crowds than January.",
    images_json: [
      {
        file: "russia-trip.jpg",
        alt: "Group on a mountain trip"
      }
    ],
    exit_altitude_ft: null,
    best_season: "December to April, best in February and March",
    facts: [
      "2014 Winter Olympics venue",
      "Season December into May",
      "Groomed and off-piste terrain",
      "Quietest in February and March"
    ],
    is_featured: false,
    sort_order: 9,
    seo_title: "Snowboarding in Krasnaya Polyana, Sochi",
    seo_description: "Riding the Olympic mountains above Sochi — season, terrain and how a Greedy Adventures camp runs."
  }
];

export default rows;
