"use client";

import { createContext, useContext, useMemo, useState } from "react";
import defaultTours from "../../../data/tours";

/**
 * Shared filter state for the tour list: the sidebar writes to it, the results
 * column reads from it. The template shipped these controls as static markup,
 * so this is what makes them actually filter.
 */
const FilterContext = createContext(null);

export const priceOf = (tour) => Number(String(tour.price).replace(/[^0-9]/g, ""));

export const DURATIONS = [
  { label: "Half day", test: (t) => Number(t.duration) <= 4 },
  { label: "Full day", test: (t) => Number(t.duration) > 4 && Number(t.duration) <= 8 },
  { label: "Multi-day course", test: (t) => Number(t.duration) > 8 },
];

export const SORTS = [
  { label: "Recommended", fn: null },
  { label: "Price: low to high", fn: (a, b) => priceOf(a) - priceOf(b) },
  { label: "Price: high to low", fn: (a, b) => priceOf(b) - priceOf(a) },
  { label: "Most reviewed", fn: (a, b) => Number(b.numberOfReviews) - Number(a.numberOfReviews) },
  { label: "Duration: shortest", fn: (a, b) => Number(a.duration) - Number(b.duration) },
];

/**
 * `items` lets a page supply its own list — the /book, /learn and
 * /adventure-trips pages each pass a filtered slice of the catalog. With no
 * items given it falls back to the template's tour data, so the original
 * tour-list pages keep working unchanged.
 */
export const FilterProvider = ({ children, items }) => {
  const tours = items?.length ? items : defaultTours;
  const PRICE_MIN = Math.min(...tours.map(priceOf));
  const PRICE_MAX = Math.max(...tours.map(priceOf));
  /* The adventure a product belongs to — skydiving, paragliding, diving,
     snowboarding. Separate from `categories`, which is the product's own type
     ("Tandem Skydiving", "AFF", "Camp"): the type tells you what shape of thing
     it is, the adventure tells you which sport. /book lists all four sports
     mixed together, and picking one out through the type list meant knowing
     which of nineteen categories belonged to it. */
  const [adventureNames, setAdventureNames] = useState([]);
  const [categories, setCategories] = useState([]);
  const [durations, setDurations] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [freeCancellation, setFreeCancellation] = useState(false);
  const [price, setPrice] = useState(null); // null = the full range for this list
  const [sort, setSort] = useState(SORTS[0].label);
  /* Free-text search. Matches the title, the dropzone and the type — the three
     things anybody types into a box on a page like this. Not the description:
     matching body copy makes a search that returns everything for common words
     like "jump", which is worse than no search. */
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  // Any filter change drops you back to the first page of results.
  const toggle = (list, setList) => (value) => {
    setPage(1);
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const out = tours.filter((t) => {
      if (needle) {
        /* Every word has to appear somewhere in the haystack, in any order —
           so "pattaya tandem" finds the tandem jumps at Pattaya, which typing
           it as one phrase would not. */
        const haystack = [t.title, t.location, t.tourType, t.adventure?.name]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!needle.split(/\s+/).every((word) => haystack.includes(word))) return false;
      }

      if (adventureNames.length && !adventureNames.includes(t.adventure?.name))
        return false;
      if (categories.length && !categories.includes(t.tourType)) return false;
      if (durations.length && !DURATIONS.some((d) => durations.includes(d.label) && d.test(t)))
        return false;
      if (languages.length && !languages.some((l) => t.languages?.includes(l))) return false;
      if (freeCancellation && !t.freeCancellation) return false;
      const p = priceOf(t);
      if (!price) return true;
      return p >= price[0] && p <= price[1];
    });
    const active = SORTS.find((s) => s.label === sort);
    return active?.fn ? [...out].sort(active.fn) : out;
  }, [tours, query, adventureNames, categories, durations, languages, freeCancellation, price, sort]);

  const perPage = 5;
  const pageCount = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pageCount);
  const pageResults = results.slice((current - 1) * perPage, current * perPage);

  const value = {
    query,
    setQuery: (v) => {
      // A new search starts at the first page, like every other filter here.
      setPage(1);
      setQuery(v);
    },
    adventureNames,
    toggleAdventure: toggle(adventureNames, setAdventureNames),
    categories,
    toggleCategory: toggle(categories, setCategories),
    durations,
    toggleDuration: toggle(durations, setDurations),
    languages,
    toggleLanguage: toggle(languages, setLanguages),
    freeCancellation,
    setFreeCancellation: (v) => {
      setPage(1);
      setFreeCancellation(v);
    },
    price: price || [PRICE_MIN, PRICE_MAX],
    setPrice: (v) => {
      setPage(1);
      setPrice(v);
    },
    priceBounds: [PRICE_MIN, PRICE_MAX],
    sort,
    setSort: (v) => {
      setPage(1);
      setSort(v);
    },
    tours, // the list this page is filtering, for the sidebar's option counts
    results,
    pageResults,
    page: current,
    setPage,
    pageCount,
    perPage,
  };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
};

export const useTourFilters = () => {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useTourFilters must be used inside FilterProvider");
  return ctx;
};
