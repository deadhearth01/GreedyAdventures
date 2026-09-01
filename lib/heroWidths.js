/* -----------------------------------------------------------------------------
 * WHICH RESPONSIVE WIDTHS EXIST FOR A HERO
 *
 * One fact, in one place, because two things need it and they need to agree:
 *
 *   components/common/PageHero builds the srcset from it. Offering a candidate
 *   that does not exist is worse than offering none — the browser may pick it,
 *   and then the hero is a blank box.
 *
 *   components/common/CacheWarmer picks one width to warm from it. Getting this
 *   wrong is quieter but still real: it was requesting `about-hero-1800.webp`
 *   and `first-chat-1800.webp` on every page of the site, both 404, because it
 *   had its own copy of the width list and that copy did not know about the
 *   client's smaller photographs. Two lists, one of them stale — which is the
 *   entire argument for this file existing.
 *
 * The source of truth is scripts/media/build-hero-widths.sh, which refuses to
 * upscale: a 1350px-wide photograph gets a 720 and a 1200 and nothing above it,
 * because inventing an 1800 would mean more bytes for a softer picture. When a
 * new hero is added, run that script and add the file here if it is narrow.
 * -------------------------------------------------------------------------- */

/** What the commissioned 2400px artwork gets. */
export const HERO_WIDTHS = [720, 1200, 1800];

/**
 * Heroes whose master is narrower than 1800, so the build script skipped that
 * width. Keyed by the extensionless path, exactly as it is passed to PageHero.
 */
export const NARROW_HEROES = {
  "/img/client/about-hero": [720, 1200],
  "/img/client/dropzone": [720, 1200],
  "/img/client/first-chat": [720, 1200],
  "/img/client/ground-school": [720, 1200],
  /* The blog's art-directed phone crop is 1200x866 — it is already a phone
     file, so 720 is the only smaller width worth building. */
  "/img/blog/hero-sm": [720],
};

/** The widths that actually exist on disk for a given extensionless hero path. */
export const widthsFor = (base) => NARROW_HEROES[base] || HERO_WIDTHS;

/* -----------------------------------------------------------------------------
 * How wide the master file actually is.
 *
 * The srcset has to declare a real width for the master or the whole descriptor
 * list is a lie the browser then acts on: told a 1350px photograph is 2400w, a
 * 2x laptop reasonably picks it for a 1440px slot and gets a file that cannot
 * fill it. Every candidate in a srcset is a promise about its real pixel width.
 * -------------------------------------------------------------------------- */
const MASTER_WIDTH = {
  "/img/client/about-hero": 1350,
  "/img/client/dropzone": 1500,
  "/img/client/first-chat": 1500,
  "/img/client/ground-school": 1500,
  "/img/blog/hero-sm": 1200,
};

/** The real pixel width of the full-size file. 2400 for commissioned artwork. */
export const masterWidth = (base) => MASTER_WIDTH[base] || 2400;

/**
 * The largest built width at or below `want`, for a hero that has `available`
 * widths — or null to mean "use the full-size master".
 *
 * Used by the warmer to fetch the same file the srcset will end up asking for,
 * rather than a second one nobody uses.
 */
export const bestWidth = (want, available) => {
  const fits = available.filter((w) => w >= want);
  if (fits.length) return Math.min(...fits);
  /* Nothing built is big enough. For a narrow photograph the master IS the
     biggest thing there is, so fall back to its largest variant rather than to
     a master that may not be any larger. */
  return available === HERO_WIDTHS ? null : Math.max(...available);
};
