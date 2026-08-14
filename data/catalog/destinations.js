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
        alt: "The Annapurna range above Pokhara"
      },
      {
        file: "pokhara-3.jpg",
        alt: "Phewa Lake from the air"
      },
      {
        file: "pokhara-2.jpg",
        alt: "Mountains on the climb to altitude"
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
  }
];

export default rows;
