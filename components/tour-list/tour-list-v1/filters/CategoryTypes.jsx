"use client";

import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";
import CollapsibleList from "./CollapsibleList";

const CategoryTypes = () => {
  const { tours, categories, toggleCategory } = useTourFilters();

  // Ordered by how many results each has. A list ordered by whatever happened
  // to be first in the data buries "Tandem Skydiving" among a dozen categories
  // with one result each.
  const CATEGORIES = [...new Set(tours.map((t) => t.tourType))]
    .map((name) => ({
      name,
      count: tours.filter((t) => t.tourType === name).length,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  return (
    <CollapsibleList label="categories">
      {CATEGORIES.map(({ name, count }) => (
        <CheckboxRow
          key={name}
          label={name}
          count={count}
          checked={categories.includes(name)}
          onChange={() => toggleCategory(name)}
        />
      ))}
    </CollapsibleList>
  );
};

export default CategoryTypes;
