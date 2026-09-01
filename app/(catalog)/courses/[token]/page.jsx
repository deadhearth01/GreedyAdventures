import { notFound } from "next/navigation";

import DetailPage from "../../_DetailPage";
import { site } from "@/data/catalog";
import { allTokens, buildHref, getTourViewByToken } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return allTokens("course").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const tour = getTourViewByToken(token, "course");
  if (!tour) return {};
  return pageMeta({
    title: tour.seoTitle || tour.title,
    description: tour.seoDescription,
    /* `tour.href` rather than a rebuilt path — it is the URL the rest of the
       site links to, so the canonical can never point somewhere the links do
       not. This was the one page type with no canonical at all. */
    path: tour.href,
    image: tour.images?.[0]?.src,
    type: "article",
  });
}

const CoursePage = async (props) => {
  const { token } = await props.params;
  const tour = getTourViewByToken(token, "course");
  if (!tour) notFound();

  return (
    <DetailPage
      tour={tour}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Learn", href: "/learn" },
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

export default CoursePage;
