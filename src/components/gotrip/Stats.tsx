/** GoTrip Counter3-style stat band. */
const STATS = [
  { number: '25,000', meta: 'Jumps logged', unit: '+' },
  { number: '4.9', meta: 'Average rating', unit: '★' },
  { number: '12', meta: 'Years flying', unit: '' },
  { number: '100', meta: 'Safety record', unit: '%' },
];

export default function Stats() {
  return (
    <div className="row y-gap-30 justify-center text-center">
      {STATS.map((item, i) => (
        <div className="col-xl-3 col-6" key={item.meta} data-aos="fade" data-aos-delay={i * 100}>
          <div className="text-40 lh-13 text-blue-1 fw-600">
            {item.number}
            {item.unit}
          </div>
          <div className="text-14 lh-14 text-blue-1 mt-5">{item.meta}</div>
        </div>
      ))}
    </div>
  );
}
