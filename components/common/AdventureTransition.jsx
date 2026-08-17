"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * The moment between picking an adventure and arriving at it.
 *
 * WHY THIS EXISTS
 *
 * Picking scuba over skydiving is the first real choice anyone makes on this
 * site, and it went unacknowledged: the card was clicked, nothing happened for
 * as long as the next page took, and then a different page was there. The
 * choice never felt like it landed.
 *
 * This gives the click somewhere to go. The adventure's own mark comes forward
 * on the colour of the page, holds for about a second, and the next page is
 * already loading underneath it. It costs a beat that was mostly being spent
 * waiting anyway, and it answers the only question a reader has in that beat —
 * did that work, and what did I pick.
 *
 * WHY IT IS NOT JUST A SPINNER
 *
 * A spinner says "something is happening". The parachute, the wing, the
 * regulator, the board each say "you picked this one" — so the pause carries
 * the confirmation instead of merely filling time.
 *
 * WHY IT IS PORTALLED
 *
 * These cards live inside a Swiper, and Swiper puts a transform on its wrapper
 * to slide. A transformed ancestor becomes the containing block for
 * `position: fixed` descendants, so an overlay rendered in place is fixed to
 * the carousel rather than to the window — it covered one slide instead of the
 * screen. Rendering it into <body> puts it outside every transform on the page.
 *
 * WHAT IT WILL NOT DO
 *
 * It never delays longer than the animation, and never blocks a keyboard user
 * or anyone who has asked for reduced motion — both go straight through. It is
 * a flourish on a navigation that would have happened anyway, so it must never
 * become the reason a page is slow to arrive.
 * -------------------------------------------------------------------------- */

const HOLD_MS = 1100;

export default function AdventureTransition({ icon, name, href, className, children }) {
  const router = useRouter();
  const [running, setRunning] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = useCallback(
    (event) => {
      // Let the browser do its own thing for new tabs and middle clicks.
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      setRunning(true);

      /* Start fetching immediately rather than after the animation. By the time
         the mark has finished, the next page is usually already there — the
         pause is spent on work, not instead of it. */
      router.prefetch?.(href);
      timer.current = setTimeout(() => router.push(href), HOLD_MS);
    },
    [href, router]
  );

  return (
    <>
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>

      {running &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="advTransition" role="status" aria-live="polite">
            <div className="advTransition__mark">
              <HandIcon name={icon} size={64} />
            </div>
            <p className="advTransition__label">{name}</p>
            <span className="advTransition__bar">
              <span className="advTransition__barFill" />
            </span>
          </div>,
          document.body
        )}
    </>
  );
}
