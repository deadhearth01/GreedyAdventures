/* =============================================================================
 * THE CATALOG RESOLVER
 * =============================================================================
 * Pages never read data/catalog/*.js directly — they come through here.
 *
 * This layer does three jobs:
 *   1. URLs — building and reading the "slug plus ID token" links the client
 *      asked for, e.g. /experiences/sea-view-skydiving-vip-package-e1
 *   2. Joins — "which adventures run in Thailand", "what runs at this dropzone"
 *   3. Presentation — prices with the right symbol, ratings from real reviews
 *
 * Keeping it in one file is the point. If a database is added later, only this
 * file changes; no page has to be rewritten.
 * ========================================================================== */

import {
  adventures,
  countries,
  destinations,
  partners,
  experiences,
  courses,
  groupTrips,
  shopProducts,
  blogPosts,
  reviews,
  site,
} from "@/data/catalog";

import {
  STATUS,
  isPublic,
  isBookable,
  bySortOrder,
  formatPrice,
  priceRange,
  img,
  toSlides,
  coverImage,
  upcomingDepartures,
  formatDateRange,
} from "@/data/catalog/_helpers";

export {
  STATUS,
  isPublic,
  isBookable,
  formatPrice,
  priceRange,
  img,
  toSlides,
  coverImage,
  upcomingDepartures,
  formatDateRange,
};

/* -----------------------------------------------------------------------------
 * 1. URLs
 *
 * Every public link is a readable slug followed by a stable ID token, as set
 * out in the client's plan:
 *
 *     /experiences/sea-view-skydiving-vip-package-e1
 *                  └── for humans and search ──┘ └┬┘
 *                                       the bit we trust
 *
 * Lookups use the ID only. That means renaming a product changes its URL for
 * the better without breaking a single link anyone has already shared.
 * -------------------------------------------------------------------------- */

export const TYPES = {
  adventure: { prefix: "a", route: "adventures", rows: () => adventures },
  country: { prefix: "c", route: "countries", rows: () => countries },
  destination: { prefix: "d", route: "destinations", rows: () => destinations },
  experience: { prefix: "e", route: "experiences", rows: () => experiences },
  course: { prefix: "crs", route: "courses", rows: () => courses },
  group_trip: { prefix: "gt", route: "adventure-trips", rows: () => groupTrips },
  shop_product: { prefix: "p", route: "shop", rows: () => shopProducts },
  blog_post: { prefix: "b", route: "blog", rows: () => blogPosts },
};

/** Turn any title into a URL-safe slug, for rows that have none written. */
export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The slug-plus-token part of a URL: "sea-view-vip-package-e1". */
export function buildToken(type, item) {
  const def = TYPES[type];
  if (!def || !item) return "";
  const slug = item.slug || slugify(item.title || item.name);
  return `${slug}-${def.prefix}${item.id}`;
}

/** The full path: "/experiences/sea-view-vip-package-e1". */
export function buildHref(type, item) {
  const def = TYPES[type];
  if (!def || !item) return "/";
  return `/${def.route}/${buildToken(type, item)}`;
}

/**
 * Read an ID back out of a URL segment. The prefix is matched longest-first so
 * "crs" is never mistaken for "c" followed by a stray "rs".
 */
export function parseToken(segment = "") {
  const prefixes = Object.entries(TYPES)
    .map(([type, def]) => ({ type, prefix: def.prefix }))
    .sort((a, b) => b.prefix.length - a.prefix.length);

  for (const { type, prefix } of prefixes) {
    const match = String(segment).match(new RegExp(`-${prefix}(\\d+)$`));
    if (match) return { type, id: Number(match[1]) };
  }
  return { type: null, id: null };
}

/** Find the row a URL segment points at. Returns null if there isn't one. */
export function findByToken(segment, expectedType = null) {
  const { type, id } = parseToken(segment);
  if (!type || (expectedType && type !== expectedType)) return null;
  const row = TYPES[type].rows().find((r) => r.id === id);
  return row && isPublic(row) ? row : null;
}

