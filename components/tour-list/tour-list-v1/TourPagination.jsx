"use client";

import { useTourFilters } from "./FilterContext";

/** The template's paginator, wired to the filtered result set. */
const TourPagination = () => {
  const { page, setPage, pageCount, results, perPage } = useTourFilters();
  const first = (page - 1) * perPage + 1;
  const last = Math.min(page * perPage, results.length);

  return (
    <div className="border-top-light mt-30 pt-30">
      <div className="row x-gap-10 y-gap-20 justify-between md:justify-center">
        <div className="col-auto md:order-1">
          <button
            className="button -blue-1 size-40 rounded-full border-light"
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <i className="icon-chevron-left text-12" />
          </button>
        </div>

        <div className="col-md-auto md:order-3">
          <div className="row x-gap-20 y-gap-20 items-center md:d-none">
            {Array.from({ length: pageCount }).map((_, i) => (
              <div className="col-auto" key={i}>
                <button
                  className={`size-40 flex-center rounded-full ${
                    page === i + 1 ? "bg-dark-1 text-white" : ""
                  }`}
                  onClick={() => setPage(i + 1)}
                  aria-current={page === i + 1}
                >
                  {i + 1}
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-30 md:mt-10">
            <div className="text-14 text-light-1">
              {results.length
                ? `${first} – ${last} of ${results.length} experiences`
                : "No experiences match those filters"}
            </div>
          </div>
        </div>

        <div className="col-auto md:order-2">
          <button
            className="button -blue-1 size-40 rounded-full border-light"
            onClick={() => setPage(Math.min(pageCount, page + 1))}
            disabled={page === pageCount}
            aria-label="Next page"
          >
            <i className="icon-chevron-right text-12" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourPagination;
