/* -----------------------------------------------------------------------------
 * /shop/greedy-adventures-jump-tshirt-p1
 *
 * There is no cart or payment gateway in this build, so ordering is a WhatsApp
 * message with the product, the chosen size and the price already filled in.
 * -------------------------------------------------------------------------- */

import Link from "next/link";
import { notFound } from "next/navigation";

import CallToActions from "@/components/common/CallToActions";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

import { site } from "@/data/catalog";
import { formatPrice, img } from "@/data/catalog/_helpers";
import {
  allTokens,
  buildHref,
  displayPrice,
  findByToken,
  hasPriceRange,
} from "@/lib/catalog";
import { waLink } from "@/lib/whatsapp";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbLd, pageMeta, productLd } from "@/lib/seo";

export function generateStaticParams() {
  return allTokens("shop_product").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const product = findByToken(token, "shop_product");
  if (!product) return {};
  return pageMeta({
    title: product.seo_title || product.title,
    description: product.seo_description,
    path: buildHref("shop_product", product),
    image: img(product.images_json?.[0]?.file, "square"),
    type: "article",
  });
}

const ShopProduct = async (props) => {
  const { token } = await props.params;
  const product = findByToken(token, "shop_product");
  if (!product) notFound();

  const inStock = product.stock_quantity > 0;

  return (
    <>
      {/* A shop item is a Product with a price, which is exactly the shape
          schema.org was designed for. `displayPrice` returns a formatted
          string with a symbol in it, so the offer is built from the raw
          `product.price` and the site's display currency instead — the same
          pair the listing card prints. */}
      <JsonLd
        data={[
          productLd({
            tour: {
              title: product.title,
              subtitle: product.subtitle || product.short_description,
              overview: product.description,
              price: product.price,
              rating: null,
            },
            path: buildHref("shop_product", product),
            images: (product.images_json || [])
              .map((i) => img(i.file, "square"))
              .filter(Boolean),
          }),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.title },
          ]),
        ]}
      />

      <div className="header-margin" />
      <SiteHeader />

      {/* The only detail page in the catalogue that was not built on
          _DetailPage, and so the only one that shipped without a breadcrumb —
          you could land on a product from search with no way back to the shop
          but the browser button. Same markup and same `detailCrumbs` hook as
          every other detail page, so the touch-target rule finds it too. */}
      <section className="py-10 d-flex items-center bg-light-2">
        <div className="container">
          <div className="detailCrumbs row x-gap-10 y-gap-5 items-center text-14 text-light-1">
            <div className="col-auto">
              <Link href="/">Home</Link>
              <span className="ml-10">&gt;</span>
            </div>
            <div className="col-auto">
              <Link href="/shop">Shop</Link>
              <span className="ml-10">&gt;</span>
            </div>
            <div className="col-auto">
              <span className="text-dark-1">{product.title}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row y-gap-30">
            <div className="col-lg-6">
              <div className="row y-gap-20">
                {(product.images_json || []).map((image) => (
                  <div className="col-12" key={image.file}>
                    <div className="ratio ratio-1:1 rounded-4 overflow-hidden">
                      <img
                        className="img-ratio"
                        src={img(image.file, "square")}
                        alt={image.alt || product.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="text-14 text-light-1">{product.category}</div>
              <h1 className="pageTitle mt-5">{product.title}</h1>
              <div className="text-24 fw-500 mt-15">
                {hasPriceRange(product) ? "From " : ""}
                {displayPrice(product)}
              </div>
              <div className="text-14 text-light-1 mt-5">
                {inStock ? "In stock" : "Sold out"}
              </div>

              <p className="text-15 mt-20">{product.description}</p>

              {product.variants_json?.length > 0 && (
                <div className="mt-30">
                  <h5 className="text-16 fw-500 mb-10">Choose a size</h5>
                  <div className="row x-gap-10 y-gap-10">
                    {product.variants_json.map((variant) => {
                      const available = variant.stock_quantity > 0;
                      return (
                        <div className="col-auto" key={variant.id}>
                          {/* Sold-out sizes are shown but not orderable, so
                              nobody sends a message we cannot fulfil. */}
                          {available ? (
                            <a
                              href={waLink({
                                product: `${product.title} (${variant.label})`,
                                price: formatPrice(
                                  variant.price || product.price,
                                  product.currency
                                ),
                                kind: "shop_product",
                              })}
                              target="_blank"
                              rel="noopener"
                              className="button px-20 h-40 -outline-blue-1 text-blue-1"
                            >
                              {variant.label}
                            </a>
                          ) : (
                            <span className="button px-20 h-40 -outline-light text-light-1">
                              {variant.label} · sold out
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {inStock && (
                <a
                  href={waLink({
                    product: product.title,
                    price: displayPrice(product),
                    kind: "shop_product",
                  })}
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-60 -dark-1 bg-blue-1 text-white mt-30"
                >
                  {site.booking.shop_cta_label}
                  <i className="icon-arrow-top-right ml-10" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <CallToActions />
      <SiteFooter />
    </>
  );
};

export default ShopProduct;
