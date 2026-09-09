"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Server-rendered copy stays visible by default; only hydrated pages animate.
export default function HeroEntrance({ children, className, style }) {
  const ref = useRef(null);
  const pathname = usePathname();
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let frame;
    let observer;
    let timer;
    const start = () => {
      if (cancelled) return;
      observer?.disconnect();
      clearTimeout(timer);
      element.classList.remove("is-entering");
      frame = requestAnimationFrame(() => {
        if (!cancelled) element.classList.add("is-entering");
      });
    };
    const loader = document.querySelector(".pageLoader");
    if (loader && !loader.classList.contains("-done")) {
      observer = new MutationObserver(() => {
        if (loader.classList.contains("-done")) start();
      });
      observer.observe(loader, { attributes: true, attributeFilter: ["class"] });
      timer = setTimeout(start, 1100);
    } else start();
    return () => {
      cancelled = true;
      observer?.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      element.classList.remove("is-entering");
    };
  }, [pathname]);
  return <section ref={ref} className={className} style={style}>{children}</section>;
}
