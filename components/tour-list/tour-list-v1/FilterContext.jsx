"use client";

import { createContext, useContext, useMemo, useState } from "react";
import toursData from "../../../data/tours";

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

const PRICE_MAX = Math.max(...toursData.map(priceOf));
const PRICE_MIN = Math.min(...toursData.map(priceOf));

export const FilterProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [durations, setDurations] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [freeCancellation, setFreeCancellation] = useState(false);
  const [price, setPrice] = useState([PRICE_MIN, PRICE_MAX]);
  const [sort, setSort] = useState(SORTS[0].label);
  const [page, setPage] = useState(1);

  // Any filter change drops you back to the first page of results.
  const toggle = (list, setList) => (value) => {
    setPage(1);
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const results = useMemo(() => {
    const out = toursData.filter((t) => {
      if (categories.length && !categories.includes(t.tourType)) return false;
      if (durations.length && !DURATIONS.some((d) => durations.includes(d.label) && d.test(t)))
        return false;
      if (languages.length && !languages.some((l) => t.languages?.includes(l))) return false;
      if (freeCancellation && !t.freeCancellation) return false;
      const p = priceOf(t);
      return p >= price[0] && p <= price[1];
    });
    const active = SORTS.find((s) => s.label === sort);
    return active?.fn ? [...out].sort(active.fn) : out;
  }, [categories, durations, languages, freeCancellation, price, sort]);

  const perPage = 5;
  const pageCount = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pageCount);
  const pageResults = results.slice((current - 1) * perPage, current * perPage);

  const value = {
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
    price,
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
