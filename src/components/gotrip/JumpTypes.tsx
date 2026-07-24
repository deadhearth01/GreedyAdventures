import Link from 'next/link';
import LottieIcon from '@/components/ui/LottieIcon';

/** GoTrip tourTypeCard (-type-1) grid — animated Lottie icon per card. */
const TYPES = [
  { icon: 'tandem', name: 'Tandem Skydive', meta: 'No experience needed', href: '/services/one-time-experience' },
  { icon: 'badge', name: 'AFF Course', meta: 'Become a licensed jumper', href: '/services/learn-skydiving' },
  { icon: 'group', name: 'Group Jumps', meta: 'Squads & celebrations', href: '/services/group' },
  { icon: 'star', name: 'VIP Experience', meta: 'Private, filmed, first-class', href: '/services/one-time-experience' },
  { icon: 'compass', name: 'Coaching', meta: 'Sharpen your skills', href: '/services/learn-skydiving' },
];

export default function JumpTypes() {
  return (
    <div className="row y-gap-30 pt-40 sm:pt-20">
      {TYPES.map((item, i) => (
        <div className="col-xl col-lg-3 col-sm-6" key={item.name} data-aos="fade" data-aos-delay={i * 100}>
          <Link href={item.href} className="tourTypeCard -type-1 d-block rounded-4 bg-blue-1-05" data-lottie-hover>
            <div className="tourTypeCard__content text-center pt-50 pb-24 px-30">
              <LottieIcon name={item.icon} size={112} blendWhite={item.icon === 'compass'} />
              <h4 className="text-dark-1 text-18 fw-500 mt-30 md:mt-20">{item.name}</h4>
              <p className="text-light-1 lh-14 text-14 mt-5">{item.meta}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
