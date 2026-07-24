import Image from 'next/image';
import { IMG } from '@/lib/images';
import LottieIcon from '@/components/ui/LottieIcon';

/** GoTrip WhyChooseUs layout — animated Lottie icons + feature list. */
const FEATURES = [
  { icon: 'shield', title: 'Safety-obsessed', text: 'Modern rigs, audible altimeters and USPA-standard checks on every single jump.' },
  { icon: 'trophy', title: "India's most trusted", text: 'Led by the country’s most experienced skydiver with thousands of tandems flown.' },
  { icon: 'support', title: 'Care from first call to landing', text: 'We handle the briefing, the nerves and the photos so you just enjoy the sky.' },
];

export default function WhyChoose() {
  return (
    <div className="container">
      <div className="row justify-between items-center y-gap-40">
        <div className="col-lg-5 col-md-7">
          <h2 className="text-30 fw-600">Why jump with Greedy</h2>
          <p className="mt-10">The details that turn a jump into the best story you own.</p>
          <div className="row y-gap-30 pt-40">
            {FEATURES.map((item) => (
              <div className="col-12" key={item.title} data-lottie-hover>
                <div className="d-flex items-start pr-30">
                  <div style={{ flex: '0 0 auto' }}>
                    <LottieIcon name={item.icon} size={64} blendWhite={item.icon === 'compass'} />
                  </div>
                  <div className="ml-15">
                    <h4 className="text-18 fw-500">{item.title}</h4>
                    <p className="text-15 mt-10">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-6" data-aos="fade-left">
          <div className="rounded-4 overflow-hidden" style={{ position: 'relative', aspectRatio: '4 / 3' }}>
            <Image src={IMG.advExperience} alt="Tandem skydiver grinning in freefall" fill sizes="(max-width: 992px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
