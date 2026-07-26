"use client";

import toursData from "../../../../data/tours";
import { useTourFilters } from "../FilterContext";
import CheckboxRow from "./CheckboxRow";

const OthersFilter = () => {
  const { freeCancellation, setFreeCancellation } = useTourFilters();
  return (
    <CheckboxRow
      label="Free Cancellation"
      count={toursData.filter((t) => t.freeCancellation).length}
      checked={freeCancellation}
      onChange={() => setFreeCancellation(!freeCancellation)}
    />
  );
};

export default OthersFilter;
