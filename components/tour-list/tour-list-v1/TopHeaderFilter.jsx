"use client";

import { useEffect, useState } from "react";

import { SORTS, useTourFilters } from "./FilterContext";

const TopHeaderFilter = () => {
  // Counted from the results rather than the hardcoded 8 the template shipped.
  const { tours, results, sort, setSort } = useTourFilters();

  /* The bottom controls stay out of the hero and get out of the way at the end of the list.
     Once the reader has reached the footer they have finished with the results,
     and a bar fixed over the newsletter field and the footer links is covering
     content rather than offering a control. It comes back the moment they
     scroll up, because that is when sorting or filtering is on their mind
     again. */
  const [controlsHidden, setControlsHidden] = useState(true);

  useEffect(() => {
    let frame = 0;

    const check = () => {
      frame = 0;

      /* Measured against the END OF THE RESULTS, not the end of the page.
         A distance from the page bottom was the wrong reference: below the last
         result sit the newsletter band and the whole footer, which together are
         far taller than any fixed threshold, so the bar was still floating over
         the newsletter field. What matters is whether there are still results
         on screen to sort or filter — once the list is behind you, the controls
         have nothing to act on. */
      const list = document.querySelector(".listingResults");
      if (!list) return;
      const end = list.getBoundingClientRect().bottom;
      /* 24px of grace so it goes as the last card leaves rather than the
         instant its final pixel crosses. */
      const hero = document.querySelector('.heroBanner');
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 84;
      const inHero = hero && hero.getBoundingClientRect().bottom > headerHeight + 24;
      setControlsHidden(Boolean(inHero) || end < 24);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const dropzoneCount = new Set(
    (results || []).map((t) => t.destination?.id).filter(Boolean)
  ).size;

  return (
    <>
      <div className="row y-gap-10 items-center justify-between">
        <div className="col-auto">
          <div className="text-18">
            <span className="fw-500">
              {results.length}{" "}
              {results.length === 1 ? "option" : "options"}
            </span>{" "}
            across {dropzoneCount}{" "}
            {dropzoneCount === 1 ? "destination" : "destinations"}
          </div>
        </div>
        {/* End .col */}

        {/* On a phone this pair leaves the toolbar and becomes a bar fixed to
            the bottom of the screen — see .listingControls. Sort and Filter are
            the two things a reader reaches for repeatedly while working down a
            long list, and at the top they scroll away after the first result. */}
        <div className={`col-auto listingControls${controlsHidden ? " is-hidden" : ""}`}>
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
