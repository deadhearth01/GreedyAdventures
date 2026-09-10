import {
  getAdventures, getCountries, getDestinations, getExperiences, getCourses,
  getShopProducts, getBlogPosts, getProductsByAdventure, getProductsByCountry,
  getProductsByDestination,
} from "@/lib/catalog";

const unique = (rows, key) => new Set(rows.map(row => row[key]).filter(Boolean)).size;
const stat = (value, singular, plural = `${singular}s`) => ({ value, label: value === 1 ? singular : plural });
const card = (label, stats, note) => stats.some(s => s.value > 0) ? { label, stats, note } : null;

export function listingHeroInsight(items) {
  const destinations = new Set(items.map(item => item.destination?.id).filter(Boolean)).size;
  return card("IN THIS COLLECTION", [stat(items.length, "option to explore", "options to explore"), stat(destinations, "destination")], "Explore the options below to find your next adventure.");
}

// Catalogue summaries, never invented customer totals or availability claims.
// Counts describe the whole page collection, before its interactive filters.
export function heroInsight({ title, breadcrumbs = [] }) {
  const label = String(breadcrumbs.at(-1)?.label || title);
  const name = label.toLowerCase();
  const learning = /^learn\b/i.test(title) || breadcrumbs.some(b => b.label === "Learn");
  const adventure = getAdventures().find(a => a.name.toLowerCase() === name.replace(/^learn /, ""));
  if (adventure) {
    const { experiences, courses, trips } = getProductsByAdventure(adventure.id);
    const options = [...experiences, ...courses, ...trips];
    return learning
      ? card(`YOUR ${adventure.name.toUpperCase()} PROGRESSION`, [stat(courses.length, "course"), stat(unique(courses, "destination_id"), "training destination")], "Explore the syllabus and find your next step.")
      : card(`EXPLORE ${adventure.name.toUpperCase()}`, [stat(options.length, "option to explore", "options to explore"), stat(unique(options, "destination_id"), "destination")], `${experiences.length} ${experiences.length === 1 ? "experience" : "experiences"} · ${courses.length} ${courses.length === 1 ? "course" : "courses"} · ${trips.length} ${trips.length === 1 ? "trip" : "trips"}`);
  }
  const destination = getDestinations().find(d => d.name === label);
  if (destination) {
    const { experiences, courses, trips } = getProductsByDestination(destination.id);
    const options = [...experiences, ...courses, ...trips];
    return card("AT THIS DESTINATION", [stat(options.length, "option to explore", "options to explore"), stat(unique(options, "adventure_id"), "adventure")], `${experiences.length} ${experiences.length === 1 ? "experience" : "experiences"} · ${courses.length} ${courses.length === 1 ? "course" : "courses"} · ${trips.length} ${trips.length === 1 ? "trip" : "trips"}`);
  }
  const country = getCountries().find(c => c.name === label);
  if (country) {
    const { experiences, courses, trips } = getProductsByCountry(country.id);
    const options = [...experiences, ...courses, ...trips];
    return card(`DISCOVER ${country.name.toUpperCase()}`, [stat(options.length, "option to explore", "options to explore"), stat(unique(options, "destination_id"), "destination")], "Experiences, courses and trips in this collection.");
  }
  if (name === "learn") {
    const courses = getCourses();
    return card("MAKE YOUR NEXT STEP COUNT", [stat(courses.length, "course"), stat(unique(courses, "adventure_id"), "adventure")], "From first lessons to your next qualification.");
  }
  if (/blog|guides|stories/.test(name)) {
    const posts = getBlogPosts();
    return card("FROM THE FIELD NOTES LIBRARY", [stat(posts.length, "guide"), stat(unique(posts, "category"), "topic")], "Read a little. Head out with more confidence.");
  }
  if (name === "shop") {
    const products = getShopProducts();
    return card("THE GREEDY COLLECTION", [stat(products.length, "item"), stat(unique(products, "category"), "category", "categories")], "Find your favorite. Confirm your order with the crew.");
  }
  if (name === "adventures") return card("CHOOSE YOUR KIND OF ADVENTURE", [stat(getAdventures().length, "adventure"), stat(getDestinations().length, "destination")], "Take to the sky, the sea or the snow.");
  if (name === "dropzones" || name === "destinations") return card("A WORLD TO EXPLORE", [stat(getDestinations().length, "destination"), stat(unique(getDestinations(), "country_id"), "country", "countries")], "Discover the places behind the experiences.");
  if (name === "book") return card("FIND YOUR NEXT ADVENTURE", [stat(getExperiences().length, "experience"), stat(getCourses().length, "course")], "Explore the collection, then choose what moves you.");
  return null;
}
