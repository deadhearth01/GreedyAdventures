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
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import TopHeaderFilter from "@/components/tour-list/tour-list-v1/TopHeaderFilter";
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
    <div className="header-margin" />
    <SiteHeader />

    {hero ? (
      <section className={`listingHero ${heroVariant ? `listingHero--${heroVariant}` : ""}`}>
        <picture>
          <source type="image/webp" srcSet={`${hero}.webp`} />
          <img src={`${hero}.jpg`} alt="" className="listingHero__image" fetchPriority="high" />
        </picture>
        <div className="listingHero__scrim" />

        <div className="container">
          <div className="listingHero__copy">
            {breadcrumbs.length > 0 && (
              <div className="listingHero__crumbs">
                {breadcrumbs.map((crumb, i) => (
                  <span key={crumb.href || crumb.label}>
                    {crumb.href ? (
                      <Link href={crumb.href}>{crumb.label}</Link>
                    ) : (
                      <span>{crumb.label}</span>
                    )}
                    {i < breadcrumbs.length - 1 && <span className="listingHero__sep">›</span>}
                  </span>
                ))}
              </div>
            )}
            <h1 className="listingHero__title">{title}</h1>
            {subtitle && <p className="listingHero__subtitle">{subtitle}</p>}
          </div>
        </div>
      </section>
    ) : (
    <section className="pt-40 pb-40 bg-light-2">
      <div className="container">
        <div className="row">
          <div className="col-12">
            {breadcrumbs.length > 0 && (
              <div className="row x-gap-10 y-gap-5 items-center text-14 text-light-1 justify-center mb-10">
                {breadcrumbs.map((crumb, i) => (
                  <div className="col-auto" key={crumb.href || crumb.label}>
                    {crumb.href ? (
                      <Link href={crumb.href}>{crumb.label}</Link>
                    ) : (
                      <span className="text-dark-1">{crumb.label}</span>
                    )}
                    {i < breadcrumbs.length - 1 && <span className="ml-10">&gt;</span>}
                  </div>
                ))}
              </div>
            )}

            <div className="text-center">
              <h1 className="pageTitle">{title}</h1>
              {subtitle && <p className="text-15 text-light-1 mt-10">{subtitle}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
    )}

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

                <div className="offcanvas offcanvas-start" tabIndex="-1" id="listingSidebar">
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
                <TopHeaderFilter />
                <div className="mt-30" />
                <div className="row y-gap-30">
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
