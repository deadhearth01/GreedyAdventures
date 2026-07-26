"use client";

import toursData from "../../../../data/tours";
import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const CATEGORIES = [...new Set(toursData.map((t) => t.tourType))];

const CategoryTypes = () => {
  const { categories, toggleCategory } = useTourFilters();
  return (
    <>
      {CATEGORIES.map((name) => (
        <CheckboxRow
          key={name}
          label={name}
          count={toursData.filter((t) => t.tourType === name).length}
          checked={categories.includes(name)}
          onChange={() => toggleCategory(name)}
        />
      ))}
    </>
  );
};

export default CategoryTypes;
