"use client";

import Aos from "aos";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import { store } from "../../store/store";
import SmoothScroll from "./SmoothScroll";
import { CurrencyProvider } from "./CurrencyProvider";

export default function ClientProviders({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      require("bootstrap/dist/js/bootstrap");
    }
  }, []);

  useEffect(() => {
    Aos.init({
      /* 1200ms was the template's default and it applies to every element on
         the site carrying data-aos — which is most sections. An entrance that
         takes over a second is past the point where it reads as motion and
         into the range where it reads as the page being slow to arrive; the
         longest step on our own scale is --dur-slow at 500ms, for emphasis
         moments. This is an entrance, so it takes that.

         AOS wants a number, not a var(), so 500 has to be repeated here rather
         than read from the token. */
      duration: 500,
      easing: "ease-out-quart",
      /* An element that has arrived has arrived. Replaying entrances on the way
         back up a page is the single most common way a site with animation
         starts to feel like it is fighting the reader. */
      once: true,
      /* Fire slightly before the element reaches the fold, so the motion has
         finished by the time it is properly in view rather than starting then. */
      offset: 80,
    });
  }, []);

  // Trigger AOS refresh when the user navigates between pages
  useEffect(() => {
    Aos.refresh();

    // In highly dynamic pages (like home_3), Swiper carousels and Next.js Image
    // components take a fraction of a second to fully render their true heights.
    // If AOS calculates the triggers before this, bottom sections get stuck hidden.
    const timeout = setTimeout(() => {
      Aos.refresh();
    }, 500);

    return () => clearTimeout(timeout);
  }, [pathname]);

  return (
    <Provider store={store}>
      <SmoothScroll />
      {/* Wraps everything, because a price can appear on any page and the
          footer's switcher has to reach all of them. */}
      <CurrencyProvider>{children}</CurrencyProvider>
    </Provider>
  );
}
