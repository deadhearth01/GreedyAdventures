"use client";

import { SORTS, useTourFilters } from "./FilterContext";

const TopHeaderFilter = () => {
  // Counted from the results rather than the hardcoded 8 the template shipped.
  const { tours, results, sort, setSort } = useTourFilters();

  const dropzoneCount = new Set(
    (results || []).map((t) => t.location).filter(Boolean)
  ).size;

  return (
    <>
      <div className="row y-gap-10 items-center justify-between">
        <div className="col-auto">
          <div className="text-18">
            <span className="fw-500">
              {results.length}{" "}
              {results.length === 1 ? "experience" : "experiences"}
            </span>{" "}
            across {dropzoneCount}{" "}
            {dropzoneCount === 1 ? "dropzone" : "dropzones"}
          </div>
        </div>
        {/* End .col */}

        {/* On a phone this pair leaves the toolbar and becomes a bar fixed to
            the bottom of the screen — see .listingControls. Sort and Filter are
            the two things a reader reaches for repeatedly while working down a
            long list, and at the top they scroll away after the first result. */}
        <div className="col-auto listingControls">
          <div className="row x-gap-20 y-gap-20">
            <div className="col-auto">
              <div className="dropdown js-dropdown">
                <button
                  className="button -blue-1 h-40 px-20 rounded-100 bg-blue-1-05 text-15 text-blue-1"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="false"
                >
                  <i className="icon-up-down text-14 mr-10" />
                  {sort}
                </button>
                <div className="dropdown-menu shadow-2 px-20 py-15 rounded-4 bg-white">
                  {SORTS.map((option) => (
                    <button
                      key={option.label}
                      className={`d-block text-15 py-5 text-start ${
                        sort === option.label
                          ? "text-blue-1 fw-500"
                          : "text-dark-1"
                      }`}
                      onClick={() => setSort(option.label)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {/* End .col */}

            <div className="col-auto d-none xl:d-block">
              <button
                data-bs-toggle="offcanvas"
                data-bs-target="#listingSidebar"
                className="button -blue-1 h-40 px-20 rounded-100 bg-blue-1-05 text-15 text-blue-1"
              >
                <i className="icon-up-down text-14 mr-10" />
                Filter
              </button>
            </div>
            {/* End .col */}
          </div>
          {/* End .row */}
        </div>
        {/* End .col */}
      </div>
      {/* End .row */}
    </>
  );
};

export default TopHeaderFilter;
