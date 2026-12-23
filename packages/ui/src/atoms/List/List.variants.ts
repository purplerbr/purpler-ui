import { cva, type VariantProps } from 'class-variance-authority';

// `text-start` keeps the items aligned to the reading edge inside centered parents (EmptyState).
export const listVariants = cva('grid gap-2 text-start font-sans', {
  variants: {
    marker: {
      disc: 'list-outside list-disc ps-6',
      decimal: 'list-outside list-decimal ps-6',
      none: 'list-none',
      check: 'list-none',
      plus: 'list-none',
      minus: 'list-none',
    },
  },
  defaultVariants: { marker: 'disc' },
});

export const listIconVariants = cva('mt-0.5 size-4 shrink-0', {
  variants: {
    marker: { check: 'text-primary', plus: 'text-primary', minus: 'text-muted-foreground' },
  },
});

export type ListVariants = VariantProps<typeof listVariants>;