/**
 * The booking page carries two tokens — an adventure and a country:
 *   /book/skydiving-in-thailand-a1-c1
 */
export function buildBookHref(adventure, country) {
  if (!adventure || !country) return "/";
  const slug = `${adventure.slug}-in-${country.slug}`;
  return `/book/${slug}-a${adventure.id}-c${country.id}`;
}

export function parseBookToken(segment = "") {
  const match = String(segment).match(/-a(\d+)-c(\d+)$/);
  if (!match) return { adventure: null, country: null };
  return {
    adventure: adventures.find((a) => a.id === Number(match[1])) || null,
    country: countries.find((c) => c.id === Number(match[2])) || null,
  };
}

/** Every token for a type, for generateStaticParams. */
export function allTokens(type) {
  return TYPES[type].rows().filter(isPublic).map((item) => buildToken(type, item));
}

/* -----------------------------------------------------------------------------
 * 2. Lists and joins
 * -------------------------------------------------------------------------- */

const live = (rows) => rows.filter(isBookable).sort(bySortOrder);
const shown = (rows) => rows.filter(isPublic).sort(bySortOrder);

export const getAdventures = () => shown(adventures);
export const getCountries = () => shown(countries);
export const getDestinations = () => shown(destinations);
export const getExperiences = () => live(experiences);
export const getCourses = () => live(courses);
export const getTrips = () => live(groupTrips);
export const getShopProducts = () => live(shopProducts);
export const getBlogPosts = () =>
  blogPosts.filter(isBookable).sort((a, b) => (a.sort_order ?? a.id) - (b.sort_order ?? b.id));

/** Countries that appear in the Book menu and get a /book/ page. */
export const getBookableCountries = () => shown(countries).filter((c) => c.is_bookable);

export const getPartner = (id) => partners.find((p) => p.id === id) || null;
export const getDestination = (id) => destinations.find((d) => d.id === id) || null;
export const getCountry = (id) => countries.find((c) => c.id === id) || null;
export const getAdventure = (id) => adventures.find((a) => a.id === id) || null;

/** Dropzones inside one country. */
export const getDestinationsByCountry = (countryId) =>
  shown(destinations).filter((d) => d.country_id === countryId);

/** The country a product sits in, worked out through its dropzone. */
export function getCountryOfProduct(product) {
  const dest = getDestination(product?.destination_id);
  return dest ? getCountry(dest.country_id) : null;
}

export const getExperiencesByAdventure = (adventureId) =>
  live(experiences).filter((e) => e.adventure_id === adventureId);

export const getCoursesByAdventure = (adventureId) =>
  live(courses).filter((c) => c.adventure_id === adventureId);

export const getTripsByAdventure = (adventureId) =>
  live(groupTrips).filter((t) => t.adventure_id === adventureId);

export const getPostsByAdventure = (adventureId) =>
  getBlogPosts().filter((p) => p.adventure_id === adventureId);

/**
 * Everything bookable in one country. The client's schema has no direct
 * adventure-to-country link, so this goes through destinations — the same way
 * the database would have to.
 */
export function getProductsByCountry(countryId) {
  const ids = getDestinationsByCountry(countryId).map((d) => d.id);
  const inCountry = (rows) => rows.filter((r) => ids.includes(r.destination_id));
  return {
    experiences: inCountry(live(experiences)),
    courses: inCountry(live(courses)),
    trips: inCountry(live(groupTrips)),
  };
}

/** Which adventures actually run in a country, for the country page. */
export function getAdventuresByCountry(countryId) {
  const { experiences: e, courses: c, trips: t } = getProductsByCountry(countryId);
  const ids = new Set([...e, ...c, ...t].map((r) => r.adventure_id));
  return shown(adventures).filter((a) => ids.has(a.id));
}

