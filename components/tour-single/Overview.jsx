const Overview = ({ tour }) => {
  return (
    <>
      <div className="row x-gap-40 y-gap-40">
        <div className="col-12">
          <h3 className="text-22 fw-500">Overview</h3>

          <p className="text-dark-1 text-15 mt-20">{tour?.overview}</p>
        </div>

        <div className="col-md-6">
          <h5 className="text-16 fw-500">Briefing languages</h5>
          <div className="text-15 mt-10">English, Hindi, Thai, Russian</div>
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
            {tour?.highlights?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-40 border-top-light">
        <div className="row x-gap-40 y-gap-40 pt-40">
          <div className="col-12">
            <h3 className="text-22 fw-500">What&lsquo;s Included</h3>

            <div className="row x-gap-40 y-gap-40 pt-20">
              <div className="col-md-6">
                {tour?.included?.map((item) => (
                  <div className="text-dark-1 text-15" key={item}>
                    <i className="icon-check text-10 mr-10"></i> {item}
                  </div>
                ))}
              </div>

              <div className="col-md-6">
                {tour?.excluded?.map((item) => (
                  <div className="text-dark-1 text-15" key={item}>
                    <i className="icon-close text-green-2 text-10 mr-10"></i>{" "}
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {tour?.note && (
              <div className="text-15 text-light-1 mt-20">{tour.note}</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
