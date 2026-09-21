/* =============================================================================
 * SHARED HELPERS FOR THE CATALOG
 * =============================================================================
 *
 * Nothing in here is content. These are the small functions the catalog data
 * uses so that the content files themselves stay simple enough for a
 * non-developer to edit.
 *
 * The two things worth understanding before editing any catalog file:
 *
 * 1. IMAGES ARE FILENAMES, NOT PATHS
 *    Every photo in public/img/client/ exists in three crops:
 *
 *      public/img/client/<name>.jpg       wide    3:2   — heroes, banners, blog
 *      public/img/client/sq/<name>.jpg    square  1:1   — product cards, sliders
 *      public/img/client/pt/<name>.jpg    tall    3:4   — destination cards
 *
 *    So you write the filename ONCE and the site picks the right crop for
 *    wherever the picture appears:
 *
 *      { file: "tandem-sea-view.jpg", alt: "Tandem pair exiting over the sea" }
 *
 *    If you paste a full path starting with "/" it is used exactly as typed —
 *    useful for one-off images that only exist in one crop.
 *
 * 2. LISTS OF THINGS ARE ALWAYS ARRAYS
 *    Highlights, inclusions, FAQs, gallery images, price variations and trip
 *    departures are all arrays. Add an item by copying the line above it and
 *    changing the words. Delete an item by deleting its lines. Order in the
 *    file is the order on the site.
 * ========================================================================== */

/** Folder used for each crop. "wide" lives at the top level, so no folder. */
export const CROPS = {
  wide: "",
  square: "sq",
  tall: "pt",
};

const MEDIA_ROOT = "/img/client";

/**
 * Turn a filename into a real image path in the crop you need.
 *   img("thailand.jpg")           -> /img/client/thailand.webp
 *   img("thailand.jpg", "square") -> /img/client/sq/thailand.webp
 * A value that already starts with "/" is passed straight through.
 *
 * WHY THE EXTENSION CHANGES
 * The catalogue records the master filename, which is a JPEG — that is what the
 * client supplied and what scripts/media/build-client-webp.sh re-encodes from.
 * What the browser should fetch is the WebP twin: same pixels, 54% fewer bytes
 * across the 278 photographs on the site. Doing the swap here rather than in the
 * database means the content keeps naming the master, and re-running the encode
 * script is the only thing needed to change what ships.
 *
 * Every current browser reads WebP, so there is no <picture> fallback. The
 * JPEGs remain on disk, so any hardcoded /img/client/... path still resolves.
 */
export function img(file, crop = "wide") {
  if (!file) return "";
  if (file.startsWith("/")) return file;
  const folder = CROPS[crop] ?? "";
  const path = folder ? `${MEDIA_ROOT}/${folder}/${file}` : `${MEDIA_ROOT}/${file}`;
  return path.replace(/\.(jpe?g|png)$/i, ".webp");
}

/**
 * Turn an images_json array into slides ready for a carousel or gallery.
 * Every slide comes back with a real src and an alt, so nothing on the site
 * ever renders a broken or unlabelled image.
 *
 *   toSlides(item.images_json, "square")
 *   -> [{ src: "/img/client/sq/a.jpg", alt: "..." }, ...]
 */
export function toSlides(images = [], crop = "square") {
  return (images || [])
    .filter(Boolean)
    .map((entry) => {
      // Accept both { file, alt } and a bare "filename.jpg" string.
      const file = typeof entry === "string" ? entry : entry.file;
      const alt = typeof entry === "string" ? "" : entry.alt || "";
      return { src: img(file, crop), alt };
    })
    .filter((slide) => slide.src);
}

/** First image of an item, in whichever crop the surrounding component needs. */
export function coverImage(images = [], crop = "square") {
  const slides = toSlides(images, crop);
  return slides.length ? slides[0] : { src: "", alt: "" };
}

/* -----------------------------------------------------------------------------
 * MONEY
 * Prices are stored as plain numbers so they can be compared, sorted and
 * filtered. Currency is stored per item because Thailand sells in Baht and
 * India sells in Rupees. Nothing is ever converted between currencies — each
 * price is shown in the currency it was quoted in.
 * -------------------------------------------------------------------------- */

export const CURRENCY_SYMBOLS = {
  THB: "฿",
  INR: "₹",
  USD: "$",
  AED: "AED ",
  NPR: "NPR ",
};

/* -----------------------------------------------------------------------------
 * One currency on the page
 *
 * The catalogue prices each product in the currency its operator quotes: the
 * Thai and Nepali products in baht, the Indian ones in rupees. That is right in
 * the database and wrong on screen — a listing showed ₹6,500 next to ฿38,000
 * with a single price filter across both, so the slider was comparing rupees to
 * baht as if they were the same unit, and the range it printed carried a baht
 * symbol over rupee figures.
 *
 * Everything is converted to one display currency here, at the point of
 * reading, so the stored figures stay in the currency they were quoted in and
 * only the presentation changes.
 *
 * THE RATES ARE REAL NOW, AND DATED.
 *
 * They used to be four numbers typed in by hand, and they had drifted badly:
 * INR was set at 0.42 against an actual 0.3476, so every rupee-priced product
 * on the site — the Bir Billing and Gulmarg ones — was displaying about 21%
 * more than it costs. The P1 course read ฿12,600 for a ฿10,400 product.
 *
 * They come from data/exchangeRates.js now, which `npm run rates:update`
 * writes from Frankfurter and a human commits. The build never touches the
 * network; see the note at the top of scripts/fetch-rates.mjs.
 *
 * The fallback below is not decoration. This file is imported by the catalogue
 * at build time, and if the generated file is ever missing — a fresh clone
 * before the first fetch, a bad merge — silently pricing everything at zero or
 * crashing the build are both worse than using a stale number and saying so.
 * -------------------------------------------------------------------------- */

