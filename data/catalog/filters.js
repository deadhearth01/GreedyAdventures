/* =============================================================================
 * FILTERS, SORTING AND PAGING
 * =============================================================================
 * Everything in the sidebar and the toolbar of a listing page:
 *   /book/skydiving-in-thailand-a1-c1 · /adventure-trips · /learn · /shop · /blog
 *
 * WHY THIS FILE EXISTS
 *   In the template these filters were hardcoded markup that did not filter
 *   anything. Each group below now says which field of the catalog it filters
 *   on, so the options and the behaviour cannot drift apart.
 *
 * TWO WAYS TO FILL A FILTER GROUP
 *   "auto"  — options are collected from the products themselves, so a new
 *             experience type appears in the sidebar on its own.
 *   "list"  — you write the options out. Use this when the order matters or
 *             when you want to group several values under one label.
 *
 * `enabled: false` hides a group without deleting it. Order in the file is the
 * order in the sidebar.
 * ========================================================================== */

/* -----------------------------------------------------------------------------
 * FILTERS FOR EXPERIENCES, COURSES AND TRIPS (the /book and /learn pages)
 * -------------------------------------------------------------------------- */
export const productFilters = [
  {
    id: "type",
    label: "Type of jump",
    enabled: true,
    mode: "auto",
    field: "experience_type", // reads every distinct value from the catalog
    multi: true, // more than one can be ticked at once
  },
  {
    id: "destination",
    label: "Dropzone",
    enabled: true,
    mode: "auto",
    field: "destination_id",
    multi: true,
  },
  {
    id: "duration",
    label: "Duration",
    enabled: true,
    mode: "list",
    field: "duration_hours",
    multi: false,
    options: [
      { id: "half-day", label: "Up to 4 hours", min: 0, max: 4 },
      { id: "full-day", label: "A full day", min: 4, max: 12 },
      { id: "multi-day", label: "More than a day", min: 12, max: null },
    ],
  },
  {
    id: "language",
    label: "Language",
    enabled: true,
    mode: "auto",
    field: "languages_json",
    multi: true,
  },
  {
    id: "features",
    label: "Features",
    enabled: true,
    mode: "list",
    multi: true,
    options: [
      { id: "free-cancellation", label: "Free cancellation", field: "free_cancellation", equals: true },
      { id: "beginner", label: "No experience needed", field: "level", contains: "No experience" },
    ],
  },
];

/* -----------------------------------------------------------------------------
 * THE PRICE SLIDER
 * `max` should sit above the dearest product or the slider cuts things off.
 * The dearest item today is the A-Licence course at ฿155,800.
 * -------------------------------------------------------------------------- */
export const priceFilter = {
  enabled: true,
  label: "Price",
  min: 0,
  max: 160000,
  step: 500,
  // Prices are never converted between currencies, so the slider works on the
  // number as written. Products priced in another currency are not filtered out
  // by it — they are always shown.
  currency: "THB",
};

/* -----------------------------------------------------------------------------
 * SORTING
 * The first entry is the default. `field` and `direction` are what actually
 * sorts the list — `label` is only what the customer reads.
 * -------------------------------------------------------------------------- */
export const sortOptions = [
  { id: "recommended", label: "Recommended", field: "sort_order", direction: "asc" },
  { id: "price-low", label: "Price: low to high", field: "price", direction: "asc" },
  { id: "price-high", label: "Price: high to low", field: "price", direction: "desc" },
  { id: "rating", label: "Best rated", field: "rating", direction: "desc" },
  { id: "duration", label: "Shortest first", field: "duration_hours", direction: "asc" },
];

/* -----------------------------------------------------------------------------
 * PAGING — how many cards before a "next page" appears.
 * -------------------------------------------------------------------------- */
export const paging = {
  products_per_page: 9,
  blog_posts_per_page: 9,
  shop_products_per_page: 12,
};

/* -----------------------------------------------------------------------------
 * BLOG FILTERS
 * The blog is filtered by its editorial category (the `category` field on each
 * post), not by adventure, because that is how the articles are actually tagged.
 * -------------------------------------------------------------------------- */
export const blogFilters = [
  { id: "category", label: "Category", enabled: true, mode: "auto", field: "category", multi: false },
  { id: "adventure", label: "Adventure", enabled: false, mode: "auto", field: "adventure_id", multi: false },
];

export const blogSortOptions = [
  { id: "newest", label: "Newest first", field: "published_at", direction: "desc" },
  { id: "oldest", label: "Oldest first", field: "published_at", direction: "asc" },
];

/* -----------------------------------------------------------------------------
 * SHOP FILTERS
 * -------------------------------------------------------------------------- */
export const shopFilters = [
  { id: "category", label: "Category", enabled: true, mode: "auto", field: "category", multi: true },
  { id: "in-stock", label: "In stock only", enabled: true, mode: "toggle", field: "stock_quantity", greater_than: 0 },
];

/* -----------------------------------------------------------------------------
 * EMPTY STATES — what a listing says when nothing matches.
 * -------------------------------------------------------------------------- */
export const emptyStates = {
  products: {
    title: "Nothing matches those filters",
    text: "Try widening the price range or clearing a filter.",
    cta: { label: "Clear all filters", action: "clear_filters" },
  },
  country_no_products: {
    title: "Nothing bookable here yet",
    text: "We are still setting this country up. Message us and we will tell you the moment it opens.",
    cta: { label: "Ask on WhatsApp", href: "whatsapp" },
  },
  coming_soon: {
    title: "Launching soon",
    text: "This adventure is not open for booking yet. Leave us a message and we will let you know when it is.",
    cta: { label: "Notify me", href: "whatsapp" },
  },
  blog: {
    title: "No guides in this category yet",
    text: "Try another category, or read everything.",
    cta: { label: "All guides", href: "/blog" },
  },
  shop: {
    title: "Nothing in stock right now",
    text: "Message us — we can tell you what is coming back.",
    cta: { label: "Ask on WhatsApp", href: "whatsapp" },
  },
};

export default {
  productFilters,
  priceFilter,
  sortOptions,
  paging,
  blogFilters,
  blogSortOptions,
  shopFilters,
  emptyStates,
};
