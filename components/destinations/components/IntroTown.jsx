const IntroTown = () => {
  return (
    <>
      <div className="col-xl-8">
        <p className="text-15 text-dark-1">
          Pattaya is our home dropzone and the reason most people book their
          first jump here. You exit at 13,000 ft with the Gulf of Thailand
          filling the whole horizon, freefall for around sixty seconds, then
          glide back over the coastline under canopy.
          <br />
          <br />
          The dropzone runs year round with USPA-certified instructors, a
          full safety briefing before every load, and gear checked on the
          ground before it goes anywhere near the aircraft. First-timers need
          no experience at all — you turn up, listen, and step out of the door.
          <br />
          <br />
          It is also where we run AFF and A-License courses. Students progress
          from tandem to supervised solo jumps on the same dropzone, with the
          same instructors, so nothing about the aircraft or the landing area
          is unfamiliar when it counts.
        </p>
        <a
          href="#"
          className="d-block text-14 fw-500 text-blue-1 underline mt-20"
        >
          Show More
        </a>
      </div>
      {/* End .col */}

      <div className="col-xl-4">
        <div className="relative d-flex ml-35 xl:ml-0">
          <img
            src="/img/client/tandem-sea-view.jpg"
            alt="image"
            className="col-12 rounded-4"
          />
          <div className="absolute d-flex justify-center items-end col-12 h-full z-1 px-35 py-20">
            <button className="button h-50 px-25 -blue-1 bg-white text-dark-1 text-14 fw-500 col-12">
              <i className="icon-eye text-18 mr-10" />
              See the dropzone on the map
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default IntroTown;
