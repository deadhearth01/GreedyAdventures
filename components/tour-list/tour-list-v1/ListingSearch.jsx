"use client";

import { useTourFilters } from "./FilterContext";

/* -----------------------------------------------------------------------------
 * The search box at the top of a listing.
 *
 * Sticks under the header, so it is reachable from anywhere in a list of
 * twenty-seven results rather than only from the top of the page. The sidebar
 * filters answer "show me this kind of thing"; this answers "I already know
 * what I am looking for", which is a different question and the faster of the
 * two when the reader arrives with a name in mind.
 *
 * It matches title, dropzone, type and adventure — see the note in
 * FilterContext. Deliberately not the description: matching body copy makes a
 * search that returns all twenty-seven for a word like "jump".
 *
 * There is no submit. Filtering happens as you type, because the results are
 * already in memory and a round trip to press a button buys nothing.
 * -------------------------------------------------------------------------- */

const ListingSearch = () => {
  const { query, setQuery, results } = useTourFilters();

  return (
    <div className="listingSearch">
      <div className="listingSearch__field">
        <i className="icon-search listingSearch__icon" aria-hidden="true" />

        <label className="sr-only" htmlFor="listingSearch">
          Search these experiences
        </label>
        <input
          id="listingSearch"
          type="search"
          className="listingSearch__input"
          placeholder="Search jumps, courses or dropzones"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          /* Extensions inject attributes into inputs before React hydrates —
             see the same note on the newsletter field. */
          suppressHydrationWarning
        />

        {query && (
          <button
            type="button"
            className="listingSearch__clear"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <i className="icon-close" />
          </button>
        )}
      </div>

      {/* Only while searching. A live count is useful feedback when you are
          typing and noise when you are not. */}
      {query.trim() && (
        <p className="listingSearch__count" role="status">
          {results.length === 0
            ? "Nothing matches that — try a shorter word."
            : `${results.length} ${results.length === 1 ? "match" : "matches"}`}
        </p>
      )}
    </div>
  );
};

export default ListingSearch;
