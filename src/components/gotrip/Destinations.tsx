import Image from 'next/image';
import Link from 'next/link';
import { IMG } from '@/lib/images';

/**
 * GoTrip citiesCard (-type-1) — large portrait image cards. The destination
 * name + "Discover" button reveal on hover, exactly like the template's
 * Popular Destinations section.
 */
const DEST = [
  { img: IMG.destThailand, city: 'Thailand', hoverText: 'Sea-view tandems' },
  { img: IMG.destDubai, city: 'Dubai', hoverText: 'Jump over the Palm' },
  { img: IMG.destNepal, city: 'Nepal', hoverText: 'The Himalayas' },
  { img: IMG.destRussia, city: 'Russia', hoverText: 'Big-way boogies' },
  { img: IMG.destAustralia, city: 'Australia', hoverText: 'Coastal drop zones' },
];

export default function Destinations() {
  return (
    <div className="row y-gap-30 pt-40 sm:pt-20">
      {DEST.map((item, i) => (
        <div className="col-xl-3 col-lg-4 col-sm-6" key={item.city} data-aos="fade" data-aos-delay={i * 100}>
          <Link href="/#destinations" className="citiesCard -type-1 d-block rounded-4">
            <div className="citiesCard__image ratio ratio-3:4">
              <Image src={item.img} alt={`${item.city} drop zone`} fill sizes="(max-width: 768px) 100vw, 25vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className="citiesCard__content d-flex flex-column justify-between text-center pt-30 pb-20 px-20">
              <div className="citiesCard__bg" />
              <div className="citiesCard__top">
                <div className="text-14 text-white">{item.hoverText}</div>
              </div>
              <div className="citiesCard__bottom">
                <h4 className="text-26 md:text-20 lh-13 text-white mb-20">{item.city}</h4>
                <button className="button col-12 h-60 -blue-1 bg-white text-dark-1">Discover</button>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
