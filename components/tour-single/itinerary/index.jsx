/* -----------------------------------------------------------------------------
 * The itinerary block. Same template layout as before — steps on the left, map
 * on the right — but the steps now come from the product instead of being
 * hardcoded.
 * -------------------------------------------------------------------------- */

import ItineraryContent from "./ItineraryContent";
import MapPropertyFinder from "./MapPropertyFinder";

const Itinerary = ({ steps = [] }) => {
  if (!steps.length) return null;

  return (
    <div className="row y-gap-30">
      <div className="col-lg-4">
        <div className="relative">
          <div className="border-test" />
          <div className="accordion -map row y-gap-20" id="itineraryContent">
            <ItineraryContent steps={steps} />
          </div>
        </div>
      </div>
      {/* End col-lg-4 */}

      <div className="col-lg-8">
        <div className="map rounded-4 overflow-hidden">
          <MapPropertyFinder />
        </div>
      </div>
      {/* End col-lg-8 */}
    </div>
  );
};

export default Itinerary;
