const CallToActions = () => {
  return (
    <section className="layout-pt-md layout-pb-lg">
      <div className="container">
        <div className="row y-gap-20 justify-between items-end">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">Ready for your first jump?</h2>
              <p className="text-dark-1 sectionTitle__text mt-5 sm:mt-0">
                Tell us your dates on WhatsApp and we will hold your slot. No
                advance payment needed.
              </p>
            </div>
          </div>
          {/* End .col */}

          <div className="col-auto">
            <div className="row x-gap-20 y-gap-20">
              <div className="col-auto">
                <a
                  href="https://wa.me/919535768554"
                  target="_blank"
                  rel="noopener"
                  className="button px-40 h-60 -white bg-blue-1 text-white"
                >
                  Book a Jump
                  <i className="icon-arrow-top-right ml-10" />
                </a>
              </div>
              {/* End col */}
              <div className="col-auto">
                <a
                  href="/contact"
                  className="button px-40 h-60 -outline-blue-1 text-blue-1"
                >
                  Talk To Us
                  <i className="icon-arrow-top-right ml-10" />
                </a>
              </div>
            </div>
          </div>
          {/* End .col */}
        </div>
        {/* End .row */}
      </div>
      {/* End .container */}
    </section>
  );
};

export default CallToActions;
