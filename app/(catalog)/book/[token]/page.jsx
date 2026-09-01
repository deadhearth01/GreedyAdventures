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
import { pageMeta } from "@/lib/seo";
import {
  buildBookHref,
  buildHref,
  getAdventures,
  getBookableCountries,
  getProductsByAdventure,
  getProductsByCountry,
  isBookable,
  parseBookToken,
  toTourView,
} from "@/lib/catalog";

/**
 * Prerender one page per adventure — what the menu links to — plus every
 * adventure × bookable country pair, so the narrower links keep working.
 */
export function generateStaticParams() {
  const params = [];
  for (const adventure of getAdventures().filter(isBookable)) {
    params.push({ token: buildBookHref(adventure).split("/").pop() });
    for (const country of getBookableCountries()) {
      params.push({ token: buildBookHref(adventure, country).split("/").pop() });
    }
  }
  return params;
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const { adventure, country } = parseBookToken(token);
  if (!adventure) return {};

  const where = country ? ` in ${country.name}` : "";
  return pageMeta({
    title: `${adventure.name}${where}`,
    description: `Book ${adventure.name.toLowerCase()}${where} with Greedy Adventures.`,
    path: `/book/${token}`,
    image: `/img/adventures/${adventure.slug}-hero-1200.jpg`,
  });
}

const BookPage = async (props) => {
  const { token } = await props.params;
  const { adventure, country } = parseBookToken(token);

  // A made-up token, or one for an adventure that is not bookable yet, must
  // 404 rather than quietly showing the first thing on the list — which is what
  // the template's pages used to do. A missing country is not an error: that is
  // the menu's own link, meaning "everywhere this runs".
  if (!adventure || !isBookable(adventure)) notFound();

  const { experiences, courses, trips } = country
    ? getProductsByCountry(country.id)
    : getProductsByAdventure(adventure.id);

  const forAdventure = (rows) => rows.filter((r) => r.adventure_id === adventure.id);

  const items = [
    ...forAdventure(experiences).map((e) => toTourView(e, "experience")),
    ...forAdventure(courses).map((c) => toTourView(c, "course")),
    ...forAdventure(trips).map((t) => toTourView(t, "group_trip")),
  ];

  return (
    <ListingPage
      /* The adventure's own photograph, same as its /adventures and /learn
         pages. Someone reaching /book/scuba-diving-a3 has already chosen the
         sport, so a grey band with the word on it is the least useful thing the
         top of the page could be. Named from the slug, so every adventure —
         and every adventure × country pair, which shares the slug — gets the
         right one with no per-page wiring. */
      hero={`/img/adventures/${adventure.slug}-hero`}
      heroVariant="adventure"
      title={country ? `${adventure.name} in ${country.name}` : adventure.name}
      subtitle={country ? country.intro : adventure.tagline}
      items={items}
      breadcrumbs={[
        { label: "Home", href: "/" },
        country
          ? { label: adventure.name, href: buildHref("adventure", adventure) }
          : { label: adventure.name },
        ...(country ? [{ label: country.name }] : []),
      ]}
      emptyState={emptyStates.country_no_products}
    />
  );
};

export default BookPage;
