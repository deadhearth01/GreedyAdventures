/* -----------------------------------------------------------------------------
 * /adventures/skydiving-a1
 *
 * One adventure and everything under it — experiences, courses, trips — with
 * its guides underneath. Coming-soon adventures get a launching-soon state
 * instead of an empty grid.
 * -------------------------------------------------------------------------- */

import { notFound } from "next/navigation";

import ListingPage from "../../_ListingPage";
import { site } from "@/data/catalog";
import { emptyStates } from "@/data/catalog/filters";
import {
  STATUS,
  allTokens,
  findByToken,
  getCoursesByAdventure,
  getExperiencesByAdventure,
  getTripsByAdventure,
  toTourView,
} from "@/lib/catalog";

export function generateStaticParams() {
  return allTokens("adventure").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const adventure = findByToken(token, "adventure");
  if (!adventure) return {};
  return {
    title: `${adventure.seo_title || adventure.name} | ${site.brand.title_suffix}`,
    description: adventure.seo_description,
  };
}

const AdventurePage = async (props) => {
  const { token } = await props.params;
  const adventure = findByToken(token, "adventure");
  if (!adventure) notFound();

  const items = [
    ...getExperiencesByAdventure(adventure.id).map((e) => toTourView(e, "experience")),
    ...getCoursesByAdventure(adventure.id).map((c) => toTourView(c, "course")),
    ...getTripsByAdventure(adventure.id).map((t) => toTourView(t, "group_trip")),
  ];

  const comingSoon = adventure.status === STATUS.COMING_SOON;

  return (
    <ListingPage
      /* Each adventure opens on its own photograph. Without this the four
         pages were the same grey band with a different word in it, which is
         most of why the site still read as a skydiving site with three extra
         tabs. Named from the slug, so a fifth adventure only needs its file
         dropped in. */
      hero={`/img/adventures/${adventure.slug}-hero`}
      heroVariant="adventure"
      title={adventure.name}
      subtitle={comingSoon ? adventure.tagline : adventure.description}
      items={comingSoon ? [] : items}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Adventures", href: "/adventures" },
        { label: adventure.name },
      ]}
      emptyState={
        comingSoon
          ? {
              ...emptyStates.coming_soon,
              text: adventure.description,
            }
          : emptyStates.country_no_products
      }
    />
  );
};

export default AdventurePage;