/** Everything that runs at one dropzone. */
export function getProductsByDestination(destinationId) {
  const at = (rows) => rows.filter((r) => r.destination_id === destinationId);
  return {
    experiences: at(live(experiences)),
    courses: at(live(courses)),
    trips: at(live(groupTrips)),
  };
}

/* -----------------------------------------------------------------------------
 * 3. Reviews, ratings and prices
 * -------------------------------------------------------------------------- */

export const getReviewsFor = (type, id) =>
  reviews.filter(
    (r) => r.product_type === type && r.product_id === id && r.status === "approved"
  );

/**
 * The star rating and the review count, both counted from real reviews.
 * Returns null when a product has none, so the page can leave the stars off
 * rather than showing a made-up five.
 */
export function getRatingFor(type, id) {
  const rows = getReviewsFor(type, id);
  if (!rows.length) return null;
  const average = rows.reduce((sum, r) => sum + r.rating, 0) / rows.length;
  return { average: Math.round(average * 10) / 10, count: rows.length };
}

/**
 * What a card should print for the price. Products that sell in variations get
 * "from ฿9,500"; everything else gets the plain price.
 */
export function displayPrice(product) {
  if (!product) return "";

  // A variant with no price of its own costs what the product costs — an
  // altimeter sold in two mounts should read from ₹12,500, not jump to the
  // price of the dearer one just because the cheaper one inherits.
  const options = (product.booking_options_json || product.variants_json || []).map(
    (option) => ({ ...option, price: option.price ?? product.price })
  );
  const range = priceRange(options, product.price);
  const currency = product.currency || site.display.default_currency;

  // No "from" prefix here — every card and detail page already prints its own
  // "From" label, and returning it caused "From from ฿9,900".
  return formatPrice(range.min ?? product.price, currency);
}

/** True when a product sells at more than one price, so a card can say "From". */
export function hasPriceRange(product) {
  const options = (product?.booking_options_json || product?.variants_json || []).map(
    (option) => ({ ...option, price: option.price ?? product.price })
  );
  return priceRange(options, product?.price).isRange;
}

/* -----------------------------------------------------------------------------
 * 4. Navigation
 * The menu structure comes from data/catalog/navigation.js. Items marked with a
 * `source` have their dropdown filled in here, so adding an adventure or a
 * country puts it in the menu without anyone editing a component.
 * -------------------------------------------------------------------------- */

function menuSource(source) {
  switch (source) {
    // Under "Learn" these must go to the courses, not to the adventure page.
    // Each one anchors to its own group on /learn; the ones with no courses yet
    // anchor to the "courses on the way" block at the bottom.
    case "courses_by_adventure":
      return getAdventures().map((a) => {
        const hasCourses = getCoursesByAdventure(a.id).length > 0;
        return {
          id: `a${a.id}`,
          label: a.name,
          href: hasCourses ? `/learn#${a.slug}-a${a.id}` : "/learn#courses-coming-soon",
          coming_soon: !hasCourses,
        };
      });

    case "adventures":
      return getAdventures().map((a) => ({
        id: `a${a.id}`,
        label: a.name,
        href: buildHref("adventure", a),
        coming_soon: a.status === STATUS.COMING_SOON,
      }));

    case "book_adventure_country": {
      const items = [];
      for (const adventure of getAdventures().filter(isBookable)) {
        for (const country of getBookableCountries()) {
          items.push({
            id: `a${adventure.id}c${country.id}`,
            label: `${adventure.name} in ${country.name}`,
            href: buildBookHref(adventure, country),
          });
        }
      }
      return items;
    }

    case "countries":
      return getCountries().map((c) => ({
        id: `c${c.id}`,
        label: c.name,
        href: buildHref("country", c),
      }));

    case "destinations":
      return getDestinations().map((d) => ({
        id: `d${d.id}`,
        label: d.name,
        href: buildHref("destination", d),
      }));

    case "experiences_and_courses":
      return [
        ...getExperiences().map((e) => ({
          id: `e${e.id}`,
          label: e.experience_type === "Consulting" ? e.title.split("—")[0].trim() : e.title.split("—")[0].trim(),
          href: buildHref("experience", e),
        })),
        ...getCourses().map((c) => ({
          id: `crs${c.id}`,
          label: c.title.split("—")[0].trim(),
          href: buildHref("course", c),
        })),
      ];

    default:
      return [];
  }
}

