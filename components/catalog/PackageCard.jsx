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

import CardFooter from "@/components/catalog/CardFooter";
import CardMediaChips from "@/components/catalog/CardMediaChips";
import { img } from "@/data/catalog/_helpers";
import { displayPrice, hasPriceRange, getRatingFor } from "@/lib/catalog";

/**
 * @param {object} props.item   an experience, course or group trip
 * @param {string} props.meta   the factual chip: a course shows its length, a
 *                              trip its next departure and seats left
 * @param {string} props.type   product type, for looking up the real rating
 */
const PackageCard = ({ item, href, meta, badge, type = "course" }) => {
  const rating = getRatingFor(type, item.id);

  return (
    <div className="col-lg-4 col-md-6">
      {/* overflow-hidden on the card itself, so the photograph is clipped by the
          card's own corners and runs all the way to the border. */}
      <Link
        href={href}
        className="productCard d-block rounded-4 border-light h-full overflow-hidden"
      >
        <div className="productCard__media ratio ratio-3:2">
          {/* loading="lazy" is not a micro-optimisation here.
              React 19 emits <link rel="preload" as="image"> for every eagerly
              loaded <img> it renders, so without this attribute each card on a
              listing became a blocking, highest-priority fetch. Measured on the
              production build, every page in the site was pulling ~3.4 MB of
              card photographs before it painted — including the cards three
              screens down. That is the whole of "pages take too long to load".
              One attribute per card component, site-wide. */}
          <img
            className="img-ratio"
            src={img(item.images_json?.[0]?.file)}
            alt={item.images_json?.[0]?.alt || item.title}
            loading="lazy"
            decoding="async"
          />
          {/* The length and the rating go on the photograph, so the block below
              is title, place and price — three lines that read as one unit. */}
          <CardMediaChips
            fact={meta}
            rating={rating}
            reviewCount={rating?.count ?? 0}
          />
        </div>

        <div className="productCard__body px-20 py-20">
          {badge && (
            <div className="text-13 fw-500 text-blue-1">{badge}</div>
          )}

          <h4 className="productCard__title">{item.title}</h4>
          <p className="productCard__meta">{item.location_display}</p>

          <CardFooter
            prefix={hasPriceRange(item) ? "From" : ""}
            price={displayPrice(item)}
          />
        </div>
      </Link>
    </div>
  );
};

export default PackageCard;
