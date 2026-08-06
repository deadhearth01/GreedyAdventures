"use client";

import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const CategoryTypes = () => {
  const { tours, categories, toggleCategory } = useTourFilters();
  const CATEGORIES = [...new Set(tours.map((t) => t.tourType))];

  return (
    <>
      {CATEGORIES.map((name) => (
        <CheckboxRow
          key={name}
          label={name}
          count={tours.filter((t) => t.tourType === name).length}
          checked={categories.includes(name)}
          onChange={() => toggleCategory(name)}
        />
      ))}
    </>
  );
};

export default CategoryTypes;
