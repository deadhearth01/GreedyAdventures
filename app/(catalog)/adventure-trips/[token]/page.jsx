import { notFound } from "next/navigation";

import DetailPage from "../../_DetailPage";
import { site } from "@/data/catalog";
import { allTokens, buildHref, getTourViewByToken } from "@/lib/catalog";

export function generateStaticParams() {
  return allTokens("group_trip").map((token) => ({ token }));
}

export async function generateMetadata(props) {
  const { token } = await props.params;
  const tour = getTourViewByToken(token, "group_trip");
  if (!tour) return {};
  return {
    title: `${tour.seoTitle || tour.title} | ${site.brand.title_suffix}`,
    description: tour.seoDescription,
    openGraph: { images: tour.images.slice(0, 1).map((i) => i.src) },
  };
}

const TripPage = async (props) => {
  const { token } = await props.params;
  const tour = getTourViewByToken(token, "group_trip");
  if (!tour) notFound();

  return (
    <DetailPage
      tour={tour}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Adventure Trips", href: "/adventure-trips" },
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

export default TripPage;
