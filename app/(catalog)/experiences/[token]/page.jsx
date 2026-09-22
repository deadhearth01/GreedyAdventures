import { notFound } from "next/navigation";

import DetailPage from "../../_DetailPage";
import { site } from "@/data/catalog";
import {
  allTokens,
  buildHref,
  canonicalHrefFor,
  getTourViewByToken,
} from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return allTokens("experience").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const tour = getTourViewByToken(token, "experience");
  if (!tour) return {};
  return pageMeta({
    title: tour.seoTitle || tour.title,
    description: tour.seoDescription,
    /* `tour.href` rather than a rebuilt path — it is the URL the rest of the
       site links to, so the canonical can never point somewhere the links do
       not. This was the one page type with no canonical at all. */
    /* The group entry, not this tier: the three share a title and a slug, so
       indexing them separately would set them competing. */
    path: canonicalHrefFor(tour),
    image: tour.images?.[0]?.src,
    type: "article",
  });
}

const ExperiencePage = async (props) => {
  const { token } = await props.params;
  const tour = getTourViewByToken(token, "experience");
  if (!tour) notFound();

  return (
    <DetailPage
      tour={tour}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Book", href: "/book" },
        ...(tour.destination
          ? [
              {
                label: tour.destination.name,
                href: buildHref("destination", tour.destination),
              },
            ]
          : []),
        { label: tour.title },
      ]}
    />
  );
};

export default ExperiencePage;
