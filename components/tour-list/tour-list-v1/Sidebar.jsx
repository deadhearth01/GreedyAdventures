/* -----------------------------------------------------------------------------
 * The filter sidebar.
 *
 * Every group is a FilterGroup: a heading you can click to fold the group away,
 * with a chevron saying which way it goes. See that component for why.
 *
 * WHICH GROUPS OPEN ON ARRIVAL. The three that answer "what am I looking for"
 * — the sport, the kind of product, and what it costs. The other three are
 * qualifiers you reach for once you already have a shortlist, and between them
 * they are more than a screen of checkboxes: Languages alone lists every
 * language spoken across the catalogue. They open on a click.
 * -------------------------------------------------------------------------- */

import Adventures from "./filters/Adventures";
import CategoryTypes from "./filters/CategoryTypes";
import FilterGroup from "./filters/FilterGroup";
import OthersFilter from "./filters/OthersFilter";
import Duration from "./filters/Duration";
import Languages from "./filters/Languages";
import PriceSlider from "./filters/PriceSlider";

const Sidebar = () => {
  return (
    <>
      {/* Which sport, before which kind of product — it is the coarser cut and
          the one people arrive with. Renders nothing at all on a listing that
          holds only one adventure; see the component. */}
      <Adventures />

      <FilterGroup title="Category Types">
        <div className="sidebar-checkbox">
          <CategoryTypes />
        </div>
      </FilterGroup>

      <FilterGroup title="Price">
        <div className="row x-gap-10 y-gap-30">
          <div className="col-12">
            <PriceSlider />
          </div>
        </div>
      </FilterGroup>

      <FilterGroup title="Other" defaultOpen={false}>
        <div className="sidebar-checkbox">
          <OthersFilter />
        </div>
      </FilterGroup>

      <FilterGroup title="Duration" defaultOpen={false}>
        <div className="sidebar-checkbox">
          <Duration />
        </div>
      </FilterGroup>

      <FilterGroup title="Languages" defaultOpen={false}>
        <div className="sidebar-checkbox">
          <Languages />
        </div>
      </FilterGroup>
    </>
  );
};

export default Sidebar;
