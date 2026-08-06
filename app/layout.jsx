import SrollTop from "../components/common/ScrollTop";
import ClientProviders from "../components/common/ClientProviders";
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="./favicon.ico" />
      </head>
      <body>
        <main>
          <ClientProviders>
            {children}
            <SrollTop />
          </ClientProviders>
        </main>
      </body>
    </html>
  );
}
