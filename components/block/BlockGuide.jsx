/* -----------------------------------------------------------------------------
 * Three icon blocks across. Used by the homepage trust section.
 *
 * It held its own copy of the same three reasons as WhyChooseUs, so the two
 * printed identical text. It takes them as a prop now, and the copy lives in
 * data/catalog/homepage.js.
 * -------------------------------------------------------------------------- */

import Image from "next/image";

import { whyChooseUs } from "@/data/catalog/homepage";

const BlockGuide = ({ items = whyChooseUs.reasons }) => (
  <>
    {items.map((item, i) => (
      <div
        className="col-lg-4 col-sm-6"
        key={item.id}
        data-aos="fade"
        data-aos-delay={(i + 1) * 100}
      >
        <div className="text-center">
          {item.icon?.startsWith("/") ? (
            <Image width={60} height={60} src={item.icon} alt="" />
          ) : (
            <i className={`${item.icon} text-40 text-blue-1`} />
          )}
          <h4 className="text-18 fw-500 mt-30">{item.title}</h4>
          <p className="text-15 text-light-1 mt-10">{item.text}</p>
        </div>
      </div>
    ))}
  </>
);

export default BlockGuide;
