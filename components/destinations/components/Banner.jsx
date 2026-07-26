const Banner = () => {
  return (
    <div className="col-12">
      <div className="relative d-flex">
        <img
          src="/img/client/dest-thailand.jpg"
          alt="image"
          className="col-12 rounded-4"
          style={{ minHeight: " 300px" }}
        />
        <div className="absolute z-2 px-50 py-60 md:py-20 md:px-30">
          <h1 className="text-50 fw-600 text-white lg:text-40 md:text-30">
            Explore Pattaya
          </h1>
          <div className="text-white">
            Sea-view jumps, packages and dropzone guides in Pattaya, Thailand
          </div>
        </div>
        <div className="absolute d-flex justify-end items-end col-12 h-full z-1 px-10 py-10">
          <button className="button -md -blue-1 bg-white text-dark-1 text-14 fw-500">
            See All Photos
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
