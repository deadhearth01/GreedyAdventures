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
      {/* SAME CARD AS THE HOMEPAGE, NOT A SECOND ONE
          This used to be `productCard rounded-4 border-light overflow-hidden`
          with a 3:2 photograph running flush to a 1px border. The homepage
          cards are `tourCard -type-1 productCard rounded-4`: no border, and a
          1:1 photograph inset with its own corner.

          Two card designs, and you met them one page apart — /learn and
          /adventure-trips looked like a different site from the homepage. That
          is not a styling detail, it is two components that were never the
          same object.

          The homepage version is the one that was signed off, so this adopts
          its classes wholesale rather than approximating them. Anything that
          changes about the card now changes in one stylesheet for both. */}
      <Link href={href} className="tourCard -type-1 productCard rounded-4 d-block h-full">
        <div className="tourCard__image productCard__media ratio ratio-1:1">
          {/* loading="lazy" is not a micro-optimisation here.
              React 19 emits <link rel="preload" as="image"> for every eagerly
              loaded <img> it renders, so without this attribute each card on a
              listing became a blocking, highest-priority fetch. Measured on the
              production build, every page in the site was pulling ~3.4 MB of
              card photographs before it painted — including the cards three
              screens down. That is the whole of "pages take too long to load".
              One attribute per card component, site-wide. */}
          <img
            className="img-ratio rounded-4"
            src={img(item.images_json?.[0]?.file, "square")}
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

        {/* mt-10 and no side padding, because the photograph above is inset and
            the text lines up with the card's own edge — the same block the
            homepage uses. `px-20 py-20` was correct for a bordered card and
            wrong for this one. */}
        <div className="tourCard__content productCard__body mt-10">
          {badge && (
            <div className="text-13 fw-500 text-blue-1">{badge}</div>
          )}

          <h4 className="tourCard__title productCard__title">{item.title}</h4>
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
