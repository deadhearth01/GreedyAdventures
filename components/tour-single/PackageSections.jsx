"use client";

/* -----------------------------------------------------------------------------
 * The parts of a product page that change when a package is selected.
 *
 * Thin wrappers, one per section, rather than one big client component holding
 * the page. Two reasons: the underlying components stay server components for
 * the course and trip pages that have no packages and no reason to ship
 * JavaScript, and _DetailPage keeps its shape — the only edit there is which
 * name each section is called by.
 *
 * Every hook falls back to the props it was given, so on a page with no
 * package context these render exactly what they always did.
 * -------------------------------------------------------------------------- */

import FactGrid from "./FactGrid";
import ImportantInfo from "./ImportantInfo";
import Itinerary from "./itinerary";
import Overview from "./Overview";
import TourGallery from "./TourGallery";
import Faq from "@/components/faq/Faq";
import {
  usePackageFacts,
  usePackageGallery,
  usePackageTour,
} from "./PackageContext";

export const GalleryForPackage = ({ tour, photos }) => (
  <TourGallery tour={usePackageTour(tour)} photos={usePackageGallery(photos)} />
);

export const FactGridForPackage = ({ facts }) => (
  <FactGrid facts={usePackageFacts(facts)} />
);

export const OverviewForPackage = ({ tour }) => (
  <Overview tour={usePackageTour(tour)} />
);

export const ItineraryForPackage = ({ tour, steps }) => {
  const live = usePackageTour(tour);
  return <Itinerary steps={live?.steps?.length ? live.steps : steps} />;
};

export const ImportantInfoForPackage = ({ tour, sectionTitle }) => (
  <ImportantInfo tour={usePackageTour(tour)} sectionTitle={sectionTitle} />
);

export const FaqForPackage = ({ tour, fallback, group }) => {
  const live = usePackageTour(tour);
  return <Faq faqs={live?.faqs?.length ? live.faqs : fallback} group={group} />;
};
