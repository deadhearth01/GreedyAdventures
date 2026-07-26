import Image from "next/image";

const HelpBlock = () => {
  const helpBlockContent = [
    {
      id: 1,
      icon: "/img/pages/help/icons/1.svg",
      title: "Booking your jump",
      text: `Hold a date on WhatsApp, what we need from you, and how confirmation works.`,
    },
    {
      id: 2,
      icon: "/img/pages/help/icons/2.svg",
      title: "Payment & receipts",
      text: `No advance payment. What you pay at the dropzone and how to get an invoice.`,
    },
    {
      id: 3,
      icon: "/img/pages/help/icons/3.svg",
      title: "Changes, weather & refunds",
      text: `Moving your date, what happens on a weather hold, and our cancellation terms.`,
    },
    {
      id: 4,
      icon: "/img/pages/help/icons/4.svg",
      title: "Age, weight & health",
      text: `The limits we have to work to, and the conditions you must tell us about.`,
    },
    {
      id: 5,
      icon: "/img/pages/help/icons/5.svg",
      title: "On the day of your jump",
      text: `When to arrive, what to wear, and how the briefing and load order run.`,
    },
    {
      id: 6,
      icon: "/img/pages/help/icons/6.svg",
      title: "Courses & licences",
      text: `AFF, A-License and what carries over if you have jumped before.`,
    },
  ];
  return (
    <>
      {helpBlockContent.map((item) => (
        <div className="col-lg-4 col-md-6" key={item.id}>
          <div className="bg-blue-1-05 rounded-4 px-50 py-40">
            <div className="size-70 bg-white rounded-full flex-center">
              <Image width={30} height={30} src={item.icon} alt="icon" />
            </div>
            <div className="mt-24">
              <div className="text-18 fw-500">{item.title}</div>
              <p className="mt-5">{item.text}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default HelpBlock;
