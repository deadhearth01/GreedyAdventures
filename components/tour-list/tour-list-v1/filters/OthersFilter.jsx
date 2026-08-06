"use client";

import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const OthersFilter = () => {
  const { tours, freeCancellation, setFreeCancellation } = useTourFilters();
  return (
    <CheckboxRow
      label="Free Cancellation"
      count={tours.filter((t) => t.freeCancellation).length}
      checked={freeCancellation}
      onChange={() => setFreeCancellation(!freeCancellation)}
    />
  );
};

export default OthersFilter;
