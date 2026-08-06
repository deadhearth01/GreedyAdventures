import Image from "next/image";

const Block1 = () => {
  return (
    <>
      <div className="col-lg-5">
        <h2 className="text-30 fw-600">About Greedy Adventures</h2>
        <p className="mt-5">One jump changed everything. Now we run them.</p>
        <p className="text-dark-1 mt-60 lg:mt-40 md:mt-20">
          Greedy Adventures started with one tandem jump and a stubborn idea:
          that a first skydive should be affordable, properly safe, and
          organised by people who actually jump. We now run tandem experiences,
          AFF courses and group adventures across Thailand, Dubai, Nepal,
          Russia and Australia.
          <br />
          <br />
          Every jump is flown with USPA-certified instructors and gear that is
          checked before it leaves the ground. We handle the training, the
          paperwork and the nerves — you turn up, listen to the briefing, and
          step out of the door. No advance payment, no hidden extras.
        </p>
      </div>
      {/* End .col */}

      <div className="col-lg-6">
        {/* Generated for this slot — subject in the right two thirds so the
            text beside it has room. See docs/image-prompts.md. */}
        <Image
          width={675}
          height={525}
          src="/img/client/about-hero.jpg"
          alt="An instructor checking a harness before boarding"
          className="rounded-4 w-100"
        />
      </div>
      {/* End .col */}
    </>
  );
};

export default Block1;
