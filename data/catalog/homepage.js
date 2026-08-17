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
 * HOMEPAGE
 * =============================================================================
 * Every section of the homepage, in the order it appears, with its heading,
 * its sub-heading, its button and where its content comes from.
 *
 * HOW TO USE THIS FILE
 *   Reorder a section ....... move its block up or down, or change `order`
 *   Hide a section .......... set `enabled: false` (nothing is deleted)
 *   Change a heading ........ edit `title` / `subtitle`
 *   Change a button ......... edit `cta.label` and `cta.href`
 *   Show more or fewer cards  change `limit`
 *
 * `source` says which catalog file fills the section. You do not normally
 * change it — it is what connects this file to the content files.
 *
 * The nine sections below are the structure from the client's plan
 * (anubhav_suggestions/homepage_plan.md).
 * ========================================================================== */

const content = {
  hero: {
    enabled: true,
    show_search: false,
    eyebrow: "Skydiving · Paragliding · Diving · Snowboarding",
    title: "Your next adventure is closer than you think",
    subtitle: "Jump over the Gulf of Thailand, fly the Himalaya, dive Koh Tao or ride Gulmarg. First-timers welcome on all of it — we handle the training, the gear and the paperwork.",
    background_image: {
      file: "hero.jpg",
      alt: "A tandem skydiver in freefall above the coastline"
    },
    primary_cta: {
      label: "Find your adventure",
      href: "/book"
    },
    secondary_cta: {
      label: "See adventure trips",
      href: "/adventure-trips"
    }
  },
  whyChooseUs: {
    image: {
      file: "belly-formation.jpg",
      alt: "Skydivers in a belly formation"
    },
    reasons: [
      {
        id: 1,
        icon: "shield",
        title: "Qualified instructors, every time",
        text: "USPA riggers, licensed paragliding pilots, PADI instructors and mountain guides — whichever adventure you pick, the person running it is certified for it."
      },
      {
        id: 2,
        icon: "message",
        title: "Booked on WhatsApp in minutes",
        text: "Message us, pick your date, pay on the day. No advance payment and no booking form to fill in."
      },
      {
        id: 3,
        icon: "licence",
        title: "First-timers welcome",
        text: "No experience needed for a tandem jump, a tandem flight or a first dive. We handle the training, the gear and the nerves."
      }
    ]
  },
  stats: {
    enabled: true,
    items: [
      {
        id: 1,
        number: "4",
        unit: "",
        label: "Adventures",
        icon: "compass"
      },
      {
        id: 2,
        number: "5",
        unit: "",
        label: "Countries",
        icon: "pin"
      },
      {
        id: 3,
        number: "25",
        unit: "K+",
        label: "Adventures logged",
        icon: "summit"
      },
      {
        id: 4,
        number: "100",
        unit: "%",
        label: "Safety record",
        icon: "shield"
      }
    ]
  },
  promoBanner: {
    enabled: true,
    eyebrow: "Limited season slots",
    title: "Four adventures, one crew",
    cta: {
      label: "Book Now",
      href: "whatsapp"
    },
    image: {
      file: "aerial-2.jpg",
      alt: "The coastline from altitude"
    }
  },
  closingCta: {
    enabled: true,
    title: "Ready when you are",
    subtitle: "Tell us what you fancy and your dates on WhatsApp, and we will hold your place. No advance payment needed.",
    primary_cta: {
      label: "Message us",
      href: "whatsapp"
    },
    secondary_cta: {
      label: "Talk To Us",
      href: "/contact"
    }
  },
  partnerStrip: {
    enabled: false,
    title: "Working with dropzones, flying schools, dive centres and mountain guides",
    source: "partners"
  },
  sections: [
    {
      id: "featured_adventures",
      order: 2,
      enabled: true,
      title: "Choose your adventure",
      subtitle: "Four of them, running now",
      source: "adventures",
      limit: 8,
      cta: {
        label: "All adventures",
        href: "/adventures"
      },
      show_coming_soon: true,
      show_beginner_guides: null,
      beginner_guides_limit: null
    },
    {
      id: "countries",
      order: 3,
      enabled: true,
      title: "Where we go",
      subtitle: "Five countries — jumps, flights, dives and rides in each one",
      source: "countries",
      limit: 4,
      cta: {
        label: "All dropzones",
        href: "/destinations"
      },
      show_coming_soon: null,
      show_beginner_guides: null,
      beginner_guides_limit: null
    },
    {
      id: "featured_experiences",
      order: 4,
      enabled: true,
      title: "Featured experiences",
      subtitle: "Best sellers and the ones first-timers pick",
      source: "experiences",
      limit: 8,
      cta: {
        label: "More",
        href: "/book/skydiving-in-thailand-a1-c1"
      },
      show_coming_soon: null,
      show_beginner_guides: null,
      beginner_guides_limit: null
    },
    {
      id: "featured_trips",
      order: 5,
      enabled: true,
      title: "Featured adventure trips",
      subtitle: "Multi-day camps across all four adventures",
      source: "group_trips",
      limit: 3,
      cta: {
        label: "All trips",
        href: "/adventure-trips"
      },
      show_coming_soon: null,
      show_beginner_guides: null,
      beginner_guides_limit: null
    },
    {
      id: "learn",
      order: 6,
      enabled: true,
      title: "Learn",
      subtitle: "Courses and beginner guides, from your first time to qualified",
      source: "courses",
      limit: 4,
      cta: {
        label: "All courses",
        href: "/learn"
      },
      show_coming_soon: null,
      show_beginner_guides: false,
      beginner_guides_limit: 3
    },
    {
      id: "shop",
      order: 7,
      enabled: true,
      title: "Shop",
      subtitle: "Adventure gear, logbooks and merchandise",
      source: "shop_products",
      limit: 4,
      cta: {
        label: "Visit the shop",
        href: "/shop"
      },
      show_coming_soon: null,
      show_beginner_guides: null,
      beginner_guides_limit: null
    },
    {
      id: "blog",
      order: 8,
      enabled: true,
      title: "Guides and stories",
      subtitle: "Destination guides, costs and planning, written by our instructors",
      source: "blog_posts",
      limit: 3,
      cta: {
        label: "All guides",
        href: "/blog"
      },
      show_coming_soon: null,
      show_beginner_guides: null,
      beginner_guides_limit: null
    },
    {
      id: "trust",
      order: 9,
      enabled: true,
      title: "Trust and support",
      subtitle: "Who runs your day, and what happens if plans change",
      source: "static",
      limit: null,
      cta: null,
      show_coming_soon: null,
      show_beginner_guides: null,
      beginner_guides_limit: null
    }
  ]
};

export default content;

export const closingCta = content.closingCta;
export const hero = content.hero;
export const partnerStrip = content.partnerStrip;
export const promoBanner = content.promoBanner;
export const sections = content.sections;
export const stats = content.stats;
export const whyChooseUs = content.whyChooseUs;

export const supportNotes = [
  {
    id: 1,
    icon: "coach",
    title: "Who runs your day",
    text: "Every booking goes to a licensed operator — a dropzone, a flying school, a dive centre or a mountain guide. We book the slot, brief you and stay reachable throughout."
  },
  {
    id: 2,
    icon: "cloudy",
    title: "If the weather turns",
    text: "Nothing runs in unsafe conditions — not a load, not a launch, not a boat. If your slot is held you take the next window that day, or move to another date at no cost."
  },
  {
    id: 3,
    icon: "refund",
    title: "Paying and cancelling",
    text: "No advance payment — you pay on the day. Most bookings can be moved or cancelled free up to 24 hours before your slot."
  }
];
