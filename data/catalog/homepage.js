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
    eyebrow: "Skydiving · Courses · Adventure trips",
    title: "Your first jump is closer than you think",
    subtitle: "Tandem jumps over the Gulf of Thailand, full licence training, and adventure trips for people who would rather be in the air.",
    background_image: {
      file: "hero.jpg",
      alt: "Tandem skydiver in freefall above the coastline"
    },
    primary_cta: {
      label: "Book Skydiving",
      href: "/book/skydiving-in-thailand-a1-c1"
    },
    secondary_cta: {
      label: "View Adventure Trips",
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
        icon: "/img/featureIcons/1/1.svg",
        title: "USPA-Certified Instructors",
        text: "Every jump is led by a licensed instructor with thousands of jumps logged."
      },
      {
        id: 2,
        icon: "/img/featureIcons/1/2.svg",
        title: "Book On WhatsApp In Minutes",
        text: "Message us, pick your date, pay at the dropzone. No advance payment needed."
      },
      {
        id: 3,
        icon: "/img/featureIcons/1/3.svg",
        title: "First-Timers Welcome",
        text: "No experience required. We handle the training, the gear and the exit."
      }
    ]
  },
  stats: {
    enabled: true,
    items: [
      {
        id: 1,
        number: "8",
        unit: "",
        label: "Dropzones"
      },
      {
        id: 2,
        number: "13,000",
        unit: "",
        label: "Exit altitude (ft)"
      },
      {
        id: 3,
        number: "25",
        unit: "K+",
        label: "Jumps logged"
      },
      {
        id: 4,
        number: "100%",
        unit: "",
        label: "Safety record"
      }
    ]
  },
  promoBanner: {
    enabled: true,
    eyebrow: "Limited season slots",
    title: "Reserve your jump early",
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
    title: "Ready for your first jump?",
    subtitle: "Tell us your dates on WhatsApp and we will hold your slot. No advance payment needed.",
    primary_cta: {
      label: "Book a Jump",
      href: "whatsapp"
    },
    secondary_cta: {
      label: "Talk To Us",
      href: "/contact"
    }
  },
  partnerStrip: {
    enabled: false,
    title: "Trusted by jumpers and dropzones worldwide",
    source: "partners"
  },
  sections: [
    {
      id: "featured_adventures",
      order: 2,
      enabled: true,
      title: "Choose your adventure",
      subtitle: "Skydiving today, and more on the way",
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
      title: "Where we fly",
      subtitle: "Every country we run in, with its jumps, courses and trips",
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
      subtitle: "Best sellers and the packages first-timers pick",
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
      subtitle: "Skydiving camps and fixed-date trips",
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
      subtitle: "Courses and beginner guides, from first jump to licence",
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
      subtitle: "Who flies the jumps, and what happens if plans change",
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
    icon: "/img/featureIcons/2/1.svg",
    title: "Who flies the jump",
    text: "Every jump is run by a licensed dropzone with certified instructors. We book the slot, brief you and stay reachable the whole way through."
  },
  {
    id: 2,
    icon: "/img/featureIcons/2/2.svg",
    title: "If the weather turns",
    text: "Jumps only run in safe conditions. If a load is held you take the next window that day, or move to another date at no cost."
  },
  {
    id: 3,
    icon: "/img/featureIcons/2/3.svg",
    title: "Paying and cancelling",
    text: "No advance payment — you pay at the dropzone. Most packages can be moved or cancelled free up to 24 hours before your slot."
  }
];
