/* =============================================================================
 * ADVENTURES  —  the top level of the whole site
 * =============================================================================
 * Mirrors the client's `adventures` table.
 *
 * WHERE THIS SHOWS UP ON THE SITE
 *   Homepage section 2 ......... "Featured adventures" cards
 *   Main navigation ............ the "Learn" dropdown is built from this list
 *   Main navigation ............ the "Book" dropdown is adventure × country
 *   /adventures ................ the index page listing all of them
 *   /adventures/skydiving-a1 ... one adventure, with its experiences,
 *                                courses, trips and blog posts underneath
 *   Footer ..................... first footer column
 *
 * THE STATUS FIELD IS THE IMPORTANT ONE
 *   "active"      — fully live: cards link through, packages are listed
 *   "coming_soon" — the adventure still gets a real page and still appears in
 *                   the nav and on the homepage, but instead of empty grids it
 *                   shows a "launching soon" block and a notify-me button.
 *                   Use this until the client sends photos and copy.
 *   "draft"       — hidden from the site completely.
 *
 * TO ADD AN ADVENTURE
 *   Copy a block, give it the next free id, write a slug in lower-case with
 *   dashes, and set status. The URL becomes /adventures/<slug>-a<id>.
 *   Nothing else needs editing — the nav and homepage read this file.
 * ========================================================================== */

import { STATUS } from "./_helpers";

const adventures = [
  {
    id: 1, // URL token: a1
    name: "Skydiving",
    slug: "skydiving",
    status: STATUS.ACTIVE,

    // Short line under the name on cards and at the top of the adventure page.
    tagline: "Tandem jumps, licence courses and everything after",

    // Full paragraph. Shows on /adventures/skydiving-a1 under the hero.
    description:
      "Everything Greedy Adventures was built around. First tandem jumps over the Gulf of Thailand, full AFF and A-Licence training, group loads for squads and stags, and the coaching that comes after your licence. We run in Thailand year round and travel for seasonal camps.",

    // Drawn as a matching set — see docs/image-prompts.md. A class from the
    // theme's icon font also works here, but that font has no parachute, wing
    // or dive glyph, which is why these exist.
    icon: "/img/adventureIcons/skydiving.png",

    // Big banner on the adventure page. Wide crop.
    hero_image: { file: "hero.jpg", alt: "Tandem skydiver in freefall over the coastline" },

    // Square crop, used on the homepage adventure cards.
    card_image: { file: "tandem-sea-view.jpg", alt: "Tandem pair exiting the aircraft" },

    is_featured: true, // shows in homepage section 2
    sort_order: 1, // order everywhere adventures are listed

    // Browser tab title and the description Google shows under the link.
    seo_title: "Skydiving with Greedy Adventures — Tandem Jumps & AFF Courses",
    seo_description:
      "Tandem skydives, AFF and A-Licence courses, group jumps and coaching across Thailand, Nepal, Dubai and India.",
  },

  {
    id: 2, // URL token: a2
    name: "Paragliding",
    slug: "paragliding",
    status: STATUS.COMING_SOON, // ← flip to "active" once content arrives

    tagline: "Tandem flights and pilot training — launching soon",
    description:
      "Paragliding joins the Greedy Adventures line-up next. Tandem flights for first-timers and structured pilot training, run with the same instructors and the same safety standards as our skydiving operation. Tell us where you want to fly and we will let you know the moment slots open.",

    icon: "/img/adventureIcons/paragliding.png",
    hero_image: { file: "canopy-tall.jpg", alt: "Canopy flying above the coast" },
    card_image: { file: "canopy-portrait.jpg", alt: "Pilot under canopy" },

    is_featured: true,
    sort_order: 2,

    seo_title: "Paragliding with Greedy Adventures — Coming Soon",
    seo_description:
      "Tandem paragliding flights and pilot training from Greedy Adventures. Register your interest for launch dates.",

    // TODO (client): photos, destinations, pricing and course structure.
  },

  {
    id: 3, // URL token: a3
    name: "Scuba Diving",
    slug: "scuba-diving",
    status: STATUS.COMING_SOON,

    tagline: "Discover dives and certification — launching soon",
    description:
      "Scuba is next after paragliding. Discover dives for people who have never breathed underwater, and full certification courses for those who want to keep going. Same approach as our skydiving courses: small groups, proper briefings, no rushing.",

    icon: "/img/adventureIcons/scuba-diving.png",
    hero_image: { file: "thailand.jpg", alt: "Coastline from the air" },
    card_image: { file: "aerial-2.jpg", alt: "Sea and coastline from altitude" },

    is_featured: true,
    sort_order: 3,

    seo_title: "Scuba Diving with Greedy Adventures — Coming Soon",
    seo_description:
      "Discover dives and scuba certification courses from Greedy Adventures. Register your interest for launch dates.",

    // TODO (client): dive sites, partner dive centres, course levels, photos.
  },

  {
    id: 4, // URL token: a4
    name: "Snowboarding",
    slug: "snowboarding",
    status: STATUS.COMING_SOON,

    tagline: "Mountain trips and lessons — launching soon",
    description:
      "Snowboarding rounds out the seasons. Group trips to the mountains with lessons built in, aimed at the same crowd that books our skydiving camps. Dates and destinations are being finalised.",

    icon: "/img/adventureIcons/snowboarding.png",
    hero_image: { file: "russia.jpg", alt: "Mountain landscape" },
    card_image: { file: "russia-trip.jpg", alt: "Group on a mountain trip" },

    is_featured: true,
    sort_order: 4,

    seo_title: "Snowboarding with Greedy Adventures — Coming Soon",
    seo_description:
      "Snowboarding trips and lessons from Greedy Adventures. Register your interest for launch dates.",

    // TODO (client): resorts, trip dates, pricing, photos.
  },
];

export default adventures;
