/* =============================================================================
 * THE CATALOG
 * =============================================================================
 * One import for every piece of content on the site.
 *
 *   import { experiences, courses } from "@/data/catalog";
 *
 * WHY THIS FOLDER EXISTS
 *   The client supplied a database schema (anubhav_suggestions/sample_schema.sql)
 *   describing how their content should be organised. This build has no
 *   database, so the same structure lives here as plain JavaScript files —
 *   one file per table, the same field names, the same relationships.
 *
 *   Pages never read these files directly. They go through the resolver in
 *   lib/catalog.js, which handles URLs, joins and price formatting. That means
 *   if a database is added later, only the resolver changes and no page has to
 *   be rewritten.
 *
 * THE FILES — SITE CHROME AND PAGE COPY
 *   site.js .......... brand, contact number, socials, WhatsApp message
 *                      templates, legal footer. Changes every page at once.
 *   navigation.js .... header menu, mobile drawer, footer columns
 *   homepage.js ...... every homepage section: order, headings, buttons,
 *                      the numbers strip, the closing call to action
 *   filters.js ....... listing filters, sorting, paging, empty states
 *   faqs.js .......... the general FAQ and the help-centre topics
 *   pages.js ......... About, Contact, Help Centre, Become an Instructor,
 *                      Terms, and the 404
 *
 * THE FILES — CONTENT
 *   adventures.js .... Skydiving, Paragliding, Scuba, Snowboarding
 *   countries.js ..... Thailand, India, Nepal, UAE, Russia
 *   destinations.js .. the actual dropzones, each inside a country
 *   partners.js ...... the operators who fly the jumps
 *   experiences.js ... bookable jumps
 *   courses.js ....... training programmes
 *   groupTrips.js .... multi-day camps and boogies ("Adventure Trips" on site)
 *   shopProducts.js .. merchandise and gear
 *   blogPosts.js ..... placement for the articles in data/blogs.js
 *   reviews.js ....... customer reviews for any product type
 *   _helpers.js ...... image, price and date helpers used by all of the above
 *
 * HOW THINGS JOIN UP
 *
 *   adventure ─┬─ experiences ─┐
 *              ├─ courses ─────┼─ destination ── country
 *              └─ group trips ─┘        │
 *                                       └── partner (operator)
 *
 *   Note there is no direct adventure→country link, exactly as in the client's
 *   schema. "Which adventures run in Thailand" is worked out by going through
 *   destinations. Online products (consulting) have destination_id: null.
 *
 * THE STATUS FIELD DECIDES WHAT IS LIVE
 *   "active"      visible and bookable
 *   "coming_soon" visible, but shows a launching-soon state instead of products
 *   "draft"       hidden from the site completely
 *
 *   Right now: all experiences, courses and blog posts are active. Every
 *   adventure trip and every shop product is draft, because their prices,
 *   dates and photography have not been supplied yet. Search this folder for
 *   "TODO (client)" to see everything still waiting on them.
 * ========================================================================== */

/* --- Site chrome and page copy ------------------------------------------- */
export { default as site } from "./site";
export { default as navigation } from "./navigation";
export {
  mainMenu,
  headerActions,
  footerColumns,
  footerBlocks,
  breadcrumbLabels,
} from "./navigation";
export { default as homepage } from "./homepage";
export {
  hero,
  sections as homepageSections,
  whyChooseUs,
  stats,
  promoBanner,
  closingCta,
  partnerStrip,
} from "./homepage";
export { default as filters } from "./filters";
export {
  productFilters,
  priceFilter,
  sortOptions,
  paging,
  blogFilters,
  blogSortOptions,
  shopFilters,
  emptyStates,
} from "./filters";
export { generalFaqs, helpCenterTopics } from "./faqs";
export { default as pages } from "./pages";
export { about, contact, helpCenter, becomeInstructor, terms, notFound, team } from "./pages";

/* --- Content -------------------------------------------------------------- */
export { default as adventures } from "./adventures";
export { default as adventurePages } from "./adventurePages";
export {
  facts as adventurePageFacts,
  steps as adventurePageSteps,
  gear as adventurePageGear,
} from "./adventurePages";
export { default as countries } from "./countries";
export { default as destinations } from "./destinations";
export { default as partners } from "./partners";
export { default as experiences } from "./experiences";
export { default as optionTypes } from "./optionTypes";
export { default as courses } from "./courses";
export { default as groupTrips } from "./groupTrips";
export { default as shopProducts } from "./shopProducts";
export { default as blogPosts } from "./blogPosts";
export { blogCategories } from "./blogPosts";
export { default as reviews } from "./reviews";

export * from "./_helpers";
