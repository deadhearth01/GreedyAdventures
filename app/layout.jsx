import SrollTop from "../components/common/ScrollTop";
import Haptics from "../components/common/Haptics";
import HeaderHeight from "../components/common/HeaderHeight";
import ClientProviders from "../components/common/ClientProviders";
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
  metadataBase: new URL("https://greedyadventures.com"),
  title: "Greedy Adventures - Skydiving Experiences",
  description:
    "Tandem skydives, AFF courses and solo progression with Greedy Adventures — sea-view jumps from 13,000 ft.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        <link rel="icon" href="./favicon.ico" />
      </head>
      {/* Browser extensions inject attributes onto <body> before React loads —
          ColorZilla adds cz-shortcut-listen, Grammarly adds its own — and each
          one trips a hydration mismatch warning that has nothing to do with our
          markup. This scopes the tolerance to that one element. */}
      <body suppressHydrationWarning>
        <main>
          <ClientProviders>
            {children}
            <SrollTop />
            {/* Touch feedback for the whole site, from one delegated listener.
                See components/common/Haptics. */}
            <Haptics />
            {/* Measures the bar and publishes --header-h, so everything that
                sticks below it is correct on any device. */}
            <HeaderHeight />
          </ClientProviders>
        </main>
      </body>
    </html>
  );
}
