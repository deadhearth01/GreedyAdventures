/* =============================================================================
 * COUNTRIES
 * =============================================================================
 * Mirrors the client's `countries` table.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Homepage section 3 ........... "Country-wise view" — one block per country
 *                                  marked is_featured
 *   Main navigation .............. the "Book" dropdown lists every country with
 *                                  is_bookable: true, as "Skydiving in <name>"
 *   /countries/thailand-c1 ....... every adventure available in that country
 *   /book/skydiving-in-thailand-a1-c1 .. the filtered booking page
 *   Price display everywhere ..... `currency` here is the DEFAULT for new
 *                                  products in this country. Each product also
 *                                  carries its own `currency`, and the product
 *                                  always wins. Prices are never converted —
 *                                  each is shown in the currency it was quoted in
 *
 * TWO FLAGS THAT DO DIFFERENT JOBS
 *   is_bookable — appears in the "Book" menu and gets a /book/ page.
 *   is_featured — gets its own block on the homepage.
 *   A country can be one, both or neither. Nepal and the UAE sell through the
 *   experiences list but are not in the Book menu, so they are neither.
 *
 * TO ADD A COUNTRY
 *   Copy a block, next free id, lower-case dashed slug. URL becomes
 *   /countries/<slug>-c<id>. Then add its dropzones in destinations.js.
 * ========================================================================== */

import { STATUS } from "./_helpers";

const countries = [
  {
    id: 1, // URL token: c1
    name: "Thailand",
    slug: "thailand",
    iso_code: "TH",
    status: STATUS.ACTIVE,

    // Currency every price in this country is quoted in. See _helpers.js.
    currency: "THB",

    hero_image: { file: "thailand.jpg", alt: "The Gulf of Thailand from altitude" },
    card_image: { file: "russia-trip.jpg", alt: "Dropzone banner in Thailand" },

    // One paragraph. Top of the country page and the homepage country block.
    intro:
      "Our home base. Pattaya runs loads every day of the year, which is why it is the cheapest and fastest place to do a first tandem or a full licence. Exit at 13,000 feet over the Gulf, land back at the dropzone, and be in the water by the afternoon.",

    is_bookable: true, // shows in the Book menu
    is_featured: true, // gets a homepage block
    sort_order: 1,

    seo_title: "Skydiving in Thailand — Pattaya Dropzone | Greedy Adventures",
    seo_description:
      "Tandem skydives and AFF courses at Pattaya Dropzone, Thailand. Sea-view exits from 13,000 ft, loads every day of the year.",
  },

  {
    id: 2, // URL token: c2
    name: "India",
    slug: "india",
    iso_code: "IN",
    status: STATUS.ACTIVE,

    currency: "INR",

    hero_image: { file: "tandem-india.jpg", alt: "Tandem jump in India" },
    card_image: { file: "tandem-india.jpg", alt: "Skydiver over Indian farmland" },

    intro:
      "Jumping at home. We work with Indian dropzones for tandem jumps and help Indian students plan a licence pathway — including whether it is cheaper to train here or fly to Thailand for a few weeks.",

    is_bookable: true, // the client's plan puts "Skydiving in India" in the Book menu
    is_featured: true,
    sort_order: 3,

    seo_title: "Skydiving in India — Tandem Jumps & Licence Pathways",
    seo_description:
      "Tandem skydiving in India and licence planning for Indian jumpers, with Greedy Adventures.",

    // TODO (client) — BLOCKING. The Book menu promises an India page but there
    // are no Indian packages in experiences.js yet. We need: which dropzone,
    // which operator, what the tandem costs, and what dates it runs.
    // Until that arrives the /book page for India shows an enquiry state
    // rather than a package list.
  },

  {
    id: 3, // URL token: c3
    name: "Nepal",
    slug: "nepal",
    iso_code: "NP",
    status: STATUS.ACTIVE,

    // TODO (client): the Pokhara package came through from the old site priced
    // in Baht. Confirm whether Nepal should be quoted in THB, NPR or INR.
    currency: "THB",

    hero_image: { file: "pokhara.jpg", alt: "The Annapurna range above Pokhara" },
    card_image: { file: "pokhara-3.jpg", alt: "Phewa Lake from the air" },

    intro:
      "A short season and a small number of slots. Pokhara puts the Annapurna range on one side and Phewa Lake on the other — snow-capped peaks at eye level on the climb, then freefall over the valley.",

    is_bookable: false, // sold as a seasonal experience, not a Book-menu country
    is_featured: true,
    sort_order: 4,

    seo_title: "Skydiving in Nepal — Pokhara, Himalayas | Greedy Adventures",
    seo_description:
      "Tandem skydiving over Pokhara with the Annapurna range at eye level. Seasonal windows, limited slots.",
  },

  {
    id: 4, // URL token: c4
    name: "United Arab Emirates",
    slug: "uae",
    iso_code: "AE",
    status: STATUS.ACTIVE,

    // TODO (client): the Dubai package came through priced in Baht. Confirm
    // whether it should be quoted in THB, AED or INR.
    currency: "THB",

    hero_image: { file: "dubai-palm.jpg", alt: "Palm Jumeirah from the air" },
    card_image: { file: "dubai-palm-2.jpg", alt: "Skydiver above the Palm" },

    intro:
      "The most photographed jump in the world. Exit at 13,000 feet directly above Palm Jumeirah, freefall along the fronds, then fly the canopy back with the Marina skyline in front of you.",

    is_bookable: false,
    is_featured: true,
    sort_order: 5,

    seo_title: "Skydiving in Dubai — Palm Jumeirah Dropzone",
    seo_description:
      "Tandem skydiving over Palm Jumeirah, Dubai. Slots confirmed by Greedy Adventures before you fly out.",
  },

  {
    id: 5, // URL token: c5
    name: "Russia",
    slug: "russia",
    iso_code: "RU",
    status: STATUS.ACTIVE,

    currency: "THB", // TODO (client): confirm the currency for Russia trips

    hero_image: { file: "russia.jpg", alt: "Dropzone in Russia" },
    card_image: { file: "thailand.jpg", alt: "Aircraft on the runway in Russia" },

    intro:
      "Where our licensed jumpers go to put numbers in the logbook. Cheap jump tickets, big loads and long summer days — the reason our boogie trips run here.",

    is_bookable: false,
    is_featured: true,
    sort_order: 2,

    seo_title: "Skydiving in Russia — Boogie Trips | Greedy Adventures",
    seo_description:
      "Group boogie trips to Russian dropzones for licensed jumpers, organised by Greedy Adventures.",
  },
];

export default countries;
