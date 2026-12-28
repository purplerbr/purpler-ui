import { cva } from 'class-variance-authority';

/** Banner styles a merchant can pick; the API validates against this same list. */
export const STORE_BANNER_VARIANTS = ['single', 'carousel', 'grid'] as const;
export type StoreBannerVariant = (typeof STORE_BANNER_VARIANTS)[number];

export const storeBannerVariants = cva('relative w-full font-sans text-foreground', {
  variants: {
    variant: {
      single: '',
      carousel: '',
      grid: 'mx-auto max-w-6xl px-4 py-4 md:px-6',
    },
  },
  defaultVariants: { variant: 'single' },
});

// Fixed ratios keep the layout still while the image loads; grid tiles fill the feature's rows.
export const storeBannerImageVariants = cva('block h-full w-full bg-muted object-cover', {
  variants: {
    shape: {
      wide: 'aspect-4/3 md:aspect-3/1',
      feature: 'aspect-4/3 rounded-lg md:aspect-2/1',
      tile: 'aspect-4/3 rounded-lg md:aspect-auto',
    },
  },
  defaultVariants: { shape: 'wide' },
});

export const storeBannerTrackVariants = cva([
  'flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth motion-reduce:scroll-auto',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
]);

export const storeBannerLinkVariants = cva(
  'block h-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring'
);

// Arrows sit on the image as background chips: the icon takes the AA pair background × foreground.
// Hidden below md, where they cover the art, and without JS; swipe still moves the track.
export const storeBannerArrowVariants = cva([
  'absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full',
  'border border-border bg-background text-foreground shadow-md max-md:hidden noscript:hidden',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  'disabled:pointer-events-none disabled:opacity-50',
]);

export const storeBannerDotVariants = cva([
  'grid size-6 cursor-pointer place-items-center rounded-full',
  'after:size-2.5 after:rounded-full after:border after:border-foreground aria-[current=true]:after:bg-foreground',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
]);