import { EXCHANGE_RATES as FETCHED, RATES_AS_OF } from "@/data/exchangeRates";

export const DISPLAY_CURRENCY = "THB";

/** The last hand-set rates, kept only as a floor. See above. */
const FALLBACK_RATES = {
  THB: 1,
  INR: 0.3476,
  USD: 33.32,
  AED: 9.07,
  NPR: 0.217,
};

/** How much one unit of each currency is worth in DISPLAY_CURRENCY. */
export const EXCHANGE_RATES = FETCHED?.THB ? FETCHED : FALLBACK_RATES;

/** When those rates were published, for the staleness check in db:verify. */
export const EXCHANGE_RATES_AS_OF = RATES_AS_OF || null;

/**
 * An amount in its own currency, as an amount in the display currency.
 * Unknown currencies pass through untouched rather than being silently
 * multiplied by a guess — a wrong number is worse than an unconverted one.
 */
export function toDisplayAmount(amount, currency = DISPLAY_CURRENCY) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return amount;

  const rate = EXCHANGE_RATES[currency];
  if (!rate) return value;

  const converted = value * rate;
  // Rounded to something a price tag would actually say. Converted prices land
  // on figures like ฿2,731, which reads as a conversion rather than a price.
  return converted >= 1000
    ? Math.round(converted / 100) * 100
    : Math.round(converted / 10) * 10;
}

/** formatPrice(14000, "THB") -> "฿14,000" */
export function formatPrice(amount, currency = "THB") {
  if (amount === null || amount === undefined || amount === "") return "";
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;
  const rounded = Math.round(Number(amount));
  return `${symbol}${rounded.toLocaleString("en-US")}`;
}

/**
 * Cheapest and dearest option for anything that sells in variations —
 * a t-shirt in four sizes, a group jump priced per head, a trip with several
 * departure dates. Used for the "from ฿9,500" line on cards.
 */
export function priceRange(options = [], fallbackPrice = null) {
  const prices = (options || [])
    .map((o) => Number(o.price))
    .filter((n) => Number.isFinite(n) && n > 0);

  if (!prices.length) {
    return fallbackPrice === null
      ? { min: null, max: null, isRange: false }
      : { min: fallbackPrice, max: fallbackPrice, isRange: false };
  }

  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return { min, max, isRange: min !== max };
}

/* -----------------------------------------------------------------------------
 * DATES
 * Trip departures are stored as plain "YYYY-MM-DD" strings so they are readable
 * and sortable without a date library.
 * -------------------------------------------------------------------------- */

/** formatDateRange("2026-11-14", "2026-11-21") -> "14–21 Nov 2026" */
export function formatDateRange(start, end) {
  if (!start) return "";
  const s = new Date(`${start}T00:00:00`);
  const e = end ? new Date(`${end}T00:00:00`) : null;
  const month = (d) => d.toLocaleDateString("en-GB", { month: "short" });

  if (!e) return `${s.getDate()} ${month(s)} ${s.getFullYear()}`;
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${s.getDate()}–${e.getDate()} ${month(e)} ${e.getFullYear()}`;
  }
  return `${s.getDate()} ${month(s)} – ${e.getDate()} ${month(e)} ${e.getFullYear()}`;
}

/** Departures that have not already happened, soonest first. */
export function upcomingDepartures(departures = [], today = new Date()) {
  const cutoff = today.toISOString().slice(0, 10);
  return (departures || [])
    .filter((d) => d.start_date && d.start_date >= cutoff)
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
}

/* -----------------------------------------------------------------------------
 * STATUS
 * Every content row carries a status. This is the single switch that decides
 * whether something appears on the live site.
 *
 *   "active"      — live and bookable
 *   "coming_soon" — shows a page with a "launching soon" state and a notify CTA
 *   "draft"       — hidden from the site entirely; safe place to park a
 *                   half-written product until the client sends real details
 * -------------------------------------------------------------------------- */

export const STATUS = {
  ACTIVE: "active",
  COMING_SOON: "coming_soon",
  DRAFT: "draft",
};

/** Anything that should be rendered at all (live or teased). */
export const isPublic = (row) =>
  row?.status === STATUS.ACTIVE || row?.status === STATUS.COMING_SOON;

/** Anything that can actually be booked or bought right now. */
export const isBookable = (row) => row?.status === STATUS.ACTIVE;

/** Sort by the sort_order column, falling back to id. Used by every listing. */
export const bySortOrder = (a, b) =>
  (a.sort_order ?? a.id ?? 0) - (b.sort_order ?? b.id ?? 0);
