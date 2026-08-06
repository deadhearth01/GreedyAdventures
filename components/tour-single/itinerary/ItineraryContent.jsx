"use client";

/* -----------------------------------------------------------------------------
 * The numbered "How the day runs" list on a product page.
 *
 * It now renders the `steps` it is given. Previously it held a hardcoded
 * four-step tandem-jump timeline and ignored its props, which is why an AFF
 * course page described a twenty-minute tandem briefing.
 *
 * Steps come from `itinerary_json` on the product, or `curriculum_json` on a
 * course. Each step is { title, text } and may carry an optional `image`.
 * -------------------------------------------------------------------------- */

import Image from "next/image";

import { img } from "@/data/catalog/_helpers";

const ItineraryContent = ({ steps = [] }) => {
  if (!steps.length) return null;

  return (
    <>
      {steps.map((step, index) => {
        const targetId = `itinerary_step_${index + 1}`;
        const picture = step.image?.file ? img(step.image.file) : null;

        return (
          <div className="col-12" key={step.title || index}>
            <div className="accordion__item">
              <div className="d-flex">
                <div className="accordion__icon size-40 flex-center bg-blue-2 text-blue-1 rounded-full">
                  <div className="text-14 fw-500">{index + 1}</div>
                </div>

                <div className="ml-20">
                  <div className="text-16 lh-15 fw-500">{step.title}</div>

                  {/* The first step is open so the panel is never all collapsed. */}
                  <div
                    className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                    id={targetId}
                    data-bs-parent="#itineraryContent"
                  >
                    <div className="pt-15 pb-15">
                      {picture && (
                        <Image
                          width={350}
                          height={160}
                          src={picture}
                          alt={step.image.alt || ""}
                          className="rounded-4 mt-15"
                        />
                      )}
                      <div className="text-14 lh-17 mt-15">{step.text}</div>
                    </div>
                  </div>

                  <div
                    className="accordion__button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${targetId}`}
                  >
                    <button className="d-block lh-15 text-14 text-blue-1 underline fw-500 mt-5">
                      See details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ItineraryContent;
