import Image from 'next/image';
import Link from 'next/link';
import { IMG } from '@/lib/images';

/** Gallery grid built with gotrip cardImage/rounded-4 conventions. */
const SPANS = [
  'col-lg-6 col-md-6', // lead — wide
  'col-lg-3 col-md-6',
  'col-lg-3 col-md-6',
  'col-lg-3 col-md-6',
  'col-lg-3 col-md-6',
  'col-lg-6 col-md-6', // wide
  'col-lg-3 col-md-6',
  'col-lg-3 col-md-6',
];

export default function Gallery() {
  return (
    <div className="row y-gap-30 pt-40 sm:pt-20">
      {IMG.gallery.map((src, i) => (
        <div className={SPANS[i] ?? 'col-lg-3 col-md-6'} key={src} data-aos="fade" data-aos-delay={(i % 4) * 100}>
          <div className="cardImage ratio ratio-4:3 rounded-4 overflow-hidden">
            <div className="cardImage__content">
              <Image src={src} alt={`Greedy Adventures skydiving moment ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      ))}
      <div className="col-12 text-center pt-20">
        <Link href="/gallery" className="button -md -outline-blue-1 text-blue-1">
          View full gallery <span className="icon-arrow-top-right ml-10" />
        </Link>
      </div>
    </div>
  );
}
