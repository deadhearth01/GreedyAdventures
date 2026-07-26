const Counter = () => {
  const blockContent = [
    {
      id: 1,
      number: "8",
      meta: "Dropzones",
      hasUnit: "",
      delayAnim: "100",
    },
    {
      id: 2,
      number: "12",
      meta: "Years flying",
      hasUnit: "",
      delayAnim: "200",
    },
    {
      id: 3,
      number: "25",
      meta: "Jumps logged",
      hasUnit: "K+",
      delayAnim: "300",
    },
    {
      id: 4,
      number: "100%",
      meta: "Safety record",
      hasUnit: "",
      delayAnim: "400",
    },
  ];
  return (
    <>
      {blockContent.map((item) => (
        <div
          className="col-xl-3 col-6"
          key={item.id}
          data-aos="fade"
          data-aos-delay={item.delayAnim}
        >
          <div className="text-40 lg:text-30 lh-13 fw-600">
            {item.number}
            {item.hasUnit}
          </div>
          <div className="text-14 lh-14 text-light-1 mt-5">{item.meta}</div>
        </div>
      ))}
    </>
  );
};

export default Counter;
