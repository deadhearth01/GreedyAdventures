import ListingPage from "../_ListingPage";
import { site } from "@/data/catalog";
import { pageHeadings } from "@/data/catalog/navigation";
import { getCourses, getExperiences, getTrips, toTourView } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

const heading = pageHeadings.book;

export const metadata = pageMeta({
  title: heading.title,
  description:
    "Every bookable jump with Greedy Adventures — tandem, group and coaching, across all our dropzones.",
  path: "/book",
  image: "/img/adventures/book-hero-1200.jpg",
});

const BookIndex = () => {
  // Everything bookable, in one place: jumps, courses and trips. The filter
  // sidebar is what makes a mixed list workable — the "Type" group separates
  // them, and the type is on every card.
  const items = [
    ...getExperiences().map((e) => toTourView(e, "experience")),
    ...getCourses().map((c) => toTourView(c, "course")),
    ...getTrips().map((t) => toTourView(t, "group_trip")),
  ];

  return (
    <ListingPage
      /* The widest page in the catalogue — everything bookable, filtered down. A photograph gives it a top before the filters start. */
      hero="/img/adventures/book-hero"
      title={heading.title}
      subtitle={heading.subtitle}
      items={items}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: heading.title }]}
    />
  );
};

export default BookIndex;
