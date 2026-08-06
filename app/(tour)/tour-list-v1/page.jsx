import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MainFilterSearchBox from "@/components/tour-list/tour-list-v1/MainFilterSearchBox";
import TopHeaderFilter from "@/components/tour-list/tour-list-v1/TopHeaderFilter";
import TourProperties from "@/components/tour-list/tour-list-v1/TourProperties";
import Sidebar from "@/components/tour-list/tour-list-v1/Sidebar";
import { FilterProvider } from "@/components/tour-list/tour-list-v1/FilterContext";
import TourPagination from "@/components/tour-list/tour-list-v1/TourPagination";

export const metadata = {
  title: "Tour List v1 || Greedy Adventures - Skydiving Experiences",
  description: "Greedy Adventures - Skydiving Experiences",
};

const index = () => {
  return (
    <>
      {/* End Page Title */}

      <div className="header-margin"></div>
      {/* header top margin */}

      <SiteHeader />
      {/* End Header 1 */}

      <section className="pt-40 pb-40 bg-light-2">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center">
                <h1 className="text-30 fw-600">Skydiving in Thailand</h1>
              </div>
              {/* End text-center */}
              <MainFilterSearchBox />
            </div>
            {/* End col-12 */}
          </div>
        </div>
      </section>
      {/* Top SearchBanner */}

      <FilterProvider>
        <section className="layout-pt-md layout-pb-lg">
          <div className="container">
            <div className="row y-gap-30">
              <div className="col-xl-3">
                <aside className="sidebar y-gap-40 xl:d-none">
                  <Sidebar />
                </aside>
                {/* End sidebar for desktop */}

                <div
                  className="offcanvas offcanvas-start"
                  tabIndex="-1"
                  id="listingSidebar"
                >
                  <div className="offcanvas-header">
                    <h5 className="offcanvas-title" id="offcanvasLabel">
                      Filter Jumps
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="offcanvas"
                      aria-label="Close"
                    ></button>
                  </div>
                  {/* End offcanvas header */}

                  <div className="offcanvas-body">
                    <aside className="sidebar y-gap-40  xl:d-block">
                      <Sidebar />
                    </aside>
                  </div>
                  {/* End offcanvas body */}
                </div>
                {/* End mobile menu sidebar */}
              </div>
              {/* End col */}

              <div className="col-xl-9 ">
                <TopHeaderFilter />
                <div className="mt-30"></div>
                {/* End mt--30 */}
                <div className="row y-gap-30">
                  <TourProperties />
                </div>

                <TourPagination />
                {/* End .row */}
              </div>
              {/* End .col for right content */}
            </div>
            {/* End .row */}
          </div>
          {/* End .container */}
        </section>
        {/* End layout for listing sidebar and content */}

      </FilterProvider>

      <CallToActions />
      {/* End Call To Actions Section */}

      <SiteFooter />
    </>
  );
};

export default index;
