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

/* -----------------------------------------------------------------------------
 * MAIN MENU — the header, and the same items in the mobile drawer.
 * This is the structure from the client's plan.
 * -------------------------------------------------------------------------- */
export const mainMenu = [
  {
    id: 1,
    label: "Home",
    href: "/",
    enabled: true,
  },
  {
    id: 2,
    label: "Adventure Trips",
    href: "/adventure-trips",
    enabled: true,
  },
  {
    id: 3,
    label: "Learn",
    href: "/learn",
    enabled: true,
    // Dropdown of adventures that have courses. Skydiving appears because it
    // has AFF and the A-Licence; Paragliding appears as soon as a paragliding
    // course is added to courses.js.
    source: "courses_by_adventure",
  },
  {
    id: 4,
    label: "Book",
    href: "/book",
    enabled: true,
    // Dropdown of "Skydiving in Thailand", "Skydiving in India" and so on —
    // every active adventure paired with every country marked is_bookable.
    source: "book_adventure_country",
  },
  {
    id: 5,
    label: "Shop",
    href: "/shop",
    // The shop pages are live. Every product is still draft while the client
    // sends prices and photography, so the page shows an "opening soon" state
    // until the first product is switched to "active".
    enabled: true,
  },
  {
    id: 6,
    label: "Blog",
    href: "/blog",
    enabled: true,
  },
  {
    id: 7,
    label: "About Us",
    href: "/about",
    enabled: true,
  },
  {
    id: 8,
    label: "Contact Us",
    href: "/contact",
    enabled: true,
  },
];

/* -----------------------------------------------------------------------------
 * HEADER EXTRAS — the buttons on the right-hand side of the header.
 * -------------------------------------------------------------------------- */
export const headerActions = {
  // The solid button at the far right.
  primary: { label: "Book a Jump", href: "whatsapp", enabled: true },
  // "whatsapp" as an href means "use the number and message from site.js".

  // The template's currency and language pickers. They do not do anything —
  // there is no translation or conversion in this build — so they are off.
  show_language_picker: false,
  show_currency_picker: false,
  // The template's account area. There are no accounts in this build.
  show_account_links: false,
};

/* -----------------------------------------------------------------------------
 * FOOTER COLUMNS
 * Add or remove a column by adding or removing a block. Add or remove a link
 * by adding or removing a line. Order in the file is the order on the page.
 * -------------------------------------------------------------------------- */
export const footerColumns = [
  {
    id: 1,
    title: "Company",
    links: [
      { id: 1, label: "About Us", href: "/about" },
      { id: 2, label: "Our Dropzones", href: "/destinations" },
      { id: 3, label: "Blog", href: "/blog" },
      { id: 4, label: "Contact", href: "/contact" },
      { id: 5, label: "Help Center", href: "/help-center" },
    ],
  },
  {
    id: 2,
    title: "Support",
    links: [
      { id: 1, label: "Safety & Requirements", href: "/help-center" },
      { id: 2, label: "Terms and Conditions", href: "/terms" },
      { id: 3, label: "Privacy Policy", href: "/terms" },
      { id: 4, label: "Cancellations", href: "/terms" },
      { id: 5, label: "FAQs", href: "/help-center" },
    ],
  },
  {
    id: 3,
    title: "Experiences",
    // Setting `source` fills a column from the catalog. Switch this on in
    // Phase D, once /experiences/… and /courses/… exist — until then it would
    // generate links to pages that are not built yet.
    //   source: "experiences_and_courses",
    links: [
      { id: 1, label: "Tandem jumps", href: "/book" },
      { id: 2, label: "AFF and licence courses", href: "/learn" },
      { id: 3, label: "Group jumps", href: "/book" },
      { id: 4, label: "Adventure trips", href: "/adventure-trips" },
      { id: 5, label: "Gift a Jump", href: "/contact" },
      { id: 6, label: "Become an Instructor", href: "/become-expert" },
    ],
  },
];

/* -----------------------------------------------------------------------------
 * FOOTER BLOCKS — the headings above the non-link parts of the footer.
 * -------------------------------------------------------------------------- */
export const footerBlocks = {
  contact_heading: "Talk to us directly",
  social_heading: "Follow us on social media",
  newsletter_heading: "Get Updates & More",
  newsletter_placeholder: "Your Email",
  newsletter_button: "Subscribe",
  // The newsletter form has nowhere to submit to without a backend. Set this
  // to true only once a form service is connected.
  newsletter_enabled: false,
};

/* -----------------------------------------------------------------------------
 * PAGE HEADINGS
 *
 * The heading at the top of each section page, kept here so it cannot drift
 * from the menu label. They had: the menu said "Shop" while the page said
 * "Kit and merch", and the menu said "Blog" while the page said "Learn before
 * you jump" — which read as a second Learn section.
 *
 * `title` should match its menu label. `subtitle` is the line underneath.
 * -------------------------------------------------------------------------- */
export const pageHeadings = {
  adventures: {
    title: "Adventures",
    subtitle: "Skydiving today, with more on the way",
  },
  book: {
    title: "Book",
    subtitle: "Every jump, course and trip we run — filter it down to yours",
  },
  learn: {
    title: "Learn",
    subtitle: "Courses and beginner guides, from first jump to licence",
  },
  "adventure-trips": {
    title: "Adventure Trips",
    subtitle: "Multi-day camps and fixed-date trips",
  },
  shop: {
    title: "Shop",
    subtitle: "Adventure gear, logbooks and merchandise",
  },
  blog: {
    title: "Guides and stories",
    subtitle: "Destination guides, costs and planning, written by our instructors",
  },
  destinations: {
    title: "Dropzones",
    subtitle: "Where we fly, and what runs at each one",
  },
};

/* -----------------------------------------------------------------------------
 * BREADCRUMB LABELS — how each section is named in the trail at the top of a
 * page, e.g. Home › Experiences › Sea View VIP Package.
 * -------------------------------------------------------------------------- */
export const breadcrumbLabels = {
  adventures: "Adventures",
  countries: "Countries",
  destinations: "Dropzones",
  book: "Book",
  experiences: "Experiences",
  courses: "Courses",
  "adventure-trips": "Adventure Trips",
  shop: "Shop",
  blog: "Blog",
};

export default {
  mainMenu,
  pageHeadings,
  headerActions,
  footerColumns,
  footerBlocks,
  breadcrumbLabels,
};
