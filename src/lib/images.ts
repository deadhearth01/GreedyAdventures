/**
 * Homepage image slots — now wired to the client's REAL photos, optimized into
 * `public/img/client/` (see docs/skydiving_photos for the originals).
 * To swap any slot, drop a new file at the same path.
 */
const c = (name: string) => `/img/client/${name}.jpg`;

export const IMG = {
  hero: c('hero'), // tandem, arms-out over the Thailand sea
  founder: c('founder'), // instructor gearing up (portrait)
  advExperience: c('adv-experience'), // tandem
  advLearn: c('adv-learn'), // AFF student formation over the coast
  advPrivate: c('adv-private'), // belly formation with camera
  destDubai: c('dest-dubai'), // tandem over Palm Jumeirah
  destThailand: c('dest-thailand'), // Thailand sea-view tandem
  destNepal: c('dest-nepal'), // Pokhara / Himalayas
  destRussia: c('dest-russia'), // Russia dropzone aircraft
  destAustralia: c('dest-australia'), // coastal solo student
  learn: c('learn'), // 3-way freefall formation
  community: c('community'), // the crew on the ground after a jump
  cta: c('cta'), // golden-hour landing
  gallery: [
    c('gal-1'), // formation freefall
    c('gal-2'), // belly formation / GoPro
    c('gal-3'), // tandem sea view
    c('gal-4'), // student landing
    c('gal-5'), // gearing up at the dropzone
    c('gal-6'), // rigs on the rack
    c('gal-7'), // the aircraft
    c('gal-8'), // the community
  ],
} as const;
