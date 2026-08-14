/* -----------------------------------------------------------------------------
 * Homepage section 9 — "Trust and support" from the client's plan.
 * The three reasons and the photograph come from data/catalog/homepage.js.
 * -------------------------------------------------------------------------- */

import Image from "next/image";

import HandIcon from "@/components/icons/HandIcon";
import { whyChooseUs, sections } from "@/data/catalog/homepage";
import { img } from "@/data/catalog/_helpers";

const WhyChooseUs = () => {
  const section = sections.find((s) => s.id === "trust");

  return (
    <>
      <div className="section-bg__item -right -image col-5 md:mb-60 sm:mb-40">
        <Image
          width={450}
          height={350}
          src={img(whyChooseUs.image?.file)}
          alt={whyChooseUs.image?.alt || ""}
        />
      </div>

      <div className="container">
        <div className="row">
          <div className="col-xl-4 col-md-7">
            <h2 className="text-30 fw-600">{section?.title}</h2>
            <p className="mt-5">{section?.subtitle}</p>

            <div className="row y-gap-30 pt-60 md:pt-40">
              {whyChooseUs.reasons.map((reason) => (
                <div className="col-12" key={reason.id}>
                  <div className="d-flex pr-30">
                    <HandIcon
                      name={reason.icon}
                      size={44}
                      className="text-blue-1 flex-shrink-0"
                    />
                    <div className="ml-15">
                      <h4 className="text-18 fw-500">{reason.title}</h4>
                      <p className="text-15 mt-10">{reason.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyChooseUs;
