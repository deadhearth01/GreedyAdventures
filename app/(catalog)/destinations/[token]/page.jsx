/* /destinations/pattaya-d1 — everything that runs at one dropzone. */

import { notFound } from "next/navigation";

import ListingPage from "../../_ListingPage";
import { site } from "@/data/catalog";
import { emptyStates } from "@/data/catalog/filters";
import { pageMeta } from "@/lib/seo";
import { img } from "@/data/catalog/_helpers";
import {
  allTokens,
  buildHref,
  findByToken,
  getCountry,
  getProductsByDestination,
  toTourView,
} from "@/lib/catalog";

export function generateStaticParams() {
  return allTokens("destination").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const destination = findByToken(token, "destination");
  if (!destination) return {};
  return pageMeta({
    title: destination.seo_title || destination.name,
    description: destination.seo_description,
    path: `/destinations/${token}`,
  });
}

const DestinationPage = async (props) => {
  const { token } = await props.params;
  const destination = findByToken(token, "destination");
  if (!destination) notFound();

  const country = getCountry(destination.country_id);
  const { experiences, courses, trips } = getProductsByDestination(destination.id);
  const items = [
    ...experiences.map((e) => toTourView(e, "experience")),
    ...courses.map((c) => toTourView(c, "course")),
    ...trips.map((t) => toTourView(t, "group_trip")),
  ];

  return (
    <ListingPage
      title={destination.name}
      subtitle={destination.description}
      hero={destination.name === "Krasnaya Polyana" ? "/img/adventures/snowboarding-hero" : img(destination.images_json?.[0]?.file || country?.hero_image?.file, /^(bir-billing|koh-tao|gulmarg)\./.test(destination.images_json?.[0]?.file || "") ? "tall" : "wide")}
      items={items}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Dropzones", href: "/destinations" },
        ...(country
          ? [{ label: country.name, href: buildHref("country", country) }]
          : []),
        { label: destination.name },
      ]}
      emptyState={emptyStates.country_no_products}
    />
  );
};

export default DestinationPage;
