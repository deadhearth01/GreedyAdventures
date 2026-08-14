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

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PackageCard from "@/components/catalog/PackageCard";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { formatDateRange, upcomingDepartures } from "@/data/catalog/_helpers";
import { buildHref, getTrips } from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";

const heading = pageHeadings["adventure-trips"];

export const metadata = {
  title: `${heading.title} | ${site.brand.title_suffix}`,
  description:
    "Multi-day skydiving camps and boogies with Greedy Adventures, with fixed departure dates.",
};

/** "14–21 Nov 2026 · 12 seats left", or a fallback when nothing is scheduled. */
const departureMeta = (trip) => {
  const next = upcomingDepartures(trip.departures_json)[0];
  if (!next) return trip.duration_label;
  const dates = formatDateRange(next.start_date, next.end_date);
  return `${dates} · ${next.seats_available} seats left`;
};

const AdventureTrips = () => {
  const trips = getTrips();

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      <section className="pt-40 pb-40 bg-light-2">
        <div className="container">
          <div className="row x-gap-10 y-gap-5 items-center text-14 text-light-1 justify-center mb-10">
            <div className="col-auto">
              <Link href="/">Home</Link>
            </div>
            <div className="col-auto">&gt;</div>
            <div className="col-auto">
              <span className="text-dark-1">{heading.title}</span>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-30 fw-600">{heading.title}</h1>
            <p className="text-15 text-light-1 mt-10">{heading.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="layout-pt-md layout-pb-lg">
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
              <div className="row y-gap-20 justify-between items-end">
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
              </div>

              <div className="row y-gap-30 pt-40">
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
