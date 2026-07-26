const ContactInfo = () => {
  const contactContent = [
    {
      id: 1,
      title: "WhatsApp Booking",
      action: "tel:+919535768554",
      text: "+91 95357 68554",
    },
    {
      id: 2,
      title: "Prefer email?",
      action: "mailto:hello@greedyadventures.com",
      text: "hello@greedyadventures.com",
    },
  ];
  return (
    <>
      {contactContent.map((item) => (
        <div className="mt-30" key={item.id}>
          <div className="mt-30">
            <div className="text-14 mt-30">{item.title}</div>
            <a href="#" className="text-18 fw-500 mt-5">
              {item.text}
            </a>
          </div>
        </div>
      ))}
    </>
  );
};

export default ContactInfo;
