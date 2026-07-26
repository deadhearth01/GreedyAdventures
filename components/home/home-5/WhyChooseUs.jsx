import Image from "next/image";

const WhyChooseUs = () => {
  const expertContent = [
    {
      id: 1,
      icon: "/img/featureIcons/1/1.svg",
      title: "USPA-Certified Instructors",
      text: `Every jump is led by a licensed instructor with thousands of jumps logged.`,
    },
    {
      id: 2,
      icon: "/img/featureIcons/1/2.svg",
      title: "Book On WhatsApp In Minutes",
      text: `Message us, pick your date, pay at the dropzone. No advance payment needed.`,
    },
    {
      id: 3,
      icon: "/img/featureIcons/1/3.svg",
      title: "First-Timers Welcome",
      text: `No experience required. We handle the training, the gear and the exit.`,
    },
  ];

  return (
    <>
      <div className="section-bg__item -right -image col-5 md:mb-60 sm:mb-40">
        <Image
          width={450}
          height={350}
          src="/img/client/belly-formation.jpg"
          alt="image"
        />
      </div>
      {/* End right video popup icon with image */}

      <div className="container">
        <div className="row">
          <div className="col-xl-4 col-md-7">
            <h2 className="text-30 fw-600">Why jump with us</h2>
            <p className="mt-5">
              Thrill you will remember, safety you can check
            </p>
            <div className="row y-gap-30 pt-60 md:pt-40">
              {expertContent.map((item) => (
                <div className="col-12" key={item.id}>
                  <div className="d-flex pr-30">
                    <Image
                      width={50}
                      height={50}
                      className="size-50"
                      src={item.icon}
                      alt="image"
                    />
                    <div className="ml-15">
                      <h4 className="text-18 fw-500">{item.title}</h4>
                      <p className="text-15 mt-10">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* End left local expert content */}
    </>
  );
};

export default WhyChooseUs;
