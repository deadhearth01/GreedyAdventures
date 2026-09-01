/* -----------------------------------------------------------------------------
 * SEARCH, AND THE THING AFTER SEARCH
 *
 * Two audiences read these pages besides people.
 *
 * A CRAWLER wants the ordinary things: a unique title and description per page,
 * a canonical URL so the same content at two paths is not counted twice, an
 * Open Graph card so a link pasted into WhatsApp — which is where this business
 * actually happens — renders as something rather than as a bare URL, and a
 * sitemap so nothing depends on being linked from the homepage.
 *
 * AN ANSWER ENGINE wants the facts as data. When someone asks an assistant
 * "how much is a tandem skydive in Pattaya", nothing on the page helps unless
 * the price, the currency, the operator and the location are machine-readable.
 * That is what the JSON-LD builders below are for: they restate what the page
 * already says, in schema.org terms, so the page can be quoted correctly rather
 * than paraphrased from prose.
 *
 * THE RULE FOR ALL OF IT: structured data must describe what is actually on the
 * page. Marking up a price that is not shown, or a rating from no reviews, is
 * how a site gets its rich results removed — and it is dishonest to the reader
 * on the other end of the answer. Every builder here takes its values from the
 * same catalogue the page renders from, and omits a field rather than inventing
 * one.
 * -------------------------------------------------------------------------- */

import { site } from "@/data/catalog";

/* Must match `metadataBase` in app/layout. Kept here too because the JSON-LD
   builders need absolute URLs and they do not run through Next's metadata
   resolution. */
export const SITE_URL = "https://greedyadventures.com";

/** A site-relative path as an absolute URL. Passing an absolute URL is a no-op. */
export const absolute = (path = "/") =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/* The card image every page falls back to. A link with no image is a link that
   looks broken when it is pasted anywhere. */
const DEFAULT_OG = "/img/adventures/trips-hero-1200.jpg";

/**
 * Page metadata, assembled the same way everywhere.
 *
 * The title suffix, the canonical, the Open Graph block and the Twitter block
 * were all being written out by hand per page — or, more often, not written at
 * all. Eighty-two pages carried a title and a description and nothing else, so
 * every share of every page was an untitled grey box.
 */
export const pageMeta = ({
  title,
  description,
  path = "/",
  image = DEFAULT_OG,
  type = "website",
  /* Pass false for a page that should not be indexed — a thank-you page, a
     duplicate listing. Nothing uses it yet; it is here so the next person does
     not add a `robots` block by hand and get it subtly wrong. */
  index = true,
} = {}) => {
  const full = title?.includes(site.brand.title_suffix)
    ? title
    : `${title} | ${site.brand.title_suffix}`;

  return {
    title: full,
    description,
    alternates: { canonical: absolute(path) },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type,
      url: absolute(path),
      siteName: site.brand.name,
      title: full,
      description,
      images: [{ url: absolute(image), width: 1200, height: 630, alt: full }],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [absolute(image)],
    },
  };
};

/* -----------------------------------------------------------------------------
 * JSON-LD
 * -------------------------------------------------------------------------- */

/** Who we are. Emitted once, from the root layout. */
export const organisationLd = () => ({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organisation`,
  name: site.brand.name,
  description: site.brand.description,
  url: SITE_URL,
  logo: absolute(site.brand.logo_dark),
  image: absolute(DEFAULT_OG),
  telephone: site.contact.phone_display,
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.contact.address_lines?.[0],
    addressCountry: site.contact.address_lines?.[1],
  },
  sameAs: (site.social || []).map((s) => s.url).filter(Boolean),
});

/** The site itself, so a search engine can offer a sitelinks search box. */
export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: site.brand.name,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organisation` },
});

/**
 * The trail, from the same array the page renders as breadcrumbs.
 *
 * Taking it from the rendered crumbs rather than re-declaring it is the whole
 * point: the two can never disagree, and a BreadcrumbList that disagrees with
 * the page is worse than none.
 */
export const breadcrumbLd = (crumbs = []) => {
  const items = crumbs.filter((c) => c?.label);
  if (items.length < 2) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      ...(crumb.href ? { item: absolute(crumb.href) } : {}),
    })),
  };
};

/** Questions and answers, as data. The single highest-value block for AEO. */
export const faqLd = (faqs = []) => {
  const items = faqs.filter((f) => f?.question && f?.answer);
  if (items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
};

/**
 * A bookable thing, with its price.
 *
 * `Product` rather than `TouristTrip` because Product is what actually earns a
 * rich result today, and because the thing being described here really is a
 * priced package with an offer attached. The trip-specific facts go in
 * `additionalProperty` rather than being forced into a vocabulary that does not
 * have them.
 *
 * Note the currency trap documented inline below — it is the one place in this
 * file where the obvious field is the wrong one.
 */
export const productLd = ({ tour, path, images = [] }) => {
  if (!tour) return null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: tour.title,
    description: tour.subtitle || tour.overview,
    url: absolute(path),
    ...(images.length ? { image: images.map((i) => absolute(i)) } : {}),
    brand: { "@type": "Brand", name: site.brand.name },
  };

  if (tour.price) {
    ld.offers = {
      "@type": "Offer",
      price: String(tour.price),
      /* NOT `tour.currency`. That field holds the currency the operator quoted
         in — rupees for Bir, baht for Pattaya — while `tour.price` has already
         been run through toDisplayAmount and is in the site's single display
         currency. Pairing the two would publish "6500 INR" for a package the
         page prices at ฿6,500: a number roughly fourteen times the real cost,
         asserted as fact to every engine that reads it.

         The page shows the converted figure, so the markup states the
         converted figure. Structured data describes what is on the page. */
      priceCurrency: site.display.default_currency,
      availability: "https://schema.org/InStock",
      url: absolute(path),
      seller: { "@id": `${SITE_URL}/#organisation` },
    };
  }

  /* Only when reviews exist. An aggregateRating with nothing behind it is the
     most common reason a site loses its rich results, and it misleads whoever
     reads the answer. `tour.rating` is null for a product with no reviews. */
  if (tour.rating?.count > 0 && tour.rating?.average) {
    ld.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(tour.rating.average),
      reviewCount: String(tour.rating.count),
      bestRating: "5",
      worstRating: "1",
    };
  }

  return ld;
};

/** A guide or story. */
export const articleLd = ({ post, path, image }) => {
  if (!post) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.summary,
    url: absolute(path),
    ...(image ? { image: [absolute(image)] } : {}),
    ...(post.published_at ? { datePublished: post.published_at } : {}),
    author: { "@type": "Organization", name: site.brand.name },
    publisher: { "@id": `${SITE_URL}/#organisation` },
  };
};
