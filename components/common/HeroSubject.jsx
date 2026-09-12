// Photo-coordinate cutouts: each breakpoint has its own photograph and silhouette.
// Native SVG clipping keeps the pixels aligned without CSS luminance-mask quirks.
const subjects = {
  flight: {
    image: 'home-flight-v2',
    wide: 'M735 554C728 535 754 491 786 469C819 447 858 441 895 443C951 444 1005 471 1037 509C1061 536 1079 580 1071 607L1065 617C1069 586 1048 549 1019 525C982 493 937 478 889 477C835 475 788 499 752 541L742 555Z',
    phone: 'M217 565C198 547 210 500 242 456C298 381 393 340 479 330C581 316 681 337 759 391C831 441 878 513 893 580C904 619 898 648 880 674L873 674C887 632 861 577 824 537C761 468 670 422 574 408C443 387 323 423 246 519L229 562Z',
  },
  island: {
    image: 'book-island-v2',
    // Only the upper peak can touch the title; the lower island stays on the plate.
    wide: 'M885 518L894 500L906 488L917 468L929 470L935 459L945 461L952 454L965 459L976 458L984 464L996 466L1002 479L1004 494L1014 500L1024 517L1029 540L1051 565L1046 615L877 615Z',
    phone: 'M529 639L538 617L548 608L555 577L565 561L572 538L585 537L592 522L605 519L615 525L630 525L642 536L650 533L657 545L671 549L674 567L686 585L685 610L702 630L715 670L706 747L522 747Z',
  },
  people: {
    image: 'about-people',
    wide: 'M1047 397L1043 374L1042 364L1048 356L1060 351L1070 348L1086 351L1093 359L1095 379L1090 402L1084 414L1057 413Z',
    phone: 'M425 724L421 703L421 685L430 676L445 672L460 669L476 674L482 683L486 704L480 731L473 745L438 747Z',
  },
  journal: {
    image: 'blog-journal',
    wide: 'M1158 410L1175 400L1251 391L1286 391L1366 411L1399 428L1395 437L1322 428L1280 420L1214 423L1167 443L1158 431Z',
    phone: 'M369 602L397 592L486 582L536 582L586 595L650 612L686 630L684 642L608 632L555 625L460 628L388 653L374 642Z',
  },
  lesson: {
    image: 'learn-lesson',
    phone: 'M383 582C371 552 382 516 407 501C433 486 468 492 492 518C505 532 512 552 513 570L502 579C464 588 422 585 388 604Z',
  },
};

export default function HeroSubject({ scene }) {
  const subject = subjects[scene];
  if (!subject) return null;
  return <>{['wide', 'phone'].map(size => subject[size] && (
    <svg key={size} className={`heroBanner__foreground heroBanner__subject heroBanner__subject--${size}`}
      viewBox={size === 'wide' ? '0 0 1536 1024' : '0 0 1024 1536'}
      preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <defs><clipPath id={`hero-${scene}-${size}`}><path d={subject[size]} /></clipPath></defs>
      <image href={`/img/editorial/${subject.image}${size === 'phone' ? '-mobile' : ''}.webp`}
        width={size === 'wide' ? 1536 : 1024} height={size === 'wide' ? 1024 : 1536}
        clipPath={`url(#hero-${scene}-${size})`} />
    </svg>
  ))}</>;
}
