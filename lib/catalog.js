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
  optionTypes,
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
  toDisplayAmount,
  DISPLAY_CURRENCY,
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
  toDisplayAmount,
  DISPLAY_CURRENCY,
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
 * The booking page takes an adventure, and optionally a country:
 *
 *   /book/skydiving-a1                  everything skydiving, wherever it runs
 *   /book/skydiving-in-thailand-a1-c1   narrowed to one country
 *
 * The menu lists adventures only. Pairing every adventure with every country
 * produced eight near-identical rows that mostly read the same, and made people
 * choose a country before they had chosen what they wanted to do. The country
 * is a filter on the results, which is the order the decision actually happens
 * in.
 */
export function buildBookHref(adventure, country) {
  if (!adventure) return "/";
  if (!country) return `/book/${adventure.slug}-a${adventure.id}`;
  const slug = `${adventure.slug}-in-${country.slug}`;
  return `/book/${slug}-a${adventure.id}-c${country.id}`;
}

export function parseBookToken(segment = "") {
  const pair = String(segment).match(/-a(\d+)-c(\d+)$/);
  if (pair) {
    return {
      adventure: adventures.find((a) => a.id === Number(pair[1])) || null,
      country: countries.find((c) => c.id === Number(pair[2])) || null,
    };
  }

  const adventureOnly = String(segment).match(/-a(\d+)$/);
  if (adventureOnly) {
    return {
      adventure: adventures.find((a) => a.id === Number(adventureOnly[1])) || null,
      country: null,
    };
  }

  return { adventure: null, country: null };
}

