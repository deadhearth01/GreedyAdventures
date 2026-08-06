import SiteHeader from "@/components/layout/SiteHeader";
import DropdownSelelctBar from "@/components/tour-list/common/DropdownSelelctBar";
import MapPropertyFinder from "@/components/tour-list/common/MapPropertyFinder";
import Pagination from "@/components/tour-list/common/Pagination";
import MainFilterSearchBox from "@/components/tour-list/tour-list-v3/MainFilterSearchBox";
import TopHeaderFilter from "@/components/tour-list/tour-list-v3/TopHeaderFilter";
import TourProperties from "@/components/tour-list/tour-list-v3/TourProperties";

export const metadata = {
  title: "Tour List v3 || Greedy Adventures - Skydiving Experiences",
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

      <section className="halfMap">
        <div className="halfMap__content">
          <MainFilterSearchBox />

          <div className="row x-gap-10 y-gap-10 pt-20">
            <DropdownSelelctBar />
          </div>
          {/* End .row */}

          <div className="row y-gap-10 justify-between items-center pt-20">
            <TopHeaderFilter />
          </div>
          {/* End .row */}

          <div className="row y-gap-20 pt-20">
            <TourProperties />
          </div>
          {/* End .row */}

          <Pagination />
          {/* End Pagination */}
        </div>
        {/* End .halfMap__content */}

        <div className="halfMap__map">
          <div className="map">
            <MapPropertyFinder />
          </div>
        </div>
        {/* End halfMap__map */}
      </section>
      {/* End halfMap content */}
    </>
  );
};

export default index;
