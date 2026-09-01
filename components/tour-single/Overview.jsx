/* -----------------------------------------------------------------------------
 * What the experience actually is.
 *
 * Stripped back to two things: the paragraph, and the highlights. It used to
 * also carry the briefing languages, the cancellation policy and a full copy of
 * the inclusions and exclusions — all four of which appear elsewhere on the
 * page. Languages and cancellation are facts, so they belong in the fact grid
 * at the top; inclusions have their own section.
 *
 * The highlights are the emotional half of the pitch and the inclusions are the
 * factual half. Keeping them apart lets someone skim the reasons to want this
 * without wading through what is in the box.
 *
 * STACKED, NOT SIDE BY SIDE.
 * These were two columns — the paragraph on the left, the highlights on the
 * right. Two things were wrong with that and only one of them was fixable by
 * changing the split:
 *
 *   The columns are different lengths and always will be. The overview is one
 *   paragraph and the highlights are four one-line bullets, so whichever is
 *   shorter leaves a block of empty page beside it — and because the row
 *   stretches, that hole is inside the section rather than after it.
 *
 *   Side by side, the highlights read as an aside. They are not: they are the
 *   argument for this package over the two next to it, and they are the part of
 *   the section most likely to be the reason someone books. Underneath the
 *   paragraph, at full width, they are the thing you arrive at rather than the
 *   thing in the margin.
 *
 * Full width also lets each bullet sit on one line instead of wrapping in a
 * 600px column, which is what turns four bullets into eight lines of text.
 * -------------------------------------------------------------------------- */

import HandIcon from "@/components/icons/HandIcon";
import { pointIcon } from "@/lib/pointIcon";

const Overview = ({ tour }) => (
  <div className="row y-gap-40">
    {tour?.overview && (
      <div className="col-12">
        {/* A measure, not the full 1296px of the container. Prose set edge to
            edge on a wide screen runs to about 180 characters a line, which is
            three times what anyone reads comfortably — the eye loses the start
            of the next line. The bullets below are short and take the full
            width; only the paragraph needs holding back. */}
        <p className="detailProse">{tour.overview}</p>
      </div>
    )}

    {tour?.highlights?.length > 0 && (
      <div className="col-12">
        {/* The sub-headings on this page carry a mark for the same reason the
            section headings do — see the note on Section in _DetailPage. This
            one is a thumbs-up because the list under it is the only part of the
            page written as opinion rather than fact. */}
        <h4 className="subHead">
          <HandIcon name="thumbsUp" size={24} className="subHead__icon" />
          <span>Why people pick this one</span>
        </h4>
        <ul className="factList factList--tree">
          {tour.highlights.map((item) => (
            <li className="factList__row" key={item}>
              <span className="factList__mark">
                <HandIcon
                  name={pointIcon(item) || "solidCheck"}
                  size={pointIcon(item) ? 24 : 14}
                  className={pointIcon(item) ? undefined : "factList__tick"}
                />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

export default Overview;
