"use client";

import { DURATIONS, useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const Duration = () => {
  const { tours, durations, toggleDuration } = useTourFilters();
  return (
    <>
      {DURATIONS.map((d) => (
        <CheckboxRow
          key={d.label}
          label={d.label}
          count={tours.filter(d.test).length}
          checked={durations.includes(d.label)}
          onChange={() => toggleDuration(d.label)}
        />
      ))}
    </>
  );
};

export default Duration;
