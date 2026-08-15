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
 * -------------------------------------------------------------------------- */

const Overview = ({ tour }) => (
  <div className="row x-gap-40 y-gap-30">
    {tour?.overview && (
      <div className="col-lg-7">
        <p className="text-dark-1 text-15 lh-19">{tour.overview}</p>
      </div>
    )}

    {tour?.highlights?.length > 0 && (
      <div className="col-lg-5">
        <h4 className="text-16 fw-500 mb-15">Why people pick this one</h4>
        <ul className="factList">
          {tour.highlights.map((item) => (
            <li className="factList__row" key={item}>
              <i className="icon-check text-10 factList__tick" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

export default Overview;
