import ListingPage from "../_ListingPage";
import { site } from "@/data/catalog";
import { getExperiences, toTourView } from "@/lib/catalog";

export const metadata = {
  title: `Book a jump | ${site.brand.title_suffix}`,
  description:
    "Every bookable jump with Greedy Adventures — tandem, group and coaching, across all our dropzones.",
};

const BookIndex = () => {
  const items = getExperiences().map((e) => toTourView(e, "experience"));

  return (
    <ListingPage
      title="Book a jump"
      subtitle="Every experience we run, across all our dropzones"
      items={items}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Book" }]}
    />
  );
};

export default BookIndex;
