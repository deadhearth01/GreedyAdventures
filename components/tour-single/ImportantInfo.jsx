const ImportantInfo = () => {
  return (
    <div className="row x-gap-40 y-gap-40 justify-between pt-20">
      <div className="col-lg-4 col-md-6">
        <div className="fw-500 mb-10">Inclusions</div>
        <ul className="list-disc">
          <li>Tandem jump from 13,000 ft with a USPA-certified instructor</li>
          <li>Full safety briefing and gear fitting</li>
          <li>Handy-cam video and high-resolution photos</li>
          <li>Certificate of completion</li>
        </ul>
      </div>

      <div className="col-lg-4 col-md-6">
        <div className="fw-500 mb-10">Reporting details</div>
        <div className="text-15">
          Report at the Sea View Dropzone, Pattaya. Loads run from 7.30 am until
          sunset — we confirm your slot time on WhatsApp the day before.
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="fw-500 mb-10">Know before you go</div>
        <ul className="list-disc">
          <li>At the dropzone: 3–4h</li>
          <li>Minimum age 18, photo ID required</li>
          <li>Maximum weight 100 kg</li>
          <li>No advance payment — pay on the day</li>
        </ul>
      </div>

      <div className="col-lg-4 col-md-6">
        <div className="fw-500 mb-10">Exclusions</div>
        <ul className="list-disc">
          <li>Hotel pick-up and drop-off</li>
          <li>Food and drinks</li>
          <li>Personal cameraman (VIP package only)</li>
        </ul>
      </div>

      <div className="col-12">
        <div className="fw-500 mb-10">Additional information</div>
        <ul className="list-disc">
          <li>Confirmation is sent on WhatsApp once your date is held</li>
          <li>
            Wear comfortable clothes and trainers — no sandals, slip-ons or
            loose jewellery on the aircraft
          </li>
          <li>
            Jumps run on wind and cloud conditions. If a load is held you wait
            for the next window that day, or move to another date free of charge
          </li>
          <li>
            Tell us in advance about any heart condition, recent surgery,
            pregnancy or shoulder/back injury so we can advise you properly
          </li>
          <li>Alcohol in the last 12 hours means you cannot jump</li>
        </ul>
      </div>
    </div>
  );
};

export default ImportantInfo;
