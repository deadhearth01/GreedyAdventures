/* -----------------------------------------------------------------------------
 * The promo panel beside the experiences carousel.
 * All of it comes from data/catalog/homepage.js → promoBanner.
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import { promoBanner } from "@/data/catalog/homepage";
import { img } from "@/data/catalog/_helpers";
import { resolveHref, isExternal } from "@/lib/whatsapp";

const DiscountsBanner = () => {
  if (promoBanner.enabled === false) return null;

  const href = resolveHref(promoBanner.cta.href);
  const className =
    "button px-48 py-15 -blue-1 -min-180 bg-white text-dark-1";

  return (
    <div className="ctaCard -type-1 rounded-4" data-aos="fade" data-aos-delay="100">
      <div className="ctaCard__image ratio ratio-63:55">
        <img
          className="img-ratio js-lazy"
          src={img(promoBanner.image?.file)}
          alt={promoBanner.image?.alt || ""}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="ctaCard__content py-50 px-50 lg:py-30 lg:px-30">
        <div className="text-15 fw-500 text-white mb-10">{promoBanner.eyebrow}</div>
        <h4 className="text-30 lg:text-24 text-white">{promoBanner.title}</h4>
        <div className="d-inline-block mt-30">
          {isExternal(href) ? (
            <a href={href} target="_blank" rel="noopener" className={className}>
              {promoBanner.cta.label}
            </a>
          ) : (
            <Link href={href} className={className}>
              {promoBanner.cta.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscountsBanner;
