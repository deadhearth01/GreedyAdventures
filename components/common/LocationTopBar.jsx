import Link from "next/link";

const LocationTopBar = () => {
  return (
    <section
      data-aos="fade"
      className="d-flex items-center py-15 border-top-light"
    >
      <div className="container">
        <div className="row y-gap-10 items-center justify-between">
          <div className="col-auto">
            <div className="row x-gap-10 y-gap-5 items-center text-14 text-light-1">
              <div className="col-auto">
                <Link href="/">Home</Link>
              </div>
              <div className="col-auto">
                <div>&gt;</div>
              </div>
              <div className="col-auto">
                <Link href="/destinations">Dropzones</Link>
              </div>
              <div className="col-auto">
                <div>&gt;</div>
              </div>
              <div className="col-auto">
                <div className="text-dark-1">Pattaya, Thailand</div>
              </div>
            </div>
          </div>
          <div className="col-auto">
            <Link href="/tour-list-v1" className="text-14 text-light-1">
              Sea View Dropzone: jumps from 13,000 ft
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationTopBar;
