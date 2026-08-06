"use client";

import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const Languages = () => {
  const { tours, languages, toggleLanguage } = useTourFilters();
  const ALL = [...new Set(tours.flatMap((t) => t.languages ?? []))];

  return (
    <>
      {ALL.map((name) => (
        <CheckboxRow
          key={name}
          label={name}
          count={tours.filter((t) => t.languages?.includes(name)).length}
          checked={languages.includes(name)}
          onChange={() => toggleLanguage(name)}
        />
      ))}
    </>
  );
};

export default Languages;
