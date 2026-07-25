import Image from 'next/image';
import Link from 'next/link';
import { IMG } from '@/lib/images';

/**
 * Gallery — a bento grid rather than a uniform tile wall: one hero frame, a
 * pair of wide frames and six squares, each with a hover zoom and a caption
 * that lifts in from the bottom.
 */
const CAPTIONS = [
  { title: 'Four-way formation', meta: '13,000 ft · Thailand' },
  { title: 'Belly flight', meta: 'Freefall · GoPro' },
  { title: 'The coastline run', meta: 'Tandem · Thailand' },
  { title: 'Touchdown', meta: 'AFF student landing' },
  { title: 'Gear check', meta: 'Dropzone · pre-boarding' },
  { title: 'On the rack', meta: 'Rigs, packed and checked' },
  { title: 'Jump run', meta: 'Climbing out to altitude' },
  { title: 'The crew', meta: 'After the last load' },
];

export default function Gallery() {
  return (
    <>
      <div className="ga-gallery">
        {IMG.gallery.map((src, i) => (
          <figure className="ga-gallery__item" key={src} data-aos="fade" data-aos-delay={(i % 4) * 80}>
            <Image
              src={src}
              alt={CAPTIONS[i]?.title ?? `Greedy Adventures skydiving moment ${i + 1}`}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
            <figcaption className="ga-gallery__cap">
              <span className="ga-gallery__capTitle">{CAPTIONS[i]?.title}</span>
              <span className="ga-gallery__capMeta">{CAPTIONS[i]?.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="text-center pt-40 sm:pt-30">
        <Link href="/gallery" className="button -md -outline-blue-1 text-blue-1">
          View full gallery <span className="icon-arrow-top-right ml-10" />
        </Link>
      </div>
    </>
  );
}
