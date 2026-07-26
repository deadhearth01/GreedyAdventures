const Faq = () => {
  const faqContent = [
    {
      id: 1,
      collapseTarget: "One",
      title: "Do I need any experience to do a tandem jump?",
      content: `None at all. On a tandem you are harnessed to a USPA-certified instructor who handles the exit, the freefall and the landing. You get a full briefing on the ground first — around 20 minutes — and that is all the preparation you need.`,
    },
    {
      id: 2,
      collapseTarget: "Two",
      title: "What are the age and weight limits?",
      content: `You must be 18 or older with valid ID. The weight limit is 100 kg for tandem jumps, and we ask that your weight is proportional to your height for harness fit. If you are close to the limit, message us before booking and we will confirm.`,
    },
    {
      id: 3,
      collapseTarget: "Three",
      title: "Do I have to pay in advance?",
      content: `No. Send us your preferred date on WhatsApp and we will hold your slot. You pay at the dropzone on the day of the jump.`,
    },
    {
      id: 4,
      collapseTarget: "Four",
      title: "What happens if the weather is bad?",
      content: `Jumps run on wind and cloud conditions, not the clock. If a load is held, you wait for the next window the same day, or we move you to another date at no cost. We never jump in unsafe conditions.`,
    },
    {
      id: 5,
      collapseTarget: "Five",
      title: "How long does the whole thing take?",
      content: `Budget three to four hours at the dropzone. That covers check-in, the safety briefing, gear fitting, the flight to altitude, the jump itself, and collecting your video and photos afterwards.`,
    },
  ];
  return (
    <>
      {faqContent.map((item) => (
        <div className="col-12" key={item.id}>
          <div className="accordion__item px-20 py-20 border-light rounded-4">
            <div
              className="accordion__button d-flex items-center"
              data-bs-toggle="collapse"
              data-bs-target={`#${item.collapseTarget}`}
            >
              <div className="accordion__icon size-40 flex-center bg-light-2 rounded-full mr-20">
                <i className="icon-plus" />
                <i className="icon-minus" />
              </div>
              <div className="button text-dark-1 text-start">{item.title}</div>
            </div>
            {/* End accordion button */}

            <div
              className="accordion-collapse collapse"
              id={item.collapseTarget}
              data-bs-parent="#Faq1"
            >
              <div className="pt-15 pl-60">
                <p className="text-15">{item.content}</p>
              </div>
            </div>
            {/* End accordion conent */}
          </div>
        </div>
      ))}
    </>
  );
};

export default Faq;
