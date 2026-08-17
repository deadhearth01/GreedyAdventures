"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

import HandIcon from "@/components/icons/HandIcon";
import { stats } from "@/data/catalog/homepage";

/* -----------------------------------------------------------------------------
 * The numbers strip.
 *
 * Figures come from data/catalog/homepage.js → stats. Three of the four are
 * counted out of the database by the content script, so they stay true as the
 * catalogue grows.
 *
 * WHY THEY COUNT UP
 *
 * A number that lands already finished is just text. Watching it climb makes
 * the reader wait a beat on it, and the beat is the point — these four figures
 * are the only place on the page that says how big this is. It also gives the
 * eye somewhere to go when the strip scrolls into view, which is otherwise the
 * flattest band on the homepage.
 *
 * The count runs once, on first sight. Re-running it every time the strip
 * scrolls back into view turns a nice touch into a twitch.
 * -------------------------------------------------------------------------- */

const Stat = ({ item, index }) => {
  const ref = useRef(null);
  const value = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView || !value.current) return;

    const target = Number(String(item.number).replace(/,/g, ""));
    // Anything that is not a plain number — a range, a word — is printed as it
    // was rather than animated into nonsense.
    if (!Number.isFinite(target)) {
      value.current.textContent = item.number;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      value.current.textContent = item.number;
      return;
    }

    const controls = animate(0, target, {
      // Long enough to read as counting, short enough that nobody waits for it.
      duration: 1.4,
      delay: index * 0.08,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (!value.current) return;
        /* Rounded on every frame and formatted the same way the source string
           was, so "13,000" counts through separators instead of flickering
           between "13000" and "13,000" at the end. */
        value.current.textContent = Math.round(latest).toLocaleString("en-US");
      },
    });

    return () => controls.stop();
  }, [inView, item.number, index]);

  return (
    <div className="col-xl-3 col-6" ref={ref}>
      <div className="statTile">
        {item.icon && (
          <HandIcon name={item.icon} size={30} className="statTile__icon" />
        )}
        <div className="statTile__value">
          {/* Starts at 0 rather than at the final figure: if the animation
              never runs the effect above writes the real value in, and if it
              does run the reader sees it climb from the bottom. */}
          <span ref={value}>0</span>
          {item.unit}
        </div>
        <div className="statTile__label">{item.label}</div>
      </div>
    </div>
  );
};

const Counter3 = () => (
  <>
    {stats.items.map((item, i) => (
      <Stat key={item.id} item={item} index={i} />
    ))}
  </>
);

export default Counter3;
