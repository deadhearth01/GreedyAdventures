"use client";

/* -----------------------------------------------------------------------------
 * The inclusions list, following whichever package is selected.
 *
 * A thin wrapper rather than a change to IncludedList, which is used by course
 * and trip pages that have no packages and no reason to become client
 * components. useIncluded falls back to the product's own list when there is
 * no package context, so the two cases share one call site.
 *
 * This exists because the booking bar links its count straight here. A bar
 * reading "6 things included" above a list of three is a bug a reader finds on
 * the first click.
 * -------------------------------------------------------------------------- */

import IncludedList from "./IncludedList";
import { useIncluded } from "./PackageContext";

const IncludedForPackage = ({ included, excluded, note }) => (
  <IncludedList included={useIncluded(included)} excluded={excluded} note={note} />
);

export default IncludedForPackage;
