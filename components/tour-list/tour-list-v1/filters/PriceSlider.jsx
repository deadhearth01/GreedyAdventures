"use client";

import Slider from "rc-slider";
import { useTourFilters } from "../FilterContext";

const baht = (n) => `฿${n.toLocaleString()}`;

const PriceSlider = () => {
  const { price, setPrice, priceBounds } = useTourFilters();
  return (
    <div className="js-price-rangeSlider">
      <div className="text-14 fw-500"></div>

      <div className="d-flex justify-between mb-20">
        <div className="text-15 text-dark-1">
          <span className="js-lower mx-1">{baht(price[0])}</span>-
          <span className="js-upper mx-1">{baht(price[1])}</span>
        </div>
      </div>

      <div className="px-5">
        <Slider
          min={priceBounds[0]}
          max={priceBounds[1]}
          step={500}
          value={price}
          range
          onChange={setPrice}
        />
      </div>
    </div>
  );
};

export default PriceSlider;
