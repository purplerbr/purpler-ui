import { cva, type VariantProps } from 'class-variance-authority';

export const productCardVariants = cva(
  'relative flex gap-3 rounded-lg border border-border bg-card p-3 font-sans text-card-foreground',
  {
    variants: {
      layout: {
        vertical: 'h-full flex-col',
        horizontal: 'flex-row items-start',
        centered: 'h-full flex-col text-center',
      },
    },
    defaultVariants: { layout: 'vertical' },
  }
);

export const productCardImageVariants = cva('rounded-md bg-muted object-cover', {
  variants: {
    layout: {
      vertical: 'aspect-square w-full',
      horizontal: 'size-24 shrink-0 md:size-28',
      centered: 'aspect-square w-full',
    },
    soldOut: { true: 'opacity-50', false: '' },
  },
  defaultVariants: { layout: 'vertical', soldOut: false },
});

// The name link stretches over the whole card, so the card takes one Tab stop and one click target.
export const productCardLinkVariants = cva([
  'rounded-sm underline-offset-4 outline-none hover:underline',
  'after:absolute after:inset-0 after:rounded-lg',
  'focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring',
]);

export type ProductCardVariants = VariantProps<typeof productCardVariants>;
