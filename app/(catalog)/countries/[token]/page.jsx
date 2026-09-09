/* -----------------------------------------------------------------------------
 * /countries/thailand-c1 — everything bookable in one country.
 *
 * The client's schema has no direct adventure-to-country link, so this is
 * worked out through the dropzones in that country.
 * -------------------------------------------------------------------------- */

import { notFound } from "next/navigation";

import ListingPage from "../../_ListingPage";
import { site } from "@/data/catalog";
import { emptyStates } from "@/data/catalog/filters";
import { allTokens, findByToken, getProductsByCountry, toTourView } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";
import { img } from "@/data/catalog/_helpers";

export function generateStaticParams() {
  return allTokens("country").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const country = findByToken(token, "country");
  if (!country) return {};
  return pageMeta({
    title: country.seo_title || country.name,
    description: country.seo_description,
    path: `/countries/${token}`,
  });
}

const CountryPage = async (props) => {
  const { token } = await props.params;
  const country = findByToken(token, "country");
  if (!country) notFound();

  const { experiences, courses, trips } = getProductsByCountry(country.id);
  const items = [
    ...experiences.map((e) => toTourView(e, "experience")),
    ...courses.map((c) => toTourView(c, "course")),
    ...trips.map((t) => toTourView(t, "group_trip")),
  ];

  return (
    <ListingPage
      title={`Skydiving in ${country.name}`}
      subtitle={country.intro}
      hero={img(country.hero_image?.file)}
      items={items}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Dropzones", href: "/destinations" },
        { label: country.name },
      ]}
      emptyState={emptyStates.country_no_products}
    />
  );
};

export default CountryPage;
