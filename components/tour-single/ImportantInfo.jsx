const ImportantInfo = ({ tour }) => {
  return (
    <div className="row x-gap-40 y-gap-40 justify-between pt-20">
      <div className="col-lg-4 col-md-6">
        <div className="fw-500 mb-10">Inclusions</div>
        <ul className="list-disc">
          {tour?.included?.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="col-lg-4 col-md-6">
        <div className="fw-500 mb-10">Reporting details</div>
        {/* The dropzone comes from the product — this used to say Pattaya on
            the Dubai and Nepal pages too. */}
        <div className="text-15">
          {tour?.location
            ? `Report at ${tour.location}. We confirm your slot time on WhatsApp the day before.`
            : "We confirm your reporting time on WhatsApp the day before."}
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="fw-500 mb-10">Know before you go</div>
        <ul className="list-disc">
          {tour?.snapshot?.map((item) => (
            <li key={item}>{item}</li>
          ))}
          <li>Minimum age 18, photo ID required</li>
          <li>Maximum weight 100 kg</li>
        </ul>
      </div>

      <div className="col-lg-4 col-md-6">
        <div className="fw-500 mb-10">Exclusions</div>
        <ul className="list-disc">
          {tour?.excluded?.map((item) => (
            <li key={item}>{item}</li>
          ))}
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
          {tour?.note && <li>{tour.note}</li>}
        </ul>
      </div>
    </div>
  );
};

export default ImportantInfo;
