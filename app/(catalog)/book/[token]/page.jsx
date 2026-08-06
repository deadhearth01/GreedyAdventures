/* -----------------------------------------------------------------------------
 * /book/skydiving-in-thailand-a1-c1
 *
 * One adventure in one country, from the client's plan. The token carries both
 * ids, so the page knows which pair it is showing.
 * -------------------------------------------------------------------------- */

import { notFound } from "next/navigation";

import ListingPage from "../../_ListingPage";
import { site } from "@/data/catalog";
import { emptyStates } from "@/data/catalog/filters";
import {
  buildBookHref,
  buildHref,
  getAdventures,
  getBookableCountries,
  getProductsByCountry,
  isBookable,
  parseBookToken,
  toTourView,
} from "@/lib/catalog";

/** Prerender every adventure × bookable country pair. */
export function generateStaticParams() {
  const params = [];
  for (const adventure of getAdventures().filter(isBookable)) {
    for (const country of getBookableCountries()) {
      params.push({ token: buildBookHref(adventure, country).split("/").pop() });
    }
  }
  return params;
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const { adventure, country } = parseBookToken(token);
  if (!adventure || !country) return {};

  return {
    title: `${adventure.name} in ${country.name} | ${site.brand.title_suffix}`,
    description: `Book ${adventure.name.toLowerCase()} in ${country.name} with Greedy Adventures.`,
  };
}

const BookPage = async (props) => {
  const { token } = await props.params;
  const { adventure, country } = parseBookToken(token);

  // A made-up token must 404 rather than quietly showing the first thing on
  // the list, which is what the template's pages used to do.
  // A made-up token, or a pair for an adventure that is not bookable yet, must
  // 404 rather than render an empty listing.
  if (!adventure || !country || !isBookable(adventure)) notFound();

  const { experiences, courses, trips } = getProductsByCountry(country.id);
  const forAdventure = (rows) => rows.filter((r) => r.adventure_id === adventure.id);

  const items = [
    ...forAdventure(experiences).map((e) => toTourView(e, "experience")),
    ...forAdventure(courses).map((c) => toTourView(c, "course")),
    ...forAdventure(trips).map((t) => toTourView(t, "group_trip")),
  ];

  return (
    <ListingPage
      title={`${adventure.name} in ${country.name}`}
      subtitle={country.intro}
      items={items}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: adventure.name, href: buildHref("adventure", adventure) },
        { label: country.name },
      ]}
      emptyState={emptyStates.country_no_products}
    />
  );
};

export default BookPage;