/** The header menu, ready to render: enabled items only, dropdowns filled in. */
export function getMainMenu(mainMenu) {
  return mainMenu
    .filter((item) => item.enabled !== false)
    .map((item) => ({
      ...item,
      children: item.source ? menuSource(item.source) : [],
    }))
    .filter((item) => !item.source || item.children.length > 0);
}

/** The footer columns, with any catalog-driven column filled in. */
export function getFooterColumns(footerColumns) {
  return footerColumns.map((column) => ({
    ...column,
    links: [...(column.source ? menuSource(column.source) : []), ...(column.links || [])],
  }));
}

/* -----------------------------------------------------------------------------
 * 5. Adapting a catalog row for the template's components
 *
 * The GoTrip components — Overview, ImportantInfo, TourSnapShot, TourGallery,
 * TopBreadCrumb, SidebarRight — all expect a `tour` object using the template's
 * own field names. Rather than rewrite those components, this turns a catalog
 * experience, course or trip into exactly that shape.
 *
 * It means one adapter to maintain instead of edits scattered through a dozen
 * components, and the template's markup stays untouched.
 * -------------------------------------------------------------------------- */

/**
 * @param {object} row   an experience, course or group trip
 * @param {string} type  "experience" | "course" | "group_trip"
 */
export function toTourView(row, type = "experience") {
  if (!row) return null;

  const destination = getDestination(row.destination_id);
  const country = getCountryOfProduct(row);
  const partner = getPartner(row.partner_id);
  const rating = getRatingFor(type, row.id);

  // A course has a curriculum where a jump has an itinerary; both render as
  // the same numbered list.
  const steps = row.itinerary_json?.length
    ? row.itinerary_json
    : row.curriculum_json || [];

  return {
    // --- what the template's components read ---------------------------------
    id: row.id,
    title: row.title,
    location: row.location_display,
    overview: row.overview,
    highlights: row.highlights_json || [],
    included: row.included_json || [],
    excluded: row.excluded_json || [],
    snapshot: row.snapshots_json || [],
    note: row.note,
    slideImg: toSlides(row.images_json, "square").map((s) => s.src),
    duration: row.duration_label,
    // A plain number, so the price filter and the sort can compare it.
    price: row.price,
    // The formatted string the cards print, with this product's own currency
    // symbol. Cards must use this rather than hardcoding one.
    priceLabel: displayPrice(row),
    currency: row.currency,
    tourType: row.experience_type || row.course_type || row.trip_type,
    languages: row.languages_json || [],
    freeCancellation: row.free_cancellation,
    numberOfReviews: rating?.count ?? 0,

    // --- everything the template had no field for ----------------------------
    type,
    slug: row.slug,
    href: buildHref(type, row),
    subtitle: row.subtitle,
    level: row.level,
    cancellationPolicy: row.cancellation_policy,
    displayPrice: displayPrice(row),
    bookingOptions: row.booking_options_json || [],
    addOns: row.add_ons_json || [],
    steps,
    requirements: row.requirements_json || [],
    faqs: row.faqs_json || [],
    importantInfo: row.important_info_json || {},
    images: toSlides(row.images_json, "square"),
    departures: upcomingDepartures(row.departures_json),
    rating,
    reviews: getReviewsFor(type, row.id),
    destination,
    country,
    partner,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}

/** Look up a product by its URL token and adapt it in one step. */
export function getTourViewByToken(segment, expectedType) {
  const row = findByToken(segment, expectedType);
  return row ? toTourView(row, expectedType) : null;
}
