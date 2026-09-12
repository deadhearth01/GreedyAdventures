// Presentation choices; catalogue titles/subtitles are still supplied by pages.
const art = (name) => `/img/editorial/${name}.webp`;
// A tall phone crop needs the full landscape's pixel height, not a 900px
// thumbnail. Apply only to main pages; named adventure/destination art stays put.
const mobileMaster = (design) => ({ ...design, imageSm: /\.[a-z]+$/i.test(design.image) ? design.image : `${design.image}.webp` });
export function editorialHero({ title, image, breadcrumbs }) {
  const label = breadcrumbs.at(-1)?.label || title;
  const name = String(label).toLowerCase();
  const common = { displayTitle: label, lead: title, ctaLabel: "Explore the page" };
  if (/about/.test(name)) return { ...common, displayTitle: "Our story", lead: "Good people. Great adventures.", image: art("about-people"), imageSm: art("about-people-mobile"), variant: "people", mobilePosition: "50% center", ctaLabel: "Discover our story" };
  if (/contact/.test(name)) return mobileMaster({ ...common, displayTitle: "Let's talk", lead: "Your next adventure starts here.", image: art("contact"), mobilePosition: "65% center", ctaLabel: "Talk to the crew" });
  if (/help/.test(name)) return mobileMaster({ ...common, displayTitle: "Here to help", lead: "A little clarity. A lot more confidence.", image: "/img/client/first-chat", ctaLabel: "Find an answer" });
  if (/work with/.test(name)) return mobileMaster({ ...common, displayTitle: "Join the crew", lead: "Share what moves you.", image: "/img/client/ground-school.webp", ctaLabel: "Explore working with us" });
  if (/terms|privacy|cancellations|refund/.test(name)) return mobileMaster({ ...common, displayTitle: /privacy/.test(name) ? "Privacy" : /cancel|refund/.test(name) ? "Plan with care" : "The details", image: /privacy/.test(name) ? art("coast") : /cancel|refund/.test(name) ? "/img/adventures/trips-hero" : "/img/client/dropzone-plane.webp", compact: true, ctaLabel: "Read the details" });
  if (/blog|guides|stories/.test(name) || image?.includes("/blog/hero")) return { ...common, displayTitle: "Field notes", lead: "A little reading. A great adventure.", image: art("blog-journal"), imageSm: art("blog-journal-mobile"), variant: "journal", mobilePosition: "50% center", ctaLabel: "Read the guides" };
  if (/shop|gear/.test(name)) return mobileMaster({ ...common, displayTitle: "Gear up", lead: "Bring adventure with you.", image: art("shop"), mobilePosition: "85% center", ctaLabel: "Explore the shop" });
  if (/^learn$/.test(name) || image?.includes("/learn-hero")) return { ...common, displayTitle: "Start here", lead: "Your first step into adventure.", image: art("learn-lesson"), imageSm: art("learn-lesson-mobile"), variant: "lesson", mobilePosition: "50% center", ctaLabel: "Explore the courses" };
  if (/^adventures$|choose your adventure/.test(name)) return mobileMaster({ ...common, displayTitle: "Find your wild", lead: "Four ways to feel alive.", image: art("adventures"), mobilePosition: "72% center", ctaLabel: "Choose your adventure" });
  if (/dropzones|^destinations$/.test(name)) return mobileMaster({ ...common, displayTitle: "Out there", lead: "Extraordinary places. Real adventures.", image: "/img/client/dropzone", ctaLabel: "Explore destinations" });
  if (/book/.test(name) || image?.includes("book-hero")) return { ...common, displayTitle: "Make it happen", lead: "Your next story starts here.", image: art("book-island-v2"), imageSm: art("book-island-v2-mobile"), variant: "island", ctaLabel: "Find your adventure" };
  // Named adventure, country and destination pages retain appropriate imagery.
  if (image === "/img/adventures/skydiving-hero") return { ...common, image: art("skydiving"), mobilePosition: "85% center", ctaLabel: title.startsWith("Learn ") ? "Explore the courses" : "Discover more" };
  return { ...common, image, ctaLabel: title.startsWith("Learn ") ? "Explore the courses" : "Discover more" };
}
