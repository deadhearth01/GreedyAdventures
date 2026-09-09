/* -----------------------------------------------------------------------------
 * /adventure-trips
 *
 * The camps and boogies. A handful of considered, multi-day products, so this
 * is the same readable grid as /learn rather than the filter sidebar /book
 * uses — three trips do not need a price slider.
 *
 * Each card carries the thing that actually decides a trip: the next departure
 * and how many seats are left on it.
 * -------------------------------------------------------------------------- */

import CallToActions from "@/components/common/CallToActions";
import HeroBanner from "@/components/common/HeroBanner";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PackageCard from "@/components/catalog/PackageCard";
import ScrollerNav from "@/components/common/ScrollerNav";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { formatDateRange, upcomingDepartures } from "@/data/catalog/_helpers";
import { buildHref, getCountryOfProduct, getTrips } from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

const heading = pageHeadings["adventure-trips"];

export const metadata = pageMeta({
  title: heading.title,
  description:
    "Multi-day skydiving camps and boogies with Greedy Adventures, with fixed departure dates.",
  path: "/adventure-trips",
  image: "/img/adventures/trips-editorial-v2.webp",
});

/** "14–21 Nov 2026 · 12 seats left", or a fallback when nothing is scheduled. */
const departureMeta = (trip) => {
  const next = upcomingDepartures(trip.departures_json)[0];
  if (!next) return trip.duration_label;
  const dates = formatDateRange(next.start_date, next.end_date);
  return `${dates} · ${next.seats_available} seats left`;
};

const AdventureTrips = () => {
  const trips = getTrips();

  /* How many countries these trips actually run in — not the site-wide count,
     which would be a different and slightly larger number and therefore a
     small lie on this particular page. */
  const countries = new Set(
    trips.map((t) => getCountryOfProduct(t)?.id).filter(Boolean)
  ).size;

  return (
    <>
      <SiteHeader />

      <HeroBanner
        tripCount={trips.length}
        countryCount={countries}
        adventureCount={new Set(trips.map((trip) => trip.adventure_id).filter(Boolean)).size}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
      />

      <section className="layout-pt-md layout-pb-lg" id="trip-collection" style={{ scrollMarginTop: "calc(var(--header-h, 90px) + 24px)" }}>
        <div className="container">
          {trips.length === 0 ? (
            <div className="text-center py-60">
              <h3 className="text-22 fw-500">Dates are being confirmed</h3>
              <p className="text-15 text-light-1 mt-10">
                Camps in Thailand, Nepal and Russia are being scheduled now.
                Message us and we will tell you the moment dates open.
              </p>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="button px-40 h-50 -dark-1 bg-blue-1 text-white mt-20"
              >
                Ask about dates
              </a>
            </div>
          ) : (
            <>
              <div className="row y-gap-20 justify-between items-end sectionHead">
                <div className="col-auto">
                  <div className="sectionTitle -md">
                    <h2 className="sectionTitle__title">
                      {trips.length} {trips.length === 1 ? "trip" : "trips"} running
                    </h2>
                    <p className="sectionTitle__text mt-5 sm:mt-0">
                      Soonest departure first
                    </p>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="sectionHead__actions">
                    <ScrollerNav targetId="tripsGrid" />
                  </div>
                </div>
              </div>

              <div className="row y-gap-30 pt-40 mobileScroller" id="tripsGrid">
                {trips.map((trip) => (
                  <PackageCard
                    key={trip.id}
                    item={trip}
                    href={buildHref("group_trip", trip)}
                    badge={trip.trip_type}
                    meta={departureMeta(trip)}
                    type="group_trip"
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default AdventureTrips;
