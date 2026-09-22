"use client";

/* -----------------------------------------------------------------------------
 * WHICH PACKAGE THE READER IS LOOKING AT.
 *
 * ECO, DELUXE and VIP are three rows in the catalogue and three URLs, so the
 * first version of this picker simply linked between them. That was correct
 * and it was also slow to use: comparing two tiers meant two page loads, and
 * the price arrived without the pop-in that every other price change on this
 * site has. Selecting a package is a comparison, not a destination.
 *
 * So selection is state, and the page reacts to it. Two things read this:
 *
 *   the booking bar ..... price, duration, and the inclusions count
 *   #included ........... the list those inclusions are a count of
 *
 * That second one is not optional. The bar's count links straight to the
 * list, so a bar reading "6 things included" above a list of three is a bug
 * a reader would find within one click.
 *
 * WHAT THIS DELIBERATELY DOES NOT DO
 *   It does not rewrite the URL, and the rest of the page — overview,
 *   itinerary, FAQs — keeps describing the product that was actually loaded.
 *   Those differ little between tiers; the price and the inclusions are the
 *   whole of the difference, and they are what moves.
 *
 *   Sharing still works, because every tier keeps its own URL and the Details
 *   dialog links to it.
 *
 * With no packages the provider renders its children and nothing else, so
 * every other product page is untouched.
 * -------------------------------------------------------------------------- */

import { createContext, useContext, useMemo, useState } from "react";

const PackageContext = createContext(null);

export function PackageProvider({ options = [], children }) {
  // The tier whose page this is, so the first paint matches the URL and the
  // server-rendered markup it is hydrating.
  const initial = options.find((option) => option.isCurrent)?.id ?? options[0]?.id ?? null;
  const [selectedId, setSelectedId] = useState(initial);

  const value = useMemo(() => {
    const selected = options.find((option) => option.id === selectedId) || null;
    return { options, selected, selectedId, setSelectedId };
  }, [options, selectedId]);

  return <PackageContext.Provider value={value}>{children}</PackageContext.Provider>;
}

/** Null when this product is not sold in tiers, which is most of them. */
export function usePackages() {
  return useContext(PackageContext);
}

/**
 * The selected tier's inclusions, or the product's own when there are no
 * tiers. Lets the included section read one value and not care which case it
 * is in.
 */
export function useIncluded(fallback) {
  const context = useContext(PackageContext);
  return context?.selected?.included?.length ? context.selected.included : fallback;
}

/**
 * The tier's full page content, or the product's own when there are no tiers.
 *
 * Selecting a package changes the whole page — overview, gallery, itinerary,
 * questions — not only the price, because all of it is written per tier. The
 * views are resolved on the server and carried in `option.view`; this is how a
 * section reads the live one without knowing whether it is on a package page.
 */
export function usePackageTour(fallback) {
  const context = useContext(PackageContext);
  return context?.selected?.view || fallback;
}

/** Same, for the two derived lists the page needs: fact row and gallery. */
export function usePackageFacts(fallback) {
  const context = useContext(PackageContext);
  return context?.selected?.facts?.length ? context.selected.facts : fallback;
}

export function usePackageGallery(fallback) {
  const context = useContext(PackageContext);
  return context?.selected?.gallery?.length ? context.selected.gallery : fallback;
}
