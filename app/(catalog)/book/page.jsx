import ListingPage from "../_ListingPage";
import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { getExperiences, toTourView } from "@/lib/catalog";

const heading = pageHeadings.book;

export const metadata = {
  title: `${heading.title} | ${site.brand.title_suffix}`,
  description:
    "Every bookable jump with Greedy Adventures — tandem, group and coaching, across all our dropzones.",
};

const BookIndex = () => {
  const items = getExperiences().map((e) => toTourView(e, "experience"));

  return (
    <ListingPage
      title={heading.title}
      subtitle={heading.subtitle}
      items={items}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
    />
  );
};

export default BookIndex;
