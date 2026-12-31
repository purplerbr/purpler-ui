import { cva } from 'class-variance-authority';

export const clubProductListVariants = cva('font-sans', {
  variants: { variant: { list: '', grid: 'grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4' } },
  defaultVariants: { variant: 'list' },
});

export const clubProductItemVariants = cva('flex gap-3', {
  variants: {
    variant: {
      list: 'flex-wrap items-center rounded-lg border border-border bg-card p-3 text-card-foreground',
      grid: 'min-w-0 flex-col items-start',
    },
  },
  defaultVariants: { variant: 'list' },
});

export const clubProductImageVariants = cva('shrink-0 rounded-md bg-muted object-cover', {
  variants: { variant: { list: 'size-16', grid: 'aspect-square w-full' } },
  defaultVariants: { variant: 'list' },
});

export const clubProductActionVariants = cva('flex flex-col *:w-full', {
  variants: { variant: { list: 'w-full sm:w-auto', grid: 'mt-auto w-full' } },
  defaultVariants: { variant: 'list' },
});
