/* -----------------------------------------------------------------------------
 * A listing page — the layout behind /book, /learn and /adventure-trips.
 *
 * It is the template's tour-list-v1 page, unchanged in structure: the same
 * header, the same filter sidebar, the same result cards, the same paging. The
 * only difference is that the list it filters is handed in, so one layout
 * serves every listing instead of a copy per page.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import PageHero from "@/components/common/PageHero";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import TopHeaderFilter from "@/components/tour-list/tour-list-v1/TopHeaderFilter";
import ListingSearch from "@/components/tour-list/tour-list-v1/ListingSearch";
import TourProperties from "@/components/tour-list/tour-list-v1/TourProperties";
import Sidebar from "@/components/tour-list/tour-list-v1/Sidebar";
import { FilterProvider } from "@/components/tour-list/tour-list-v1/FilterContext";
import TourPagination from "@/components/tour-list/tour-list-v1/TourPagination";

import { emptyStates } from "@/data/catalog/filters";
import { waLink } from "@/lib/whatsapp";

/** Shown when a listing has nothing in it — a country with no packages yet. */
const EmptyState = ({ state }) => (
  <div className="text-center py-60">
    <h3 className="detailSection__title mb-0">{state.title}</h3>
    <p className="text-15 text-light-1 mt-10">{state.text}</p>
    {state.cta && (
      <a
        href={state.cta.href === "whatsapp" ? waLink() : state.cta.href}
        target={state.cta.href === "whatsapp" ? "_blank" : undefined}
        rel="noopener"
        className="button px-40 h-50 -dark-1 bg-blue-1 text-white mt-20"
      >
        {state.cta.label}
      </a>
    )}
  </div>
);

const ListingPage = ({
  title,
  subtitle,
  items = [],
  breadcrumbs = [],
  emptyState = emptyStates.country_no_products,
  /* A photograph behind the page title. Optional, because most listings are a
     filtered slice of the catalogue and do not warrant one — but the four
     adventure pages do. A grey band with a heading is what made those pages
     feel like the same page four times with a different word at the top. */
  hero,
  /* Adventure landing pages get a taller hero than a filtered listing does. */
  heroVariant,
}) => (
  <>
    {/* NO SPACER WHEN THERE IS A PHOTOGRAPH.
        `.header-margin` is an empty div whose only job is to push the page
        below the fixed bar. A listing with a hero image does not want that —
        the image starts at the top of the viewport and the bar floats on it.
        A listing without one still does, or the title would sit underneath the
        header. See components/common/PageHero. */}
    {!hero && <div className="header-margin" />}
    <SiteHeader />

    {/* The hero used to be written out twice here — once with a photograph and
        once as a grey band — which is how the plain version drifted into using
        `pageTitle` and `text-15` while the photographic one used the hero type.
        Both now come from the same component; passing no `hero` picks the
        plain variant, and the type is identical either way. */}
    <PageHero
      title={title}
      subtitle={subtitle}
      image={hero}
      variant={heroVariant}
      breadcrumbs={breadcrumbs}
    />

    {items.length === 0 ? (
      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <EmptyState state={emptyState} />
        </div>
      </section>
    ) : (
      <FilterProvider items={items}>
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            <div className="row y-gap-30">
              <div className="col-xl-3">
                {/* Sticks under the header while the results scroll past —
                    a long list of results otherwise leaves the filters far
                    above the fold, and changing one means scrolling back up. */}
                <aside className="sidebar sidebar--sticky y-gap-40 xl:d-none">
                  <Sidebar />
                </aside>

                {/* Slides up from the bottom on a phone rather than in from
                    the left: a filter panel is a task you come back from, and
                    the bottom is where a thumb is. Bootstrap's `offcanvas-start`
                    is kept for the desktop-narrow case and overridden below
                    992px — see .listingFilters in components/mobile.scss. */}
                <div
                  className="offcanvas offcanvas-start listingFilters"
                  tabIndex="-1"
                  id="listingSidebar"
                >
                  <div className="offcanvas-header">
                    <h5 className="offcanvas-title">Filter</h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="offcanvas"
                      aria-label="Close"
                    />
                  </div>
                  <div className="offcanvas-body">
                    <aside className="sidebar y-gap-40 xl:d-block">
                      <Sidebar />
                    </aside>
                  </div>
                </div>
              </div>

              <div className="col-xl-9">
                <ListingSearch />
                <TopHeaderFilter />

                <div className="mt-30" />
                {/* Named so the bottom control bar can tell when the reader has
                    scrolled past the results — see TopHeaderFilter. */}
                <div className="row y-gap-30 listingResults">
                  <TourProperties />
                </div>
                <TourPagination />
              </div>
            </div>
          </div>
        </section>
      </FilterProvider>
    )}

    <CallToActions />
    <SiteFooter />
  </>
);

export default ListingPage;
