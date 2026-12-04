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
      centered: 'mx-auto grid w-full grid-cols-2 gap-3 @2xl:gap-6',
    },
  },
  defaultVariants: { variant: 'grid' },
});

// Center at most five columns according to the product count and the width of the section.
export const productShowcaseCenteredColumns = [
  'max-w-68 grid-cols-1',
  'max-w-140',
  'max-w-140 @2xl:max-w-216 @2xl:grid-cols-3',
  'max-w-140 @4xl:max-w-6xl @4xl:grid-cols-4',
  'max-w-140 @2xl:max-w-216 @2xl:grid-cols-3 @4xl:max-w-364 @4xl:grid-cols-5',
] as const;
