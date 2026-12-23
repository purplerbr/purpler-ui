import { cva, type VariantProps } from 'class-variance-authority';

export const starRatingVariants = cva('inline-flex gap-0.5', {
  variants: { size: { default: '[&>svg]:size-4', lg: '[&>svg]:size-5' } },
  defaultVariants: { size: 'default' },
});

// Filled and empty differ by shape fill too, not only by color.
export const starRatingStarVariants = cva('', {
  variants: {
    filled: { true: 'fill-primary text-primary', false: 'fill-none text-muted-foreground' },
  },
});

export type StarRatingVariants = VariantProps<typeof starRatingVariants>;
