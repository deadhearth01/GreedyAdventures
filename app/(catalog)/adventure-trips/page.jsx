/* /adventure-trips — the multi-day camps and boogies. */

import ListingPage from "../_ListingPage";
import { site } from "@/data/catalog";
import { emptyStates } from "@/data/catalog/filters";
import { getTrips, toTourView } from "@/lib/catalog";

export const metadata = {
  title: `Adventure trips | ${site.brand.title_suffix}`,
  description:
    "Multi-day skydiving camps and boogies with Greedy Adventures, with fixed departure dates.",
};

const AdventureTrips = () => {
  // Every trip is still draft while dates and prices are confirmed, so this
  // renders the empty state rather than an empty grid.
  const items = getTrips().map((t) => toTourView(t, "group_trip"));

  return (
    <ListingPage
      title="Adventure trips"
      subtitle="Multi-day camps and boogies, with dates"
      items={items}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Adventure Trips" }]}
      emptyState={{
        title: "Dates for the next trips are being confirmed",
        text: "Camps in Thailand, Nepal and Russia are being scheduled now. Message us and we will tell you the moment dates open.",
        cta: { label: "Ask about dates", href: "whatsapp" },
      }}
    />
  );
};

export default AdventureTrips;
