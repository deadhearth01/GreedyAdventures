import SrollTop from "../components/common/ScrollTop";
import Haptics from "../components/common/Haptics";
import HeaderHeight from "../components/common/HeaderHeight";
import PageLoader from "../components/common/PageLoader";
import CacheWarmer from "../components/common/CacheWarmer";
import ClientProviders from "../components/common/ClientProviders";
import JsonLd from "../components/common/JsonLd";
import { organisationLd, websiteLd, SITE_URL } from "../lib/seo";
import { fontVariables } from "./fonts";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "swiper/css/effect-cards";
import "aos/dist/aos.css";
import "../styles/index.scss";
import "rc-slider/assets/index.css";

// Set so Open Graph image URLs resolve to absolute paths instead of localhost.
// TODO (client): change this to the live domain when it is registered.
export const metadata = {
  /* Every relative URL in a page's metadata — canonical, og:image, twitter
     image — is resolved against this. Without it they come out as
     http://localhost:3000/... in production. */
  metadataBase: new URL(SITE_URL),
  /* `template` means a page sets its own title and gets the suffix for free,
     and `default` covers anything that forgets. Before this, a page with no
     metadata of its own inherited a title about skydiving specifically — on a
     site that has sold four sports since the rebrand. */
  title: {
    default: "Greedy Adventures — skydiving, paragliding, diving, snowboarding",
    template: "%s",
  },
  description:
    "Tandem skydives and licence courses, paragliding in the Himalaya, diving on Koh Tao and snowboarding in Kashmir — booked on WhatsApp, paid on the day.",
  applicationName: "Greedy Adventures",
  /* Crawl and index everything, and let Google build its own snippets rather
     than truncating to 160 characters. `max-image-preview: large` is what
     turns a result into one with a photograph beside it. */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { telephone: true },
};

/* The bar renders over a dark photograph at the top of every page but the
   legal ones, so the phone's own chrome should match rather than sit as a
   white strip above it. */
export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#051036" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        {/* No <link> here on purpose. app/icon.svg is picked up by the App
            Router and the tag is emitted for us, with a content hash on the
            URL — which a hand-written link cannot have, and which is what lets
            a favicon change actually reach anyone who has already visited.

            The previous tag was `./favicon.ico`, resolved against the current
            path, so /adventures/skydiving-a1 asked for
            /adventures/favicon.ico and 404'd. Every nested route on the site
            logged a failed request. Deleting the file and letting the
            framework do it removes both problems at once. */}
      </head>
      {/* Browser extensions inject attributes onto <body> before React loads —
          ColorZilla adds cz-shortcut-listen, Grammarly adds its own — and each
          one trips a hydration mismatch warning that has nothing to do with our
          markup. This scopes the tolerance to that one element. */}
      <body suppressHydrationWarning>
        {/* WHO WE ARE, ONCE, FOR EVERY PAGE.
            Organization and WebSite are site-wide facts, so they belong in the
            layout rather than being repeated per route — and because they carry
            @id, everything else on the site (a product's seller, an article's
            publisher) can point at them by reference instead of restating the
            business on ninety pages. */}
        <JsonLd data={[organisationLd(), websiteLd()]} />

        <main>
          {/* First paint only, and it removes itself — see the component. It is
              rendered outside ClientProviders so it is not waiting on Lenis or
              AOS to initialise before it can leave. */}
          <PageLoader />
          <ClientProviders>
            {children}
            <SrollTop />
            {/* Touch feedback for the whole site, from one delegated listener.
                See components/common/Haptics. */}
            <Haptics />
            {/* Measures the bar and publishes --header-h, so everything that
                sticks below it is correct on any device. */}
            <HeaderHeight />
            {/* Pulls the rest of the site in behind the current page, once the
                current page has finished with the network. See the component —
                it does nothing on a metered or slow connection. */}
            <CacheWarmer />
          </ClientProviders>
        </main>
      </body>
    </html>
  );
}
