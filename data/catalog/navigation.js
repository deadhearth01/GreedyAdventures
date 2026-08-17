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
 * NAVIGATION  —  the header menu, the mobile drawer and the footer columns
 * =============================================================================
 * One file for every link on the site chrome. The desktop menu, the mobile
 * off-canvas drawer and the footer all read from here, so a link only ever has
 * to be changed once.
 *
 * TWO KINDS OF MENU ITEM
 *
 *   1. A fixed link — you write the label and the href yourself:
 *        { id: 1, label: "Shop", href: "/shop" }
 *
 *   2. A generated dropdown — the items come from the catalog, so adding a new
 *      adventure or country puts it in the menu automatically:
 *        { id: 3, label: "Learn", source: "courses_by_adventure" }
 *
 *      Available sources:
 *        "adventures" .............. every adventure that is not draft
 *        "courses_by_adventure" .... adventures that actually have courses
 *        "book_adventure_country" .. adventure × country for bookable countries
 *        "countries" ............... every country that is not draft
 *        "destinations" ............ every dropzone
 *
 * ORDER
 *   Menu order is the order in this file. Move a block up or down to move the
 *   link. `enabled: false` hides an item without deleting it.
 * ========================================================================== */

const content = {
  pageHeadings: {
    adventures: {
      title: "Adventures",
      subtitle: "Four ways to spend the best day of your year"
    },
    book: {
      title: "Book",
      subtitle: "Every experience, course and trip we run — filter it down to yours"
    },
    learn: {
      title: "Learn",
      subtitle: "Courses and beginner guides, from your first time to qualified"
    },
    "adventure-trips": {
      title: "Adventure Trips",
      subtitle: "Multi-day camps and fixed-date trips across all four adventures"
    },
    shop: {
      title: "Shop",
      subtitle: "Adventure gear, logbooks and merchandise"
    },
    blog: {
      title: "Guides and stories",
      subtitle: "Destination guides, costs and planning, written by our instructors"
    },
    destinations: {
      title: "Destinations",
      subtitle: "Every place we run, and what you can do at each one"
    }
  },
  headerActions: {
    primary: {
      label: "Book a Jump",
      href: "whatsapp",
      enabled: true
    },
    show_language_picker: false,
    show_currency_picker: false,
    show_account_links: false
  },
  footerBlocks: {
    contact_heading: "Talk to us directly",
    social_heading: "Follow us on social media",
    newsletter_heading: "Get Updates & More",
    newsletter_placeholder: "Your Email",
    newsletter_button: "Subscribe",
    newsletter_enabled: false
  },
  breadcrumbLabels: {
    adventures: "Adventures",
    countries: "Countries",
    destinations: "Dropzones",
    book: "Book",
    experiences: "Experiences",
    courses: "Courses",
    "adventure-trips": "Adventure Trips",
    shop: "Shop",
    blog: "Blog"
  },
  mainMenu: [
    {
      id: 1,
      label: "Home",
      href: "/",
      enabled: true,
      source: null
    },
    {
      id: 2,
      label: "Adventure Trips",
      href: "/adventure-trips",
      enabled: true,
      source: null
    },
    {
      id: 3,
      label: "Learn",
      href: "/learn",
      enabled: true,
      source: "courses_by_adventure"
    },
    {
      id: 4,
      label: "Book",
      href: "/book",
      enabled: true,
      source: "book_adventure_country"
    },
    {
      id: 5,
      label: "Shop",
      href: "/shop",
      enabled: true,
      source: null
    },
    {
      id: 6,
      label: "Blog",
      href: "/blog",
      enabled: true,
      source: null
    },
    {
      id: 7,
      label: "About Us",
      href: "/about",
      enabled: true,
      source: null
    },
    {
      id: 8,
      label: "Contact Us",
      href: "/contact",
      enabled: true,
      source: null
    }
  ],
  footerColumns: [
    {
      id: 1,
      title: "Company",
      links: [
        {
          id: 1,
          label: "About Us",
          href: "/about"
        },
        {
          id: 2,
          label: "Our Dropzones",
          href: "/destinations"
        },
        {
          id: 3,
          label: "Blog",
          href: "/blog"
        },
        {
          id: 4,
          label: "Contact",
          href: "/contact"
        },
        {
          id: 5,
          label: "Help Center",
          href: "/help-center"
        }
      ]
    },
    {
      id: 2,
      title: "Support",
      links: [
        {
          id: 1,
          label: "Safety & Requirements",
          href: "/help-center"
        },
        {
          id: 2,
          label: "Terms and Conditions",
          href: "/terms"
        },
        {
          id: 3,
          label: "Privacy Policy",
          href: "/terms"
        },
        {
          id: 4,
          label: "Cancellations",
          href: "/terms"
        },
        {
          id: 5,
          label: "FAQs",
          href: "/help-center"
        }
      ]
    },
    {
      id: 3,
      title: "Experiences",
      links: [
        {
          id: 1,
          label: "Tandem jumps",
          href: "/book"
        },
        {
          id: 2,
          label: "AFF and licence courses",
          href: "/learn"
        },
        {
          id: 3,
          label: "Group jumps",
          href: "/book"
        },
        {
          id: 4,
          label: "Adventure trips",
          href: "/adventure-trips"
        },
        {
          id: 5,
          label: "Gift a Jump",
          href: "/contact"
        },
        {
          id: 6,
          label: "Become an Instructor",
          href: "/become-expert"
        }
      ]
    }
  ]
};

export default content;

export const breadcrumbLabels = content.breadcrumbLabels;
export const footerBlocks = content.footerBlocks;
export const footerColumns = content.footerColumns;
export const headerActions = content.headerActions;
export const mainMenu = content.mainMenu;
export const pageHeadings = content.pageHeadings;
