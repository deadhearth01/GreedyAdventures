const Address = () => {
  const addressContent = [
    {
      id: 1,
      colClass: "col-lg-3",
      title: "Address",
      content: (
        <>Sea View Dropzone, Pattaya, Chonburi 20150, Thailand.</>
      ),
    },
    {
      id: 2,
      colClass: "col-auto",
      title: "WhatsApp Booking",
      content: (
        <>
          <a href="https://wa.me/919535768554">+91 95357 68554</a>
        </>
      ),
    },
    {
      id: 3,
      colClass: "col-auto",
      title: "Prefer email?",
      content: (
        <>
          {" "}
          <a href="mailto:hello@greedyadventures.com">hello@greedyadventures.com</a>
        </>
      ),
    },
  ];
  return (
    <>
      {addressContent.map((item) => (
        <div className={`${item.colClass}`} key={item.id}>
          <div className="text-14 text-light-1">{item.title}</div>
          <div className="text-18 fw-500 mt-10">{item.content}</div>
        </div>
      ))}
    </>
  );
};

export default Address;
