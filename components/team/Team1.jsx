"use client";

/* -----------------------------------------------------------------------------
 * The instructor cards on the About page.
 *
 * A plain grid rather than a carousel. With five people it fits on one row on
 * desktop, and the carousel's pagination dots were being drawn on top of the
 * names underneath each photo.
 * -------------------------------------------------------------------------- */

import Image from "next/image";

import teamData from "../../data/teamData";

const Team1 = () => (
  <div className="row y-gap-30">
    {teamData.map((member, i) => (
      <div
        className="col-lg-3 col-md-4 col-6"
        key={member.id}
        data-aos="fade"
        data-aos-delay={i * 100}
      >
        <div className="ratio ratio-3:4 rounded-4 overflow-hidden">
          <Image
            width={234}
            height={300}
            src={member.img}
            alt={member.name}
            className="img-ratio"
          />
        </div>
        <div className="mt-15">
          <div className="text-18 lh-15 fw-500">{member.name}</div>
          <div className="text-14 lh-15 text-light-1 mt-5">
            {member.designation}
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default Team1;
