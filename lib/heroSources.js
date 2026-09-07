/* -----------------------------------------------------------------------------
 * THE <picture> SOURCES FOR A HERO IMAGE
 *
 * Lifted out of PageHero because a second hero component now needs exactly the
 * same answer, and the one thing this codebase has learned the hard way is that
 * two copies of a width list drift (see the note at the top of heroWidths.js —
 * CacheWarmer had its own copy and spent a month requesting files that 404).
 *
 * A path comes in one of two shapes:
 *
 *   "/img/adventures/trips-hero"   extensionless. There is a .webp and a .jpg,
 *                                  plus the -720/-1200/-1800 companions that
 *                                  scripts/media/build-hero-widths.sh writes.
 *   "/img/client/team.jpg"         a single file, used exactly as given. The
 *                                  client's own photographs are jpg-only until
 *                                  they have been through the encode script.
 * -------------------------------------------------------------------------- */

import { masterWidth, widthsFor } from "@/lib/heroWidths";

const HAS_EXTENSION = /\.(jpe?g|png|webp|avif)$/i;

/**
 * @returns {{src: string, webp: ?string, jpgSet: ?string, webpSet: ?string}}
 *   `jpgSet`/`webpSet` are null for anything that has not been through the
 *   width script — a one-off illustration, or a file passed with its extension
 *   already on it. The <source> then falls back to a plain src.
 */
export const heroSources = (path) => {
  if (HAS_EXTENSION.test(path)) {
    return { src: path, webp: null, jpgSet: null, webpSet: null };
  }

  const widths = widthsFor(path);
  const set = (ext) =>
    [
      ...widths.map((w) => `${path}-${w}.${ext} ${w}w`),
      /* The master closes the list, at its real width, so a display wide enough
         to want it still gets it — and never gets picked for a slot it cannot
         fill, which is what a hardcoded 2400 here would promise for the
         client's 1350px photographs. */
      `${path}.${ext} ${masterWidth(path)}w`,
    ].join(", ");

  return {
    src: `${path}.jpg`,
    webp: `${path}.webp`,
    jpgSet: set("jpg"),
    webpSet: set("webp"),
  };
};

export default heroSources;
