const Overview = () => {
  return (
    <>
      <div className="row x-gap-40 y-gap-40">
        <div className="col-12">
          <h3 className="text-22 fw-500">Overview</h3>

          <p className="text-dark-1 text-15 mt-20">
            You exit at 13,000 feet over the Gulf of Thailand, freefall for
            around sixty seconds at roughly 200 km/h, then fly back over the
            coastline under canopy for a five to seven minute glide. On a tandem
            you are harnessed to a USPA-certified instructor who handles the
            exit, the freefall and the landing — no experience is needed. The
            day starts with a briefing and gear fitting on the ground, and you
            leave with video and photos of the whole thing.
          </p>

          <a
            href="#"
            className="d-block text-14 text-blue-1 fw-500 underline mt-10"
          >
            Show More
          </a>
        </div>

        <div className="col-md-6">
          <h5 className="text-16 fw-500">Briefing languages</h5>
          <div className="text-15 mt-10">
            English, Hindi, Thai, Russian
          </div>
        </div>

        <div className="col-md-6">
          <h5 className="text-16 fw-500">Cancellation policy</h5>
          <div className="text-15 mt-10">
            No advance payment. Cancel or move your date free of charge up to
            24 hours before your slot, and weather holds are always rescheduled
            at no cost.
          </div>
        </div>

        <div className="col-12">
          <h5 className="text-16 fw-500">Highlights</h5>
          <ul className="list-disc text-15 mt-10">
            <li>Exit at 13,000 ft with the Gulf of Thailand on the horizon</li>
            <li>About 60 seconds of freefall, then a 5–7 minute canopy flight</li>
            <li>USPA-certified instructor and gear checked before every load</li>
            <li>Great for first-timers — no experience or training required</li>
          </ul>
        </div>
      </div>

      <div className="mt-40 border-top-light">
        <div className="row x-gap-40 y-gap-40 pt-40">
          <div className="col-12">
            <h3 className="text-22 fw-500">What&lsquo;s Included</h3>

            <div className="row x-gap-40 y-gap-40 pt-20">
              <div className="col-md-6">
                <div className="text-dark-1 text-15">
                  <i className="icon-check text-10 mr-10"></i> Tandem jump from
                  13,000 ft with a USPA-certified instructor
                </div>
                <div className="text-dark-1 text-15">
                  <i className="icon-check text-10 mr-10"></i> Full safety
                  briefing, gear and harness fitting
                </div>
                <div className="text-dark-1 text-15">
                  <i className="icon-check text-10 mr-10"></i> Handy-cam video,
                  photos and certificate of completion
                </div>
              </div>

              <div className="col-md-6">
                <div className="text-dark-1 text-15">
                  <i className="icon-close text-green-2 text-10 mr-10"></i> Food
                  and drinks
                </div>
                <div className="text-dark-1 text-15">
                  <i className="icon-close text-green-2 text-10 mr-10"></i>{" "}
                  Hotel transfers to the dropzone
                </div>
                <div className="text-dark-1 text-15">
                  <i className="icon-close text-green-2 text-10 mr-10"></i>{" "}
                  Personal cameraman (included on the VIP package only)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
