import CountUp from '@/components/ui/CountUp';

/** GoTrip Counter3-style stat band with count-up-on-scroll animation. */
const STATS = [
  { value: 25000, suffix: '+', meta: 'Jumps logged' },
  { value: 4.9, decimals: 1, suffix: '★', meta: 'Average rating' },
  { value: 12, suffix: '', meta: 'Years flying' },
  { value: 100, suffix: '%', meta: 'Safety record' },
];

export default function Stats() {
  return (
    <div className="row y-gap-30 justify-center text-center">
      {STATS.map((item, i) => (
        <div className="col-xl-3 col-6" key={item.meta} data-aos="fade" data-aos-delay={i * 100}>
          <div className="text-40 lh-13 text-blue-1 fw-600">
            <CountUp value={item.value} decimals={item.decimals ?? 0} suffix={item.suffix} />
          </div>
          <div className="text-14 lh-14 text-blue-1 mt-5">{item.meta}</div>
        </div>
      ))}
    </div>
  );
}
