/* -----------------------------------------------------------------------------
 * The package card used by /learn and /adventure-trips.
 *
 * Both pages sell a small number of considered, multi-day products, so they get
 * a readable grid rather than the filter-sidebar list that /book uses. One card
 * for both so the two pages cannot drift apart.
 *
 * `meta` is the line that differs between them: a course shows its length, a
 * trip shows its next departure and how many seats are left.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import { img } from "@/data/catalog/_helpers";
import { displayPrice, hasPriceRange } from "@/lib/catalog";

const PackageCard = ({ item, href, meta, badge }) => (
  <div className="col-lg-4 col-md-6">
    {/* overflow-hidden on the card itself, so the photograph is clipped by the
        card's own corners and runs all the way to the border. */}
    <Link
      href={href}
      className="d-block rounded-4 border-light h-full overflow-hidden"
    >
      <div className="ratio ratio-3:2">
        <img
          className="img-ratio"
          src={img(item.images_json?.[0]?.file)}
          alt={item.images_json?.[0]?.alt || item.title}
        />
      </div>

      <div className="px-20 py-20">
        {badge && (
          <div className="text-13 fw-500 text-blue-1 mb-5">{badge}</div>
        )}

        <div className="text-14 text-light-1">{item.level}</div>
        <h4 className="text-18 fw-500 mt-5">{item.title}</h4>
        <p className="text-15 text-light-1 mt-10">{item.short_description}</p>

        <div className="row justify-between items-center pt-15 border-top-light mt-15">
          <div className="col-auto">
            <div className="text-14 text-light-1">{meta}</div>
          </div>
          <div className="col-auto">
            <div className="text-14 text-light-1">
              {hasPriceRange(item) ? "From " : ""}
              <span className="text-16 fw-500 text-dark-1">
                {displayPrice(item)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  </div>
);

export default PackageCard;
