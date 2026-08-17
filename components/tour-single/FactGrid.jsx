import HandIcon from "@/components/icons/HandIcon";
import { iconForFact, splitFact } from "@/lib/factIcons";

/* -----------------------------------------------------------------------------
 * The facts, as tiles.
 *
 * This is the first thing under the gallery because it answers the question
 * people actually arrive with — how long does it take, how high, what does it
 * cost me in time and eligibility — before they have to read a paragraph.
 *
 * Tiles rather than a sentence list: each fact is a separate decision the
 * reader is making, and a row of labelled values can be scanned in one pass
 * where prose has to be read in order.
 * -------------------------------------------------------------------------- */

const FactGrid = ({ facts = [] }) => {
  if (!facts.length) return null;

  return (
    <div className="factGrid">
      {facts.map((fact) => {
        const { label, value } = splitFact(fact);
        return (
          <div className="factGrid__item" key={fact}>
            <HandIcon name={iconForFact(fact)} size={26} className="factGrid__icon" />
            <div className="factGrid__text">
              {/* A bare statement gets no label rather than an invented one. */}
              {label && <div className="factGrid__label">{label}</div>}
              <div className="factGrid__value">{value}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FactGrid;
