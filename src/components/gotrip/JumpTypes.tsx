import Link from 'next/link';

/** GoTrip tourTypeCard (-type-1) grid — the ways to jump with Greedy. */
const TYPES = [
  { icon: 'icon-airplane', name: 'Tandem Skydive', meta: 'No experience needed', href: '/services/one-time-experience' },
  { icon: 'icon-award', name: 'AFF Course', meta: 'Become a licensed jumper', href: '/services/learn-skydiving' },
  { icon: 'icon-group', name: 'Group Jumps', meta: 'Squads & celebrations', href: '/services/group' },
  { icon: 'icon-star', name: 'VIP Experience', meta: 'Private, filmed, first-class', href: '/services/one-time-experience' },
  { icon: 'icon-compass', name: 'Coaching', meta: 'Sharpen your skills', href: '/services/learn-skydiving' },
];

export default function JumpTypes() {
  return (
    <div className="row y-gap-30 pt-40 sm:pt-20">
      {TYPES.map((item, i) => (
        <div className="col-xl col-lg-3 col-sm-6" key={item.name} data-aos="fade" data-aos-delay={i * 100}>
          <Link href={item.href} className="tourTypeCard -type-1 d-block rounded-4 bg-blue-1-05">
            <div className="tourTypeCard__content text-center pt-60 pb-24 px-30">
              <i className={`${item.icon} text-60 sm:text-40 text-blue-1`} />
              <h4 className="text-dark-1 text-18 fw-500 mt-50 md:mt-30">{item.name}</h4>
              <p className="text-light-1 lh-14 text-14 mt-5">{item.meta}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
