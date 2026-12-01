import { cva } from 'class-variance-authority';

/** Showcase styles a merchant can pick; the API validates against this same list. */
export const PRODUCT_SHOWCASE_VARIANTS = ['grid', 'carousel', 'compact', 'centered'] as const;
export type ProductShowcaseVariant = (typeof PRODUCT_SHOWCASE_VARIANTS)[number];

export const productShowcaseVariants = cva(
  'mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 font-sans text-foreground md:px-6'
);

export const productShowcaseListVariants = cva('', {
  variants: {
    variant: {
      grid: 'grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6',
      // Fixed card widths leave part of the next card in view, a cue that the row scrolls.
      carousel: [
        'flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 md:gap-6',
        'scroll-smooth motion-reduce:scroll-auto *:w-44 *:shrink-0 *:snap-start md:*:w-60',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
      ],
      compact: 'grid gap-3 md:grid-cols-2 md:gap-6',
      centered: 'grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-5',
    },
  },
  defaultVariants: { variant: 'grid' },
});