/** Everything bookable for one adventure, across every country it runs in. */
export function getProductsByAdventure(adventureId) {
  return {
    experiences: getExperiencesByAdventure(adventureId),
    courses: getCoursesByAdventure(adventureId),
    trips: getTripsByAdventure(adventureId),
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

/* -----------------------------------------------------------------------------
 * ONE CARD PER GROUP OF PACKAGES.
 *
 * ECO, DELUXE and VIP are three rows, and a listing that prints all three puts
 * the same jump on screen three times — three photographs of the same
 * dropzone, three near-identical titles, and a filter count of 5 above a grid
 * that reads as one product. Collapsed here, so /book, the homepage, the
 * adventure page and the destination page all get it from one change and their
 * filter counts stay true to what is shown.
 *
 * The survivor is the group's first tier, which is also its cheapest, so the
 * card's "From ฿9,500" is honest. It carries `package_count` for the badge.
 *
 * Detail pages are deliberately not collapsed: all three keep their row, their
 * URL and their page, and the picker in the booking bar moves between them.
 * That is why this is a list helper and not a filter on TYPES.experience.rows.
 * -------------------------------------------------------------------------- */
function collapsePackages(rows) {
  const firstOfGroup = new Map();
  const counts = new Map();

  for (const row of rows) {
    if (!row.option_group) continue;
    counts.set(row.option_group, (counts.get(row.option_group) || 0) + 1);

    const held = firstOfGroup.get(row.option_group);
    // Lowest option_type_id is the entry tier; price breaks a tie so an
    // untagged group still collapses to something sensible rather than
    // whichever row the sort happened to put first.
    const better =
      !held ||
      (row.option_type_id ?? Infinity) < (held.option_type_id ?? Infinity) ||
      ((row.option_type_id ?? Infinity) === (held.option_type_id ?? Infinity) &&
        (row.price ?? Infinity) < (held.price ?? Infinity));
    if (better) firstOfGroup.set(row.option_group, row);
  }

  return rows
    .filter((row) => !row.option_group || firstOfGroup.get(row.option_group) === row)
    .map((row) =>
      row.option_group && counts.get(row.option_group) > 1
        ? { ...row, package_count: counts.get(row.option_group) }
        : row
    );
}

/** Listings: one card per package group. */
const liveExperiences = () => collapsePackages(live(experiences));

export const getAdventures = () => shown(adventures);
export const getCountries = () => shown(countries);
export const getDestinations = () => shown(destinations);
export const getExperiences = () => liveExperiences();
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
  liveExperiences().filter((e) => e.adventure_id === adventureId);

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
    experiences: inCountry(liveExperiences()),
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
    experiences: at(liveExperiences()),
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

  /* Converted to the one display currency rather than printed in whatever the
     operator quoted. A page that mixes ₹ and ฿ asks the reader to do the
     arithmetic, and the price filter beside it cannot compare the two at all. */
  const amount = toDisplayAmount(range.min ?? product.price, product.currency);

  // No "from" prefix here — every card and detail page already prints its own
  // "From" label, and returning it caused "From from ฿9,900".
  return formatPrice(amount, DISPLAY_CURRENCY);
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
    // Under "Learn" each adventure gets its own page rather than an anchor
    // into a shared one — otherwise every item in the menu led to /learn.
    case "courses_by_adventure":
      return getAdventures().map((a) => ({
        id: `a${a.id}`,
        label: a.name,
        href: `/learn/${buildToken("adventure", a)}`,
        coming_soon: getCoursesByAdventure(a.id).length === 0,
      }));

    case "adventures":
      return getAdventures().map((a) => ({
        id: `a${a.id}`,
        label: a.name,
        href: buildHref("adventure", a),
        coming_soon: a.status === STATUS.COMING_SOON,
      }));

    // One row per adventure, not one per adventure-and-country pair. Eight rows
    // reading "X in Thailand / X in India" asked people to pick a country
    // before they had picked what they wanted to do.
    case "book_adventure_country":
      return getAdventures()
        .filter(isBookable)
        .map((adventure) => ({
          id: `a${adventure.id}`,
          label: adventure.name,
          href: buildBookHref(adventure),
        }));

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
    /* A plain number, so the price filter and the sort can compare it — and
       converted, because comparing 6,500 rupees against 38,000 baht as bare
       numbers is meaningless. */
    price: toDisplayAmount(row.price, row.currency),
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
    /* The tier this row is, and the products it is a tier of. Both null on
       everything that is not sold in packages, which is most of the catalogue
       — see packageOptionsFor. */
    optionGroup: row.option_group || null,
    /* Set by collapsePackages on the one card that stands for a group, so the
       listing can say "3 packages" instead of printing three cards. */
    packageCount: row.package_count || 0,
    optionTypeId: row.option_type_id ?? null,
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
    /* Which of the four adventures this belongs to. The homepage marks each
       trip with its adventure's icon, and deriving that from the title would
       guess wrong the moment a trip is called "Powder Week". */
    adventureId: row.adventure_id ?? null,
    adventure: adventures.find((a) => a.id === row.adventure_id) || null,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}

/* -----------------------------------------------------------------------------
 * THE PHOTOGRAPHS FOR A PRODUCT PAGE'S GALLERY
 *
 * Products carry two or three pictures each. The mosaic at the top of a detail
 * page is built for five, and with three it falls back to a large frame and two
 * stacked beside it — correct, but a long way from the showcase the client
 * asked for.
 *
 * So the product's own photographs come first, in their own order, and the
 * shortfall is made up from its siblings: other products of the same adventure,
 * nearest first. "Nearest" is the same dropzone before the same country before
 * anywhere else that sport runs — a second picture of Pattaya on a Pattaya jump
 * is a photograph of the place you are booking, which is what makes this
 * topping-up legitimate rather than decoration.
 *
 * Nothing invented, nothing from another sport, and no duplicates: a filler is
 * only ever a photograph already published against a real product. When the
 * client loads more pictures against a product, its own take the slots back and
 * the fillers drop off the end on their own.
 * -------------------------------------------------------------------------- */

const PRODUCT_TABLES = [
  ["experience", () => live(experiences)],
  ["course", () => live(courses)],
  ["group_trip", () => live(groupTrips)],
];

export function galleryPhotos(tour, want = 5) {
  const own = tour?.images?.length ? tour.images : [];
  if (!tour || own.length >= want) return own;

  const seen = new Set(own.map((photo) => photo.src));

  /* Rank a sibling by how close it is to this product. Lower is nearer. */
  const distance = (row) => {
    if (row.destination_id && row.destination_id === tour.destination?.id) return 0;
    const country = getCountryOfProduct(row);
    if (country && country.id === tour.country?.id) return 1;
    return 2;
  };

  const siblings = PRODUCT_TABLES.flatMap(([type, rows]) =>
    rows()
      .filter(
        (row) =>
          row.adventure_id === tour.adventureId &&
          // Not the product itself — same id in a different table is a
          // different product, so both halves are needed.
          !(type === tour.type && row.id === tour.id)
      )
      .map((row) => ({ row, rank: distance(row) }))
  ).sort((a, b) => a.rank - b.rank);

  const filled = [...own];
  for (const { row } of siblings) {
    for (const photo of toSlides(row.images_json, "square")) {
      if (filled.length >= want) return filled;
      if (seen.has(photo.src)) continue;
      seen.add(photo.src);
      filled.push(photo);
    }
  }
  return filled;
}

/** Look up a product by its URL token and adapt it in one step. */
export function getTourViewByToken(segment, expectedType) {
  const row = findByToken(segment, expectedType);
  return row ? toTourView(row, expectedType) : null;
}

/* -----------------------------------------------------------------------------
 * The fact row shown under the gallery.
 *
 * Pulls together the things a reader checks before they read anything: the
 * product's own snapshot facts, plus duration, level, languages and the
 * cancellation terms, which used to sit in prose blocks further down the page.
 *
 * The interesting part is the deduplication. Products state the same fact in
 * two places and in two shapes — a snapshot of "At the dropzone: 3–4h" next to
 * a duration label of "3–4 hours at the dropzone", or "Free cancellation" next
 * to a full cancellation policy. Printing both puts the same promise on screen
 * twice and makes the row look padded.
 *
 * Text matching alone does not catch that pair, so facts are compared on two
 * signals: the words they share, and the numbers they contain. Two facts about
 * time carrying the same digits are the same fact however they are worded.
 * -------------------------------------------------------------------------- */

const TIME_WORDS = /hour|hr\b|\dh\b|day|days|week|minute|min\b|length|duration|dropzone/i;

/** Just the digits, so "3–4h" and "3–4 hours" reduce to the same signature. */
const digitsOf = (text) => (text.match(/\d+/g) || []).join("-");

/** Letters only, for a cheap containment test between two phrasings. */
const wordsOf = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export function tourFacts(tour) {
  if (!tour) return [];

  const facts = [...(tour.snapshot || [])];

  const duplicates = (candidate) =>
    facts.some((existing) => {
      const a = wordsOf(existing);
      const b = wordsOf(candidate);
      if (a.includes(b) || b.includes(a)) return true;

      // Two time facts with the same numbers are the same fact, whatever
      // words surround them.
      const bothTime = TIME_WORDS.test(existing) && TIME_WORDS.test(candidate);
      const digits = digitsOf(existing);
      return bothTime && digits.length > 0 && digits === digitsOf(candidate);
    });

  const add = (label, value) => {
    if (!value) return;
    const text = label ? `${label}: ${value}` : value;
    if (!duplicates(text)) facts.push(text);
  };

  add("Duration", tour.duration);
  add("Level", tour.level);
  add("Briefing in", tour.languages?.length ? tour.languages.join(", ") : null);
  add("Cancellation", tour.cancellationPolicy);

  return facts;
}

/* -----------------------------------------------------------------------------
 * THE PACKAGE TIERS OFFERED ALONGSIDE A PRODUCT
 *
 * ECO, DELUXE and VIP are three rows in `experiences` — three slugs, three
 * pages, three listing cards — for one jump at one dropzone. They are tied
 * together by `option_group`, and this returns the whole set so the booking
 * bar can offer all of them from whichever one you landed on.
 *
 * WHY THESE ARE LINKS AND NOT A RADIO GROUP
 *   Each tier is a real page with its own overview, inclusions and itinerary.
 *   Selecting one in place would leave the price saying VIP while everything
 *   below it still described ECO — so the picker navigates instead. The page
 *   is then always internally consistent, it needs no client state, and it
 *   works before JavaScript arrives.
 *
 *   If the three rows are ever collapsed into one product, this is the
 *   function that changes shape and the picker becomes stateful.
 *
 * Returns [] for anything not sold in tiers, which is most of the catalogue,
 * and for a group that somehow has only one member — a picker offering one
 * choice is just a label.
 * -------------------------------------------------------------------------- */
export function packageOptionsFor(tour) {
  if (!tour?.optionGroup) return [];

  const byId = new Map(optionTypes.map((type) => [type.id, type]));

  const options = experiences
    .filter((row) => isPublic(row) && row.option_group === tour.optionGroup)
    .map((row) => {
      const type = byId.get(row.option_type_id);
      return {
        id: row.id,
        // The tier's name, falling back to the product title so a row that was
        // never tagged still renders something a person can read.
        name: type?.name || row.title,
        tagline: type?.tagline || row.subtitle || "",
        icon: type?.icon || null,
        sortOrder: type?.sort_order ?? row.price,
        price: toDisplayAmount(row.price, row.currency),
        currency: row.currency,
        href: buildHref("experience", row),
        isCurrent: row.id === tour.id,

        // --- what the details dialog shows -------------------------------
        title: row.title,
        summary: row.short_description || row.subtitle || "",
        duration: row.duration_label,
        /* The tier's default list unless this product wrote its own. Whole
           list or nothing — a half-inherited set of inclusions is impossible
           to reason about when one of them is wrong. */
        included: row.included_json?.length
          ? row.included_json
          : type?.default_included_json || [],
        inheritsIncluded: !row.included_json?.length,
        excluded: row.excluded_json || [],
        photos: toSlides(row.images_json, "square").slice(0, 3),
        note: row.note || "",

        /* --- the rest of the page ----------------------------------------
           Selecting a tier changes the whole page, not just the price: the
           overview, the gallery, the itinerary and the questions are all
           written per tier. Resolved here, on the server, because the
           alternative is shipping the catalogue to the browser to do it.

           `facts` and `gallery` are precomputed for the same reason — both
           are derived by functions that read other tables. */
        view: (() => {
          const full = toTourView(row, "experience");
          return { ...full, included: row.included_json?.length ? full.included : type?.default_included_json || [] };
        })(),
      };
    })
    .map((option) => ({
      ...option,
      facts: tourFacts(option.view),
      gallery: galleryPhotos(option.view),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return options.length > 1 ? options : [];
}

/* -----------------------------------------------------------------------------
 * THE URL THE GROUP SHOULD BE INDEXED UNDER.
 *
 * The three tiers now share a title, a slug and a subtitle, differing only in
 * price and inclusions — which to a search engine is three near-duplicate
 * pages competing with each other. All three point their canonical at the
 * entry tier, which is the one the listings link to.
 *
 * Returns the product's own href when it is not part of a group, so callers do
 * not have to know which case they are in.
 * -------------------------------------------------------------------------- */
export function canonicalHrefFor(tour) {
  if (!tour?.optionGroup) return tour?.href;

  const entry = experiences
    .filter((row) => isPublic(row) && row.option_group === tour.optionGroup)
    .sort(
      (a, b) =>
        (a.option_type_id ?? Infinity) - (b.option_type_id ?? Infinity) ||
        (a.price ?? Infinity) - (b.price ?? Infinity)
    )[0];

  return entry ? buildHref("experience", entry) : tour.href;
}
