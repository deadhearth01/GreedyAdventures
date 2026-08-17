import HandIcon from "@/components/icons/HandIcon";

/* -----------------------------------------------------------------------------
 * How the day (or the week) runs.
 *
 * WHAT THIS REPLACED
 *
 * An accordion in a narrow left column beside a map that filled two thirds of
 * the row. The map was the same generic tile set on every product, showed a
 * location the page had already named twice, and took more space than the
 * itinerary it was supposedly illustrating. The steps themselves were collapsed
 * behind "See details", so the one thing a reader wants from this section —
 * what actually happens, in order — was the part you had to click to see.
 *
 * It is a timeline now, open by default. The order is the content, so the
 * layout is the order: a line down the page with a marker per step.
 *
 * WHY EACH STEP HAS ITS OWN MARK
 *
 * A column of identical numbered dots tells you there are six steps. A column
 * where one is a plane, one is a canopy and one is a certificate lets someone
 * skim the shape of the day without reading it — which is what people do first,
 * and what a wall of paragraphs prevents.
 * -------------------------------------------------------------------------- */

/* Matched on what the step says. Ordered most specific first: "gear check"
   should be the clipboard rather than the parachute it also mentions. */
const STEP_RULES = [
  [/arriv|pick.?up|transfer|check.?in|land at|meet/i, "pin"],
  [/brief|ground school|theory|classroom|debrief|lesson|training/i, "clipboard"],
  [/gear|kit|fitting|equipment|pack|rig/i, "shield"],
  [/medical|health|fitness|paperwork|form|waiver/i, "health"],
  [/board|climb|take.?off|flight to|to altitude|aircraft|plane/i, "paraglider"],
  [/jump|exit|freefall|canopy|tandem|skydive/i, "parachute"],
  [/dive|underwater|reef|snorkel|water session|pool|confined/i, "regulator"],
  [/ride|slope|piste|powder|snow|gondola|lift/i, "snowboarding"],
  [/fly|launch|thermal|cross.?country|glide/i, "paraglider"],
  [/exam|test|assessment|licence|license|certificat|graduat/i, "licence"],
  [/photo|video|footage|film/i, "camera"],
  [/depart|home|final|last morning|farewell/i, "calendar"],
  [/rest|free|evening|dinner|social/i, "people"],
];

const iconForStep = (step) => {
  const text = `${step?.title || ""} ${step?.text || ""}`;
  const rule = STEP_RULES.find(([pattern]) => pattern.test(text));
  return rule ? rule[1] : "timer";
};

const Itinerary = ({ steps = [] }) => {
  if (!steps.length) return null;

  return (
    <ol className="runSheet">
      {steps.map((step, i) => (
        <li className="runSheet__step" key={step.title || i}>
          <div className="runSheet__marker">
            <HandIcon name={iconForStep(step)} size={26} />
          </div>

          <div className="runSheet__body">
            <h4 className="runSheet__title">{step.title}</h4>
            {step.text && <p className="runSheet__text">{step.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Itinerary;
