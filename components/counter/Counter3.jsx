/* The numbers strip. Figures come from data/catalog/homepage.js → stats. */

import { stats } from "@/data/catalog/homepage";

const Counter3 = () => (
  <>
    {stats.items.map((item, i) => (
      <div
        className="col-xl-3 col-6"
        key={item.id}
        data-aos="fade"
        data-aos-delay={(i + 1) * 100}
      >
        <div className="text-40 lh-13 text-blue-1 fw-600">
          {item.number}
          {item.unit}
        </div>
        <div className="text-14 lh-14 text-blue-1 mt-5">{item.label}</div>
      </div>
    ))}
  </>
);

export default Counter3;
