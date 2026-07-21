import { IMG } from './images';

export type MegaLink = { label: string; href: string };
export type MegaMedia = { poster: string; video?: string; caption: string };
export type NavLink = {
  label: string;
  href: string;
  links?: MegaLink[]; // presence => mega menu
  media?: MegaMedia; // right-hand panel (hover video)
};

/**
 * Simplified, experience-first navigation. Groups with `links` open a premium
 * mega menu with a media panel that plays a short video on hover (falling back
 * to the poster image until the client's .mp4s land — see AI_IMAGE_PROMPTS.md).
 */
export const NAV: NavLink[] = [
  {
    label: 'Experience',
    href: '/services/one-time-experience',
    links: [
      { label: 'Tandem Skydive', href: '/services/one-time-experience' },
      { label: 'VIP Package', href: '/services/one-time-experience' },
      { label: 'Group Jumps', href: '/services/group' },
      { label: 'Corporate', href: '/services/group' },
    ],
    media: { poster: IMG.advExperience, video: '/video/menu-experience.mp4', caption: 'Tandem exit · 13,000 ft' },
  },
  {
    label: 'Learn',
    href: '/services/learn-skydiving',
    links: [
      { label: 'AFF Course', href: '/services/learn-skydiving' },
      { label: 'USPA A-License', href: '/services/learn-skydiving' },
      { label: 'Coaching', href: '/services/learn-skydiving' },
    ],
    media: { poster: IMG.advLearn, video: '/video/menu-learn.mp4', caption: 'AFF training · with instructor' },
  },
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Gallery', href: '/gallery' },
  {
    label: 'Shop',
    href: '/shop',
    links: [
      { label: 'Skydiving Kit', href: '/shop/skydiving-kit' },
      { label: 'Rental Gear', href: '/shop' },
      { label: 'Buying Guides', href: '/blog' },
    ],
    media: { poster: IMG.advPrivate, video: '/video/menu-equipment.mp4', caption: 'Built for the sky' },
  },
  { label: 'About', href: '/about' },
];
