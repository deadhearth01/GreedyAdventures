/* -----------------------------------------------------------------------------
 * Three icon blocks across. Used by the homepage trust section.
 *
 * It held its own copy of the same three reasons as WhyChooseUs, so the two
 * printed identical text. It takes them as a prop now, and the copy lives in
 * data/catalog/homepage.js.
 * -------------------------------------------------------------------------- */

import HandIcon from "@/components/icons/HandIcon";
import { whyChooseUs } from "@/data/catalog/homepage";

/* NO ENTRANCE ANIMATION ON THIS ONE.
   These six blocks carried `data-aos="fade"` with a 100ms-per-block stagger, so
   the last of them arrived 600ms after the first — and AOS starts every one of
   them at opacity 0 and only reveals them once its observer fires. On a phone,
   where Lenis drives the scroll and AOS's own listener can lag a frame or two
   behind it, the band was reported as simply not loading: you scrolled to
   "Trust and support" and got a heading over an empty half-screen.

   An entrance is worth that risk on something decorative. This is the section
   that answers "who is flying me and what happens if I have to cancel" — the
   copy people go looking for. It renders with the page. */
const BlockGuide = ({ items = whyChooseUs.reasons }) => (
  <>
    {items.map((item) => (
      <div
        /* col-4 rather than col-sm-6: below 576 these were one per row, so the
           six blocks of the trust section became six full-width rows and the
           section ran for two screens. Three across at every width keeps it to
           two rows — the composition the client asked for — and the type below
           comes down to suit the narrower column. */
        className="col-lg-4 col-4 blockGuide__col"
        key={item.id}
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
