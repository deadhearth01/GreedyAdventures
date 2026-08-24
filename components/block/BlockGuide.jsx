/* -----------------------------------------------------------------------------
 * Three icon blocks across. Used by the homepage trust section.
 *
 * It held its own copy of the same three reasons as WhyChooseUs, so the two
 * printed identical text. It takes them as a prop now, and the copy lives in
 * data/catalog/homepage.js.
 * -------------------------------------------------------------------------- */

import HandIcon from "@/components/icons/HandIcon";
import { whyChooseUs } from "@/data/catalog/homepage";

const BlockGuide = ({ items = whyChooseUs.reasons }) => (
  <>
    {items.map((item, i) => (
      <div
        /* col-4 rather than col-sm-6: below 576 these were one per row, so the
           six blocks of the trust section became six full-width rows and the
           section ran for two screens. Three across at every width keeps it to
           two rows — the composition the client asked for — and the type below
           comes down to suit the narrower column. */
        className="col-lg-4 col-4 blockGuide__col"
        key={item.id}
        data-aos="fade"
        data-aos-delay={(i + 1) * 100}
      >
        <div className="text-center blockGuide__item">
          <HandIcon
            name={item.icon}
            size={52}
            className="text-blue-1 mx-auto"
          />
          <h4 className="text-18 fw-500 mt-30">{item.title}</h4>
          <p className="text-15 text-light-1 mt-10">{item.text}</p>
        </div>
      </div>
    ))}
  </>
);

export default BlockGuide;
