/* -----------------------------------------------------------------------------
 * /shop — the product grid.
 *
 * Every product is still draft while the client sends prices and photography,
 * so today this renders the empty state. It fills itself in the moment a
 * product in shopProducts.js is switched to "active".
 * -------------------------------------------------------------------------- */

import Link from "next/link";

import CallToActions from "@/components/common/CallToActions";
import PageHero from "@/components/common/PageHero";
import ScrollerNav from "@/components/common/ScrollerNav";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { emptyStates } from "@/data/catalog/filters";
import { img } from "@/data/catalog/_helpers";
import { buildHref, displayPrice, getShopProducts, hasPriceRange } from "@/lib/catalog";
import Price from "@/components/common/Price";
import { waLink } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

const heading = pageHeadings.shop;

export const metadata = pageMeta({
  title: heading.title,
  description: "Gear, logbooks and Greedy Adventures merchandise.",
  path: "/shop",
  image: "/img/shop/hero-1200.jpg",
});

const Shop = () => {
  const products = getShopProducts();

  return (
    <>
      <SiteHeader />

      {/* The kit flat-lay the client shot for this page.
          This was briefly behind an existsSync check so the page could fall
          back before the artwork arrived. That was a mistake once it had: the
          check runs once when the module is first loaded, so a dev server
          started before the file existed kept serving the fallback and the page
          looked unchanged. The image is here; nothing conditional is needed.

          Written out by hand until now, which is why /shop had no breadcrumb —
          the trail lives in PageHero and this page was not using it. */}
      <PageHero
        title={heading.title}
        subtitle={heading.subtitle}
        image="/img/shop/hero"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
      />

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
            <>
              {/* The grid used to begin immediately under the hero, so the page
                  went from a 52px title to a 16px product name with nothing in
                  between — the one page in the catalogue with no section
                  heading, which is what made its type feel wrong rather than
                  merely sparse. Same `sectionTitle -md` pair as /learn and
                  /adventure-trips. */}
              <div className="row y-gap-20 justify-between items-end sectionHead">
                <div className="col-auto">
                  <div className="sectionTitle -md">
                    <h2 className="sectionTitle__title">
                      {products.length}{" "}
                      {products.length === 1 ? "item" : "items"} in the shop
                    </h2>
                    <p className="sectionTitle__text mt-5 sm:mt-0">
                      Shipped from Pattaya, or collect at the dropzone
                    </p>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="sectionHead__actions">
                    <ScrollerNav targetId="shopGrid" />
                  </div>
                </div>
              </div>

              <div className="row y-gap-30 pt-40 mobileScroller" id="shopGrid">
              {products.map((product) => (
                <div className="col-lg-3 col-sm-6" key={product.id}>
                  <Link href={buildHref("shop_product", product)} className="d-block">
                    <div className="ratio ratio-1:1 rounded-4 overflow-hidden">
                      <img
                        className="img-ratio"
                        src={img(product.images_json?.[0]?.file, "square")}
                        alt={product.images_json?.[0]?.alt || product.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <h4 className="text-16 fw-500 mt-15">{product.title}</h4>
                    <div className="text-15 text-light-1 mt-5">
                      {hasPriceRange(product) ? "From " : ""}
                      <Price amount={product.price} from={product.currency} />
                    </div>
                    <div className="text-14 mt-5">
                      {product.stock_quantity > 0 ? "In stock" : "Sold out"}
                    </div>
                  </Link>
                </div>
              ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default Shop;
