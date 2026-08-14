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

const rows = [
  {
    id: 1,
    name: "Skydiving",
    slug: "skydiving",
    status: "active",
    tagline: "Tandem jumps, licence courses and everything after",
    description: "Everything Greedy Adventures was built around. First tandem jumps over the Gulf of Thailand, full AFF and A-Licence training, group loads for squads and stags, and the coaching that comes after your licence. We run in Thailand year round and travel for seasonal camps.",
    icon: "/img/adventureIcons/skydiving.png",
    hero_image: {
      file: "hero.jpg",
      alt: "Tandem skydiver in freefall over the coastline"
    },
    card_image: {
      file: "tandem-sea-view.jpg",
      alt: "Tandem pair exiting the aircraft"
    },
    is_featured: true,
    sort_order: 1,
    seo_title: "Skydiving with Greedy Adventures — Tandem Jumps & AFF Courses",
    seo_description: "Tandem skydives, AFF and A-Licence courses, group jumps and coaching across Thailand, Nepal, Dubai and India."
  },
  {
    id: 2,
    name: "Paragliding",
    slug: "paragliding",
    status: "active",
    tagline: "Tandem flights in Nepal and India, and the pilot course after",
    description: "Paragliding is the cheapest way into free flight and the easiest to try — a tandem needs nothing from you but a short run off a hill. We fly the two best sites in the region: Sarangkot above Phewa Lake in Pokhara, and Billing in Himachal Pradesh, the highest commercial launch in India. If you want to fly your own wing, the P1 pilot course in Bir takes ten to fourteen days.",
    icon: "/img/adventureIcons/paragliding.png",
    hero_image: {
      file: "canopy-tall.jpg",
      alt: "Canopy flying above the coast"
    },
    card_image: {
      file: "canopy-portrait.jpg",
      alt: "Pilot under canopy"
    },
    is_featured: true,
    sort_order: 2,
    seo_title: "Paragliding with Greedy Adventures — Coming Soon",
    seo_description: "Tandem paragliding flights and pilot training from Greedy Adventures. Register your interest for launch dates."
  },
  {
    id: 3,
    name: "Scuba Diving",
    slug: "scuba-diving",
    status: "active",
    tagline: "First dives and full certification on Koh Tao",
    description: "Koh Tao certifies more divers than almost anywhere in the world, because the training bays are shallow and sheltered, the water is 28 degrees and the boats are ten minutes out. Try it for a day with a Discover Scuba, or take the PADI Open Water course and walk away in three to four days with a licence that works anywhere and never expires.",
    icon: "/img/adventureIcons/scuba-diving.png",
    hero_image: {
      file: "thailand.jpg",
      alt: "Coastline from the air"
    },
    card_image: {
      file: "aerial-2.jpg",
      alt: "Sea and coastline from altitude"
    },
    is_featured: true,
    sort_order: 3,
    seo_title: "Scuba Diving with Greedy Adventures — Coming Soon",
    seo_description: "Discover dives and scuba certification courses from Greedy Adventures. Register your interest for launch dates."
  },
  {
    id: 4,
    name: "Snowboarding",
    slug: "snowboarding",
    status: "active",
    tagline: "Riding Gulmarg and the Olympic mountains above Sochi",
    description: "Two mountains, both under-rated. Gulmarg in Kashmir runs a gondola to just under 4,000 metres over mostly ungroomed terrain, with gentle, quiet beginner slopes at the base that its reputation hides. Krasnaya Polyana above Sochi hosted the 2014 Olympics and has the lifts to prove it. Beginner days, three-day courses and week-long trips, December through March.",
    icon: "/img/adventureIcons/snowboarding.png",
    hero_image: {
      file: "russia.jpg",
      alt: "Mountain landscape"
    },
    card_image: {
      file: "russia-trip.jpg",
      alt: "Group on a mountain trip"
    },
    is_featured: true,
    sort_order: 4,
    seo_title: "Snowboarding with Greedy Adventures — Coming Soon",
    seo_description: "Snowboarding trips and lessons from Greedy Adventures. Register your interest for launch dates."
  }
];

export default rows;
