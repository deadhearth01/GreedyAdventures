import Image from "next/image";
import Link from "next/link";

const Slights = () => {
  const slightContent = [
    {
      id: 1,
      img: "/img/client/aerial-2.jpg",
      title: "Koh Larn & the Gulf",
      text: `The island chain sits right under the exit point — on a clear load you can see the reefs from 13,000 ft.`,
      delayAnimation: "100",
    },
    {
      id: 2,
      img: "/img/client/thailand.jpg",
      title: "The Pattaya coastline",
      text: `Twelve kilometres of beach curving north, in view for most of the canopy flight.`,
      delayAnimation: "200",
    },
    {
      id: 3,
      img: "/img/client/aerial-3.jpg",
      title: "Silverlake vineyard",
      text: `Green all the way to the Khao Chi Chan hills, directly below the jump run.`,
      delayAnimation: "300",
    },
    {
      id: 4,
      img: "/img/client/aerial-1.jpg",
      title: "Buddha Mountain",
      text: `The 130-metre carving on Khao Chi Chan, visible on the climb to altitude.`,
      delayAnimation: "400",
    },
  ];
  return (
    <>
      {slightContent.map((item) => (
        <div
          className="col-lg-6"
          key={item.id}
          data-aos="fade"
          data-aos-delay={item.delayAnimation}
        >
          <div className="rounded-4 border-light">
            <div className="d-flex flex-wrap y-gap-30">
              <div className="col-auto">
                <div className="ratio ratio-1:1 w-200">
                  <Image
                    width={200}
                    height={200}
                    src={item.img}
                    alt="image"
                    className="img-ratio"
                  />
                </div>
              </div>
              <div className="col">
                <div className="d-flex flex-column justify-center h-full px-30 py-20">
                  <h3 className="text-18 fw-500">{item.title}</h3>
                  <p className="text-15 mt-5">{item.text}</p>
                  <Link
                    href="#"
                    className="d-block text-14 text-blue-1 fw-500 underline mt-5"
                  >
                    See More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Slights;
