/* -----------------------------------------------------------------------------
 * FIND US ON INSTAGRAM
 *
 * This replaced "Our Instructors" on /about, which was the template's Team1
 * carousel filled with stock portraits of people who do not work here.
 *
 * WHY IFRAMES AND NOT THE BLOCKQUOTE SNIPPET
 *
 * Instagram's own snippet is a <blockquote class="instagram-media"> plus
 * //www.instagram.com/embed.js, and the script rewrites the blockquote into an
 * iframe after it loads. In an app-router page that means a client component, a
 * third-party script on every route it is mounted under, and a visible flash of
 * the unstyled placeholder markup — the grey skeleton with the fake avatar —
 * before the script gets round to it.
 *
 * The iframe below is the same thing the script would have produced, addressed
 * directly. No script, no client component, nothing to hydrate, and the reel is
 * the client's own live post rather than a copy that goes stale.
 *
 * ON HOVER-TO-PLAY: not possible with an embed, and worth writing down so it is
 * not attempted again. The iframe is instagram.com's document, cross-origin, so
 * the page cannot call play() on the video inside it — the same-origin policy
 * exists precisely to stop that. Playing on hover needs the mp4 hosted here,
 * which needs the files. The client asked for the embed instead.
 * -------------------------------------------------------------------------- */

import ScrollerNav from "@/components/common/ScrollerNav";

import { site } from "@/data/catalog";
import { instagramReels } from "@/data/instagramReels";

/** The client's Instagram, from the same place the footer's icons read it. */
const account =
  site.social?.find((s) => s.name === "Instagram")?.url ||
  "https://instagram.com/greedy_adventures";

/** "https://instagram.com/greedy_adventures" -> "@greedy_adventures" */
const handle = `@${account.replace(/\/+$/, "").split("/").pop()}`;

const InstagramWall = ({
  title = "Find us on Instagram",
  subtitle = "Reels from the plane, the door and the landing area",
  reels = instagramReels,
}) => {
  if (reels.length === 0) return null;

  /* Past three, the row wants a narrower column or the last one strands. */
  const wide = reels.length >= 4;

  return (
    <section className="layout-pt-lg layout-pb-lg">
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">{title}</h2>
              <p className="sectionTitle__text mt-5 sm:mt-0">{subtitle}</p>
            </div>
          </div>
        </div>

        {/* Arrows on a phone, where the reels become a scroll row — same
            control every other row on the site has. */}
        <div className="row justify-end sectionHead">
          <div className="col-auto">
            <div className="sectionHead__actions">
              <ScrollerNav targetId="reelRow" />
            </div>
          </div>
        </div>

        {/* Four across when there are four, three when there are three. A
            fixed col-lg-4 puts a fourth reel alone on a second row under three
            — the layout has to follow the count, not the other way round. */}
        <div className="row y-gap-30 justify-center pt-40 mobileScroller" id="reelRow">
          {reels.map((code) => (
            <div className={`${wide ? "col-xl-3 col-lg-4" : "col-lg-4"} col-md-6`} key={code}>
              {/* THE WHOLE TILE IS THE LINK, AND THE IFRAME IS SCENERY
                  An iframe is a separate scrolling document. Put the pointer
                  over one and the wheel goes to Instagram's page rather than to
                  ours, which on this site is worse than the usual version of
                  that annoyance: the page runs Lenis, so our scroll is
                  animated, and handing the wheel away mid-animation is what
                  made scrolling past this section stutter and stick.

                  `pointer-events: none` on the iframe hands the wheel back —
                  the embed becomes a picture as far as the pointer is
                  concerned. That also takes its click, so the anchor around it
                  puts the click back, on the whole tile rather than only on
                  Instagram's small "Watch on Instagram" target. */}
              <a
                className="igReel"
                href={`https://www.instagram.com/reel/${code}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch this reel on Instagram"
              >
                <div className="igReel__frame">
                  <iframe
                    src={`https://www.instagram.com/reel/${code}/embed/`}
                    title={`Greedy Adventures reel ${code}`}
                    /* Below the fold on /about, and each one pulls a video
                       player and its poster. Lazy is the difference between
                       this section costing nothing and costing megabytes. */
                    loading="lazy"
                    scrolling="no"
                    tabIndex={-1}
                    allow="encrypted-media; picture-in-picture"
                  />
                </div>
              </a>
            </div>
          ))}
        </div>

        <div className="row justify-center pt-40">
          <div className="col-auto">
            <a
              href={account}
              target="_blank"
              rel="noopener noreferrer"
              className="button px-40 h-60 -dark-1 bg-blue-1 text-white"
            >
              <i className="icon-instagram text-16 mr-15" aria-hidden="true" />
              Follow {handle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramWall;
