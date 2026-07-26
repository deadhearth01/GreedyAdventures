"use client";

import toursData from "../../../../data/tours";
import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const ALL = [...new Set(toursData.flatMap((t) => t.languages ?? []))];

const Languages = () => {
  const { languages, toggleLanguage } = useTourFilters();
  return (
    <>
      {ALL.map((name) => (
        <CheckboxRow
          key={name}
          label={name}
          count={toursData.filter((t) => t.languages?.includes(name)).length}
          checked={languages.includes(name)}
          onChange={() => toggleLanguage(name)}
        />
      ))}
    </>
  );
};

export default Languages;
