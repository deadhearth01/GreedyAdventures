/* -----------------------------------------------------------------------------
 * /shop — the product grid.
 *
 * Every product is still draft while the client sends prices and photography,
 * so today this renders the empty state. It fills itself in the moment a
 * product in shopProducts.js is switched to "active".
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

import { existsSync } from "node:fs";
import { join } from "node:path";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { emptyStates } from "@/data/catalog/filters";
import { img } from "@/data/catalog/_helpers";
import { buildHref, displayPrice, getShopProducts, hasPriceRange } from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";

const heading = pageHeadings.shop;

/* Checked at build time rather than guessed. The page renders the plain band
   until the artwork lands, so it is never a broken image and never needs a
   second edit to switch over. */
const hasHero = existsSync(
  join(process.cwd(), "public", "img", "shop", "hero.jpg")
);

export const metadata = {
  title: `${heading.title} | ${site.brand.title_suffix}`,
  description: "Gear, logbooks and Greedy Adventures merchandise.",
};

const Shop = () => {
  const products = getShopProducts();

  return (
    <>
      <div className="header-margin" />
      <SiteHeader />

      {/* The hero structure, matching every other catalogue page. It falls back
          to the plain band until public/img/shop/hero.jpg exists — nothing in
          the current delivery suits a merchandise page, and a tandem skydive
          over a rack of t-shirts sells the jump rather than the shirt. The brief
          for the shot it wants is in docs/image-requests.md; drop the file in
          and this switches over with no code change. */}
      <section className={`listingHero ${hasHero ? "" : "listingHero--plain"}`}>
        {hasHero && (
          <>
            <picture>
              <source type="image/webp" srcSet="/img/shop/hero.webp" />
              <img
                src="/img/shop/hero.jpg"
                alt=""
                className="listingHero__image"
                fetchPriority="high"
              />
            </picture>
            <div className="listingHero__scrim" />
          </>
        )}

        <div className="container">
          <div className="listingHero__copy">
            <h1 className="listingHero__title">{heading.title}</h1>
            <p className="listingHero__subtitle">{heading.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          {products.length === 0 ? (
            <div className="text-center py-60">
              <h3 className="text-22 fw-500">The shop is opening soon</h3>
              <p className="text-15 text-light-1 mt-10">
                We are photographing the first run of kit now. Message us if
                there is something you want in the meantime.
              </p>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="button px-40 h-50 -dark-1 bg-blue-1 text-white mt-20"
              >
                Ask on WhatsApp
              </a>
            </div>
          ) : (
            <div className="row y-gap-30">
              {products.map((product) => (
                <div className="col-lg-3 col-sm-6" key={product.id}>
                  <Link href={buildHref("shop_product", product)} className="d-block">
                    <div className="ratio ratio-1:1 rounded-4 overflow-hidden">
                      <img
                        className="img-ratio"
                        src={img(product.images_json?.[0]?.file, "square")}
                        alt={product.images_json?.[0]?.alt || product.title}
                      />
                    </div>
                    <h4 className="text-16 fw-500 mt-15">{product.title}</h4>
                    <div className="text-15 text-light-1 mt-5">
                      {hasPriceRange(product) ? "From " : ""}
                      {displayPrice(product)}
                    </div>
                    <div className="text-14 mt-5">
                      {product.stock_quantity > 0 ? "In stock" : "Sold out"}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Shop;
