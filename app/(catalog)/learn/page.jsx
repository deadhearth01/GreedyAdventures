/* /learn — the courses, from the client's plan's "Learn" section. */

import ListingPage from "../_ListingPage";
import { site } from "@/data/catalog";
import { getCourses, toTourView } from "@/lib/catalog";

export const metadata = {
  title: `Learn to skydive | ${site.brand.title_suffix}`,
  description:
    "AFF and A-Licence courses with Greedy Adventures — from your first jump to a licence recognised worldwide.",
};

const Learn = () => {
  const items = getCourses().map((c) => toTourView(c, "course"));

  return (
    <ListingPage
      title="Learn to jump on your own"
      subtitle="From your first tandem to a full USPA licence"
      items={items}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn" }]}
    />
  );
};

export default Learn;
